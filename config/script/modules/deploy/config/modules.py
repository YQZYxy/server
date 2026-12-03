#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署配置模块的 Module 定义."""

from ....core.menu import Module
from .wizard import DeployConfigWizard


class DeployConfigModule(Module):
    """编辑部署配置"""

    ID = "deploy_config"
    TITLE = "服务器部署配置"
    DESCRIPTION = "图形/命令行编辑公共配置与分区清单, 保存前自动校验"

    OPTIONS = ()

    def CreatePanel(self, parent, context, theme, console):
        # 延迟导入, 命令行模式下不加载 tkinter
        from ....gui.deploy_config_panel import DeployConfigPanel

        return DeployConfigPanel(parent, context, theme, console)

    def Run(self, context, options):
        return DeployConfigWizard(context).Run()
