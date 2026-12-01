#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编译打包模块.

Windows / Linux / macOS
CMake 配置 -> 编译 -> 校验工作目录产物 -> 构建前端 -> 同步实例资源

按职责拆分:
    constants.py  平台运行库后缀与判定
    presets.py    CMakePresets.json 生成
    builddir.py   构建目录准备、CMake 配置与编译
    package.py    产物校验、补拷与运行库分发
    webui.py      前端构建与实例资源同步
    modules.py    Module 定义与流程编排
"""

from .modules import BuildModule, BuildRunner

__all__ = ("BuildModule", "BuildRunner")
