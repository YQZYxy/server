#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""停止服务.

两类 pid 来源:
    1. 工作目录实例 runlog 下的 pid 文件(正常情况)
    2. 按实例目录扫描进程表(pid 文件随工作目录被删时的兜底)
"""

import os
import time

from ...core.errors import ScriptError
from ...core.instances import (
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    SERVER_WEBUI,
    LoadStopTargets,
    SelectTargets,
)
from ...core.platform_utils import IS_WINDOWS, RunHidden
from ...core.procscan import (
    PROC_STATE_MISMATCH,
    FindProcessesByService,
    IndexProcessesByPid,
    ScanProcesses,
    ServiceProcessState,
)
from ...core.process import (
    IsPidAlive,
    ManagedProcess,
    ReadPidFile,
    RemovePidFile,
    RequestGracefulStop,
)
from ...core.topology import ROLE_BIG_CROSS, ROLE_ZONE_CROSS
from .constants import STOP_WAIT_TIMEOUT, WaitPidExit
from .targets import WebuiRunlogDir

# 停止时依次处理的实例内服务
SERVICE_STOP_ORDER = (SERVER_GATEWAY, SERVER_LOGIC, SERVER_GLOBAL, SERVER_DB)


def StopPhase(service, role):
    """停服批次, 数字小的先停

    顺序有依赖关系, 不能随便调:
        0 入口(网关/前端): 先切断新连接
        1 跨服节点: 停机时会把托管角色结算回各自的归属服, 归属服必须还活着
        2 归属服与中心: 最后把本节点角色落库; 此时已经收到的结算数据一并落地
        3 数据服: 必须等所有逻辑服写完库再退出
    """
    if service in (SERVER_WEBUI, SERVER_GATEWAY):
        return 0
    if service == SERVER_DB:
        return 3
    if role in (ROLE_ZONE_CROSS, ROLE_BIG_CROSS):
        return 1
    return 2


def GroupByStopPhase(entries):
    """按停服批次分组, 组内保持收集顺序"""
    phases = {}
    for entry in entries:
        phases.setdefault(StopPhase(entry[4], entry[5]), []).append(entry)
    return [phases[key] for key in sorted(phases)]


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
            entries.append((SERVER_WEBUI, webui_pid, root_dir, webui_runlog, SERVER_WEBUI, ""))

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
            entries.append(("%s/%s" % (target.name, service), pid, target.path, runlog_dir,
                            service, target.role))
    return entries


def CollectScannedEntries(targets, processes, known_pids):
    """按实例目录扫描进程表, 补充 pid 文件已经丢失的进程

    工作目录被删除后 pid 文件不复存在, 但进程的 argv0(POSIX)与工作目录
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
                        target.role,
                    )
                )
    return entries


def StopPid(context, name, pid, working_dir, graceful=True):
    """停止单个 pid, 返回进程是否已退出

    Windows 先发优雅停止请求(命名事件), 进程完成结算与落库后自行退出;
    超时或进程不支持(旧版本/前端 Vite)才强制结束.
    """
    console = context.console
    if not IsPidAlive(pid):
        return True

    console.Line("停止 %s (PID: %d)" % (name, pid))
    if IS_WINDOWS:
        timeout = float(context.settings.Require("service.stop_timeout"))
        if graceful and RequestGracefulStop(pid):
            console.Line("  已发送优雅停止请求, 等待进程完成结算与落库(最多 %.0f 秒) ..." % timeout)
            if WaitPidExit(pid, timeout):
                return True
            console.Warn("  警告: %s 未在 %.0f 秒内完成优雅停服, 强制结束" % (name, timeout))
        elif graceful:
            console.Warn("  警告: %s 未响应优雅停止(进程可能还没就绪), 直接结束" % name)
        # 强制结束: RunHidden 保证 GUI 无控制台时不会为每个 taskkill 闪一个窗口
        try:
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


