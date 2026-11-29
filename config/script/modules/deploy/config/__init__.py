#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署配置模块.

提供一个专门编辑两份部署配置副本的入口(部署目录, 默认 debug):
    <deploy_dir>/serverbaseconfig.json   公共配置
    <deploy_dir>/serverlistconfig.json    分区清单

仓库里的 config/serverbaseconfig.json, config/serverlistconfig.json 只作为默认模板.
GUI 模式打开独立编辑器, 命令行模式使用分步向导; 两者共用同一份字段定义与校验规则.

按职责拆分:
    fields.py    字段的命令行输入与解析
    wizard.py    命令行分步编辑向导
    modules.py   Module 定义
"""

from .modules import DeployConfigModule
from .wizard import DeployConfigWizard

__all__ = ("DeployConfigModule", "DeployConfigWizard")
