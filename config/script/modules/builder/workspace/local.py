#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""本地记录里的编辑器参数与 include 路径校验."""

import os

from .options import WORKSPACE_OPTIONS


def ResolveLocal(settings):
    """读取本地记录里的编辑器参数, 缺失时用模块默认值"""
    local = {}
    for option in WORKSPACE_OPTIONS:
        value = settings.LocalValue(option.default_from, option.m_default)
        local[option.name] = option.Coerce(value)
    return local


def ResolveIncludeFolder(project_root, path):
    """把 includePath 条目解析成本地目录, 无法本地解析时返回空串"""
    root_token = "${workspaceFolder}"
    if root_token in path:
        tail = path.split(root_token, 1)[1].lstrip("/\\")
    elif path.startswith("${"):
        # 其它变量(如 ${env:...})在生成阶段无法解析
        return ""
    elif os.path.isabs(path):
        return path
    else:
        tail = path.lstrip("/\\")

    # 去掉通配符, 只校验真实存在的前缀
    for suffix in ("/**", "/*"):
        if tail.endswith(suffix):
            tail = tail[: -len(suffix)]
    if not tail:
        return ""
    return os.path.join(project_root, tail.replace("/", os.sep).replace("\\", os.sep))


def CheckIncludePaths(settings, data, console=None, warnings=None):
    """校验 includePath 里的本地路径都存在, 返回不存在的路径列表

    支持三种写法: ${workspaceFolder}/xxx (相对项目根), 绝对路径, 以及
    手填的相对路径(同样按项目根解析). 含其它变量的条目(如 ${env:...})跳过.
    配置里留一个不存在的路径时, 编辑器只会提示"无法找到", 很难看出是脚本
    生成的默认值错了, 所以生成时主动检查一遍.
    """
    missing = []
    for configuration in data.get("configurations") or []:
        for raw in configuration.get("includePath") or []:
            path = str(raw).strip()
            if not path:
                continue
            folder = ResolveIncludeFolder(settings.project_root, path)
            if not folder:
                continue
            if not os.path.exists(folder) and path not in missing:
                missing.append(path)

    if missing and console is not None:
        for path in missing:
            console.Warn("  [workspace] include 路径不存在: %s" % path)
    if missing and warnings is not None:
        warnings.extend(missing)
    return missing
