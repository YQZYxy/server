#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""工作目录模块.

工作目录是构建打包/部署/启停/验证/日志/压测共用的唯一目录:
    <work_dir>/autoconfig.json          脚本配置副本
    <work_dir>/serverbaseconfig.json    公共配置副本
    <work_dir>/serverlistconfig.json    分区清单副本
    <work_dir>/<实例名>/                服务器实例

切换后把三份配置副本重新准备到新目录, 并立即把仓库下的运行库复制过去.
"""

from ...core.menu import Module
from ...core.runner import ModuleRunner
from ...core.runtime_libs import ACTION_UPDATE
from ...core.settings import (
    ApplyWorkDir,
    PromptWorkDir,
    Settings,
    open_settings,
)


class WorkDirModule(Module):
    """查看或切换工作目录"""

    ID = "work_dir"
    TITLE = "切换工作目录"
    DESCRIPTION = "查看/切换统一工作目录, 构建与部署模块都以该目录为准"

    OPTIONS = ()

    def Run(self, context, options):
        return WorkDirRunner(context).Run()


class WorkDirRunner(ModuleRunner):
    """工作目录查看与切换"""

    def Run(self):
        console = self.m_console
        console.Step("工作目录")
        console.Line("  当前工作目录: %s" % (self.m_settings.work_dir or "未设置"))
        console.Line("  脚本配置模板: %s" % self.m_settings.base_config_file)
        console.Line("  切换后构建会重新生成 CMakePresets.json, 可执行文件直接输出到新工作目录")

        if not console.Confirm("是否切换工作目录", False):
            return 0

        base_settings = Settings(self.m_settings.base_config_file)
        value = PromptWorkDir(base_settings, console)
        ApplyWorkDir(base_settings, value)
        settings, created, lib_actions = open_settings(base_settings.config_file)
        self.m_context.SetSettings(settings)

        for path in created:
            console.Line("  已生成工作目录配置副本: %s" % path)
        for name, action in lib_actions:
            console.Line(
                "  已%s运行库: %s" % ("覆盖" if action == ACTION_UPDATE else "复制", name)
            )
        console.Success("  工作目录已切换: %s" % settings.work_dir)
        console.Line("  默认构建类型: %s" % settings.Require("build.default_type"))
        return 0
