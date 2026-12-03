#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""压测模块.

界面由主窗口右侧的 StressPanel 提供, 模块本身只负责:
    1. 声明面板工厂
    2. 命令行模式下做压测配置与协议路径自检
"""

from ..core.errors import ModuleError
from ..core.menu import Module, Option
from ..stress.paths import StressStartupError, load_config


class StressModule(Module):
    """压测工具"""

    ID = "stress"
    TITLE = "压测工具"
    DESCRIPTION = "在主界面右侧运行压测, 场景/指标/曲线实时刷新"

    OPTIONS = (
        Option("check", "只校验压测配置和协议路径, 不运行压测", "bool",
               default_from="stress.check", default=False),
    )

    def CreatePanel(self, parent, context, theme, console):
        # 延迟导入, 命令行模式下不加载 tkinter
        from ..gui.stress_panel import StressPanel

        return StressPanel(parent, context, theme, console)

    def Run(self, context, options):
        try:
            config = load_config(context.settings)
        except StressStartupError as error:
            raise ModuleError(str(error)) from error

        if not options["check"]:
            raise ModuleError("压测界面在主界面右侧运行, 请使用 python auto.py 启动 GUI")

        context.console.Line("压测配置检查通过")
        context.console.Line("  proto_dir:  %s" % config["proto_dir"])
        context.console.Line("  report_dir: %s" % config["report_dir"])
        context.console.Line("  state_file: %s" % config["state_file"])
        return 0
