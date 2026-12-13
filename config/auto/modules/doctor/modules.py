#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""环境自检的 Module 定义与检查编排."""

from ...core.errors import ModuleError
from ...core.menu import Module
from ...core.platform_utils import PlatformName
from ...core.runner import ModuleRunner
from . import environment
from .blueprint import CheckBlueprint


class DoctorModule(Module):
    """检查运行环境"""

    ID = "doctor"
    TITLE = "环境自检"
    DESCRIPTION = "检查配置路径、CMake/Node/protoc/MySQL 等依赖是否就绪"

    OPTIONS = ()

    def Run(self, context, options):
        return Doctor(context).Run()


class Doctor(ModuleRunner):
    """逐项检查并汇总"""

    def __init__(self, context):
        super().__init__(context)
        self.m_errors = []
        self.m_warnings = []

    def Run(self):
        self.m_console.Step("基础环境")
        environment.CheckPython(self.m_errors, self.m_console)
        self.m_console.Line("  [OK] 平台: %s" % PlatformName())
        self.m_console.Line("  [OK] 项目根目录: %s" % self.m_settings.project_root)
        self.m_console.Line("  [OK] 配置文件: %s" % self.m_settings.config_file)
        self.m_console.Line("  [OK] 工作目录: %s" % self.m_settings.work_dir)

        self.m_console.Step("配置路径")
        for key, label in (
            ("paths.server_list", "分区清单"),
            ("paths.baseconfig", "公共配置"),
            ("paths.mysql_schema", "建表 SQL"),
            ("paths.logic_config_dir", "逻辑配置"),
            ("paths.luascript_dir", "Lua 脚本"),
            ("paths.webui_dir", "前端目录"),
            ("paths.runtime_lib_dir", "运行库目录"),
        ):
            environment.CheckPath(self.m_settings, key, label, self.m_errors, self.m_console)

        self.m_console.Step("实例清单")
        CheckBlueprint(self.m_settings, self.m_errors, self.m_console)

        self.m_console.Step("配置键一致性")
        environment.CheckConfigKeys(self.m_settings, self.m_errors, self.m_console)

        self.m_console.Step("界面主题")
        environment.CheckTheme(self.m_settings, self.m_errors, self.m_console)

        self.m_console.Step("压测配置")
        environment.CheckStress(self.m_settings, self.m_warnings, self.m_console)

        self.m_console.Step("外部工具")
        environment.CheckCMake(self.m_settings, self.m_errors, self.m_console)
        environment.CheckTool(
            self.m_settings, "protobuf.protoc_executable", "protoc", True,
            self.m_errors, self.m_warnings, self.m_console)
        environment.CheckTool(
            self.m_settings, "config_table.dotnet", "dotnet", False,
            self.m_errors, self.m_warnings, self.m_console)
        environment.CheckTool(
            self.m_settings, "npm", "npm", False,
            self.m_errors, self.m_warnings, self.m_console)
        environment.CheckTool(
            self.m_settings, "node", "node", False,
            self.m_errors, self.m_warnings, self.m_console)
        environment.CheckMysql(self.m_settings, self.m_warnings, self.m_console)

        self.m_console.Step("Python 依赖")
        environment.CheckPythonModule("pymysql", "MySQL 表定义生成", self.m_warnings, self.m_console)
        environment.CheckTkinter(self.m_warnings, self.m_console)

        self.m_console.Line()
        if self.m_warnings:
            self.m_console.Warn("警告 %d 项:" % len(self.m_warnings))
            for item in self.m_warnings:
                self.m_console.Warn("  - %s" % item)
        if self.m_errors:
            for item in self.m_errors:
                self.m_console.Error("  [FAIL] %s" % item)
            raise ModuleError("环境自检发现 %d 个问题" % len(self.m_errors))

        self.m_console.Success("环境自检通过")
        return 0
