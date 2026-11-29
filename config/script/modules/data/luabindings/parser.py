#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""C++ 源码里 sol2 绑定的解析与 Lua 类型映射."""

import io
import os
import re

from . import runtime
from .runtime import LUA_GLOBAL_NAMES, SIMPLE_TYPE_MAP, SKIP_PARAM_TYPES


def mask_cpp_code(text):
    """把注释和字符串内容替换成空格, 保留长度和换行, 便于在原文上定位"""
    chars = list(text)
    index = 0
    length = len(text)
    while index < length:
        if text.startswith('//', index):
            while index < length and text[index] != '\n':
                chars[index] = ' '
                index += 1
        elif text.startswith('/*', index):
            end = text.find('*/', index + 2)
            end = length if end < 0 else end + 2
            for pos in range(index, end):
                if chars[pos] != '\n':
                    chars[pos] = ' '
            index = end
        elif text[index] == '"':
            chars[index] = ' '
            index += 1
            while index < length and text[index] != '"':
                if text[index] == '\\':
                    chars[index] = ' '
                    index += 1
                    if index < length:
                        chars[index] = ' '
                        index += 1
                    continue
                if chars[index] != '\n':
                    chars[index] = ' '
                index += 1
            if index < length:
                chars[index] = ' '
                index += 1
        elif text[index] == "'" and (index == 0 or not (text[index - 1].isalnum() or text[index - 1] == '_')):
            # 字符字面量, 例如 '"' 'a' '\n', 里面的引号不参与字符串配对
            # 数字分隔符 1'000 的前一个字符是数字, 不走这里
            chars[index] = ' '
            index += 1
            while index < length and text[index] != "'":
                if text[index] == '\\':
                    chars[index] = ' '
                    index += 1
                    if index < length:
                        chars[index] = ' '
                        index += 1
                    continue
                if chars[index] != '\n':
                    chars[index] = ' '
                index += 1
            if index < length:
                chars[index] = ' '
                index += 1
        else:
            index += 1
    return ''.join(chars)


def split_top_level(text, delimiter=','):
    """按顶层分隔符切分, 忽略 <> () [] {} 内部的分隔符"""
    parts = []
    depth = 0
    current = []
    for char in text:
        if char in '<([{':
            depth += 1
        elif char in '>)]}':
            depth -= 1
        if char == delimiter and depth == 0:
            parts.append(''.join(current))
            current = []
            continue
        current.append(char)
    parts.append(''.join(current))
    return parts


def normalize_type(type_text):
    """去掉 const 和引用/指针符号"""
    result = type_text.replace('const', ' ')
    result = result.replace('&', ' ')
    result = result.replace('*', ' ')
    return ' '.join(result.split())


def map_cpp_type(type_text):
    """把 C++ 类型映射成 Lua 类型"""
    clean = normalize_type(type_text)
    optional = clean.startswith('sol::optional<') and clean.endswith('>')
    if optional:
        clean = normalize_type(clean[len('sol::optional<'):-1])
    lua_type = SIMPLE_TYPE_MAP.get(clean, 'any')
    if optional:
        lua_type = lua_type + '?'
    return lua_type


def split_param(segment):
    """拆出参数名和类型文本, 取不到名字时整段当类型"""
    match = re.search(r'([A-Za-z_]\w*)\s*$', segment)
    if match:
        type_text = segment[:match.start()]
        if type_text.strip() and not type_text.strip().endswith('::'):
            return match.group(1), type_text
    return '', segment


def parse_params(param_text):
    """解析 lambda 的参数列表"""
    params = []
    for segment in split_top_level(param_text):
        segment = segment.strip()
        if not segment:
            continue
        if any(segment.startswith(skip) or skip in segment for skip in SKIP_PARAM_TYPES):
            continue
        if 'sol::variadic_args' in segment:
            params.append(('...', '...'))
            continue
        name, type_text = split_param(segment)
        if not name or name in LUA_GLOBAL_NAMES:
            name = 'arg%d' % (len(params) + 1)
        params.append((name, map_cpp_type(type_text)))
    return params


def parse_returns(return_text):
    """解析 -> 后面的返回类型"""
    clean = normalize_type(return_text)
    if not clean or clean == 'void':
        return []
    if clean.startswith('std::tuple<') and clean.endswith('>'):
        return [map_cpp_type(item) for item in split_top_level(clean[len('std::tuple<'):-1])]
    return [map_cpp_type(clean)]


def find_matching_paren(text, open_index):
    """找到与 open_index 处左括号匹配的右括号下标"""
    depth = 0
    for pos in range(open_index, len(text)):
        if text[pos] == '(':
            depth += 1
        elif text[pos] == ')':
            depth -= 1
            if depth == 0:
                return pos
    return -1


def parse_registrations(source_text):
    """解析文件里所有 set_function("名字", ...) 的注册信息"""
    masked = mask_cpp_code(source_text)
    result = []
    for match in re.finditer(r'\bset_function\s*\(', masked):
        name_start = match.end()
        name_match = re.match(r'\s*"([^"]+)"', source_text[name_start:])
        if not name_match:
            continue
        name = name_match.group(1)
        cursor = name_start + name_match.end()

        # 跳过逗号, 匹配 lambda 的捕获列表和参数表
        lambda_match = re.match(r'\s*,\s*(?:\[[^\]]*\]\s*)?\(', masked[cursor:])
        if not lambda_match:
            result.append((name, [('...', '...')], []))
            continue

        open_index = cursor + lambda_match.end() - 1
        close_index = find_matching_paren(masked, open_index)
        if close_index < 0:
            result.append((name, [('...', '...')], []))
            continue

        params = parse_params(source_text[open_index + 1:close_index])

        # 返回类型: 参数表之后到函数体左大括号之间
        tail = masked[close_index + 1:]
        return_match = re.match(r'\s*->\s*([^{]+?)\s*\{', tail)
        returns = parse_returns(return_match.group(1)) if return_match else []
        result.append((name, params, returns))
    return result


def collect_registrations():
    """扫描配置里的全部绑定代码, 保持源码顺序并去重"""
    seen = set()
    collected = []
    for scan_dir in runtime.SCAN_DIRS:
        abs_dir = os.path.join(runtime.SCRIPT_DIR, scan_dir)
        for root, dirs, files in os.walk(abs_dir):
            dirs[:] = [name for name in dirs if name not in runtime.EXCLUDE_DIR_NAMES]
            for file_name in sorted(files):
                if not file_name.endswith(('.cpp', '.cc')):
                    continue
                path = os.path.join(root, file_name)
                with io.open(path, encoding='utf-8', errors='ignore') as handle:
                    content = handle.read()
                parsed = parse_registrations(content)
                masked_count = mask_cpp_code(content).count('set_function')
                if masked_count != len(parsed):
                    print('警告: %s 里 set_function 有 %d 处, 只解析出 %d 处'
                          % (path, masked_count, len(parsed)))
                for name, params, returns in parsed:
                    if name in seen:
                        continue
                    seen.add(name)
                    collected.append((name, params, returns))
    return collected
