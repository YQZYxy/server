#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""验证服务器的多选分组."""

from ....core.instances import SERVER_LOGIC
from ....core.topology import LoadTopology


def ValidateChoiceGroups(context):
    """验证服务器多选列表: 按全局服/分区分组, 只列带 logicserver 的实例"""
    topology = LoadTopology(context.settings)
    groups = []
    for global_group in topology.globals:
        items = [
            (node.name, node.name)
            for node in global_group.nodes
            if SERVER_LOGIC in node.executables
        ]
        if items:
            groups.append((global_group.name, items))
        for zone in topology.ZonesOf(global_group.hub.name):
            items = [
                (node.name, node.name)
                for node in zone.nodes
                if SERVER_LOGIC in node.executables
            ]
            if items:
                groups.append(
                    ("%s / %s" % (global_group.name, zone.name), items)
                )
    return groups
