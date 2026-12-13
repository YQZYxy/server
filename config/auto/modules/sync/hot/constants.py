#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""热更内容标识与 GM 指令常量."""

# 热更内容标识
CONTENT_LUA = "lua"
CONTENT_CONFIG = "config"
CONTENT_PROTOBUF = "protobuf"
CONTENT_WEBUI = "webui"

# 热更内容选项: (显示名, 标识)
CONTENT_CHOICES = (
    ("lua 脚本", CONTENT_LUA),
    ("配置表", CONTENT_CONFIG),
    ("protobuf 协议", CONTENT_PROTOBUF),
    ("前端 dist", CONTENT_WEBUI),
)

# 默认热更 lua 与配置表
DEFAULT_CONTENT = (CONTENT_LUA, CONTENT_CONFIG)

# lua 同步时排除配置表与协议目录, 它们由对应选项单独同步
LUA_EXCLUDE_DIRS = ("config", "proto")

# 热更使用的 GM 指令
GM_RELOAD_LUA = "reloadlua"
GM_RELOAD_CONFIG = "reloadconfig"
