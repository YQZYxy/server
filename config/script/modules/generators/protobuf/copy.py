#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 proto 源文件复制到目标目录."""

import glob
import os
import shutil

from .state import Log


def copy_output(config):
    """复制 proto 源文件到指定路径"""
    source_dir = config["PROTO_DIR"]
    target_dir = os.path.normpath(os.path.join(config["BASE_DIR"], config["COPY_TARGET"]))

    if not os.path.isdir(source_dir):
        Log(f"[复制] 源目录不存在, 跳过复制: {source_dir}")
        return
    if not os.path.isdir(target_dir):
        Log(f"[复制] 目标目录不存在, 跳过复制: {target_dir}")
        return

    Log(f"[复制] 源目录: {source_dir}")
    Log(f"[复制] 目标目录: {target_dir}")

    copied_count = 0
    for pattern in config["COPY_PATTERNS"]:
        for f in glob.glob(os.path.join(source_dir, "**", pattern), recursive=True):
            try:
                rel_path = os.path.relpath(f, source_dir)
                dest = os.path.join(target_dir, rel_path)
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                shutil.copy2(f, dest)
                copied_count += 1
            except Exception as e:
                Log(f"  [复制] 失败: {f} -> {e}")

    Log(f"[复制] 共复制 {copied_count} 个文件")
