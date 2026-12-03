#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""proto 文件扫描、protoc 调用与产物同步."""

import os
import shutil
import subprocess

from ....core.platform_utils import HIDDEN_PROCESS_FLAGS
from .state import Log


def _target_output_suffixes(target):
    """按输出模式推导产物后缀"""
    _, flag, _, _, _ = target
    if flag == "--descriptor_set_out":
        return [".pb"]
    return [".pb.h", ".pb.cc"]


def _clean_orphan_outputs(out_dir, suffixes, source_stems):
    """只删除源文件已不存在的产物, 其余交给生成器覆盖, 避免无谓的时间戳变更"""
    removed = []
    if not os.path.isdir(out_dir):
        return removed
    for entry in sorted(os.listdir(out_dir)):
        file_path = os.path.join(out_dir, entry)
        if not os.path.isfile(file_path):
            continue
        for suffix in suffixes:
            if not entry.endswith(suffix):
                continue
            stem = entry[:-len(suffix)]
            if stem not in source_stems:
                try:
                    os.remove(file_path)
                    removed.append(entry)
                except OSError:
                    pass
            break
    return removed


def _sync_generated_files(tmp_dir, out_dir, suffixes):
    """把临时目录里的产物同步到输出目录, 内容未变的文件保持原样不重写"""
    changed = []
    unchanged = 0
    if not os.path.isdir(tmp_dir):
        return changed, unchanged
    os.makedirs(out_dir, exist_ok=True)
    for entry in sorted(os.listdir(tmp_dir)):
        if not any(entry.endswith(suffix) for suffix in suffixes):
            continue
        src = os.path.join(tmp_dir, entry)
        dst = os.path.join(out_dir, entry)
        if not os.path.isfile(src):
            continue
        if os.path.isfile(dst):
            try:
                with open(src, "rb") as f:
                    src_data = f.read()
                with open(dst, "rb") as f:
                    dst_data = f.read()
                if src_data == dst_data:
                    unchanged += 1
                    continue
            except OSError:
                pass
        shutil.copyfile(src, dst)
        changed.append(entry)
    return changed, unchanged


def _prepare_output_dir(target, base_dir):
    """确保输出目录存在, 不预先清空, 内容变更由生成器覆盖"""
    name, flag, out_dir, patterns, recursive = target
    full_dir = os.path.normpath(os.path.join(base_dir, out_dir))
    if not os.path.exists(full_dir):
        print(f"正在创建 {name} 输出目录: {full_dir}")
        os.makedirs(full_dir, exist_ok=True)
    return full_dir


def _scan_proto_files(proto_dir):
    """递归扫描所有 .proto 文件"""
    proto_files = []
    for root, dirs, files in os.walk(proto_dir):
        for f in files:
            if f.endswith(".proto"):
                proto_files.append(os.path.join(root, f))
    proto_files.sort()
    return proto_files


def _compile_proto(protoc_path, target, proto_file, proto_path_arg, output_dir):
    """编译单个 proto 文件"""
    name, flag, out_dir, patterns, recursive = target

    if flag == "--descriptor_set_out":
        # Lua 模式: 每个 proto 生成独立的 .pb 文件
        stem = os.path.splitext(os.path.basename(proto_file))[0]
        out_path = os.path.join(output_dir, f"{stem}.pb")
        result = subprocess.run(
            [protoc_path, f"{flag}={out_path}", proto_path_arg, proto_file],
            capture_output=True, text=True,
            creationflags=HIDDEN_PROCESS_FLAGS
        )
    else:
        # C++ / Python 模式: 直接指定输出目录
        result = subprocess.run(
            [protoc_path, f"{flag}={output_dir}", proto_path_arg, proto_file],
            capture_output=True, text=True,
            creationflags=HIDDEN_PROCESS_FLAGS
        )

    if result.returncode == 0:
        Log(f"  [{name}] 成功: {os.path.basename(proto_file)}")
        return True, None
    else:
        err = result.stderr.strip() if result.stderr else ""
        Log(f"  [{name}] 失败: {os.path.basename(proto_file)}")
        if err:
            Log(f"      原因: {err}")
        return False, err
