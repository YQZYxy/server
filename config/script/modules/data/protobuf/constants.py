#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""协议生成的常量定义.

C++:   --cpp_out
Java:  --java_out
Python: --python_out
Go:     --go_out
C#:     --csharp_out
Lua: --descriptor_set_out
"""

# proto 编译目标: (名称, protoc 参数, 输出目录配置键, 产物后缀, 是否递归)
TARGETS = (
    ("C++", "--cpp_out", "OUTPUT_CPP_DIR", ["*.pb.cc", "*.pb.h", "*.cpp", "*.hpp"], True),
    ("Lua", "--descriptor_set_out", "OUTPUT_LUA_PROTO_DIR", ["*.pb", "*.lua"], True),
)

# 协议号分段标记
RANGE_MARKS = (
    ("MHT_UE_MSG_TYPE_BEGIN", "10000", "UE协议类型起始"),
    ("MHT_USER_MSG_TYPE_BEGIN", "20000", "玩家协议类型起始"),
)

# proto 标量类型到 TypeScript 类型的映射
PROTO_TO_TS_TYPE = {
    'int32': 'number',
    'int64': 'number',
    'uint32': 'number',
    'uint64': 'number',
    'sint32': 'number',
    'sint64': 'number',
    'fixed32': 'number',
    'fixed64': 'number',
    'sfixed32': 'number',
    'sfixed64': 'number',
    'float': 'number',
    'double': 'number',
    'string': 'string',
    'bool': 'boolean',
    'bytes': 'string',
}
