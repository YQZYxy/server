#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""扫描代码引用的配置键, 与配置里定义的键比对."""

import os

from .constants import DEFAULT_FROM_PATTERN, READ_KEY_PATTERN


def CollectUsedKeys(project_root):
    """扫描脚本源码, 收集代码引用到的配置键

    只扫 config/script 与入口 auto.py, 不扫项目根下的其它目录,
    避免把临时脚本当成框架代码.
    """
    paths = []
    script_root = os.path.join(project_root, "config", "script")
    if os.path.isdir(script_root):
        for base, _dirs, names in os.walk(script_root):
            for name in names:
                if name.endswith(".py"):
                    paths.append(os.path.join(base, name))
    entry_file = os.path.join(project_root, "auto.py")
    if os.path.isfile(entry_file):
        paths.append(entry_file)

    used = set()
    for path in paths:
        try:
            with open(path, "r", encoding="utf-8") as handle:
                text = handle.read()
        except OSError:
            continue
        used.update(READ_KEY_PATTERN.findall(text))
        used.update(DEFAULT_FROM_PATTERN.findall(text))
    return used


def CollectDefinedKeys(data, prefix=""):
    """把配置展平成点分叶子键"""
    keys = set()
    if not isinstance(data, dict):
        return keys
    for key, value in data.items():
        path = "%s.%s" % (prefix, key) if prefix else str(key)
        if isinstance(value, dict):
            keys.update(CollectDefinedKeys(value, path))
        else:
            keys.add(path)
    return keys
