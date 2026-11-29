#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SVN 模块的下拉候选."""

import os

from ....core.errors import ConfigError
from ....core.settings import LoadLocalState
from .constants import LOCAL_SVN_AUTH_KEY, SVN_USERNAME_ENV


def ProjectPathItems(context):
    """自定义路径下拉: 项目根下的一级目录, 也允许直接输入其它路径"""
    root = context.settings.project_root
    items = [("项目根 (.)", ".")]
    try:
        names = sorted(
            name for name in os.listdir(root)
            if os.path.isdir(os.path.join(root, name)) and not name.startswith(".")
        )
    except OSError:
        names = []
    items.extend((name, name) for name in names)
    return items


def RevisionItems(context):
    """目标版本下拉: 常用 HEAD, 具体版本号仍可直接输入"""
    return [("最新 HEAD", "HEAD")]


def UsernameItems(context):
    """SVN 用户名下拉: 环境变量与本地记录里用过的账号, 也可直接输入"""
    names = []

    env_name = str(os.environ.get(SVN_USERNAME_ENV) or "").strip()
    if env_name:
        names.append(env_name)

    try:
        state = LoadLocalState(context.settings.base_config_file)
    except ConfigError:
        state = {}
    node = state.get(LOCAL_SVN_AUTH_KEY)
    if isinstance(node, dict):
        for entry in node.values():
            if not isinstance(entry, dict):
                continue
            name = str(entry.get("username") or "").strip()
            if name and name not in names:
                names.append(name)

    return [(name, name) for name in names]
