#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""验证实例下拉."""

from ....core.errors import ScriptError
from ....core.instances import SERVER_LOGIC, LoadTargets


def ValidateInstanceItems(context):
    """验证实例下拉: 只列带 logicserver 的实例, 保证配置里的当前值可选"""
    items = []
    try:
        targets, _root, _blueprint = LoadTargets(context.settings)
        for target in targets:
            if SERVER_LOGIC in target.services:
                items.append((target.name, target.name))
    except ScriptError:
        items = []

    current = str(context.settings.Require("service.default_validate_instance") or "").strip()
    if current and current not in [value for _label, value in items]:
        items.insert(0, (current, current))
    return items
