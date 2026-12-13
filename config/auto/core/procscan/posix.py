#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""POSIX 兜底: 用 ps 拿进程号与命令行.

除 Linux 外的 POSIX(以及 macOS 没有 /proc 的情况)只能拿到 argv0,
但启动服务时 argv0 就是 "实例目录/服务名", 足够判断实例归属.
"""

import subprocess

from .constants import PS_COMMAND
from .model import ProcessInfo


def PsProcesses(exe_path_reader=None):
    """枚举进程; exe_path_reader(pid) 用于额外补可执行文件路径"""
    try:
        result = subprocess.run(
            PS_COMMAND,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=False,
        )
    except OSError:
        return []

    processes = []
    for line in result.stdout.decode("utf-8", "replace").splitlines():
        fields = line.strip().split(None, 1)
        if len(fields) < 2 or not fields[0].isdigit():
            continue
        pid = int(fields[0])
        command_line = fields[1].strip()
        exe_path = exe_path_reader(pid) if exe_path_reader else ""
        processes.append(ProcessInfo(pid, exe_path, command_line, ""))
    return processes
