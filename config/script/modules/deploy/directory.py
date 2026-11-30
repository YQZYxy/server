#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署目录模块.

部署目录是构建打包/部署/启停/验证/日志/压测共用的唯一目录:
    <deploy_dir>/autoconfig.json          脚本配置副本
    <deploy_dir>/serverbaseconfig.json    公共配置副本
    <deploy_dir>/serverlistconfig.json    分区清单副本
    <deploy_dir>/<实例名>/                服务器实例

切换后把三份配置副本重新准备到新目录, 并立即把仓库下的运行库复制过去.
"""

from ...core.menu import Module
from ...core.runner import ModuleRunner
from ...core.runtime_libs import ACTION_UPDATE
from ...core.settings import (
    ApplyDeployDir,
    PromptDeployDir,
    Settings,
    open_settings,
)


class DeployDirModule(Module):
    """查看或切换部署目录"""

    ID = "deploy_dir"
    TITLE = "部署服实例目录"
    DESCRIPTION = "查看/切换统一部署目录, 构建与部署模块都以该目录为准"

    OPTIONS = ()

    def Run(self, context, options):
        return DeployDirRunner(context).Run()


class DeployDirRunner(ModuleRunner):
    """部署目录查看与切换"""

    def Run(self):
        console = self.m_console
        console.Step("部署目录")
        console.Line("  当前部署目录: %s" % (self.m_settings.deploy_dir or "未设置"))
        console.Line("  脚本配置模板: %s" % self.m_settings.base_config_file)
        console.Line("  切换后构建会重新生成 CMakePresets.json, 可执行文件直接输出到新部署目录")

        if not console.Confirm("是否切换部署目录", False):
            return 0

        base_settings = Settings(self.m_settings.base_config_file)
        value = PromptDeployDir(base_settings, console)
        ApplyDeployDir(base_settings, value)
        settings, created, lib_actions = open_settings(base_settings.config_file)
        self.m_context.SetSettings(settings)

        for path in created:
            console.Line("  已生成部署配置副本: %s" % path)
        for name, action in lib_actions:
            console.Line(
                "  已%s运行库: %s" % ("覆盖" if action == ACTION_UPDATE else "复制", name)
            )
        console.Success("  部署目录已切换: %s" % settings.deploy_dir)
        console.Line("  默认构建类型: %s" % settings.Require("build.default_type"))
        return 0
