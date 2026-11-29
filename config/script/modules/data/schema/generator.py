#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""表定义生成的入口."""

import json
import os

from ....core.errors import ModuleError, ScriptError
from ....core.instances import LoadTargets
from .dbread import IsPymysqlReady, get_all_tables_and_fields, read_db_config
from .header import generate_mysql_header
from .runtime import Configure, Log, RESULT_LOG, ResetResultLog


def DatabaseItems(context):
    """分区清单里的库名, 也允许直接输入新库名"""
    items = []
    try:
        targets, _root, _blueprint = LoadTargets(context.settings)
    except ScriptError:
        targets = []

    names = []
    for target in targets:
        name = str(target.node.db_name or "").strip()
        if name and name not in names:
            names.append(name)
    items.extend((name, name) for name in names)

    current = str(context.settings.Require("mysql_def.database") or "").strip()
    if current and current not in names:
        items.insert(0, (current, current))
    return items


def PrintFinalReport(success):
    """打印最终执行报告 (包含所有收集的结果)"""
    print()
    print("============= 执行结果汇总 =============")
    if success:
        print("  状态: 成功")
    else:
        print("  状态: 失败")
    print()
    if RESULT_LOG:
        for msg in RESULT_LOG:
            print(msg)
    print("=========================================")


def RunGeneration(settings, database, output_path):
    """执行表结构读取与头文件生成"""
    if not IsPymysqlReady():
        raise ModuleError("缺少 pymysql, 请执行: pip install pymysql")

    Configure(settings)
    ResetResultLog()

    db_config = read_db_config(database)
    print("数据库: %s @ %s" % (db_config["database"], db_config["host"]))
    table_fields = get_all_tables_and_fields(db_config)
    if not table_fields:
        raise ModuleError("获取表字段信息为空, 跳过生成头文件, 保留旧文件")

    generate_mysql_header(output_path, table_fields, db_config)

    for table, fields in table_fields.items():
        Log("  Table: %s" % table)
        for field in fields:
            Log("    Field: %s (%s)" % (field["name"], field["type"]))

    PrintFinalReport(True)
    return 0
