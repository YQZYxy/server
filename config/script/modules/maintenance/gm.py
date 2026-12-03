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
    InstanceChoiceTips,
    LoadTargets,
    ReadInstanceValue,
    SERVER_GATEWAY,
)
from ...core.menu import Module, Option
from ...core.runner import ModuleRunner

# 连接网关使用本机回环地址, 实例监听 0.0.0.0 时也能连上
GATEWAY_HOST = "127.0.0.1"


def GatewayChoiceGroups(context):
    """带网关的服务器多选分组, GM 指令必须经过网关"""
    targets, _root, _blueprint = LoadTargets(context.settings)
    groups = {}
    order = []
    for target in targets:
        if SERVER_GATEWAY not in target.services:
            continue
        title = "分区%d" % target.node.zone_id
        if title not in groups:
            groups[title] = []
            order.append(title)
        groups[title].append((target.name, target.name))
    return [(title, groups[title]) for title in order]


class GmModule(Module):
    """发送 GM 指令"""

    ID = "gm"
    TITLE = "GM 指令"
    DESCRIPTION = "通过实例网关发送 GM 指令并打印结果"

    OPTIONS = (
        Option("instances", "目标服务器", "multi_choice",
               default_from="gm.instances",
               groups=GatewayChoiceGroups,
               item_tips=InstanceChoiceTips,
               required=True,
               layout="list",
               help_text="只列带网关进程的实例, 可多选"),
        Option("command", "GM 指令", "string",
               default_from="gm.command", required=True,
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

        targets = self.PickTargets()
        proto_dir = self.m_settings.Path("protobuf.lua_output_dir", must_exist=True)
        client = GmClient(proto_dir)
        failures = []

        for target in targets:
            port = ReadInstanceValue(
                self.m_settings, target.path, SERVER_GATEWAY, "ListenPort"
            )
            if not isinstance(port, int) or port <= 0:
                failures.append((target.name, "实例配置里没有 gatewayserver.ListenPort"))
                self.m_console.Error(
                    "  [FAIL] %s: 实例配置里没有 gatewayserver.ListenPort" % target.name
                )
                continue

            self.m_console.Step("发送 GM: %s" % target.name)
            self.m_console.Line("  网关: %s:%d" % (GATEWAY_HOST, port))
            self.m_console.Line("  指令: %s" % command)

            try:
                responses = client.SendCommands(GATEWAY_HOST, port, [command])
            except Exception as error:
                failures.append((target.name, str(error)))
                self.m_console.Error("  [FAIL] %s: %s" % (target.name, error))
                continue

            response = responses[0] if responses else None
            ret = getattr(response, "ret", -1) if response is not None else -1
            message = ""
            if response is not None:
                message = str(getattr(response, "msg", "") or getattr(response, "message", ""))
            if ret != 0:
                failures.append((target.name, "ret=%s %s" % (ret, message)))
                self.m_console.Error(
                    "  [FAIL] %s: ret=%s%s"
                    % (target.name, ret, (" " + message) if message else "")
                )
                continue
            self.m_console.Success(
                "  [OK] %s: ret=%s%s"
                % (target.name, ret, (" " + message) if message else "")
            )

        if failures:
            raise ModuleError(
                "GM 指令执行失败 %d/%d:\n%s"
                % (
                    len(failures),
                    len(targets),
                    "\n".join("  %s: %s" % item for item in failures),
                )
            )
        return 0

    def PickTargets(self):
        """按勾选挑选带网关的实例"""
        names = [
            str(name).strip()
            for name in (self.m_options["instances"] or [])
            if str(name).strip()
        ]
        if not names:
            raise ModuleError("请选择目标服务器")

        targets, _root, _blueprint = LoadTargets(self.m_settings)
        candidates = [item for item in targets if SERVER_GATEWAY in item.services]
        if not candidates:
            raise ModuleError("实例清单里没有带网关进程的实例")

        by_name = {item.name: item for item in candidates}
        selected = []
        unknown = []
        for name in names:
            target = by_name.get(name)
            if target is None:
                unknown.append(name)
            else:
                selected.append(target)
        if unknown:
            raise ModuleError(
                "以下实例没有网关进程, 无法发送 GM 指令: %s" % ", ".join(unknown)
            )
        return selected
