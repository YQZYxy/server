#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""TypeScript 协议代码生成."""

import os
import re

from .constants import PROTO_TO_TS_TYPE
from .shared import build_file_header, write_file
from .state import Log


def _proto_type_to_ts(proto_type: str) -> str:
    """将 proto 字段类型转换为 TypeScript 类型"""
    # repeated 前缀
    repeated = False
    if proto_type.startswith('repeated '):
        repeated = True
        proto_type = proto_type[9:]

    # map<K, V>
    m = re.match(r'map<(.+),\s*(.+?)>', proto_type)
    if m:
        k = _proto_type_to_ts(m.group(1).strip())
        v = _proto_type_to_ts(m.group(2).strip())
        ts = f'Record<{k}, {v}>'
        return ts + '[]' if repeated else ts

    # optional 前缀
    if proto_type.startswith('optional '):
        proto_type = proto_type[9:]

    ts_type = PROTO_TO_TS_TYPE.get(proto_type, proto_type)
    return ts_type + '[]' if repeated else ts_type


def generate_mht_ts(results, ts_dir: str):
    """生成 mht.ts (MHT 常量 + PROTO_BODY_TYPE 映射)"""
    path = os.path.join(ts_dir, 'mht.ts')
    lines = build_file_header('//', '*.proto')

    # MHT 常量表
    lines.append('// ==================== MHT 协议号常量 ====================')
    lines.append('')
    lines.append('export const MHT = {')
    for number, enum_name, _, _, _, _, proto_cmts in results:
        cmt = (' '.join(proto_cmts)) if proto_cmts else ''
        if cmt:
            lines.append(f'  {enum_name}: {number},  // {cmt}')
        else:
            lines.append(f'  {enum_name}: {number},')
    lines.append('} as const')
    lines.append('')

    # 消息类型映射
    lines.append('// ==================== 消息类型映射 ====================')
    lines.append('')
    lines.append('/** msg_type → 消息体类型名 */')
    lines.append('export const PROTO_BODY_TYPE: Record<number, string> = {')
    for number, _, _, _, _, msg_name, _ in results:
        if msg_name:
            lines.append(f'  {number}: \'{msg_name}\',')
    lines.append('}')
    lines.append('')

    write_file(path, '\n'.join(lines) + '\n')
    Log(f'  已生成: {path}')


def generate_protobuf_index_ts(dts_path: str, index_path: str):
    """根据 protocol.d.ts 中的所有 export class, 自动生成 index.ts 的类型别名

    通过 import type ... as _XXX + export type XXX = _XXX.$Properties 的方式,
    消除业务代码里到处出现的 .$Properties 后缀.
    """
    with open(dts_path, "r", encoding="utf-8") as f:
        content = f.read()

    # 找到所有 export class XXX 且对应 namespace XXX { interface $Properties ... }
    aliases = []
    for m in re.finditer(r'^export class (\w+) ', content, re.MULTILINE):
        cls_name = m.group(1)
        # 跳过 IP_ 开头已废弃接口
        if cls_name.startswith('IP_'):
            continue
        # 确认有 namespace XXX { interface $Properties
        ns_pattern = rf'export namespace {cls_name} \{{[\s\S]*?interface \$Properties'
        if re.search(ns_pattern, content):
            aliases.append(cls_name)

    if not aliases:
        # 没有别名, 只保留基础导出
        lines = build_file_header('//')
        lines.append("export * from './mht'")
        lines.append("export * from './protocolbuf'")
        write_file(index_path, '\n'.join(lines) + '\n')
        Log("  [index.ts] 已生成 (无别名)")
        return

    aliases.sort()

    # 找到所有 export enum XXX, 枚举同时导出值和类型
    enums = []
    for m in re.finditer(r'^export enum (\w+) ', content, re.MULTILINE):
        enum_name = m.group(1)
        if enum_name not in enums:
            enums.append(enum_name)
    enums.sort()

    lines = build_file_header('//')
    lines.append("export * from './mht'")
    lines.append('import * as _proto from \'./protocolbuf\'')
    lines.append('')

    # export type + const for each class
    for name in aliases:
        lines.append(f'export const {name} = _proto.{name}')
        lines.append(f'export type {name} = _proto.{name}.$Properties')
        lines.append('')

    # export const + type for each enum
    for name in enums:
        lines.append(f'export const {name} = _proto.{name}')
        lines.append(f'export type {name} = _proto.{name}')
        lines.append('')

    write_file(index_path, '\n'.join(lines) + '\n')
    Log(f"  已生成: {index_path} ({len(aliases)} 个别名, {len(enums)} 个枚举)")
