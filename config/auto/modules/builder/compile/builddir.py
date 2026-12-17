#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""构建目录准备、CMake 配置、编译与根目录解决方案同步."""

import os
import re

from ....core.diagnostics import GccDiagnosticFilter
from ....core.errors import ModuleError
from ....core.file_utils import WriteTextIfChanged
from ....core.platform_utils import (
    FindCMake,
    IS_WINDOWS,
    ProcessorCount,
    RemovePath,
    RunStreaming,
)


# CMake 在构建目录生成的 Visual Studio 解决方案后缀
SOLUTION_SUFFIX = ".slnx"
# .slnx 里的工程路径相对解决方案目录解析, 搬到根目录必须重写
SOLUTION_PROJECT_PATH_PATTERN = re.compile(r'(<Project\b[^>]*?\bPath=")([^"]*)(")')
# BuildDependency 的 Project 属性同样是相对解决方案目录的工程路径
SOLUTION_DEPENDENCY_PATH_PATTERN = re.compile(
    r'(<BuildDependency\b[^>]*?\bProject=")([^"]*)(")'
)
# MSBuild 会自动向上查找导入的定制文件, 放在构建根目录只影响 CMake 生成的项目
MSBUILD_HOOK_FILE_NAME = "Directory.Build.targets"
# CMake 的 ALL_BUILD / ZERO_CHECK / ALL 没有自己的 OutDir, 默认取解决方案目录下
# 的 x64/<配置>; 根目录那份解决方案打开时会在根目录留下空的 x64 目录, 这里把默认
# 值改到项目自己的中间目录
MSBUILD_HOOK_TEXT = r"""<?xml version="1.0" encoding="utf-8"?>
<!-- 由 auto.py 生成, 请勿手动修改 -->
<Project>
  <PropertyGroup>
    <OutDir Condition="'$(SolutionDir)' != '' and '$(OutDir)' == '$(SolutionDir)$(Platform)\$(Configuration)\'">$(ProjectDir)$(IntDir)</OutDir>
  </PropertyGroup>
</Project>
"""


def PrepareBuildDir(console, build_mode, build_dir):
    """按构建模式准备目录"""
    if build_mode == "clean" and os.path.isdir(build_dir):
        console.Line("  清理构建目录: %s" % build_dir)
        RemovePath(build_dir)
    os.makedirs(build_dir, exist_ok=True)


def Configure(settings, console, build_type, output_dir):
    """执行 CMake 配置

    走脚本生成的 CMakePresets.json, 与 VS Code / VS 共用同一份生成器, 架构与
    构建目录; 工作目录再传一次, 保证 cache 始终跟随当前选择.
    """
    console.Step("配置项目")
    cmake = FindCMake(settings, str(settings.Require("build.cmake_executable")))

    command = [
        cmake,
        "--preset", build_type,
        "-DSERVER_OUTPUT_DIR=%s" % output_dir,
        # VS 调试工作目录与输出目录保持一致
        "-DSERVER_WORK_DIR=%s" % output_dir,
    ]

    code = RunStreaming(command, settings.project_root, console)
    if code != 0:
        raise ModuleError("CMake 配置失败 (退出码 %d)" % code)


def Compile(settings, console, build_type, jobs_option):
    """执行编译"""
    console.Step("编译项目")
    cmake = FindCMake(settings, str(settings.Require("build.cmake_executable")))
    jobs = ProcessorCount(jobs_option)
    command = [
        cmake,
        "--build", "--preset", build_type,
        "--parallel", str(jobs),
    ]
    console.Line("  使用 %d 个并行任务" % jobs)
    # 非 Windows 平台是 GCC / Clang, 一条警告会展开成十几行, 这里压缩
    line_filter = None if IS_WINDOWS else GccDiagnosticFilter()
    code = RunStreaming(
        command, settings.project_root, console, line_filter=line_filter
    )
    if code != 0:
        raise ModuleError("编译失败 (退出码 %d)" % code)


def FindSolutionFile(build_dir):
    """在构建目录里查找 CMake 生成的解决方案, 非 VS 生成器返回空"""
    if not os.path.isdir(build_dir):
        return ""
    for name in sorted(os.listdir(build_dir)):
        path = os.path.join(build_dir, name)
        if name.endswith(SOLUTION_SUFFIX) and os.path.isfile(path):
            return path
    return ""


def RebaseSolutionPath(value, base_prefix):
    """把相对解决方案目录的路径改写成相对项目根目录的路径"""
    if not value or os.path.isabs(value):
        return value
    return base_prefix + "/" + value.replace("\\", "/")


def RewriteSolution(text, base_prefix):
    """给 .slnx 内所有相对工程路径加上构建目录前缀"""
    def ReplacePath(match):
        head, value, tail = match.groups()
        return head + RebaseSolutionPath(value, base_prefix) + tail

    text = SOLUTION_PROJECT_PATH_PATTERN.sub(ReplacePath, text)
    return SOLUTION_DEPENDENCY_PATH_PATTERN.sub(ReplacePath, text)


def SyncMSBuildHook(settings, console):
    """写构建根目录的 Directory.Build.targets

    CMake 的工具项目没有自己的 OutDir, 默认会落到打开解决方案的目录下; 根目录那份
    解决方案因此会带出空的 x64 目录, 这里把默认值改到项目中间目录.
    """
    build_root = settings.Path("build.build_root")
    os.makedirs(build_root, exist_ok=True)
    path = os.path.join(build_root, MSBUILD_HOOK_FILE_NAME)
    if WriteTextIfChanged(path, MSBUILD_HOOK_TEXT):
        console.Line("  已更新 %s" % os.path.basename(path))


def SyncSolution(settings, console, build_dir, build_type):
    """把构建目录的解决方案同步到项目根目录

    Visual Studio 按解决方案所在目录解析工程相对路径, 直接放符号链接会把工程
    指到根目录下, 这里重写成相对项目根目录的路径再写出, 根目录即可直接打开.
    """
    source = FindSolutionFile(build_dir)
    if not source:
        return
    with open(source, "r", encoding="utf-8") as handle:
        text = handle.read()

    base_prefix = os.path.relpath(build_dir, settings.project_root).replace("\\", "/")
    name = "%s.%s%s" % (
        os.path.splitext(os.path.basename(source))[0], build_type, SOLUTION_SUFFIX
    )
    console.Line("  解决方案: %s" % name)
    target_path = os.path.join(settings.project_root, name)
    if WriteTextIfChanged(target_path, RewriteSolution(text, base_prefix)):
        console.Line("  已更新 %s" % name)
    SyncMSBuildHook(settings, console)
