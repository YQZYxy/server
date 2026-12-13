#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lua 绑定生成的运行时配置与常量."""

# 运行时由 RunGeneration 注入
SCRIPT_DIR = ""
DEFAULT_DEFINE_FILE = ""
SCAN_DIRS = []
EXCLUDE_DIR_NAMES = set()

# 自动区块标记
AUTO_BEGIN = '-- ===== AUTO-BEGIN 自动生成, 请勿手改 ====='
AUTO_END = '-- ===== AUTO-END ====='

# 识别标记只比对关键词
AUTO_BEGIN_KEY = 'AUTO-BEGIN'
AUTO_END_KEY = 'AUTO-END'

# C++ 类型到 Lua 类型的映射
SIMPLE_TYPE_MAP = {
    'bool': 'boolean',
    'int': 'integer',
    'int8_t': 'integer',
    'int16_t': 'integer',
    'int32_t': 'integer',
    'int64_t': 'integer',
    'uint8_t': 'integer',
    'uint16_t': 'integer',
    'uint32_t': 'integer',
    'uint64_t': 'integer',
    'Uid': 'integer',
    'size_t': 'integer',
    'long': 'integer',
    'unsigned': 'integer',
    'double': 'number',
    'float': 'number',
    'std::string': 'string',
    'sol::table': 'table',
    'sol::object': 'any',
    'sol::protected_function': 'fun()',
    'sol::function': 'fun()',
}

# 这些参数是 sol2 的隐藏参数, 不进入 Lua 参数表
SKIP_PARAM_TYPES = (
    'sol::this_state',
    'lua_State',
)

# 这些名字是 Lua 常用全局, 作为参数名会遮蔽全局, 生成的声明里统一改成 argN
LUA_GLOBAL_NAMES = {
    'assert', 'error', 'ipairs', 'next', 'pairs', 'print', 'require', 'select',
    'string', 'table', 'math', 'io', 'os', 'type', 'tonumber', 'tostring', 'self',
}


def Configure(settings):
    """把配置注入运行时状态"""
    global SCRIPT_DIR, DEFAULT_DEFINE_FILE, SCAN_DIRS, EXCLUDE_DIR_NAMES

    SCRIPT_DIR = settings.project_root
    DEFAULT_DEFINE_FILE = settings.Path("lua_bindings.define_file")
    SCAN_DIRS = list(settings.Get("lua_bindings.scan_dirs", list))
    EXCLUDE_DIR_NAMES = set(settings.Get("lua_bindings.exclude_dirs", list))
