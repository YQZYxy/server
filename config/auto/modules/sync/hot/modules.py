#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""热更的 Module 定义与执行流程."""

import glob
import os

from ....core.errors import ModuleError
from ....core.gm_client import GmClient
from ....core.instances import (
    LoadTargets,
    ReadInstanceValue,
    SERVER_GATEWAY,
    SERVER_LOGIC,
    SelectTargets,
)
from ....core.menu import Module, Option
from ....core.options import InstanceOption
from ....core.runner import ModuleRunner
from .constants import (
    CONTENT_CHOICES,
    CONTENT_CONFIG,
    CONTENT_LUA,
    CONTENT_PROTOBUF,
    CONTENT_WEBUI,
    DEFAULT_CONTENT,
    GM_RELOAD_CONFIG,
    GM_RELOAD_LUA,
)
from .sync import (
    NormalizeContents,
    SyncConfig,
    SyncLua,
    SyncProtobuf,
    SyncWebui,
)


class HotUpdateModule(Module):
    """同步资源并触发逻辑服热重载"""

    ID = "hot_update"
    TITLE = "热更"
    DESCRIPTION = "同步 lua/配置表/protobuf/前端到运行实例, 并通过 GM 指令重载, 不重启进程"

    OPTIONS = (
        InstanceOption("热更服务器", "hot_update.instances", required=True),
        Option(
            "content", "热更内容", "multi_choice",
            default_from="hot_update.content",
            items=CONTENT_CHOICES,
            default=list(DEFAULT_CONTENT),
            required=True,
            help_text="可多选: lua 脚本, config 配置表, protobuf 协议, webui 前端",
        ),
        Option(
            "reload", "同步后发送 GM 重载", "bool",
            default_from="hot_update.reload",
            default=True,
            help_text="关闭时只同步文件, 由你自行在 GM 面板重载",
        ),
    )

    def Run(self, context, options):
        return HotUpdateRunner(context, options).Run()


