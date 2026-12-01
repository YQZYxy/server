#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Windows: 可执行文件路径 + 进程工作目录.

Windows 没有 argv0 改写, 工作目录下各实例共用同一份可执行文件,
只能靠工作目录区分实例, 因此从 PEB 的 ProcessParameters 里读当前目录.
"""

import ctypes

from .constants import (
    WINDOWS_ENUM_CHUNK,
    WINDOWS_MAX_PATH,
    WINDOWS_PROCESS_BASIC_INFORMATION,
    WINDOWS_PROCESS_QUERY_LIMITED_INFORMATION,
    WINDOWS_PROCESS_VM_READ,
)
from .model import ProcessInfo

# PEB 偏移随指针宽度变化, 32 位 Python 上另有取值
WINDOWS_PEB_PARAMETERS_OFFSET = 0x20 if ctypes.sizeof(ctypes.c_void_p) == 8 else 0x10
WINDOWS_PARAMETERS_CWD_OFFSET = 0x38 if ctypes.sizeof(ctypes.c_void_p) == 8 else 0x24

_WINDOWS_API = None


class _WindowsProcessBasicInformation(ctypes.Structure):
    """PROCESS_BASIC_INFORMATION, 只需要 PEB 基址"""

    _fields_ = [
        ("m_reserved1", ctypes.c_void_p),
        ("m_peb", ctypes.c_void_p),
        ("m_reserved2", ctypes.c_void_p * 2),
        ("m_pid", ctypes.c_void_p),
        ("m_reserved3", ctypes.c_void_p),
    ]


class _WindowsUnicodeString(ctypes.Structure):
    """UNICODE_STRING, 指向目标进程里的字符串"""

    _fields_ = [
        ("m_length", ctypes.c_ushort),
        ("m_max_length", ctypes.c_ushort),
        ("m_buffer", ctypes.c_void_p),
    ]


def _Api():
    """惰性加载 Win32 接口, 只有 Windows 才会走到这里"""
    global _WINDOWS_API
    if _WINDOWS_API is not None:
        return _WINDOWS_API

    kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
    ntdll = ctypes.WinDLL("ntdll")
    psapi = ctypes.WinDLL("psapi", use_last_error=True)

    psapi.EnumProcesses.argtypes = [
        ctypes.POINTER(ctypes.c_ulong),
        ctypes.c_ulong,
        ctypes.POINTER(ctypes.c_ulong),
    ]
    psapi.EnumProcesses.restype = ctypes.c_int
    kernel32.OpenProcess.argtypes = [ctypes.c_ulong, ctypes.c_int, ctypes.c_ulong]
    kernel32.OpenProcess.restype = ctypes.c_void_p
    kernel32.CloseHandle.argtypes = [ctypes.c_void_p]
    kernel32.CloseHandle.restype = ctypes.c_int
    kernel32.ReadProcessMemory.argtypes = [
        ctypes.c_void_p,
        ctypes.c_void_p,
        ctypes.c_void_p,
        ctypes.c_size_t,
        ctypes.POINTER(ctypes.c_size_t),
    ]
    kernel32.ReadProcessMemory.restype = ctypes.c_int
    kernel32.QueryFullProcessImageNameW.argtypes = [
        ctypes.c_void_p,
        ctypes.c_ulong,
        ctypes.c_wchar_p,
        ctypes.POINTER(ctypes.c_ulong),
    ]
    kernel32.QueryFullProcessImageNameW.restype = ctypes.c_int
    ntdll.NtQueryInformationProcess.argtypes = [
        ctypes.c_void_p,
        ctypes.c_ulong,
        ctypes.c_void_p,
        ctypes.c_ulong,
        ctypes.POINTER(ctypes.c_ulong),
    ]
    ntdll.NtQueryInformationProcess.restype = ctypes.c_long

    _WINDOWS_API = {"kernel32": kernel32, "ntdll": ntdll, "psapi": psapi}
    return _WINDOWS_API


def _Pids():
    """枚举全部进程号, 缓冲区不够时自动扩容"""
    api = _Api()
    count = WINDOWS_ENUM_CHUNK
    while True:
        buffer = (ctypes.c_ulong * count)()
        needed = ctypes.c_ulong()
        if not api["psapi"].EnumProcesses(
            buffer, ctypes.sizeof(buffer), ctypes.byref(needed)
        ):
            return []
        got = needed.value // ctypes.sizeof(ctypes.c_ulong)
        if got < count:
            return [buffer[index] for index in range(got)]
        count *= 2


def _ReadMemory(handle, address, size):
    """读取目标进程内存, 失败返回 None"""
    if not address or size <= 0:
        return None
    buffer = ctypes.create_string_buffer(size)
    read = ctypes.c_size_t()
    if not _Api()["kernel32"].ReadProcessMemory(
        handle, ctypes.c_void_p(address), buffer, size, ctypes.byref(read)
    ):
        return None
    return buffer.raw[: read.value] or None


def _ExePath(handle):
    """可执行文件全路径"""
    size = ctypes.c_ulong(WINDOWS_MAX_PATH)
    buffer = ctypes.create_unicode_buffer(WINDOWS_MAX_PATH)
    if not _Api()["kernel32"].QueryFullProcessImageNameW(
        handle, 0, buffer, ctypes.byref(size)
    ):
        return ""
    return buffer.value


def _WorkDir(handle):
    """读取进程当前工作目录: PEB -> ProcessParameters -> CurrentDirectory"""
    api = _Api()
    basic = _WindowsProcessBasicInformation()
    returned = ctypes.c_ulong()
    status = api["ntdll"].NtQueryInformationProcess(
        handle,
        WINDOWS_PROCESS_BASIC_INFORMATION,
        ctypes.byref(basic),
        ctypes.sizeof(basic),
        ctypes.byref(returned),
    )
    if status != 0 or not basic.m_peb:
        return ""

    pointer_size = ctypes.sizeof(ctypes.c_void_p)
    raw = _ReadMemory(handle, basic.m_peb + WINDOWS_PEB_PARAMETERS_OFFSET, pointer_size)
    if not raw or len(raw) < pointer_size:
        return ""
    parameters = int.from_bytes(raw, "little")
    if not parameters:
        return ""

    unicode_size = ctypes.sizeof(_WindowsUnicodeString)
    raw = _ReadMemory(handle, parameters + WINDOWS_PARAMETERS_CWD_OFFSET, unicode_size)
    if not raw or len(raw) < unicode_size:
        return ""
    current_dir = _WindowsUnicodeString.from_buffer_copy(raw)
    if not current_dir.m_length or not current_dir.m_buffer:
        return ""

    data = _ReadMemory(handle, current_dir.m_buffer, current_dir.m_length)
    if not data:
        return ""
    return data.decode("utf-16-le", "replace")


def WindowsProcesses():
    """枚举 Windows 进程"""
    kernel32 = _Api()["kernel32"]
    processes = []
    for pid in _Pids():
        if pid <= 0:
            continue
        # 读 PEB 需要 VM_READ, 权限不足时退化成只拿可执行文件路径
        handle = kernel32.OpenProcess(
            WINDOWS_PROCESS_QUERY_LIMITED_INFORMATION | WINDOWS_PROCESS_VM_READ,
            False,
            pid,
        )
        readable = bool(handle)
        if not handle:
            handle = kernel32.OpenProcess(
                WINDOWS_PROCESS_QUERY_LIMITED_INFORMATION, False, pid
            )
        if not handle:
            continue
        try:
            exe_path = _ExePath(handle)
            work_dir = _WorkDir(handle) if readable else ""
        finally:
            kernel32.CloseHandle(handle)
        if not exe_path and not work_dir:
            continue
        processes.append(ProcessInfo(pid, exe_path, exe_path, work_dir))
    return processes
