#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MySQL 表定义生成的 Module 定义."""

import os

from ....core.menu import Module, Option
from .generator import DatabaseItems, RunGeneration


class MysqlDefModule(Module):
    """从数据库生成 C++ 表定义头文件"""

    ID = "mysql_def"
    TITLE = "生成数据库表定义"
    DESCRIPTION = "读取 MySQL 表结构, 生成 dbserver/db/mysqltabledef.hpp"

    OPTIONS = (
        Option("database", "目标数据库名", "choice",
               default_from="mysql_def.database",
               items=DatabaseItems,
               editable=True,
               help_text="可选实例清单里的库名, 也可直接输入新库名"),
        Option("output_header", "输出头文件 (相对仓库根或绝对路径)", "string",
               default_from="mysql_def.output_header",
               help_text="固定生成到该文件, 改路径会写到新文件, 保留旧文件"),
    )

    def Run(self, context, options):
        output_path = options["output_header"]
        if not os.path.isabs(output_path):
            output_path = os.path.join(context.project_root, output_path)
        return RunGeneration(
            context.settings,
            str(options["database"]),
            os.path.normpath(output_path),
        )
