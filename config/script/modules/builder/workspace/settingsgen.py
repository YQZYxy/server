#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""settings.json 生成."""

from .constants import SETTINGS_TEMPLATE
from .options import ParseList


def BuildExcludeMap(text):
    """分号分隔的 glob 转成排除表, 空字符串表示不排除任何路径"""
    return dict.fromkeys(ParseList(text), True)


def BuildSettings(local):
    """settings.json: 三段排除规则由参数生成, 其余是固定模板"""
    settings = {
        "files.exclude": BuildExcludeMap(local.get("files_exclude")),
        "search.exclude": BuildExcludeMap(local.get("search_exclude")),
        "files.watcherExclude": BuildExcludeMap(local.get("watcher_exclude")),
    }
    settings.update(SETTINGS_TEMPLATE)
    return settings
