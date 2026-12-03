#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""协议号注释解析: 扫描 .proto 中的 // MHT_XXX = N."""

import glob
import os
import re

from ....core.errors import ModuleError


def _capture_proto_comments(lines, sym_line_index):
    """从 MHT_ 注释行往前找, 捕获连续的行注释行"""
    comments = []
    for i in range(sym_line_index - 1, -1, -1):
        stripped = lines[i].strip()
        if stripped == "" or stripped.startswith("// MHT_"):
            break
        m = re.match(r'^\s*//+\s*(.*)', stripped)
        if m:
            text = m.group(1).strip()
            if text:
                comments.insert(0, text)
            continue
        if stripped.startswith("enum ") or stripped.startswith("}"):
            break
        break
    return comments


def _find_next_message(lines, start):
    """在符号行之后查找对应的 message 名"""
    for i in range(start, min(start + 10, len(lines))):
        s = lines[i].strip()
        if s.startswith("message ") or s.startswith("message\t"):
            parts = s.split()
            if len(parts) >= 2 and parts[1][0].isupper():
                return parts[1]
    return ""


def _get_group(number):
    """按协议号区间归组, 仅用于生成注释分块"""
    if number < 20000:
        return "内部协议"
    elif number < 30000:
        return "战斗服协议"
    else:
        return "外部协议"


def scan_mht_annotations(proto_dir):
    """扫描所有 .proto 文件中的 // MHT_XXX = N 注释"""
    results = []
    errors = []
    pattern = re.compile(r'//\s*(MHT_\w+)\s*=\s*(0x[\dA-Fa-f]+|\d+)\s*(?://\s*(.*))?')

    proto_files = glob.glob(os.path.join(proto_dir, "*.proto"))
    proto_files.sort()
    if not proto_files:
        return []

    for proto_path in proto_files:
        basename = os.path.basename(proto_path)
        with open(proto_path, "r", encoding="utf-8") as f:
            content = f.read()
        lines = content.split("\n")

        for i, line in enumerate(lines):
            m = pattern.search(line)
            if not m:
                continue
            line_num = i + 1
            enum_name = m.group(1)
            number = int(m.group(2), 0)  # 0=auto base, 支持 0x 前缀
            inline_comment = m.group(3).strip() if m.group(3) else ""

            if number < 0 or number > 536870911:
                errors.append(f"[格式错误] {basename}:{line_num} 编号越界")

            proto_comments = _capture_proto_comments(lines, i)
            msg_name = _find_next_message(lines, i + 1)
            if not msg_name:
                errors.append(f"[格式错误] {basename}:{line_num} {enum_name} 后无 message 定义")

            results.append((number, enum_name, inline_comment, basename,
                           line_num, msg_name, proto_comments))

    if errors:
        raise ModuleError("格式问题, 终止生成:\n  " + "\n  ".join(errors))

    # 重复编号检查
    seen_numbers = {}
    for number, enum_name, _, basename, line_num, _, _ in results:
        if number in seen_numbers:
            prev = seen_numbers[number]
            errors.append(
                f"[重复编号] {basename}:{line_num} {enum_name}={number} "
                f"与 {prev[0]}:{prev[1]} {prev[2]} 冲突")
        else:
            seen_numbers[number] = (basename, line_num, enum_name)

    # 重复名称检查 ,不同编号用同一枚举名
    seen_names = {}
    for number, enum_name, _, basename, line_num, _, _ in results:
        if enum_name in seen_names:
            prev = seen_names[enum_name]
            errors.append(
                f"[重复名称] {basename}:{line_num} {enum_name}={number} "
                f"与 {prev[0]}:{prev[1]} {enum_name}={prev[2]} 冲突")
        else:
            seen_names[enum_name] = (basename, line_num, number)

    if errors:
        raise ModuleError("协议号冲突, 终止生成:\n  " + "\n  ".join(errors))

    results.sort(key=lambda x: x[0])
    return results
