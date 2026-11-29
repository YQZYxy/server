#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置验证的 Module 定义与流程."""

import copy
import os
import shutil
import time

from ....core.errors import ModuleError
from ....core.instances import SERVER_LOGIC, LoadTargets
from ....core.menu import Module, Option
from ....core.platform_utils import IS_WINDOWS, LinkDir
from ....core.runner import ModuleRunner
from ....core.settings import SERVER_CONFIG_FILE_NAME, write_json
from ....core.topology import LoadTopology
from .constants import FAILURE_MARKERS
from .items import ValidateInstanceItems
from .process import ValidateProcess
from .tools import (
    FindFreePorts,
    LoadConfigTree,
    MergeJson,
    ReadJson,
    RemoveLinkAware,
)


class ValidateConfigModule(Module):
    """隔离启动 logicserver, 验证策划配置"""

    ID = "validate_config"
    TITLE = "验证配置"
    DESCRIPTION = "隔离拉起 logicserver 启动验证, 失败输出错误日志"

    OPTIONS = (
        Option("instance", "验证实例", "choice",
               default_from="service.default_validate_instance",
               items=ValidateInstanceItems),
        Option("timeout", "启动超时 (秒)", "int",
               default_from="service.validate_timeout"),
        Option("show_lines", "失败时显示日志行数", "int",
               default_from="service.validate_show_lines"),
        Option("keep_workdir", "保留验证临时目录", "bool",
               default_from="service.validate_keep_workdir"),
    )

    def Run(self, context, options):
        return ValidateConfigRunner(context, options).Run()


