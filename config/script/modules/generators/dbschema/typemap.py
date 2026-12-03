#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SQL 类型到 C++ 类型的映射与命名转换."""

import time


def sql_type_to_cpp_type(sql_type):
    """SQL类型映射到C++类型"""
    t = sql_type.lower()
    if "int" in t:
        if "bigint" in t:
            return "int64_t"
        if "tinyint" in t:
            return "int32_t"
        return "int32_t"
    if "char" in t or "text" in t:
        return "std::string"
    if "float" in t or "double" in t:
        return "double"
    if "decimal" in t:
        return "double"
    return "std::string"


def get_cpp_type_init(sql_type):
    """获取C++类型的默认初始化值"""
    cpp_type = sql_type_to_cpp_type(sql_type)
    if cpp_type in ("int32_t", "int64_t", "long long", "double", "float"):
        return " = 0"
    return ""


def to_camel_case(input_str, capitalize_first=True):
    """下划线命名转驼峰命名"""
    result = []
    capitalize_next = capitalize_first
    for c in input_str:
        if c == '_':
            capitalize_next = True
        else:
            if capitalize_next:
                result.append(c.upper())
                capitalize_next = False
            else:
                result.append(c)
    return "".join(result)


def get_current_time_string():
    """获取当前时间字符串"""
    return time.strftime("%Y-%m-%d %H:%M:%S")
