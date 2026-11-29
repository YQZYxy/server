#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""环境自检模块.

检查配置、关键路径、外部工具与 Python 依赖, 方便换机器或部署时快速定位问题.

按职责拆分:
    constants.py   最低 Python 版本与配置键匹配规则
    keys.py        代码引用键与配置定义键的收集
    environment.py 基础环境、配置路径、外部工具、Python 依赖
    blueprint.py   分区清单检查
    modules.py     Module 定义与检查编排
"""

from .modules import Doctor, DoctorModule

__all__ = ("Doctor", "DoctorModule")
