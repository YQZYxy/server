#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""运行库 (dll/so/dylib) 判定与分发.

"""

import filecmp
import os
import shutil

from .platform_utils import IS_MACOS, IS_WINDOWS

# 运行库后缀: 只处理当前平台需要的, 避免把 Windows 的 dll 带到 Linux/macOS
if IS_WINDOWS:
    RUNTIME_LIB_SUFFIXES = (".dll",)
elif IS_MACOS:
    RUNTIME_LIB_SUFFIXES = (".dylib", ".so")
else:
    RUNTIME_LIB_SUFFIXES = (".so",)

# 同步动作, 供调用方决定提示文案
ACTION_COPY = "copy"      # 目标不存在, 新复制
ACTION_UPDATE = "update"  # 目标已存在但内容不一致, 覆盖


def IsRuntimeLibName(name):
    """按当前平台判断是不是需要随可执行文件分发的动态库.
    """
    lower = name.lower()
    if ".so." in lower and ".so" in RUNTIME_LIB_SUFFIXES:
        return True
    return any(lower.endswith(suffix) for suffix in RUNTIME_LIB_SUFFIXES)


def SyncRuntimeLibs(source_dir, target_dir, force=False):
    """把 source_dir 下的运行库同步到 target_dir

    默认目标已存在且内容一致时跳过; force=True 时总是按源覆盖.
    返回 [(文件名, 动作), ...], 只包含实际写入的文件, 动作见 ACTION_*.
    """
    if not os.path.isdir(source_dir):
        return []
    target_dir = os.path.normpath(target_dir)
    os.makedirs(target_dir, exist_ok=True)

    actions = []
    for name in sorted(os.listdir(source_dir)):
        if not IsRuntimeLibName(name):
            continue
        source = os.path.join(source_dir, name)
        if not os.path.isfile(source):
            continue
        target = os.path.join(target_dir, name)
        # 源与目标同一个目录时不做任何事
        if os.path.abspath(source) == os.path.abspath(target):
            continue

        if os.path.isfile(target):
            if not force and filecmp.cmp(source, target, shallow=False):
                continue
            shutil.copy2(source, target)
            actions.append((name, ACTION_UPDATE))
            continue

        shutil.copy2(source, target)
        actions.append((name, ACTION_COPY))
    return actions


def SyncRuntimeLibsFromSettings(settings, target_dir, force=False, must_exist=False):
    """按配置里的运行库目录同步到目标目录"""
    source_dir = settings.Path("paths.runtime_lib_dir", must_exist=must_exist)
    return SyncRuntimeLibs(source_dir, target_dir, force=force)
