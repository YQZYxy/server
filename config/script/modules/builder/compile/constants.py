#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编译打包的常量与运行库判定."""

from ....core.platform_utils import IS_MACOS, IS_WINDOWS

# 运行库后缀: 只拷当前平台需要的, 避免把 Windows 的 dll 带到 Linux/macOS
if IS_WINDOWS:
    RUNTIME_LIB_SUFFIXES = (".dll",)
elif IS_MACOS:
    RUNTIME_LIB_SUFFIXES = (".dylib", ".so")
else:
    RUNTIME_LIB_SUFFIXES = (".so",)


def IsRuntimeLibName(name):
    """按当前平台判断是不是需要随可执行文件分发的动态库

    带版本号的 soname (libxxx.so.1) 也算, 一并复制.
    """
    lower = name.lower()
    if ".so." in lower and ".so" in RUNTIME_LIB_SUFFIXES:
        return True
    return any(lower.endswith(suffix) for suffix in RUNTIME_LIB_SUFFIXES)
