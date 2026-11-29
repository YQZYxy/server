#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编译产物的校验、补拷与运行库分发."""

import filecmp
import os
import shutil

from ....core.errors import ModuleError
from ....core.platform_utils import EXE_SUFFIX
from .constants import IsRuntimeLibName


def FindExecutable(build_dir, build_type, project):
    """在构建目录里查找可执行文件, 兼容多配置与自定义输出目录"""
    config = "Debug" if build_type == "debug" else "Release"
    names = (project + EXE_SUFFIX, project)
    candidates = []
    for root in (os.path.join(build_dir, "bin", config), os.path.join(build_dir, "bin")):
        for name in names:
            candidates.append(os.path.join(root, name))
    for candidate in candidates:
        if os.path.isfile(candidate):
            return candidate

    # 兜底: 递归查找, 兼容 CMake 默认的多配置输出布局
    found = []
    for root, _dirs, files in os.walk(build_dir):
        for name in names:
            if name in files:
                found.append(os.path.join(root, name))
    if not found:
        return None
    found.sort(key=lambda path: os.path.getmtime(path), reverse=True)
    return found[0]


def CopyRuntimeLibs(settings, console, output_dir):
    """补齐 lib 下的动态库

    CMake 编译后会通过 POST_BUILD 复制到输出目录, 这里是兜底, 内容一致就跳过.
    """
    lib_dir = settings.Path("paths.runtime_lib_dir", must_exist=True)
    if not os.path.isdir(lib_dir):
        return
    for name in sorted(os.listdir(lib_dir)):
        source = os.path.join(lib_dir, name)
        if not os.path.isfile(source):
            continue
        if not IsRuntimeLibName(name):
            continue
        target = os.path.join(output_dir, name)
        if os.path.abspath(source) == os.path.abspath(target):
            continue
        if os.path.isfile(target) and filecmp.cmp(source, target, shallow=True):
            continue
        shutil.copy2(source, target)
        console.Line("  %-24s copy" % name)


def WarnLegacyOutput(settings, console, build_dir):
    """提示旧的输出目录 (build/<类型>/bin) 仍有可执行文件副本"""
    legacy_dir = os.path.join(build_dir, "bin")
    if not os.path.isdir(legacy_dir):
        return
    sub_projects = settings.Get("build.sub_projects", list) or []
    left = [
        str(name) for name in sub_projects
        if os.path.isfile(os.path.join(legacy_dir, str(name) + EXE_SUFFIX))
    ]
    if left:
        console.Warn(
            "  提示: 旧输出目录仍有产物 (%s), 可删除: %s"
            % (", ".join(left), legacy_dir)
        )


def Package(settings, console, output_dir, build_dir, build_type):
    """校验部署目录里的可执行文件与运行库

    可执行文件由 CMake 直接输出到部署目录 (SERVER_OUTPUT_DIR), 正常情况下这里
    只做校验; 遇到未设置输出目录的旧构建则回退为从构建目录复制一次.
    """
    console.Step("检查打包产物")
    os.makedirs(output_dir, exist_ok=True)

    sub_projects = settings.Get("build.sub_projects", list)
    if not sub_projects:
        raise ModuleError("build.sub_projects 必须是非空数组")

    copy_pdb = bool(settings.Require("deploy.copy_pdb"))
    ready = 0
    missing = []
    for project in sub_projects:
        name = str(project)
        target = os.path.join(output_dir, name + EXE_SUFFIX)
        if os.path.isfile(target):
            console.Line("  %-24s ok" % os.path.basename(target))
            ready += 1
            continue

        # 兜底: 构建目录里还有产物时补拷一次, 兼容未走 CMakePresets 的旧构建
        source = FindExecutable(build_dir, build_type, name)
        if source is None:
            missing.append(name)
            continue
        console.Warn(
            "  %s 不在输出目录, 从构建目录补拷 (请检查 SERVER_OUTPUT_DIR)"
            % os.path.basename(target)
        )
        shutil.copy2(source, target)
        if copy_pdb:
            pdb_source = os.path.splitext(source)[0] + ".pdb"
            if os.path.isfile(pdb_source):
                shutil.copy2(pdb_source, os.path.splitext(target)[0] + ".pdb")
        ready += 1

    if missing:
        console.Warn("  警告: 未找到可执行文件: %s" % ", ".join(missing))

    CopyRuntimeLibs(settings, console, output_dir)
    WarnLegacyOutput(settings, console, build_dir)
    console.Success("  已就绪 %d 个可执行文件" % ready)