def StopWindowsEntries(context, entries):
    """Windows 优雅停服: 按批次先发请求再统一等待

    批次顺序见 StopPhase: 入口 -> 跨服 -> 归属服/中心 -> 数据服.
    同一批内先并行发请求再逐个等待, 避免串行等待把停服时间拖长.
    """
    console = context.console
    timeout = float(context.settings.Require("service.stop_timeout"))
    failed = []

    for phase_entries in GroupByStopPhase(entries):
        for display_name, pid, working_dir, _runlog_dir, pid_name, _role in phase_entries:
            if not IsPidAlive(pid):
                continue
            if pid_name == SERVER_WEBUI:
                # 前端 Vite 是 node 进程 没有停服通道 直接结束
                StopPid(context, display_name, pid, working_dir, graceful=False)
                continue
            console.Line("停止 %s (PID: %d)" % (display_name, pid))
            if RequestGracefulStop(pid):
                console.Line("  已发送优雅停止请求, 等待结算与落库(最多 %.0f 秒) ..." % timeout)
            else:
                console.Warn("  警告: %s 未响应优雅停止(旧版本或未就绪), 直接结束" % display_name)
                StopPid(context, display_name, pid, working_dir, graceful=False)

        # 同一批共用一次等待预算 避免逐个进程叠加超时
        deadline = time.time() + timeout
        for display_name, pid, _working_dir, _runlog_dir, _pid_name, _role in phase_entries:
            if not IsPidAlive(pid):
                continue
            remain = max(0.0, deadline - time.time())
            if WaitPidExit(pid, remain):
                continue
            console.Warn("  警告: %s 未在 %.0f 秒内完成优雅停服, 强制结束" % (display_name, timeout))
            try:
                RunHidden(["taskkill", "/F", "/T", "/PID", str(pid)])
            except OSError:
                pass
            if not WaitPidExit(pid, STOP_WAIT_TIMEOUT) and IsPidAlive(pid):
                failed.append(display_name)

    return failed


def StopPosixEntries(context, entries):
    """POSIX 优雅停服: 同样按批次发 SIGTERM, 超时再 SIGKILL"""
    console = context.console
    timeout = float(context.settings.Require("service.stop_timeout"))
    failed = []

    for phase_entries in GroupByStopPhase(entries):
        pending = []
        for display_name, pid, working_dir, _runlog_dir, pid_name, _role in phase_entries:
            if not IsPidAlive(pid):
                continue
            managed = ManagedProcess(
                display_name, None, working_dir, "", reuse_pid=pid, console=console
            )
            if not managed.BeginStop():
                continue
            pending.append((managed, display_name))

        # 同一批并行走退出流程, 再逐个等待结果(超时由 Stop 内部强杀)
        for managed, display_name in pending:
            if not managed.Stop(timeout, send_signal=False):
                console.Warn("  警告: %s 未能停止" % display_name)
                failed.append(display_name)

    return failed


def StopServices(context, instance_names=None, stop_webui=None):
    """停止勾选的实例服务并清理 pid 文件.

    instance_names 为 None 时表示全部实例; stop_webui 默认只在停止全部时关闭 Vite.
    pid 文件缺失时按实例目录扫描进程表, 保证工作目录被删后旧进程仍能停止.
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
        selected = SelectTargets(context, targets, instance_names)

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

    if IS_WINDOWS:
        failed = StopWindowsEntries(context, entries)
    else:
        failed = StopPosixEntries(context, entries)

    # 统一回收 pid 文件并统计真正停下的进程
    stopped = 0
    for display_name, pid, _working_dir, runlog_dir, pid_name, _role in entries:
        if IsPidAlive(pid):
            if display_name not in failed:
                failed.append(display_name)
            continue
        RemovePidFile(runlog_dir, pid_name)
        stopped += 1

    if failed:
        console.Warn(
            "[service] 警告: %s 仍未退出, pid 文件已保留, 可重试停止" % ", ".join(failed)
        )
    console.Success("[service] 已停止 %d 个服务进程" % stopped)
    # 有进程没停下来时告诉调用方, 重启流程不该继续抢端口
    return 1 if failed else 0
