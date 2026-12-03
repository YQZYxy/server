#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""实例运行状态模块.

汇总每个实例各进程的 pid / 存活 / 监听端口 / 日志大小:
    pid 取自实例 runlog/<服务>.pid
    端口取自实例清单
    probe 开启时用 TCP 连接确认端口真的在监听
"""

import os
import socket

from ...core.instances import LoadTargets
from ...core.menu import Module, Option
from ...core.options import InstanceOption
from ...core.platform_utils import FormatSize
from ...core.process import IsPidAlive, ReadPidFile
from ...core.runner import ModuleRunner

# 服务名 -> 分区清单里的端口键
SERVICE_PORT_KEYS = {
    "gatewayserver": "gateway",
    "logicserver": "logic",
    "dbserver": "db",
    # 中心服只监听插件 RPC 端口
    "globalserver": "rpc",
}

# 端口探测超时(秒)
PROBE_TIMEOUT = 0.3


def ProbePort(host, port):
    """TCP 探测端口是否可连接"""
    try:
        with socket.create_connection((host, int(port)), timeout=PROBE_TIMEOUT):
            return True
    except (OSError, ValueError):
        return False


def DirSize(path):
    """目录下所有文件的总字节数"""
    total = 0
    for root, _dirs, files in os.walk(path):
        for name in files:
            try:
                total += os.path.getsize(os.path.join(root, name))
            except OSError:
                continue
    return total


class StatusModule(Module):
    """查看实例运行状态"""

    ID = "status"
    TITLE = "运行状态"
    DESCRIPTION = "汇总实例的 pid, 存活状态, 监听端口与日志大小"

    OPTIONS = (
        InstanceOption("查看实例 (不选=全部)", "status.instances"),
        Option("probe", "探测端口", "bool",
               default_from="status.probe", default=True,
               help_text="用 TCP 连接确认端口真的在监听, 关掉更快"),
    )

    def Run(self, context, options):
        return StatusRunner(context, options).Run()


class StatusRunner(ModuleRunner):
    """状态汇总流程"""

    def Run(self):
        targets, _root, _blueprint = LoadTargets(self.m_settings)
        selected = self.SelectTargets(targets)

        self.m_console.Line(
            "  %-10s %-14s %-8s %-8s %-8s %-10s %s"
            % ("实例", "服务", "PID", "状态", "端口", "监听", "日志")
        )
        running = 0
        stopped = 0
        for target in selected:
            for service in target.services:
                line_running = self.PrintService(target, service)
                if line_running:
                    running += 1
                else:
                    stopped += 1

        self.m_console.Line()
        self.m_console.Success(
            "  实例 %d 个, 进程运行 %d 个, 未运行 %d 个"
            % (len(selected), running, stopped)
        )
        return 0

    def SelectTargets(self, targets):
        """按勾选过滤实例, 未勾选时返回全部"""
        names = [
            str(name).strip()
            for name in (self.m_options.get("instances") or [])
            if str(name).strip()
        ]
        if not names:
            return targets
        selected_names = set(names)
        selected = [target for target in targets if target.name in selected_names]
        known = {target.name for target in targets}
        unknown = [name for name in names if name not in known]
        if unknown:
            self.m_console.Warn("  警告: 忽略不存在的实例: %s" % ", ".join(unknown))
        return selected

    def PrintService(self, target, service):
        """打印一个进程的状态行, 返回是否在运行"""
        runlog_dir = os.path.join(target.path, "runlog")
        pid = ReadPidFile(runlog_dir, service)
        alive = bool(pid) and IsPidAlive(pid)

        port = target.node.Port(SERVICE_PORT_KEYS.get(service, ""))
        port_text = str(port) if isinstance(port, int) and port > 0 else "-"
        if not alive:
            listen_text = "-"
        elif not self.m_options["probe"] or not isinstance(port, int):
            listen_text = "未探测"
        else:
            listen_text = "在监听" if ProbePort("127.0.0.1", port) else "未监听"

        log_size = DirSize(os.path.join(target.path, "log", service))
        if pid:
            state = "运行" if alive else "已退出"
            pid_text = str(pid)
        else:
            state = "未启动"
            pid_text = "-"

        self.m_console.Line(
            "  %-10s %-14s %-8s %-8s %-8s %-10s %s"
            % (
                target.name,
                service,
                pid_text,
                state,
                port_text,
                listen_text,
                FormatSize(log_size),
            )
        )
        return alive
