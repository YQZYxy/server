#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""按实例目录扫描服务进程.

pid 文件与部署目录同生共死, 部署目录被误删时 pid 也一起消失. 但进程自身带着
定位信息: POSIX 下启动时把 argv0 设成 "实例目录/服务名"(见 service/launch.py),
Windows 下进程的工作目录就是实例目录. 因此停服可以只按分区清单拼出目录,
再扫系统进程表找出仍在运行的旧进程, 不必额外维护登记文件.

各平台取到的定位信息:
    Linux   /proc/<pid> 下的 cmdline, cwd 与 exe
    Windows QueryFullProcessImageName 的可执行文件与 PEB 里的工作目录
    macOS   ps 里的 argv0 与 libproc 的可执行文件路径
    其它    ps 里的 argv0

匹配结果分三态: 命中 / 不命中 / 未知. 未知表示探测不到进程信息(权限不足等),
由调用方沿用旧行为, 不因为探测失败而放弃停止.
"""

from ..platform_utils import IS_LINUX, IS_MACOS, IS_WINDOWS
from .constants import PROC_STATE_MATCH, PROC_STATE_MISMATCH, PROC_STATE_UNKNOWN
from .linux import LinuxProcesses
from .macos import MacosProcesses
from .match import (
    FindProcessesByService,
    IndexProcessesByPid,
    ServiceProcessState,
)
from .model import ProcessInfo
from .posix import PsProcesses
from .windows import WindowsProcesses

__all__ = [
    "PROC_STATE_MATCH",
    "PROC_STATE_MISMATCH",
    "PROC_STATE_UNKNOWN",
    "ProcessInfo",
    "ScanProcesses",
    "ServiceProcessState",
    "FindProcessesByService",
    "IndexProcessesByPid",
]


def ScanProcesses():
    """枚举系统进程, 返回 ProcessInfo 列表

    探测失败或平台不支持时返回空列表, 调用方据此退回 pid 文件.
    """
    try:
        if IS_WINDOWS:
            return WindowsProcesses()
        if IS_LINUX:
            return LinuxProcesses()
        if IS_MACOS:
            return MacosProcesses()
        return PsProcesses()
    except (AttributeError, OSError, TypeError, ValueError):
        return []
