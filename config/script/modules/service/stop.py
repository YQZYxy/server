#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""停止服务.

两类 pid 来源:
    1. 部署目录实例 runlog 下的 pid 文件(正常情况)
    2. 按实例目录扫描进程表(pid 文件随部署目录被删时的兜底)
"""

import os

from ...core.errors import ScriptError
from ...core.instances import (
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    SERVER_WEBUI,
    LoadStopTargets,
)
from ...core.platform_utils import IS_WINDOWS, RunHidden
from ...core.procscan import (
    PROC_STATE_MISMATCH,
    FindProcessesByService,
    IndexProcessesByPid,
    ScanProcesses,
    ServiceProcessState,
)
from ...core.process import IsPidAlive, ManagedProcess, ReadPidFile, RemovePidFile
from .constants import STOP_WAIT_TIMEOUT, WaitPidExit
from .targets import FilterTargets, WebuiRunlogDir

# 停止时依次处理的实例内服务
SERVICE_STOP_ORDER = (SERVER_GATEWAY, SERVER_LOGIC, SERVER_GLOBAL, SERVER_DB)


def IsStaleServicePid(process_index, pid, instance_path, service_name):
    """pid 文件里的进程号是否已经指向别的程序

    只有明确判定不匹配时才丢弃; 探测不到进程信息时按旧行为继续停止.
    """
    process = process_index.get(pid)
    if process is None:
        return False
    return ServiceProcessState(process, instance_path, service_name) == PROC_STATE_MISMATCH


def CollectStopEntries(targets, stop_webui, root_dir, process_index):
    """收集 pid 文件里的进程: (显示名, pid, 工作目录, pid目录, pid文件名)

    process_index 用来识别已经指向别的程序的陈旧 pid 文件, 为空时不做校验.
    前端 Vite 只在 Windows 上开, 保持按 pid 文件停止.
    """
    entries = []

    # 前端 Vite 的 pid 跟网关实例放在一起
    if stop_webui:
        webui_runlog = WebuiRunlogDir(targets)
        webui_pid = ReadPidFile(webui_runlog, SERVER_WEBUI) if webui_runlog else None
        if webui_pid is not None:
            entries.append((SERVER_WEBUI, webui_pid, root_dir, webui_runlog, SERVER_WEBUI))

    for target in targets:
        runlog_dir = os.path.join(target.path, "runlog")
        for service in SERVICE_STOP_ORDER:
            pid = ReadPidFile(runlog_dir, service)
            if pid is None:
                continue
            if IsStaleServicePid(process_index, pid, target.path, service):
                # 进程号已被系统复用, 清掉记录避免误杀无关进程
                RemovePidFile(runlog_dir, service)
                continue
            entries.append(("%s/%s" % (target.name, service), pid, target.path, runlog_dir, service))
    return entries


def CollectScannedEntries(targets, processes, known_pids):
    """按实例目录扫描进程表, 补充 pid 文件已经丢失的进程

    部署目录被删除后 pid 文件不复存在, 但进程的 argv0(POSIX)与工作目录
    (Windows)仍然指向实例目录, 所以只凭分区清单就能把旧进程找回来.
    known_pids 里已有的进程不重复收集.
    """
    entries = []
    for target in targets:
        runlog_dir = os.path.join(target.path, "runlog")
        for service in SERVICE_STOP_ORDER:
            for process in FindProcessesByService(processes, target.path, service):
                if process.pid in known_pids or not IsPidAlive(process.pid):
                    continue
                known_pids.add(process.pid)
                entries.append(
                    (
                        "%s/%s" % (target.name, service),
                        process.pid,
                        target.path,
                        runlog_dir,
                        service,
                    )
                )
    return entries


def StopPid(context, name, pid, working_dir):
    """停止单个 pid, 返回进程是否已退出"""
    console = context.console
    if not IsPidAlive(pid):
        return True

    console.Line("停止 %s (PID: %d)" % (name, pid))
    if IS_WINDOWS:
        # Windows 直接结束进程树, 避免服务端不响应控制台事件时长时间等待
        try:
            # RunHidden 保证 GUI 无控制台时不会为每个 taskkill 闪一个窗口
            RunHidden(["taskkill", "/F", "/T", "/PID", str(pid)])
        except OSError:
            pass
        # taskkill 返回时监听端口可能还没释放, 必须等进程真正退出再继续
        return WaitPidExit(pid, STOP_WAIT_TIMEOUT)

    timeout = float(context.settings.Require("service.stop_timeout"))
    managed = ManagedProcess(
        name, None, working_dir, "", reuse_pid=pid, console=console
    )
    return managed.Stop(timeout)


def StopServices(context, instance_names=None, stop_webui=None):
    """停止勾选的实例服务并清理 pid 文件.

    instance_names 为 None 时表示全部实例; stop_webui 默认只在停止全部时关闭 Vite.
    pid 文件缺失时按实例目录扫描进程表, 保证部署目录被删后旧进程仍能停止.
    """
    settings = context.settings
    console = context.console

    try:
        targets, root_dir, _blueprint = LoadStopTargets(settings)
    except ScriptError as error:
        console.Error("[service] 无法读取实例清单, 定位不到服务进程: %s" % error)
        return 1

    if instance_names is None:
        selected = targets
    else:
        selected = FilterTargets(context, targets, instance_names)

    if stop_webui is None:
        stop_webui = instance_names is None

    # 一次扫描同时用于校验 pid 文件与补齐缺失的 pid
    processes = ScanProcesses()
    process_index = IndexProcessesByPid(processes)

    entries = CollectStopEntries(selected, stop_webui, root_dir, process_index)
    known_pids = {entry[1] for entry in entries}
    entries.extend(CollectScannedEntries(selected, processes, known_pids))

    if not entries:
        console.Success("[service] 没有需要停止的服务进程")
        return 0

    stopped = 0
    failed = []

    if IS_WINDOWS:
        for display_name, pid, working_dir, runlog_dir, pid_name in entries:
            if StopPid(context, display_name, pid, working_dir):
                stopped += 1
                RemovePidFile(runlog_dir, pid_name)
            elif IsPidAlive(pid):
                failed.append(display_name)
    else:
        # POSIX: 先给全部进程发 SIGTERM, 再逐个等待, 避免串行等待叠加
        timeout = float(settings.Require("service.stop_timeout"))
        pending = []
        for display_name, pid, working_dir, runlog_dir, pid_name in entries:
            if not IsPidAlive(pid):
                RemovePidFile(runlog_dir, pid_name)
                continue
            managed = ManagedProcess(
                display_name, None, working_dir, "", reuse_pid=pid, console=console
            )
            managed.BeginStop()
            pending.append((managed, display_name, pid, runlog_dir, pid_name))

        for managed, display_name, pid, runlog_dir, pid_name in pending:
            if managed.Stop(timeout, send_signal=False):
                stopped += 1
                RemovePidFile(runlog_dir, pid_name)
            else:
                failed.append(display_name)

    if failed:
        console.Warn(
            "[service] 警告: %s 仍未退出, pid 文件已保留, 可重试停止" % ", ".join(failed)
        )
    console.Success("[service] 已停止 %d 个服务进程" % stopped)
    # 有进程没停下来时告诉调用方, 重启流程不该继续抢端口
    return 1 if failed else 0
