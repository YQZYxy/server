#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""端口申请、JSON 读取/合并/继承展开、链接安全删除."""

import copy
import json
import os
import socket

from ....core.errors import ModuleError


def FindFreePort():
    """向系统申请一个空闲端口, 用于隔离验证"""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def FindFreePorts(count):
    """申请多个互不重复的空闲端口"""
    ports = []
    while len(ports) < count:
        port = FindFreePort()
        if port not in ports:
            ports.append(port)
    return ports


def ReadJson(path):
    """读取 JSON, 失败时带路径报错"""
    try:
        with open(path, "r", encoding="utf-8-sig") as handle:
            return json.load(handle)
    except json.JSONDecodeError as error:
        raise ModuleError("JSON 格式错误: %s (%s)" % (path, error)) from error
    except OSError as error:
        raise ModuleError("读取 JSON 失败: %s (%s)" % (path, error)) from error


def MergeJson(base, overlay):
    """与 ConfigInheritance::MergeJson 保持一致: 对象递归合并, 其它类型整体覆盖"""
    if isinstance(base, dict) and isinstance(overlay, dict):
        for key, value in overlay.items():
            if key in base:
                base[key] = MergeJson(base[key], value)
            else:
                base[key] = copy.deepcopy(value)
        return base
    return copy.deepcopy(overlay)


def LoadConfigTree(path, depth=0):
    """展开 extends 继承链后返回完整配置"""
    if depth > 8:
        raise ModuleError("配置 extends 继承层级过深: %s" % path)

    data = ReadJson(path)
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
