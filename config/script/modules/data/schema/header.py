#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""C++ 表定义头文件的生成."""

import os

from . import runtime
from .typemap import get_cpp_type_init, get_current_time_string, sql_type_to_cpp_type, to_camel_case


def generate_mysql_header(filename, table_fields, config):
    """生成C++头文件"""
    os.makedirs(os.path.dirname(filename), exist_ok=True)
    ns = runtime.NAMESPACE_NAME

    with open(filename, "w", encoding="utf-8") as f:
        f.write("// mysqltabledef.hpp\n")
        f.write("// 自动生成，请勿手动修改！\n")
        f.write(f"// 生成时间: {get_current_time_string()}\n")
        f.write(f"// 数据库: {config['database']}  版本: {config['db_version']}\n\n\n")
        f.write("#ifndef __MYSQL_TABLE_DEF_HPP__\n")
        f.write("#define __MYSQL_TABLE_DEF_HPP__\n\n")

        f.write("#ifdef _WIN32\n")
        f.write("#pragma warning(push, 0)\n")
        f.write("#endif\n\n")

        f.write("#include \"share/share.hpp\" \n")
        f.write("#include <string>\n")
        f.write("#include <tuple>\n")
        f.write("#include <map>\n\n")
        f.write("// 表结构体定义\n")
        f.write(f"namespace {ns}\n")
        f.write("{\n")

        # 字段处理宏定义
        f.write("// 字段处理宏定义\n")
        f.write("#define PROCESS_INT_FIELD(field_name) \\\n")
        f.write("\tif(!res || res->isNull(#field_name)){ \\\n")
        f.write("\t\tis_succeed = false; \\\n")
        f.write("\t\tLOG_ERROR(\"Warning: Column:%s not found in result set, using default value\",#field_name ); \\\n")
        f.write("    } else field_name = res->getInt(#field_name); \\\n\n")

        f.write("#define PROCESS_DOUBLE_FIELD(field_name) \\\n")
        f.write("\tif(!res || res->isNull(#field_name)){ \\\n")
        f.write("\t\tis_succeed = false; \\\n")
        f.write("\t\tLOG_ERROR(\"Warning: Column:%s not found in result set, using default value\",#field_name ); \\\n")
        f.write("    } else field_name = res->getDouble(#field_name); \\\n\n")

        f.write("#define PROCESS_STRING_FIELD(field_name) \\\n")
        f.write("\tif(!res || res->isNull(#field_name)){ \\\n")
        f.write("\t\tis_succeed = false; \\\n")
        f.write("\t\tLOG_ERROR(\"Warning: Column:%s not found in result set, using default value\",#field_name ); \\\n")
        f.write("    } else field_name = res->getString(#field_name); \\\n\n")

        # 遍历每个表生成结构体
        for table, fields in table_fields.items():
            table_upper = table.upper()

            f.write(f"// {table}字段常量名 表结构体\n")

            # 字段名常量
            f.write(f"inline const std::string {table_upper}_TABLE_NAME = \"{table}\";\n")
            for field in fields:
                field_upper = f"{table_upper}_{field['name'].upper()}"
                f.write(f"inline const std::string {field_upper} = \"{field['name']}\";\n")

            # 结构体
            struct_name = to_camel_case(table)
            f.write(f"struct {struct_name}\n")
            f.write("{\n")

            # 计算列宽用于格式化注释
            max_type_len = max(len(field['type']) for field in fields) if fields else 0
            max_nullable_len = max(len(field['is_nullable']) for field in fields) if fields else 0

            # 为每个字段生成注释和定义
            for field in fields:
                # 构建注释 (与C++的ostringstream + setw逻辑一致)
                comment_parts = []
                comment_parts.append(
                    f"类型: {field['type'].ljust(max_type_len)} | "
                    f"可空: {field['is_nullable'].ljust(max_nullable_len)}"
                )

                if field['key']:
                    comment_parts.append(f"索引: {field['key']}")
                if field['default_value']:
                    comment_parts.append(f"默认值: {field['default_value']}")
                if field['extra']:
                    comment_parts.append(f"额外: {field['extra']}")
                if field['comment']:
                    comment_parts.append(f"注释: {field['comment']}")

                f.write(f"    // {' | '.join(comment_parts)}\n")
                cpp_type = sql_type_to_cpp_type(field['type'])
                init_val = get_cpp_type_init(field['type'])
                f.write(f"    {cpp_type} {field['name']}{init_val};\n")

            # ToMap 成员函数
            f.write("    std::map<std::string, QueryBuilder::ParamType> ToMap() const\n")
            f.write("    {\n")
            f.write("        std::map<std::string, QueryBuilder::ParamType> m;\n")
            for field in fields:
                field_upper = f"{table_upper}_{field['name'].upper()}"
                f.write(f"        m[{field_upper}] = {field['name']};\n")
            f.write("        return m;\n")
            f.write("    }\n")

            # FromResultSet 成员函数
            f.write("    bool FromResultSet(SafeResultSet* res)\n")
            f.write("    {\n")
            f.write("\t\tbool is_succeed = true;\n")
            for field in fields:
                cpp_type = sql_type_to_cpp_type(field['type'])
                if cpp_type in ("int32_t", "int64_t"):
                    f.write(f"        PROCESS_INT_FIELD({field['name']})\n")
                elif cpp_type == "double":
                    f.write(f"        PROCESS_DOUBLE_FIELD({field['name']})\n")
                else:
                    f.write(f"        PROCESS_STRING_FIELD({field['name']})\n")
            f.write("\t\treturn is_succeed;\n")
            f.write("    }\n\n")

            f.write("};\n\n")

        f.write(f"}} // namespace {ns}\n\n")
        f.write("#ifdef _WIN32  \n")
        f.write("#pragma warning(pop) \n")
        f.write("#endif\n\n")
        f.write("#endif // __MYSQL_TABLE_DEF_HPP__\n")

    runtime.Log(f"  [生成] 头文件成功: {filename}")
