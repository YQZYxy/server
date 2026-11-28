#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""GM 指令模块.

通过实例网关的 WebSocket 发送 GM 指令:
    连接网关 -> 登录固定 GM 账号 -> 发送指令 -> 打印返回结果
协议与登录流程复用 core.gm_client, 与热更模块保持一致.
"""

from ...core.errors import ModuleError
from ...core.gm_client import GmClient
from ...core.instances import (
    LoadTargets,
    ReadInstanceValue,
    SERVER_GATEWAY,
)
from ...core.menu import Module, Option
from ...core.runner import ModuleRunner

# 连接网关使用本机回环地址, 实例监听 0.0.0.0 时也能连上
GATEWAY_HOST = "127.0.0.1"


def GatewayInstanceItems(context):
    """带网关的实例下拉, GM 指令必须经过网关"""
    targets, _root, _blueprint = LoadTargets(context.settings)
    return [
        (target.name, target.name)
        for target in targets
        if SERVER_GATEWAY in target.services
    ]


class GmModule(Module):
    """发送 GM 指令"""

    ID = "gm"
    TITLE = "GM 指令"
    DESCRIPTION = "通过实例网关发送 GM 指令并打印结果"

    OPTIONS = (
        Option("instance", "目标实例", "choice", items=GatewayInstanceItems,
               help_text="只列带网关进程的实例"),
        Option("command", "GM 指令", "string", required=True,
               help_text="例如 help, reload_config, additem 1001 1"),
    )

    def Run(self, context, options):
        return GmRunner(context, options).Run()


class GmRunner(ModuleRunner):
    """指令发送流程"""

    def Run(self):
        command = str(self.m_options["command"] or "").strip()
        if not command:
            raise ModuleError("GM 指令不能为空")

        instance_name = str(self.m_options["instance"] or "").strip()
        targets, _root, _blueprint = LoadTargets(self.m_settings)
        if not instance_name:
            # 未指定时用第一个带网关的实例, 方便命令行直接发指令
            candidates = [
                item for item in targets
                if SERVER_GATEWAY in item.services
            ]
            if not candidates:
                raise ModuleError("实例清单里没有带网关进程的实例")
            target = candidates[0]
            instance_name = target.name
        else:
            target = next((item for item in targets if item.name == instance_name), None)
            if target is None:
                raise ModuleError("实例清单里找不到实例: %s" % instance_name)
        if SERVER_GATEWAY not in target.services:
            raise ModuleError(
                "实例 %s 没有网关进程, 无法发送 GM 指令" % instance_name
            )

        port = ReadInstanceValue(
            self.m_settings, target.path, SERVER_GATEWAY, "ListenPort"
        )
        if not isinstance(port, int) or port <= 0:
            raise ModuleError(
                "实例配置里没有 gatewayserver.ListenPort: %s" % target.name
            )

        proto_dir = self.m_settings.Path("protobuf.lua_output_dir", must_exist=True)
        self.m_console.Line("  实例: %s" % target.name)
        self.m_console.Line("  网关: %s:%d" % (GATEWAY_HOST, port))
        self.m_console.Line("  指令: %s" % command)

        client = GmClient(proto_dir)
        responses = client.SendCommands(GATEWAY_HOST, port, [command])
        response = responses[0] if responses else None
        ret = getattr(response, "ret", -1) if response is not None else -1
        message = ""
        if response is not None:
            message = str(getattr(response, "msg", "") or getattr(response, "message", ""))

        if ret != 0:
            raise ModuleError(
                "GM 指令执行失败: ret=%s%s" % (ret, (" " + message) if message else "")
            )

        self.m_console.Success(
            "  执行成功: ret=%s%s" % (ret, (" " + message) if message else "")
        )
        return 0
