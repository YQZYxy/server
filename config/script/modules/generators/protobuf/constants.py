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
    ("MHT_DOMAIN_UE_BEGIN", "10000", "UE协议类型起始"),
    ("MHT_DOMAIN_HOME_BEGIN", "20000", "归属域协议起始"),
    ("MHT_DOMAIN_HOST_BEGIN", "30000", "承载域协议起始"),
    ("MHT_DOMAIN_ROLE_BEGIN", "40000", "角色域协议起始"),
)

# 前端生成入口: 客户端只要这一个文件, import 的依赖由 pbjs 自动带入
FRONTEND_PROTO_FILE = "protocol.proto"

# 前端可省略的生成函数: (显示名, 配置值, pbjs 参数)
# 注释不能省略, pbts 依赖 JSDoc 生成 .d.ts
FRONTEND_OMIT_MODES = (
    ("verify (字段校验)", "verify", "--no-verify"),
    ("create (构造消息)", "create", "--no-create"),
    ("convert (fromObject/toObject, 省略后枚举名无法转换)", "convert", "--no-convert"),
    ("delimited (encodeDelimited/decodeDelimited)", "delimited", "--no-delimited"),
    ("typeurl (getTypeUrl)", "typeurl", "--no-typeurl"),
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
