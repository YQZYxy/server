#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Linux: 直接从 /proc 读命令行, 工作目录与可执行文件."""

import os

from .constants import LINUX_DELETED_SUFFIX
from .model import ProcessInfo


def _ReadLink(base_dir, name):
    """读取 /proc 下的符号链接, 失败返回空串"""
    try:
        return os.readlink(os.path.join(base_dir, name))
    except OSError:
        return ""


def _ReadCommandLine(base_dir):
    """读取 /proc/<pid>/cmdline, 参数之间用空格连接"""
    try:
        with open(os.path.join(base_dir, "cmdline"), "rb") as handle:
            data = handle.read()
    except OSError:
        return ""
    return data.replace(b"\x00", b" ").decode("utf-8", "replace").strip()


def LinuxProcesses():
    """枚举 Linux 进程"""
    try:
        entries = os.listdir("/proc")
    except OSError:
        return []

    processes = []
    for entry in entries:
        if not entry.isdigit():
            continue
        base_dir = os.path.join("/proc", entry)
        command_line = _ReadCommandLine(base_dir)
        if not command_line:
            continue
        exe_path = _ReadLink(base_dir, "exe").replace(LINUX_DELETED_SUFFIX, "")
        work_dir = _ReadLink(base_dir, "cwd").replace(LINUX_DELETED_SUFFIX, "")
        processes.append(ProcessInfo(int(entry), exe_path, command_line, work_dir))
    return processes
