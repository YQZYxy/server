#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""svn 凭据在本地记录文件中的读写."""

import os

from ....core.errors import ConfigError
from ....core.platform_utils import IS_WINDOWS
from ....core.settings import LoadLocalState, LocalStatePath, write_json
from .constants import LOCAL_SVN_AUTH_KEY


def LocalAuthPath(settings):
    """local.json 路径, 固定跟随基础配置, 不落到部署目录副本里"""
    return LocalStatePath(settings.base_config_file)


def RestrictFileMode(path):
    """local.json 可能含有明文密码, 类 Unix 下收紧到仅本人可读写"""
    if IS_WINDOWS:
        return
    try:
        os.chmod(path, 0o600)
    except OSError:
        pass


def LoadLocalSvnAuth(settings, key):
    """读取 local.json 中缓存的 svn 凭据, 没有记录时返回空字典"""
    if not key:
        return {}
    try:
        state = LoadLocalState(settings.base_config_file)
    except ConfigError:
        return {}

    node = state.get(LOCAL_SVN_AUTH_KEY)
    if not isinstance(node, dict):
        return {}
    entry = node.get(key)
    return entry if isinstance(entry, dict) else {}


def SaveLocalSvnAuth(settings, key, username, password):
    """把凭据写入 local.json, 仅在 svn 自身缓存不可用时调用"""
    if not key or not username:
        return False

    try:
        state = LoadLocalState(settings.base_config_file)
        node = state.get(LOCAL_SVN_AUTH_KEY)
        if not isinstance(node, dict):
            node = {}

        entry = {"username": username, "password": password}
        if node.get(key) == entry:
            return True

        node[key] = entry
        state[LOCAL_SVN_AUTH_KEY] = node
        path = LocalAuthPath(settings)
        write_json(path, state)
        RestrictFileMode(path)
        return True
    except (ConfigError, OSError):
        return False


def RemoveLocalSvnAuth(settings, key):
    """删除 local.json 中的旧凭据, svn 缓存生效后不再需要这份副本"""
    if not key:
        return
    try:
        state = LoadLocalState(settings.base_config_file)
    except ConfigError:
        return

    node = state.get(LOCAL_SVN_AUTH_KEY)
    if not isinstance(node, dict) or key not in node:
        return

    node.pop(key, None)
    if node:
        state[LOCAL_SVN_AUTH_KEY] = node
    else:
        state.pop(LOCAL_SVN_AUTH_KEY, None)
    try:
        write_json(LocalAuthPath(settings), state)
    except OSError:
        pass
