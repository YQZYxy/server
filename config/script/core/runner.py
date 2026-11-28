#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""模块执行器基类.

模块只负责声明参数(Option)与选流程, 具体动作放在执行器里.
执行器统一持有上下文, 配置, 输出与本次参数, 由本基类提供.
"""


class ModuleRunner(object):
    """模块执行器基类: 持有上下文, 配置, 输出与本次参数

    没有参数的模块(如部署目录查看)调用时可以不传 options.
    """

    def __init__(self, context, options=None):
        self.m_context = context
        self.m_settings = context.settings
        self.m_console = context.console
        self.m_options = options
