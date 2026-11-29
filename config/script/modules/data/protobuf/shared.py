#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""代码生成器共用的文件写入与头部注释工具."""

import os


def build_file_header(comment_prefix, source=None):
    """生成文件头部注释

    Args:
        comment_prefix: 注释前缀, 如 '//', '--', '#'
        source: 来源描述, 如 '*.proto', 为 None 时省略来源行
    Returns:
        list[str]: 头部注释行列表
    """
    lines = [
        f'{comment_prefix} ============================================================',
        f'{comment_prefix}  此文件脚本自动生成 请勿手动修改',
    ]
    if source:
        lines.append(f'{comment_prefix}  来源: generate_protobuf')
    lines.append(f'{comment_prefix} ============================================================')
    lines.append('')
    return lines


def write_file(path, content):
    """内容没变化就不重写, 避免无谓的修改时间变更"""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                if f.read() == content:
                    return False
        except (OSError, UnicodeDecodeError):
            pass
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    return True
