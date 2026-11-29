#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lua 协议号常量生成."""

from .shared import build_file_header, write_file
from .state import CONFIG, Log


def generate_lua_mhtdef(results, output_path):
    """生成 lua MHT 协议号常量"""
    lines = build_file_header('--')
    lines.append("local M = {}")
    lines.append("")

    for item in results:
        number, enum_name, inline_comment, _, _, msg_name, proto_cmts = item
        parts = []
        if msg_name:
            parts.append(msg_name)
        if proto_cmts:
            parts.append(" ".join(proto_cmts))
        cmt = (" -- " + " ".join(parts)) if parts else ""
        lines.append(f"M.{enum_name} = {number}{cmt}")

    # 范围标记 (RANGE_MARKS)
    for name, val, cmt in CONFIG["RANGE_MARKS"]:
        lines.append(f"M.{name} = {val}\t\t-- {cmt}")

    lines.append("")
    lines.append("return M")

    write_file(output_path, "\n".join(lines) + "\n")
    Log(f"  已生成: {output_path}  ({len(results)} 条常量)")
