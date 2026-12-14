#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器实例多选分组.

按分区拓扑生成 全局服 -> 分区 的嵌套分组, 所有界面共用同一套分组逻辑:
    实例多选按全部节点或指定进程筛选
    分组树交给 Option 与 MultiChoiceBox 渲染和命令行展示
"""

from .menu import ChoiceGroup
from .topology import (
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_LOGIC,
    LoadTopology,
)


def BuildServerChoiceGroups(context, service=""):
    """按全局服与分区的父子关系构建分组树

    service 为空表示全部节点, 否则只保留带该进程的节点;
    自身与子分区都没有可用节点的分组直接跳过.
    """
    topology = LoadTopology(context.settings)
    groups = []
    for global_group in topology.globals:
        items = ChoiceItems(global_group.nodes, service)
        children = []
        for zone in topology.ZonesOf(global_group.hub.name):
            zone_items = ChoiceItems(zone.nodes, service)
            if zone_items:
                children.append(ChoiceGroup(zone.name, zone_items))
        if items or children:
            groups.append(ChoiceGroup(global_group.name, items, children))
    return groups


def ChoiceItems(nodes, service=""):
    """节点转成多选条目, 可按进程筛选"""
    items = []
    for node in nodes:
        if service and service not in node.executables:
            continue
        items.append((node.name, node.name))
    return items


def InstanceChoiceGroups(context):
    """服务器多选列表: 全部实例"""
    return BuildServerChoiceGroups(context)


def DatabaseChoiceGroups(context):
    """带数据服的服务器多选列表"""
    return BuildServerChoiceGroups(context, SERVER_DB)


def LogicChoiceGroups(context):
    """带逻辑服的服务器多选列表"""
    return BuildServerChoiceGroups(context, SERVER_LOGIC)


def GatewayChoiceGroups(context):
    """带网关的服务器多选列表"""
    return BuildServerChoiceGroups(context, SERVER_GATEWAY)
