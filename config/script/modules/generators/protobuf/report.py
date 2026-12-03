#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成过程的控制台输出."""

from .state import CONFIG, RESULT_LOG


def print_config(enabled_targets, full_proto_dir, output_dirs):
    """打印配置信息"""
    print()
    print("============= 配置信息 =============")
    print(f"父目录: {CONFIG['BASE_DIR']}")
    print(f"Proto 目录: {full_proto_dir}")
    for t in enabled_targets:
        print(f"{t[0]} 输出目录: {output_dirs[t[0]]}")
    print("===================================")
    print()
    print("开始扫描 proto 文件...")
    print()


def print_final_report(total_count, success_counts, fail_count, output_dirs):
    """打印最终执行报告 (包含所有收集的结果)"""
    print()
    print("============= 执行结果汇总 =============")
    print(f"扫描文件数: {total_count}")
    for name, count in success_counts.items():
        print(f"{name} 成功: {count} 个")
    print(f"编译失败: {fail_count} 个")
    print()
    print("输出目录:")
    for name, out_dir in output_dirs.items():
        print(f"  {name}: {out_dir}")
    print()
    if RESULT_LOG:
        for msg in RESULT_LOG:
            print(msg)
    print("=========================================")
