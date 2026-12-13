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
    raw_globals = data.get("globals")
    if not isinstance(raw_globals, list) or not raw_globals:
        errors.append("分区清单缺少非空 globals 数组")
        return
    total = 0
    parts = []
    for global_index, raw_global in enumerate(raw_globals):
        if not isinstance(raw_global, dict):
            errors.append("分区清单 globals 元素必须是对象")
            return
        nodes = []
        hub = raw_global.get("hub")
        if isinstance(hub, dict):
            nodes.append(str(hub.get("name", "?")))
        for node in raw_global.get("big_crosses") or []:
            if isinstance(node, dict):
                nodes.append(str(node.get("name", "?")))
        total += len(nodes)
        parts.append(
            "%s[%s]"
            % (raw_global.get("name") or "全局服%d" % (global_index + 1), ", ".join(nodes))
        )
    for zone in zones:
        if not isinstance(zone, dict):
            errors.append("分区清单 zones 元素必须是对象")
            return
        nodes = []
        hub = zone.get("hub")
        if isinstance(hub, dict):
            nodes.append(str(hub.get("name", "?")))
        for node in zone.get("crosses") or []:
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
