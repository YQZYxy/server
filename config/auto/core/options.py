#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""常用参数工厂.

多数模块的实例多选和确认开关结构完全一样, 集中在这里定义,
"""

from .instance_choices import (
    DatabaseChoiceGroups,
    InstanceChoiceGroups,
)
from .instances import InstanceChoiceTips
from .menu import Option


def InstanceOption(title, default_from=None, required=False, database_only=False,
                   name="instances"):
    """实例多选下拉: 统一分组, 提示与列表布局

    database_only=True 时只列出带数据服的实例;
    name 用于个别模块的特殊事件名, 例如合服的源服用 sources.
    """
    return Option(
        name, title, "multi_choice",
        default_from=default_from,
        groups=DatabaseChoiceGroups if database_only else InstanceChoiceGroups,
        item_tips=InstanceChoiceTips,
        required=required,
        layout="list",
    )


def ConfirmOption(title):
    """跳过确认的开关, 事件名统一为 assume_yes"""
    return Option("assume_yes", title, "bool", default=False)
