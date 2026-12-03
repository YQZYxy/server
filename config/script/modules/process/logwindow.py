#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""独立日志窗口与日志跟随目标解析."""

import os
import subprocess
import time

from ...core.errors import ModuleError, ScriptError
from ...core.instances import (
    PickFollowTarget,
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    LoadTargets,
    ServiceNameItems,
)
from ...core.platform_utils import (
    CREATE_NEW_CONSOLE,
    EntryCommand,
    RunHidden,
    WINDOW_TITLE_ENV,
    LOG_WINDOW_ENV,
)
from ...core.process import IsPidAlive, ReadPidFile, RemovePidFile, WritePidFile
from .constants import (
    LOG_FOLLOW_PID_SUFFIX,
    LOG_PID_SUFFIX_ENV,
    LOG_WINDOW_READY_SUFFIX,
    LOG_WINDOW_READY_TIMEOUT,
    LOG_WINDOW_PID_SUFFIX,
    ParseInstanceNames,
)


def LogServiceItems(context):
    """日志服务下拉: 实例清单里出现过的服务, 清单不可用时用配置值兜底"""
    try:
        items = ServiceNameItems(context)
    except ScriptError:
        items = []
    current = str(context.settings.Require("service.default_log_service") or "").strip()
    if current and current not in [value for _label, value in items]:
        items.insert(0, (current, current))
    return items


# 日志窗口可选服务的固定顺序与显示名: 中心 -> 数据 -> 逻辑 -> 网关
LOG_WINDOW_SERVICE_TITLES = (
    (SERVER_GLOBAL, "中心服 globalserver"),
    (SERVER_DB, "数据服 dbserver"),
    (SERVER_LOGIC, "逻辑服 logicserver"),
    (SERVER_GATEWAY, "网关 gatewayserver"),
)


def LogWindowServiceItems(context):
    """日志窗口可勾选的服务: 只列出实例清单里实际存在的服务"""
    try:
        available = {value for _label, value in ServiceNameItems(context)}
    except ScriptError:
        available = set()
    if not available:
        return list(LOG_WINDOW_SERVICE_TITLES)
    return [
        (title, name)
        for name, title in LOG_WINDOW_SERVICE_TITLES
        if name in available
    ]


def LogPatternItems(context):
    """日志过滤下拉: 常用正则, 也允许直接输入其它正则"""
    return [
        ("全部", ""),
        ("只看错误", "error|错误"),
        ("错误与警告", "error|warn|错误|警告"),
        ("掉线/断连", "disconnect|timeout|超时"),
    ]


def ClosePreviousLogWindow(runlog_dir, service, suffix=LOG_WINDOW_PID_SUFFIX):
    """结束上一轮留下的同一实例日志窗口

    日志窗口的 pid 记在 <服务><suffix> 里; 每次启动服务器都会重新开窗口,
    不清理的话旧窗口会一直累积.
    """
    name = service + suffix
    pid = ReadPidFile(runlog_dir, name)
    if pid is not None:
        if IsPidAlive(pid) and pid != os.getpid():
            # Windows 下直接结束进程树, 避免日志窗口残留
            RunHidden(["taskkill", "/F", "/T", "/PID", str(pid)])
        RemovePidFile(runlog_dir, name)
    if suffix == LOG_WINDOW_PID_SUFFIX:
        # 上一轮的就绪标记同样作废, 否则会被当成新窗口已就绪
        RemovePidFile(runlog_dir, service + LOG_WINDOW_READY_SUFFIX)


def WaitLogWindowReady(runlog_dir, service, popen=None, timeout=LOG_WINDOW_READY_TIMEOUT):
    """等待日志窗口完成首屏定位

    窗口必须先起来再拉服务器, 才能收到完整的启动日志. 窗口第一次轮询时
    就确定了读取位置, 然后写下就绪标记, 这里等它出现即可.
    popen 用来提前发现窗口已经异常退出, 不用干等到超时.
    """
    name = service + LOG_WINDOW_READY_SUFFIX
    deadline = time.time() + timeout
    while time.time() < deadline:
        pid = ReadPidFile(runlog_dir, name)
        if pid is not None and IsPidAlive(pid):
            return True
        if popen is not None and popen.poll() is not None:
            return False
        time.sleep(0.05)
    return False


def ResolveLogTarget(settings, instance_name, service):
    """定位要跟随日志的实例

    指定实例时按名字找; 未指定时取第一个运行该服务的实例.
    """
    targets, _root, _blueprint = LoadTargets(settings)
    instance_name = str(instance_name or "").strip()

    if instance_name:
        for item in targets:
            if item.name == instance_name:
                if service not in item.services:
                    raise ModuleError("实例 %s 没有启动 %s" % (item.name, service))
                return item
        raise ModuleError("找不到实例: %s" % instance_name)

    for item in targets:
        if service in item.services:
            return item
    target, _service = PickFollowTarget(targets)
    if target is None:
        target = targets[0]
    raise ModuleError("没有实例运行 %s, 请先启动服务器" % service)


def OpenFollowWindow(context, target, service, options, console):
    """为单个实例打开独立控制台窗口跟随日志"""
    runlog_dir = os.path.join(target.path, "runlog")
    os.makedirs(runlog_dir, exist_ok=True)
    # 同一实例同一服务只保留一个跟随窗口
    ClosePreviousLogWindow(runlog_dir, service, LOG_FOLLOW_PID_SUFFIX)

    title = "%s %s" % (target.name, service)
    env = os.environ.copy()
    # 子进程一启动就设置标题, 避免先显示默认的 cmd.exe
    env[WINDOW_TITLE_ENV] = title
    env[LOG_PID_SUFFIX_ENV] = LOG_FOLLOW_PID_SUFFIX
    env[LOG_WINDOW_ENV] = "1"

    child_options = dict(options)
    child_options["instances"] = target.name
    command = EntryCommand(context.entry_script, "logs", child_options)
    try:
        popen = subprocess.Popen(
            command,
            cwd=context.project_root,
            env=env,
            creationflags=CREATE_NEW_CONSOLE,
        )
    except OSError as error:
        console.Error("[logs] 打开 %s 日志窗口失败: %s" % (title, error))
        return False

    WritePidFile(runlog_dir, service + LOG_FOLLOW_PID_SUFFIX, popen.pid)
    return True


def OpenFollowWindows(context, options, console):
    """按勾选的服务器逐个打开日志窗口, 本进程只负责启动, 立即返回"""
    service = str(options.get("service") or "").strip()
    names = ParseInstanceNames(options.get("instances"))
    if not names:
        raise ModuleError("请至少选择一个服务器")

    targets, _root, _blueprint = LoadTargets(context.settings)
    selected = [target for target in targets if target.name in set(names)]

    opened = 0
    skipped = []
    for target in selected:
        if service not in target.services:
            skipped.append(target.name)
            continue
        if OpenFollowWindow(context, target, service, options, console):
            opened += 1
            console.Line("  [logs] %s %s -> 独立窗口" % (target.name, service))

    if skipped:
        console.Warn("  [logs] 跳过未运行 %s 的实例: %s" % (service, ", ".join(skipped)))
    if not opened:
        raise ModuleError("没有可跟随的实例, 请确认勾选的服务器运行 %s" % service)

    console.Success(
        "[logs] 已打开 %d 个日志窗口, 关掉窗口或 Ctrl+C 结束" % opened
    )
    return 0
