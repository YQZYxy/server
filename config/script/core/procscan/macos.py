#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""macOS: ps 提供 argv0, libproc 提供可执行文件路径.

macOS 没有 /proc, 但启动服务时 argv0 已经是 "实例目录/服务名",
所以补上可执行文件路径就足以定位进程.
"""

import ctypes

from .constants import MACOS_LIBPROC, MACOS_MAX_PATH
from .posix import PsProcesses

_MACOS_LIBPROC = None


def _Libproc():
    """惰性加载 libproc, 只用 proc_pidpath"""
    global _MACOS_LIBPROC
    if _MACOS_LIBPROC is not None:
        return _MACOS_LIBPROC
    try:
        library = ctypes.CDLL(MACOS_LIBPROC)
        library.proc_pidpath.argtypes = [ctypes.c_int, ctypes.c_void_p, ctypes.c_uint32]
        library.proc_pidpath.restype = ctypes.c_int
    except (OSError, AttributeError):
        library = None
    _MACOS_LIBPROC = library
    return library


def MacosExePath(pid):
    """可执行文件全路径, 取不到返回空串"""
    library = _Libproc()
    if not library:
        return ""
    buffer = ctypes.create_string_buffer(MACOS_MAX_PATH)
    if library.proc_pidpath(pid, buffer, MACOS_MAX_PATH) <= 0:
        return ""
    return buffer.value.decode("utf-8", "replace")


def MacosProcesses():
    """枚举 macOS 进程"""
    return PsProcesses(MacosExePath)
