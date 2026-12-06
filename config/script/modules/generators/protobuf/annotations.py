#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""协议号注释解析: 扫描 .proto 中写在 message 行尾的 // MHT_XXX = N.

规范写法(协议号与 message 同行, 一对一):

    // 服务器心跳
    message P_DBHeartbeat	// MHT_HEARTBEAT = 100
    {
    	optional int32 server_id	= 1;	
    	optional int64 time 		= 2;	
    }

协议号必须写在 message 同一行, 写到别的行会直接报错并给出改法. 说明注释仍写在
message 上方, 会被一起带进生成的 C++/Lua/TS 注释里.

阻断级错误(编号越界, 重复编号, 重复名称, 协议号不在 message 行)终止生成;
只有命名不合约定这类提示性问题才降级为警告, 不影响产物.
"""

import glob
import os
import re

from ....core.errors import ModuleError

# MHT_XXX = 20001  /  MHT_XXX: 20001  /  MHT_XXX = 0x4E21
# 允许尾部跟 , ; 或行内说明
MHT_PATTERN = re.compile(
    r'\b(MHT_[A-Za-z0-9_]+)\s*[=:]\s*(0[xX][0-9A-Fa-f]+|\d+)\s*[,;]?\s*(.*)$')
MESSAGE_PATTERN = re.compile(r'\bmessage\s+([A-Za-z_]\w*)')

# 数字区间, 只用于生成注释分块
# 分域说明
# 20000~29999 归属域(按uid回原服) / 30000~39999 承载域(节点运行时) / 40000~49999 角色域(角色数据)
# 承载域与角色域都跟随角色当前承载节点 分段只为区分运行时交互与数据业务
GROUP_RULES = (
    (10000, "内部协议"),
    (20000, "UE场景服协议"),
    (30000, "归属域协议"),
    (40000, "承载域协议"),
    (50000, "角色域协议"),
)
GROUP_DEFAULT = "预留协议"

# 警告里最多列出多少条, 防止刷屏
WARN_DETAIL_LIMIT = 10

# 全角符号归一化, 手滑打中文标点时不至于漏扫
_NORMALIZE_TABLE = str.maketrans({
    '＝': '=', '：': ':', '，': ',', '；': ';', '　': ' ', '\ufeff': None,
})


def _get_group(number):
    """按协议号区间归组, 仅用于生成注释分块"""
    for limit, name in GROUP_RULES:
        if number < limit:
            return name
    return GROUP_DEFAULT


def _split_segments(text):
    """把一行拆成 [(代码片段, 注释片段)], 支持 // 与 /* */ 以及字符串里的斜杠"""
    segments = []
    code = []
    index = 0
    length = len(text)
    in_block = False

    while index < length:
        if in_block:
            end = text.find('*/', index)
            if end < 0:
                segments.append((None, text[index:]))
                index = length
            else:
                segments.append((None, text[index:end]))
                index = end + 2
                in_block = False
            continue

        if text.startswith('//', index):
            segments.append((''.join(code), text[index + 2:]))
            code = []
            index = length
            continue

        if text.startswith('/*', index):
            if code:
                segments.append((''.join(code), None))
                code = []
            index += 2
            in_block = True
            continue

        char = text[index]
        if char in ('"', "'"):
            quote = char
            code.append(char)
            index += 1
            while index < length:
                code.append(text[index])
                if text[index] == '\\' and index + 1 < length:
                    code.append(text[index + 1])
                    index += 2
                    continue
                if text[index] == quote:
                    index += 1
                    break
                index += 1
            continue

        code.append(char)
        index += 1

    if code:
        segments.append((''.join(code), None))
    return segments


def _split_lines(lines):
    """把每行拆成 (代码, [注释片段])"""
    line_codes = []
    line_comments = []
    for text in lines:
        codes = []
        comments = []
        for code, comment in _split_segments(text):
            if code:
                codes.append(code)
            if comment is not None:
                comments.append(comment)
        line_codes.append(''.join(codes))
        line_comments.append(comments)
    return line_codes, line_comments


