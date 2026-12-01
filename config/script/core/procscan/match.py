#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""按实例目录判断进程归属.

服务的可执行文件名就是服务名, 实例靠目录区分. 三态结果让调用方区分
"确认不是" 与 "探测不到": 只有确认不是时才放弃, 探测失败按旧行为处理.
"""

import os

from ..platform_utils import IS_WINDOWS
from .constants import (
    EXE_NAME_SUFFIX,
    PROC_STATE_MATCH,
    PROC_STATE_MISMATCH,
    PROC_STATE_UNKNOWN,
)


def _NormalizeDir(path):
    """规范化目录用于比较: Windows 不区分大小写, 去掉多余分隔符"""
    if not path:
        return ""
    return os.path.normcase(os.path.normpath(path))


def _SameDir(left, right):
    return bool(left) and bool(right) and _NormalizeDir(left) == _NormalizeDir(right)


def _MatchesServiceName(exe_name, service_name):
    """可执行文件名是否就是该服务: 忽略大小写与 .exe 后缀"""
    name = (exe_name or "").lower()
    if not name:
        return False
    if name.endswith(EXE_NAME_SUFFIX):
        name = name[: -len(EXE_NAME_SUFFIX)]
    return name == service_name.lower()


def ServiceProcessState(process, instance_path, service_name):
    """进程是否属于指定实例的指定服务

    先确认可执行文件名, 再确认目录: Windows 的可执行文件是工作目录下共用的一份,
    只能靠工作目录区分实例; POSIX 的 argv0 本身就是 "实例目录/服务名".
    """
    exe_name = process.ExecutableName()
    if not exe_name:
        return PROC_STATE_UNKNOWN
    if not _MatchesServiceName(exe_name, service_name):
        return PROC_STATE_MISMATCH

    if IS_WINDOWS:
        if not process.work_dir:
            return PROC_STATE_UNKNOWN
        if _SameDir(process.work_dir, instance_path):
            return PROC_STATE_MATCH
        return PROC_STATE_MISMATCH

    argv0_dir, argv0_name = os.path.split(process.Argv0())
    if argv0_dir and _MatchesServiceName(argv0_name, service_name):
        if _SameDir(argv0_dir, instance_path):
            return PROC_STATE_MATCH
        return PROC_STATE_MISMATCH
    if process.work_dir:
        if _SameDir(process.work_dir, instance_path):
            return PROC_STATE_MATCH
        return PROC_STATE_MISMATCH
    return PROC_STATE_UNKNOWN


def FindProcessesByService(processes, instance_path, service_name):
    """挑出属于指定实例的指定服务进程"""
    return [
        process
        for process in processes
        if ServiceProcessState(process, instance_path, service_name) == PROC_STATE_MATCH
    ]


def IndexProcessesByPid(processes):
    """pid 到进程信息的映射, 便于逐个校验 pid 文件"""
    return {process.pid: process for process in processes}
