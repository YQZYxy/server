#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""验证服务器的多选分组."""

from ....core.instances import SERVER_LOGIC
from ....core.topology import LoadTopology


def ValidateChoiceGroups(context):
    """验证服务器多选列表: 按分区分组, 只列带 logicserver 的实例"""
    topology = LoadTopology(context.settings)
    groups = []
    for group in topology.groups:
        items = [
            (node.name, node.name)
            for node in group.nodes
            if SERVER_LOGIC in node.executables
        ]
        if items:
            groups.append((group.name, items))
    return groups
