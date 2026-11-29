#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MySQL 表定义头文件生成器.

从 MySQL 数据库读取表结构, 生成 C++ 头文件 mysqltabledef.hpp.

按职责拆分:
    runtime.py    连接参数与命名空间等运行时配置、结果日志
    dbread.py     公共配置读取与表结构查询 (pymysql)
    typemap.py    SQL 到 C++ 类型映射、命名与时间
    header.py     C++ 头文件文本生成
    generator.py  生成流程与库名下拉
    modules.py    Module 定义
"""

from .generator import DatabaseItems, RunGeneration
from .modules import MysqlDefModule

__all__ = ("DatabaseItems", "MysqlDefModule", "RunGeneration")
