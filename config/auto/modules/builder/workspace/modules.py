#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编辑器配置生成的 Module 定义."""

from ....core.menu import Module
from .generator import GenerateWorkspace
from .options import WORKSPACE_OPTIONS


class WorkspaceModule(Module):
    """生成 .vscode 下的调试与编辑器配置"""

    ID = "workspace"
    TITLE = "生成.vscode配置"
    DESCRIPTION = "按分区清单生成 .vscode 下的 launch/settings/c_cpp_properties"

    OPTIONS = WORKSPACE_OPTIONS

    def Run(self, context, options):
        names = GenerateWorkspace(context.settings, context.console, options)
        if names:
            context.console.Success("  已生成: %s" % ", ".join(names))
        else:
            context.console.Success("  编辑器配置已是最新")
        return 0
