#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""构建目录准备、CMake 配置与编译."""

import os

from ....core.diagnostics import GccDiagnosticFilter
from ....core.errors import ModuleError
from ....core.platform_utils import (
    FindCMake,
    IS_WINDOWS,
    ProcessorCount,
    RemovePath,
    RunStreaming,
)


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
