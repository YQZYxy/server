#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编辑器配置生成模块.

.vscode 下的 launch.json / settings.json / c_cpp_properties.json 都是派生文件:
    launch.json           按分区清单生成, 每个实例的每个进程一条调试配置
    settings.json         编辑器/终端/CMake Tools 通用设置
    c_cpp_properties.json 按服务生成 IntelliSense 的 include 与宏

构建与创建服务器后自动刷新.

按职责拆分:
    constants.py   目录名/文件名/默认 include 与排除规则
    options.py     参数定义、列表解析、下拉候选
    local.py       本地记录读取与 include 路径校验
    settingsgen.py settings.json
    launch.py      launch.json
    cppgen.py      c_cpp_properties.json
    generator.py   三份文件的生成入口
    modules.py     Module 定义
"""

from .generator import GenerateWorkspace, WriteJsonIfChanged
from .modules import WorkspaceModule

__all__ = ("GenerateWorkspace", "WorkspaceModule", "WriteJsonIfChanged")
