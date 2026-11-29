#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""进程扫描用的常量."""

# 进程匹配结果
PROC_STATE_MATCH = 0
PROC_STATE_MISMATCH = 1
PROC_STATE_UNKNOWN = 2

# 可执行文件名里的后缀, 跨平台统一去掉后再比服务名
EXE_NAME_SUFFIX = ".exe"

# Linux /proc 里已删除文件的后缀, 部署目录被删时 cwd 链接会带上它
LINUX_DELETED_SUFFIX = " (deleted)"

# 系统进程表枚举缓冲与路径长度
WINDOWS_ENUM_CHUNK = 1024
WINDOWS_MAX_PATH = 32768
MACOS_MAX_PATH = 4096

# Windows 进程打开权限与信息类
WINDOWS_PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
WINDOWS_PROCESS_VM_READ = 0x0010
WINDOWS_PROCESS_BASIC_INFORMATION = 0

# macOS 取可执行文件路径用的 libproc
MACOS_LIBPROC = "/usr/lib/libproc.dylib"

# ps 兜底的命令, BSD 与 Linux 都支持这组关键字
PS_COMMAND = ["ps", "-eo", "pid=,command="]
