#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lua 绑定生成的 Module 定义."""

import os

from ....core.menu import Module, Option
from .generator import RunGeneration


class LuaBindingsModule(Module):
    """生成 Lua 全局函数声明"""

    ID = "lua_bindings"
    TITLE = "生成 Lua 绑定"
    DESCRIPTION = "扫描 sol2 绑定代码, 更新声明文件的自动区块"

    OPTIONS = (
        Option("define_file", "输出声明文件 (相对仓库根或绝对路径)", "string",
               default_from="lua_bindings.define_file",
               help_text="固定生成到该文件, 改路径会写到新文件, 保留旧文件"),
        Option("check", "只检查是否缺失, 不写文件", "bool",
               default_from="lua_bindings.check", default=False),
    )

    def Run(self, context, options):
        output = str(options.get("define_file") or "").strip()
        if output and not os.path.isabs(output):
            output = os.path.join(context.project_root, output)
        return RunGeneration(
            context.settings,
            bool(options["check"]),
            os.path.normpath(output) if output else "",
        )