class HotUpdateRunner(ModuleRunner):
    """按实例执行同步与 GM 重载"""

    def __init__(self, context, options):
        super().__init__(context, options)
        self.m_client = None

    def Run(self):
        contents = NormalizeContents(self.m_options.get("content"))
        self.ValidateSources(contents)
        targets, _instance_root, _blueprint = LoadTargets(self.m_settings)
        targets = SelectTargets(
            self.m_context, targets, self.m_options.get("instances")
        )

        self.m_console.Step("热更服务器")
        self.m_console.Line("  热更内容: %s" % ", ".join(contents))
        self.m_console.Line()

        changed_count = 0
        reloaded_count = 0
        skipped_count = 0
        for target in targets:
            result = self.UpdateTarget(target, contents)
            if result is None:
                skipped_count += 1
                continue
            if result["changed"]:
                changed_count += 1
            if self.m_options.get("reload") and result["changed"]:
                status = self.ReloadTarget(target, result)
                if status is True:
                    reloaded_count += 1
                elif status is False:
                    skipped_count += 1
            elif result["changed"]:
                self.m_console.Line(
                    "  [sync] %s 文件已同步, 未发送 GM 重载" % target.name
                )

        self.m_console.Line()
        self.m_console.Line(
            "[hot_update] 实例: %d, 有变化: %d, 已重载: %d, 待处理: %d"
            % (len(targets), changed_count, reloaded_count, skipped_count)
        )
        return 0

    def ValidateSources(self, contents):
        """执行前检查源资源, 避免同步到一半才发现缺失"""
        if CONTENT_LUA in contents or CONTENT_CONFIG in contents:
            self.m_settings.Path("paths.luascript_dir", must_exist=True)
        if CONTENT_CONFIG in contents:
            self.m_settings.Path("paths.logic_config_dir", must_exist=True)
        if CONTENT_PROTOBUF in contents:
            proto_dir = self.m_settings.Path("protobuf.lua_output_dir", must_exist=True)
            if not glob.glob(os.path.join(proto_dir, "*.pb")):
                raise ModuleError(
                    "协议目录没有 .pb 描述符: %s\n  请先运行 protobuf 模块" % proto_dir
                )
        if CONTENT_WEBUI in contents:
            dist_dir = self.m_settings.Path("paths.webui_dist")
            if not os.path.isdir(dist_dir):
                raise ModuleError(
                    "前端产物不存在: %s\n  请先构建前端再热更 dist" % dist_dir
                )

    def UpdateTarget(self, target, contents):
        """同步单个实例, 返回变化信息; 完全跳过时返回 None

        返回值字段:
            changed      用于展示的变化内容集合
            lua_reload   需要发送 reloadlua
            logic_reload 需要发送 reloadconfig
        """
        if not os.path.isdir(target.path):
            self.m_console.Warn(
                "  [跳过] %s: 实例目录不存在 %s" % (target.name, target.path)
            )
            return None

        changed = set()
        lua_reload = False
        logic_reload = False
        applicable = False
        for content in contents:
            if content == CONTENT_LUA:
                if SERVER_LOGIC not in target.services:
                    continue
                applicable = True
                if SyncLua(self.m_settings, target.path):
                    changed.add(CONTENT_LUA)
                    lua_reload = True
            elif content == CONTENT_CONFIG:
                if SERVER_LOGIC not in target.services:
                    continue
                applicable = True
                logic_changed, lua_changed = SyncConfig(
                    self.m_settings, self.m_console, target.path
                )
                if logic_changed:
                    changed.add(CONTENT_CONFIG)
                    logic_reload = True
                if lua_changed:
                    changed.add(CONTENT_CONFIG)
                    lua_reload = True
            elif content == CONTENT_PROTOBUF:
                if SERVER_LOGIC not in target.services:
                    continue
                applicable = True
                if SyncProtobuf(self.m_settings, target.path):
                    changed.add(CONTENT_PROTOBUF)
                    lua_reload = True
            elif content == CONTENT_WEBUI:
                if SERVER_GATEWAY not in target.services:
                    continue
                applicable = True
                if SyncWebui(self.m_settings, target.path):
                    changed.add(CONTENT_WEBUI)

        if not applicable:
            self.m_console.Warn(
                "  [跳过] %s: 所选内容不需要该实例的进程: %s"
                % (target.name, ", ".join(target.services))
            )
            return None

        result = {
            "changed": changed,
            "lua_reload": lua_reload,
            "logic_reload": logic_reload,
        }
        if not changed:
            self.m_console.Line("  [sync] %s 已是最新" % target.name)
            return result

        self.m_console.Success(
            "  [sync] %s: %s" % (target.name, ", ".join(sorted(changed)))
        )
        if CONTENT_WEBUI in changed:
            self.m_console.Line(
                "  [提示] %s 前端 dist 已同步, 刷新浏览器后生效" % target.name
            )
        return result

    def ReloadTarget(self, target, result):
        """按变化内容发送 GM 重载指令

        返回 True 表示指令执行成功, False 表示失败, None 表示无需发送.
        """
        commands = []
        if result["lua_reload"]:
            commands.append(GM_RELOAD_LUA)
        if result["logic_reload"]:
            commands.append(GM_RELOAD_CONFIG)
        if not commands:
            return None

        if SERVER_GATEWAY not in target.services:
            self.m_console.Warn(
                "  [待处理] %s: 没有网关进程, 无法发送 GM 指令, 请重启后生效" % target.name
            )
            return False

        port = ReadInstanceValue(
            self.m_settings, target.path, SERVER_GATEWAY, "ListenPort"
        )
        if not isinstance(port, int) or port <= 0:
            self.m_console.Warn(
                "  [待处理] %s: 实例配置里没有 gatewayserver.ListenPort" % target.name
            )
            return False

        try:
            client = self.Client()
            responses = client.SendCommands("127.0.0.1", port, commands)
        except ModuleError as error:
            self.m_console.Warn(
                "  [待处理] %s: GM 重载失败(服务器可能未启动): %s" % (target.name, error)
            )
            return False

        failed = []
        for command, response in zip(commands, responses):
            ret = getattr(response, "ret", -1) if response is not None else -1
            if ret != 0:
                failed.append("%s(ret=%s)" % (command, ret))
        if failed:
            self.m_console.Warn(
                "  [待处理] %s: GM 指令执行失败: %s" % (target.name, ", ".join(failed))
            )
            return False

        self.m_console.Success(
            "  [reload] %s: %s" % (target.name, ", ".join(commands))
        )
        return True

    def Client(self):
        """复用同一个 GM 客户端, 只加载一次协议描述符"""
        if self.m_client is None:
            proto_dir = self.m_settings.Path("protobuf.lua_output_dir", must_exist=True)
            self.m_client = GmClient(proto_dir)
        return self.m_client
