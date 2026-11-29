#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""声明文件的标记拆分、meta 头与函数声明文本."""

import io
import os
import re

from .runtime import AUTO_BEGIN_KEY, AUTO_END_KEY


def has_meta_header(content):
    """判断声明文件是否带 ---@meta"""
    return content.lstrip('\ufeff \t\r\n').startswith('---@meta')


def declared_names(text):
    """收集手写区块里已经声明的函数名"""
    return set(re.findall(r'^function\s+([A-Za-z_]\w*)\s*\(', text, re.MULTILINE))


def make_declaration(name, params, returns):
    """生成单个函数的声明文本"""
    lines = []
    for param_name, param_type in params:
        if param_type == '...':
            lines.append('---@param ... any')
        else:
            lines.append('---@param %s %s' % (param_name, param_type))
    for return_type in returns:
        lines.append('---@return %s' % return_type)
    arguments = ', '.join('...' if param_type == '...' else param_name
                          for param_name, param_type in params)
    lines.append('function %s(%s) end' % (name, arguments))
    return '\n'.join(lines)


def build_auto_block(registrations, manual_names):
    """生成自动区块内容, 跳过已经手写的函数"""
    blocks = []
    for name, params, returns in registrations:
        if name in manual_names:
            continue
        blocks.append(make_declaration(name, params, returns))
    return '\n\n'.join(blocks)


def FindMarkerLine(text, keyword):
    """按关键词找到标记所在行的行首下标, 找不到返回 -1

    只认关键词而不比对整行, 标记上的说明文字以后怎么改都不影响识别.
    """
    index = text.find(keyword)
    if index < 0:
        return -1
    return text.rfind('\n', 0, index) + 1


def split_define_file(text):
    """拆出 手写部分 / 自动区块 / 结尾部分"""
    begin_index = FindMarkerLine(text, AUTO_BEGIN_KEY)
    if begin_index < 0:
        body = text.rstrip('\n')
        return body + '\n\n', '', ''
    end_index = FindMarkerLine(text[begin_index:], AUTO_END_KEY)
    if end_index < 0:
        body = text[:begin_index].rstrip('\n')
        return body + '\n\n', '', ''
    # end_index 是相对 begin_index 的偏移, 换算成绝对下标
    end_index += begin_index
    begin_line_end = text.find('\n', begin_index)
    if begin_line_end < 0:
        begin_line_end = len(text)
    end_line_end = text.find('\n', end_index)
    if end_line_end < 0:
        end_line_end = len(text)
    manual_part = text[:begin_index]
    auto_part = text[begin_line_end:end_index]
    tail_part = text[end_line_end:]
    return manual_part, auto_part, tail_part


def ensure_meta_header(content):
    """声明文件必须带 ---@meta, 否则空函数体会被报 missing-return"""
    if has_meta_header(content):
        return content
    return '---@meta\n\n' + content.lstrip('\n')


def ensure_define_file(define_file):
    """目录或声明文件不存在时自动创建"""
    folder = os.path.dirname(define_file)
    if folder and not os.path.isdir(folder):
        os.makedirs(folder)
    if os.path.exists(define_file):
        return
    with io.open(define_file, 'w', encoding='utf-8', newline='\n') as handle:
        handle.write('---@meta\n')
    print('已创建声明文件: %s' % define_file)


def warn_other_lua_files(define_file):
    """同目录下其他 ---@meta 声明文件会被一起加载, 可能重复声明全局"""
    folder = os.path.dirname(define_file)
    if not folder or not os.path.isdir(folder):
        return
    base_name = os.path.basename(define_file)
    others = []
    for name in sorted(os.listdir(folder)):
        if not name.endswith('.lua') or name == base_name:
            continue
        path = os.path.join(folder, name)
        try:
            with io.open(path, encoding='utf-8', errors='ignore') as handle:
                if has_meta_header(handle.read()):
                    others.append(name)
        except OSError:
            continue
    if not others:
        return
    print('警告: %s 下还有其他 ---@meta 声明文件, 会重复声明全局:' % folder)
    for name in others:
        print('  ' + name)