class ValidateConfigRunner(ModuleRunner):
    """配置验证流程"""

    def __init__(self, context, options):
        super().__init__(context, options)
        self.m_isolated = None
        self.m_work_dir = ""
        self.m_source_desc = ""

    def Run(self):
        self.m_console.Step("准备隔离验证")
        target = self.PickTarget()
        merged, self.m_source_desc = self.LoadSourceConfig(target)
        ports = FindFreePorts(2)
        self.ApplyOverrides(merged, ports)

        self.CheckStaticFiles()
        self.PrepareWorkDir(target)
        try:
            self.LinkResources()
            self.WriteValidationConfig(merged)
            self.m_console.Line("  配置来源: %s" % self.m_source_desc)
            self.m_console.Line(
                "  隔离端口: ListenPort=%d UeListenPort=%d"
                % (ports[0], ports[1])
            )
            self.m_console.Line("  临时目录: %s" % self.m_work_dir)

            log_path = os.path.join(self.m_work_dir, "log", "logicserver", "server.log")
            self.m_isolated = ValidateProcess(
                self.m_exe_path, self.m_exe_dir, self.m_work_dir, log_path, self.m_console
            )
            self.m_isolated.Start()
            success, reason = self.m_isolated.WaitResult(self.m_options["timeout"])
            if success:
                self.m_console.Success("  [OK] 配置验证通过: 配置加载, 模块启动与 Lua 初始化正常")
                return 0

            self.m_console.Error("  [FAIL] 配置验证失败: %s" % reason)
            self.m_isolated.Stop()
            self.PrintFailureLogs()
            raise ModuleError("配置验证失败: %s" % reason)
        finally:
            if self.m_isolated is not None:
                self.m_isolated.Stop()
            self.CleanupWorkDir()

    def PickTarget(self):
        """按名称挑选验证实例, 未指定时选第一个逻辑服"""
        names = []
        targets, _root, _blueprint = LoadTargets(self.m_settings)
        for target in targets:
            if SERVER_LOGIC in target.services:
                names.append(target.name)

        raw_name = str(self.m_options["instance"] or "").strip()
        if raw_name:
            for target in targets:
                if target.name == raw_name:
                    if SERVER_LOGIC not in target.services:
                        raise ModuleError("实例 %s 没有 logicserver, 不能做配置验证" % raw_name)
                    return target
            raise ModuleError(
                "找不到实例 %s (可验证实例: %s)" % (raw_name, ", ".join(names) or "无")
            )

        for target in targets:
            if SERVER_LOGIC in target.services:
                return target
        raise ModuleError("实例清单里没有包含 logicserver 的实例")

    def LoadSourceConfig(self, target):
        """读取实例生效配置; 实例目录不存在时按分区清单生成"""
        instance_config = os.path.join(target.path, "config", SERVER_CONFIG_FILE_NAME)
        if os.path.isfile(instance_config):
            return LoadConfigTree(instance_config), instance_config

        # 延迟导入避免包初始化顺序问题; deploy 是 modules 下的子包
        from ..deploy import instance as deploy

        # 复用部署模块的配置生成逻辑, 避免两处规则漂移
        deploy.ConfigurePaths(self.m_settings)
        topology = LoadTopology(self.m_settings)
        base = ReadJson(self.m_settings.Path("paths.baseconfig", must_exist=True))
        if not isinstance(base, dict):
            raise ModuleError("公共配置根节点必须是对象")
        overlay = deploy.build_instance_config(target.node, topology, copy.deepcopy(base))
        overlay.pop("extends", None)
        merged = MergeJson(copy.deepcopy(base), overlay)
        return merged, "%s (实例未部署, 由分区清单 + 公共配置生成)" % target.name

    def ApplyOverrides(self, merged, ports):
        """替换成隔离端口并关闭集群/分区, 避免影响现有服务"""
        logic = merged.get("logicserver")
        if not isinstance(logic, dict):
            raise ModuleError("配置缺少 logicserver 节点")
        logic["ListenPort"] = ports[0]
        logic["UeListenPort"] = ports[1]
        logic["LuaScriptDir"] = "luascript"

        plugin = merged.get("plugin")
        if isinstance(plugin, dict):
            rpc = plugin.get("rpc")
            if isinstance(rpc, dict):
                rpc["enabled"] = False
                rpc["listen_port"] = 0
                rpc["peers"] = []
            zone = plugin.get("zone")
            if isinstance(zone, dict):
                zone["enabled"] = False
                zone["zones"] = []

    def CheckStaticFiles(self):
        """启动前先做静态检查, 常见的 JSON 错误直接指出文件"""
        self.m_logic_config_dir = self.m_settings.Path(
            "paths.logic_config_dir", must_exist=True
        )
        self.m_luascript_dir = self.m_settings.Path(
            "paths.luascript_dir", must_exist=True
        )
        self.m_exe_dir = self.m_settings.deploy_dir
        if not self.m_exe_dir:
            raise ModuleError("尚未选择部署目录, 请先运行 python auto.py 选择")
        self.m_exe_path = self.FindExecutable(self.m_exe_dir, "logicserver")
        if not os.path.isfile(self.m_exe_path):
            raise ModuleError(
                "找不到 logicserver 可执行文件: %s\n"
                "  请先运行编译打包模块, 把可执行文件打包到部署目录"
                % self.m_exe_path
            )

        count = 0
        for root, _dirs, files in os.walk(self.m_logic_config_dir):
            for name in sorted(files):
                if not name.lower().endswith(".json"):
                    continue
                ReadJson(os.path.join(root, name))
                count += 1
        self.m_console.Line(
            "  [OK] 配置 JSON: %s (%d 个文件)" % (self.m_logic_config_dir, count)
        )

    def FindExecutable(self, folder, name):
        """按平台查找可执行文件"""
        candidates = [os.path.join(folder, name + ".exe"), os.path.join(folder, name)]
        if not IS_WINDOWS:
            candidates.reverse()
        for candidate in candidates:
            if os.path.isfile(candidate):
                return candidate
        return candidates[0]

    def PrepareWorkDir(self, target):
        """创建独立验证目录, 不占用实例目录"""
        work_root = self.m_settings.DeployPath(
            self.m_settings.Require("service.validate_work_dir")
        )
        stamp = time.strftime("%Y%m%d_%H%M%S")
        name = "%s_%s_%d" % (target.name, stamp, os.getpid())
        self.m_work_dir = os.path.join(work_root, name)
        RemoveLinkAware(self.m_work_dir)
        os.makedirs(self.m_work_dir, exist_ok=True)

    def LinkResources(self):
        """链接配置目录与 Lua 目录, 不复制大目录"""
        self.LinkResource(
            self.m_logic_config_dir,
            os.path.join(self.m_work_dir, "config", "logicconfig"),
        )
        self.LinkResource(
            self.m_luascript_dir,
            os.path.join(self.m_work_dir, "luascript"),
        )

    def LinkResource(self, src, dst):
        """目录优先使用 junction/符号链接, 失败再复制"""
        if LinkDir(src, dst):
            return
        try:
            shutil.copytree(src, dst)
        except OSError as error:
            raise ModuleError("链接资源目录失败: %s -> %s (%s)" % (src, dst, error)) from error

    def WriteValidationConfig(self, merged):
        """写入展开后的验证配置"""
        config_path = os.path.join(self.m_work_dir, "config", SERVER_CONFIG_FILE_NAME)
        write_json(config_path, merged)

    def PrintFailureLogs(self):
        """输出关键错误行和日志末尾"""
        text = self.m_isolated.Text() if self.m_isolated is not None else ""
        lines = [line for line in text.splitlines() if line.strip()]
        if not lines:
            self.m_console.Warn("  没有可显示的启动日志")
            return

        error_lines = [
            line for line in lines
            if any(marker in line for marker in FAILURE_MARKERS) or "[F]" in line
        ]
        if error_lines:
            self.m_console.Step("错误日志")
            for line in error_lines[-20:]:
                self.m_console.Line("    " + line)

        show_lines = max(int(self.m_options["show_lines"]), 1)
        self.m_console.Step("日志末尾")
        for line in lines[-show_lines:]:
            self.m_console.Line("    " + line)

    def CleanupWorkDir(self):
        """清理临时目录, 链接目标不会被删除"""
        if not self.m_work_dir or not os.path.exists(self.m_work_dir):
            return
        if bool(self.m_options["keep_workdir"]):
            self.m_console.Warn("  已保留验证临时目录: %s" % self.m_work_dir)
            return
        try:
            RemoveLinkAware(self.m_work_dir)
        except OSError as error:
            self.m_console.Warn("  清理验证临时目录失败: %s (%s)" % (self.m_work_dir, error))
