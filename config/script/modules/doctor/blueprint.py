#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""分区清单检查."""

import json


def CheckBlueprint(settings, errors, console):
    """检查分区清单结构并汇总实例数量"""
    path = settings.Path("paths.server_list", must_exist=True)
    try:
        with open(path, "r", encoding="utf-8-sig") as handle:
            data = json.load(handle)
    except Exception as error:
        errors.append("分区清单解析失败: %s" % error)
        return
    zones = data.get("zones")
    if not isinstance(zones, list) or not zones:
        errors.append("分区清单缺少非空 zones 数组")
        return
    total = 0
    parts = []
    raw_global = data.get("global")
    if isinstance(raw_global, dict):
        global_nodes = []
        for key in ("hub", "big_cross"):
            node = raw_global.get(key)
            if isinstance(node, dict):
                global_nodes.append(str(node.get("name", "?")))
        total += len(global_nodes)
        parts.append("global[%s]" % ", ".join(global_nodes))
    for zone in zones:
        if not isinstance(zone, dict):
            errors.append("分区清单 zones 元素必须是对象")
            return
        nodes = []
        for key in ("hub", "cross"):
            node = zone.get(key)
            if isinstance(node, dict):
                nodes.append(str(node.get("name", "?")))
        for node in zone.get("servers") or []:
            if isinstance(node, dict):
                nodes.append(str(node.get("name", "?")))
        total += len(nodes)
        parts.append("zone%d[%s]" % (zone.get("zone_id", 0), ", ".join(nodes)))
    console.Line(
        "  [OK] 分区数量: %d, 实例数量: %d (%s)"
        % (len(zones), total, "; ".join(parts))
    )
