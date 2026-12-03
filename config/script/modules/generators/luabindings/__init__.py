#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从 C++ 的 sol2 绑定代码生成 Lua 全局函数声明.

手写声明放在声明文件的自动区块之前, 这里只补充还没手写过的函数.

按职责拆分:
    runtime.py     扫描目录、默认声明文件等运行时配置与标记常量
    parser.py      C++ 源码解析与 Lua 类型映射
    definefile.py  声明文件拆分、meta 头、声明文本
    generator.py   生成/检查流程
    modules.py     Module 定义
"""

from .generator import RunGeneration
from .modules import LuaBindingsModule

__all__ = ("LuaBindingsModule", "RunGeneration")
