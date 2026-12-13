#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编译打包的 Module 定义与流程编排."""

import os

from ....core.errors import ModuleError
from ....core.menu import Module, Option
from ....core.runner import ModuleRunner
from ...builder.workspace import GenerateWorkspace
from .builddir import Compile, Configure, PrepareBuildDir, SyncSolution
from .package import Package
from .presets import SyncPresets
from .webui import BuildWebui, SyncInstances


class BuildModule(Module):
    """编译并打包服务器"""

    ID = "build"
    TITLE = "编译打包"
    DESCRIPTION = "CMake 配置/编译, 校验工作目录产物, 构建前端资源"

    OPTIONS = (
        Option("build_type", "构建类型 (debug/release)", "choice",
               default_from="build.default_type",
               items=[("Debug", "debug"), ("Release", "release")]),
        Option("build_mode", "构建模式", "choice",
               default_from="build.default_mode",
               items=[("增量编译", "incremental"), ("完全重编", "clean")]),
        Option("webui_only", "只构建前端 (跳过服务端编译)", "bool",
               default_from="build.webui_only", default=False),
        Option("jobs", "并行任务数 (0=自动)", "int",
               default_from="build.jobs"),
    )

    def Run(self, context, options):
        return BuildRunner(context, options).Run()


class BuildRunner(ModuleRunner):
    """编译打包流程"""

    def __init__(self, context, options):
        super().__init__(context, options)
        self.m_root = context.project_root
        self.m_build_type = options["build_type"]
        self.m_build_mode = options["build_mode"]

    def Run(self):
        console = self.m_console
        if self.m_build_type not in ("debug", "release"):
            raise ModuleError("构建类型只能是 debug 或 release: %s" % self.m_build_type)

        build_root = self.m_settings.Path("build.build_root")
        build_dir = os.path.join(build_root, self.m_build_type)
        output_dir = self.m_settings.work_dir
        if not output_dir:
            raise ModuleError("尚未选择工作目录, 请先运行 python auto.py 选择")

        console.Line("  项目根目录: %s" % self.m_root)
        console.Line("  工作目录: %s" % output_dir)

        if bool(self.m_options["webui_only"]):
            self.BuildWebuiOnly(output_dir)
            return 0

        console.Line("  构建目录: %s" % build_dir)
        SyncPresets(self.m_settings, console)
        GenerateWorkspace(self.m_settings, console)
        PrepareBuildDir(console, self.m_build_mode, build_dir)
        Configure(self.m_settings, console, self.m_build_type, output_dir)
        # 根目录留一份解决方案
        SyncSolution(self.m_settings, console, build_dir, self.m_build_type)
        Compile(self.m_settings, console, self.m_build_type, self.m_options["jobs"])
        Package(self.m_settings, console, output_dir, build_dir, self.m_build_type)

        # 完整构建默认包含前端, 只有 webui_only 才跳过服务端编译
        BuildWebui(self.m_settings, console, self.m_build_mode)

        if self.m_settings.Require("build.sync_instances"):
            SyncInstances(self.m_settings, console, output_dir)

        console.Success("  构建完成: %s (%s)" % (self.m_build_type, self.m_build_mode))
        return 0

    def BuildWebuiOnly(self, output_dir):
        """只构建前端, 跳过 CMake 配置, 编译和服务端打包"""
        self.m_console.Step("只构建前端")
        self.m_console.Line("  已跳过服务端编译与打包")
        os.makedirs(output_dir, exist_ok=True)
        BuildWebui(self.m_settings, self.m_console, self.m_build_mode)

        if self.m_settings.Require("build.sync_instances"):
            SyncInstances(self.m_settings, self.m_console, output_dir, webui_only=True)

        self.m_console.Success("  前端构建完成: %s" % output_dir)
        return 0