def _leading_comments(line_codes, line_comments, line_no):
    """收 message 上方紧邻的说明注释(遇到代码行或空行就停)"""
    texts = []
    for idx in range(line_no - 1, -1, -1):
        if line_codes[idx].strip() or not line_comments[idx]:
            break
        texts = [text.strip() for text in line_comments[idx] if text.strip()] + texts
    return [text for text in texts if not MHT_PATTERN.search(text)]


def _canonical(name, prefixes):
    """归一化比较用: 去掉前缀与下划线并统一小写"""
    for prefix in prefixes:
        if name.startswith(prefix):
            name = name[len(prefix):]
            break
    return re.sub(r'[^a-z0-9]', '', name.lower())


def _report(warnings):
    """警告不阻断生成, 只提示人工确认"""
    if not warnings:
        return
    print(f"[警告] 协议号有 {len(warnings)} 处需要确认:")
    for text in warnings[:WARN_DETAIL_LIMIT]:
        print(f"       {text}")
    if len(warnings) > WARN_DETAIL_LIMIT:
        print(f"       ... 其余 {len(warnings) - WARN_DETAIL_LIMIT} 处省略")


def scan_mht_annotations(proto_dir):
    """扫描所有 .proto 中写在 message 行尾的协议号"""
    results = []
    errors = []
    warnings = []

    proto_files = glob.glob(os.path.join(proto_dir, "*.proto"))
    proto_files.sort()
    if not proto_files:
        return []

    for proto_path in proto_files:
        basename = os.path.basename(proto_path)
        with open(proto_path, "r", encoding="utf-8-sig") as f:
            content = f.read().replace("\r\n", "\n").replace("\r", "\n")
        lines = content.translate(_NORMALIZE_TABLE).split("\n")
        line_codes, line_comments = _split_lines(lines)

        for line_no, comments in enumerate(line_comments):
            hits = [match for text in comments
                    for match in MHT_PATTERN.finditer(text)]
            if not hits:
                continue

            code = line_codes[line_no].strip()
            message_match = MESSAGE_PATTERN.search(code) if code.startswith("message") else None
            if message_match is None:
                errors.append(
                    f"[格式错误] {basename}:{line_no + 1} 协议号必须写在 message 同一行, "
                    f"例如: message P_Xxx\t// MHT_XXX = 20001")
                continue
            if len(hits) > 1:
                errors.append(f"[格式错误] {basename}:{line_no + 1} 同一行出现多个协议号")
                continue

            match = hits[0]
            enum_name = match.group(1)
            number = int(match.group(2), 0)
            tail = match.group(3).strip().lstrip('/*/').strip()
            # 行尾说明里又出现一个号, 通常是手滑复制了两份
            if MHT_PATTERN.search(tail):
                errors.append(f"[格式错误] {basename}:{line_no + 1} 同一行出现多个协议号")
                continue
            if number <= 0 or number > 536870911:
                errors.append(f"[格式错误] {basename}:{line_no + 1} {enum_name} 编号越界")
                continue

            message_name = message_match.group(1)
            # if _canonical(enum_name, ('MHT_',)) != _canonical(message_name, ('P_', 'PB_')):
            #     warnings.append(
            #         f"{basename}:{line_no + 1} {enum_name} 与 message {message_name} "
            #         f"命名不一致, 请确认绑定正确")

            comments_text = _leading_comments(line_codes, line_comments, line_no)
            if tail:
                comments_text.append(tail)

            results.append((number, enum_name, tail, basename, line_no + 1,
                            message_name, comments_text))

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

    # 重复名称检查: 不同编号用同一枚举名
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
        raise ModuleError("协议号解析失败, 终止生成:\n  " + "\n  ".join(errors))

    _report(warnings)
    results.sort(key=lambda x: x[0])
    return results
