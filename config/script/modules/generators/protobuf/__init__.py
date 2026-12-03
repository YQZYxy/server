#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""协议生成模块.

按职责拆分:
    state.py        运行时配置与结果日志
    constants.py    编译目标、协议号分段、TS 类型映射
    shared.py       文件写入与头部注释
    config.py       配置副本读取与 protoc 定位
    compiler.py     proto 扫描、protoc 调用与产物同步
    annotations.py  协议号注释解析
    cppgen.py       C++ 协议号与映射表生成
    luagen.py       Lua 协议号常量生成
    tsgen.py        TypeScript 协议文件生成
    frontend.py     前端 pbjs/pbts 静态模块生成
    copy.py         复制 proto 源文件
    report.py       控制台输出
    modules.py      Module 定义与主编排
"""

from .modules import ProtobufModule, RunGeneration

__all__ = ("ProtobufModule", "RunGeneration")
