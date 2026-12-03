#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""热更的实例过滤与各类资源同步."""

import glob
import os

from ....core.errors import ModuleError
from ....core.instances import SyncDirIfChanged, SyncFileIfChanged
from .constants import CONTENT_CHOICES, LUA_EXCLUDE_DIRS


def FilterTargets(console, targets, instance_names):
    """按勾选的实例名过滤实例清单, 未选择时直接报错"""
    names = [str(name).strip() for name in (instance_names or []) if str(name).strip()]
    if not names:
        raise ModuleError("请至少选择一个服务器")

    selected_names = set(names)
    known_names = {target.name for target in targets}
    unknown = [name for name in names if name not in known_names]
    if unknown:
        console.Warn("  警告: 忽略实例清单中不存在的服务器: %s" % ", ".join(unknown))

    selected = [target for target in targets if target.name in selected_names]
    if not selected:
        raise ModuleError("选择的服务器都不在实例清单中: %s" % ", ".join(names))
    return selected


def NormalizeContents(raw_contents):
    """过滤并去重热更内容, 保持选项顺序"""
    if isinstance(raw_contents, str):
        raw_contents = [item.strip() for item in raw_contents.split(",")]
    allowed = {value for _label, value in CONTENT_CHOICES}
    result = []
    for item in raw_contents or []:
        value = str(item).strip()
        if value and value in allowed and value not in result:
            result.append(value)
    if not result:
        raise ModuleError(
            "热更内容不能为空, 可选: %s" % ", ".join(value for _label, value in CONTENT_CHOICES)
        )
    return result


def SyncLua(settings, instance_dir):
    """同步 luascript 代码, 配置表与协议目录由各自选项负责"""
    src_dir = settings.Path("paths.luascript_dir", must_exist=True)
    return SyncDirIfChanged(
        src_dir,
        os.path.join(instance_dir, "luascript"),
        exclude=LUA_EXCLUDE_DIRS,
    )


def SyncConfig(settings, console, instance_dir):
    """同步配置表, 返回 (logicconfig 变化, lua 配置表变化)"""
    logic_changed = SyncDirIfChanged(
        settings.Path("paths.logic_config_dir", must_exist=True),
        os.path.join(instance_dir, "config", "logicconfig"),
    )

    lua_src = os.path.join(settings.Path("paths.luascript_dir", must_exist=True), "config")
    lua_changed = False
    if os.path.isdir(lua_src):
        lua_changed = SyncDirIfChanged(
            lua_src,
            os.path.join(instance_dir, "luascript", "config"),
        )
    else:
        console.Warn("  警告: 没有 lua 配置表目录, 跳过: %s" % lua_src)
    return logic_changed, lua_changed


def SyncProtobuf(settings, instance_dir):
    """同步 protoc 生成的 .pb 与 protobufmht.lua"""
    src_dir = settings.Path("protobuf.lua_output_dir", must_exist=True)
    dst_dir = os.path.join(instance_dir, "luascript", "proto")

    changed = False
    for src in sorted(glob.glob(os.path.join(src_dir, "*.pb"))):
        if SyncFileIfChanged(src, os.path.join(dst_dir, os.path.basename(src))):
            changed = True

    mht_src = os.path.join(src_dir, "protobufmht.lua")
    if os.path.isfile(mht_src) and SyncFileIfChanged(
        mht_src, os.path.join(dst_dir, "protobufmht.lua")
    ):
        changed = True
    return changed


def SyncWebui(settings, instance_dir):
    """同步前端构建产物到网关静态目录"""
    src_dir = settings.Path("paths.webui_dist")
    if not os.path.isdir(src_dir):
        raise ModuleError("前端产物不存在: %s\n  请先构建前端再热更 dist" % src_dir)
    return SyncDirIfChanged(src_dir, os.path.join(instance_dir, "dist"))
