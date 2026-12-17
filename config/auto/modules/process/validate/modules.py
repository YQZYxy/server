#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置验证的 Module 定义与流程."""

import copy
import os
import shutil
import time

from ....core.errors import ModuleError
from ....core.file_utils import LoadJson, MergeJson, WriteJson
from ....core.instance_choices import InstanceChoiceGroups
from ....core.instances import (
    InstanceChoiceTips,
    LoadTargets,
    SelectTargets,
)
from ....core.menu import Module, Option
from ....core.platform_utils import LinkDir
from ....core.process import ExecutablePath
from ....core.runner import ModuleRunner
from ....core.settings import SERVER_CONFIG_FILE_NAME
from ....core.topology import LoadTopology
from .process import RunValidateConfig
from .tools import (
    LoadConfigTree,
    RemoveLinkAware,
)


class ValidateConfigModule(Module):
    """隔离校验实例配置"""

    ID = "validate_config"
    TITLE = "验证配置"
    DESCRIPTION = "隔离执行各服务 --validate-config 校验配置, 失败输出诊断信息"

    OPTIONS = (
        Option("instances", "验证服务器", "multi_choice",
               default_from="validate_config.instances",
               groups=InstanceChoiceGroups,
               item_tips=InstanceChoiceTips,
               required=True,
               layout="list",
               help_text="勾选要验证的服务器, 逐个服务执行 --validate-config"),
        Option("timeout", "校验超时 (秒)", "int",
               default_from="service.validate_timeout"),
        Option("show_lines", "失败时显示输出行数", "int",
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
        self.m_work_dir = ""
        self.m_source_desc = ""

    def Run(self):
        targets, _root, _blueprint = LoadTargets(self.m_settings)
        targets = SelectTargets(
            self.m_context, targets, self.m_options["instances"],
            kind="可验证实例", strict=True,
        )
        failures = []
        for index, target in enumerate(targets, 1):
            self.m_console.Step(
                "验证服务器 %d/%d: %s" % (index, len(targets), target.name)
            )
            self.m_work_dir = ""
            try:
                self.ValidateOne(target)
            except ModuleError as error:
                failures.append((target.name, str(error)))
                self.m_console.Error("  [FAIL] %s: %s" % (target.name, error))

        if failures:
            raise ModuleError(
                "配置验证失败 %d/%d:\n%s"
                % (
                    len(failures),
                    len(targets),
                    "\n".join("  %s: %s" % item for item in failures),
                )
            )
        return 0

    def ValidateOne(self, target):
        """在隔离目录逐个服务执行 --validate-config 验证单个实例"""
        merged, self.m_source_desc = self.LoadSourceConfig(target)
        self.PrepareValidationConfig(merged)

        self.CheckStaticFiles()
        self.PrepareWorkDir(target)
        service_failures = []
        try:
            self.LinkResources()
            self.WriteValidationConfig(merged)
            self.m_console.Line("  配置来源: %s" % self.m_source_desc)
            self.m_console.Line("  临时目录: %s" % self.m_work_dir)

            for service in target.services:
                self.ValidateService(service, service_failures)
        finally:
            self.CleanupWorkDir()

        if service_failures:
            raise ModuleError(
                "服务配置校验失败: %s"
                % ", ".join("%s(%s)" % item for item in service_failures)
            )

    def ValidateService(self, service, failures):
        """执行单个服务的配置校验"""
        exe_path = ExecutablePath(self.m_exe_dir, service)
        if not os.path.isfile(exe_path):
            reason = "找不到可执行文件: %s" % exe_path
            self.m_console.Error("  [FAIL] %s: %s" % (service, reason))
            failures.append((service, reason))
            return

        result = RunValidateConfig(
            exe_path,
            self.m_exe_dir,
            self.m_work_dir,
            self.m_options["timeout"],
        )
        if result.success:
            self.m_console.Success("  [OK] %s 配置校验通过" % service)
            return

        self.m_console.Error("  [FAIL] %s: %s" % (service, result.reason))
        self.PrintFailureOutput(result.output)
        failures.append((service, result.reason))

    def LoadSourceConfig(self, target):
        """读取实例生效配置; 实例目录不存在时按分区清单生成"""
        instance_config = os.path.join(target.path, "config", SERVER_CONFIG_FILE_NAME)
        if os.path.isfile(instance_config):
            return LoadConfigTree(instance_config), instance_config

        # 延迟导入避免包初始化顺序问题; deploy 是 modules 下的子包
        from ...deploy import instance as deploy

        # 复用部署模块的配置生成逻辑, 避免两处规则漂移
        deploy.ConfigurePaths(self.m_settings)
        topology = LoadTopology(self.m_settings)
        base = LoadJson(
            self.m_settings.Path("paths.baseconfig", must_exist=True),
            ModuleError, "公共配置",
        )
        if not isinstance(base, dict):
            raise ModuleError("公共配置根节点必须是对象")
        overlay = deploy.build_instance_config(target.node, topology, copy.deepcopy(base))
        overlay.pop("extends", None)
        merged = MergeJson(copy.deepcopy(base), overlay)
        return merged, "%s (实例未部署, 由分区清单 + 公共配置生成)" % target.name

    def PrepareValidationConfig(self, merged):
        """临时目录只链接仓库 luascript, 固定 Lua 脚本目录指向该目录"""
        logic = merged.get("logicserver")
        if isinstance(logic, dict):
            logic["LuaScriptDir"] = "luascript"

    def CheckStaticFiles(self):
        """启动前先做静态检查, 常见的 JSON 错误直接指出文件"""
        self.m_logic_config_dir = self.m_settings.Path(
            "paths.logic_config_dir", must_exist=True
        )
        self.m_luascript_dir = self.m_settings.Path(
            "paths.luascript_dir", must_exist=True
        )
        self.m_exe_dir = self.m_settings.work_dir
        if not self.m_exe_dir:
            raise ModuleError("尚未选择工作目录, 请先运行 python auto.py 选择")

        count = 0
        for root, _dirs, files in os.walk(self.m_logic_config_dir):
            for name in sorted(files):
                if not name.lower().endswith(".json"):
                    continue
                LoadJson(os.path.join(root, name), ModuleError, "配置")
                count += 1
        self.m_console.Line(
            "  [OK] 配置 JSON: %s (%d 个文件)" % (self.m_logic_config_dir, count)
        )

    def PrepareWorkDir(self, target):
        """创建独立验证目录, 不占用实例目录"""
        work_root = self.m_settings.WorkPath(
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
        WriteJson(config_path, merged)

    def PrintFailureOutput(self, output):
        """输出校验进程的诊断信息末尾"""
        lines = [line for line in (output or "").splitlines() if line.strip()]
        if not lines:
            self.m_console.Warn("  校验进程没有输出诊断信息")
            return

        show_lines = max(int(self.m_options["show_lines"]), 1)
        self.m_console.Step("校验输出")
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
