#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""JSON 与文本文件通用读写工具."""

import copy
import json
import os

from .errors import ConfigError

# JSON 输出默认缩进
DEFAULT_JSON_INDENT = 4


def JsonText(data, indent=DEFAULT_JSON_INDENT):
    """序列化为统一格式的 JSON 文本, 末尾保留换行"""
    return json.dumps(data, ensure_ascii=False, indent=indent) + "\n"


def LoadJson(path, error_class=ConfigError, subject="配置文件"):
    """读取 JSON 文件, 失败时抛出带路径的指定错误"""
    try:
        with open(path, "r", encoding="utf-8-sig") as handle:
            return json.load(handle)
    except FileNotFoundError as error:
        raise error_class("%s不存在: %s" % (subject, path)) from error
    except json.JSONDecodeError as error:
        raise error_class(
            "%s JSON 格式错误: %s (%s)" % (subject, path, error)
        ) from error
    except OSError as error:
        raise error_class("读取%s失败: %s (%s)" % (subject, path, error)) from error


def WriteJson(path, data, indent=DEFAULT_JSON_INDENT):
    """按统一格式写 JSON 文件, 自动创建父目录"""
    folder = os.path.dirname(path)
    if folder:
        os.makedirs(folder, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(JsonText(data, indent))


def WriteTextIfChanged(path, text):
    """内容有变化才写文本文件, 返回是否写入"""
    old = ""
    if os.path.isfile(path):
        with open(path, "r", encoding="utf-8") as handle:
            old = handle.read()
    if old == text:
        return False
    folder = os.path.dirname(path)
    if folder:
        os.makedirs(folder, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)
    return True


def WriteJsonIfChanged(path, data, indent=DEFAULT_JSON_INDENT):
    """JSON 内容有变化才写文件, 返回是否写入"""
    return WriteTextIfChanged(path, JsonText(data, indent))


def MergeJson(base, overlay):
    """对象递归合并, 其它类型整体覆盖"""
    if isinstance(base, dict) and isinstance(overlay, dict):
        for key, value in overlay.items():
            if key in base:
                base[key] = MergeJson(base[key], value)
            else:
                base[key] = copy.deepcopy(value)
        return base
    return copy.deepcopy(overlay)
