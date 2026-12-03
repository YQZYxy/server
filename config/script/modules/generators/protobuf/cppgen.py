#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""C++ 协议号与映射表代码生成."""

from ....core.errors import ModuleError
from .annotations import _get_group
from .shared import build_file_header, write_file
from .state import CONFIG, Log


def generate_protobufmht_hpp(results, output_path):
    """生成 C++ MHT 枚举"""
    lines = build_file_header('//')
    lines.append("#ifndef __MSG_HEAD_DEF_HPP__")
    lines.append("#define __MSG_HEAD_DEF_HPP__")
    lines.append("")
    lines.append("static const int MSG_HEAD_TYPE_MAX = 65536;")
    lines.append("enum MSG_HEAD_TYPE")
    lines.append("{")

    current_group = None
    for item in results:
        number, enum_name, _, _, _, msg_name, proto_cmts = item
        group = _get_group(number)
        if group != current_group:
            pad = "/////////////////////////////////////"
            lines.append("")
            lines.append(f"\t{pad}{group}{pad}")
            current_group = group

        parts = []
        if msg_name:
            parts.append(msg_name)
        if proto_cmts:
            parts.append(" ".join(proto_cmts))

        line_cmt = ("\t// " + " ".join(parts)) if parts else ""
        lines.append(f"\t{enum_name} = {number},{line_cmt}")

    lines.append("")
    lines.append("\t/////////////////////////////////////范围标记/////////////////////////////////////////////")
    for name, val, cmt in CONFIG["RANGE_MARKS"]:
        lines.append(f"\t{name} = {val},\t\t// {cmt}")
    lines.append("};")
    lines.append(f"static const int MSG_HEAD_TYPE_CHECK = __LINE__;")
    lines.append("#endif // __MSG_HEAD_DEF_HPP__")

    write_file(output_path, "\n".join(lines) + "\n")
    Log(f"  已生成: {output_path}")


def generate_protoregister_cpp(results, output_path):
    """生成 C++ 静态初始化自动注册"""
    lines = build_file_header('//')
    lines.append('')
    lines.append('#include "proto/protobufmanager.hpp"')
    lines.append('#include "protobufmht.hpp"')
    lines.append("")
    lines.append("namespace {")
    lines.append("struct ProtoAutoRegistrar {")
    lines.append("    ProtoAutoRegistrar() {")

    for item in results:
        _, enum_name, _, _, _, msg_name, _ = item
        if msg_name:
            lines.append(f"        REGISTER_PROTO_MSG({msg_name});")

    lines.append("    }")
    lines.append("} g_registrar;")
    lines.append("}")

    write_file(output_path, "\n".join(lines) + "\n")
    Log(f"  已生成: {output_path}")


def generate_protomsgmap_header(results, output_path):
    """生成 C++ msg_type → proto 类型名 映射数据"""
    lines = build_file_header('//')
    lines.append('// msg_type → proto 类型名 映射数据表')
    lines.append("#ifndef __PROTO_MSG_MAP_HPP__")
    lines.append("#define __PROTO_MSG_MAP_HPP__")
    lines.append("")
    lines.append("// {msg_type, \"proto_type_name\"} 映射表")
    lines.append("// 终止标记: {0, nullptr}")
    lines.append("static constexpr struct { int msg_type; const char* type_name; }")
    lines.append("    g_proto_msg_map[] = {")

    for item in results:
        number, enum_name, _, _, _, msg_name, _ = item
        if msg_name:
            lines.append(f"        {{ {number}, \"{msg_name}\" }},")

    lines.append("        { 0, nullptr }")
    lines.append("    };")
    lines.append("")
    lines.append("#endif // __PROTO_MSG_MAP_HPP__")

    # 校验: 重复编号
    numbers = [item[0] for item in results if item[5]]
    seen = set()
    for n in numbers:
        if n in seen:
            raise ModuleError("发现重复编号 %s, 终止" % n)
        seen.add(n)

    write_file(output_path, "\n".join(lines) + "\n")
    Log(f"  已生成: {output_path}  ({len(numbers)} 条映射)")


def generate_proto_msgtype_hpp(results, output_path):
    """MsgClass → msg_type 模板特化"""
    lines = build_file_header('//')
    lines.append('#ifndef __PROTOBUF_TEMPLATE_HPP__')
    lines.append('#define __PROTOBUF_TEMPLATE_HPP__')
    lines.append('')
    lines.append('#include "protobufmht.hpp"')
    lines.append('#include "protocol.pb.h"')
    lines.append('')
    lines.append('template<typename T> struct ProtoMsgType;')
    lines.append('')

    for item in results:
        _, enum_name, _, _, _, msg_name, _ = item
        if msg_name:
            lines.append(
                f'template<> struct ProtoMsgType<{msg_name}> '
                f'{{ static constexpr int type = {enum_name}; }};'
            )

    lines.append('')
    lines.append('#endif // __PROTOBUF_TEMPLATE_HPP__')
    write_file(output_path, '\n'.join(lines) + '\n')
    Log(f'  已生成: {output_path}  ({sum(1 for r in results if r[5])} 条映射)')
