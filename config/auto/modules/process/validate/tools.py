#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""JSON 读取/合并/继承展开与链接安全删除."""

import os

from ....core.errors import ModuleError
from ....core.file_utils import LoadJson, MergeJson


def LoadConfigTree(path, depth=0):
    """展开 extends 继承链后返回完整配置"""
    if depth > 8:
        raise ModuleError("配置 extends 继承层级过深: %s" % path)

    data = LoadJson(path, ModuleError, "配置")
    if not isinstance(data, dict):
        raise ModuleError("配置根节点必须是对象: %s" % path)

    extends = data.pop("extends", None)
    parents = []
    if isinstance(extends, str):
        parents = [extends]
    elif isinstance(extends, list):
        parents = extends
    elif extends is not None:
        raise ModuleError("配置 extends 必须是字符串或数组: %s" % path)

    merged = {}
    for parent in parents:
        if not isinstance(parent, str) or not parent:
            raise ModuleError("配置 extends 元素必须是非空字符串: %s" % path)
        parent_path = os.path.normpath(os.path.join(os.path.dirname(path), parent))
        merged = MergeJson(merged, LoadConfigTree(parent_path, depth + 1))
    return MergeJson(merged, data)


def RemoveLinkAware(path):
    """删除临时目录, 遇到目录链接只删链接本身, 绝不递归目标目录"""
    if not path or not os.path.exists(path):
        return
    if os.path.islink(path) or os.path.isfile(path):
        os.unlink(path)
        return
    if os.path.isdir(path):
        real_path = os.path.realpath(path)
        if real_path != os.path.abspath(path):
            os.rmdir(path)
            return
        for name in os.listdir(path):
            RemoveLinkAware(os.path.join(path, name))
        os.rmdir(path)
