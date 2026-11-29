#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置字段的命令行输入与解析."""


def MultiChoiceDefault(field, current):
    """多选字段的默认输入: 用编号表示"""
    index_map = {value: str(index) for index, (_label, value) in enumerate(field.choices, start=1)}
    return ",".join(index_map.get(item, str(item)) for item in current)


def PromptRaw(field, current, console):
    """按字段类型显示提示"""
    if field.kind == "bool":
        value = console.Confirm(field.title, bool(current))
        return "1" if value else "0"
    if field.kind == "multi_choice":
        console.Line("  可选进程:")
        for index, (label, _value) in enumerate(field.choices, start=1):
            console.Line("    %d. %s" % (index, label))
        return console.Ask(field.title, MultiChoiceDefault(field, current))
    if field.kind == "int_list":
        default = ", ".join(str(item) for item in current)
        return console.Ask(field.title, default)
    if field.kind == "password":
        return console.Ask("%s (留空保持不变)" % field.title, "")
    return console.Ask(field.title, str(current))


def ParseRaw(field, raw, current):
    """把命令行输入转换为字段值"""
    if field.kind == "bool":
        return raw == "1"
    if field.kind == "int":
        return int(raw)
    if field.kind in ("string", "password"):
        if field.kind == "password" and raw == "":
            return current
        return raw
    if field.kind == "int_list":
        text = raw.strip()
        if text == "":
            return current
        if text in ("-", "0", "none", "空"):
            return []
        return [int(item.strip()) for item in text.split(",") if item.strip()]
    if field.kind == "multi_choice":
        text = raw.strip()
        if text == "" or text == MultiChoiceDefault(field, current):
            return current
        values = []
        index_map = {str(index): value for index, (_label, value) in enumerate(field.choices, start=1)}
        allowed = {value for _label, value in field.choices}
        for item in text.split(","):
            token = item.strip()
            if not token:
                continue
            if token in index_map:
                values.append(index_map[token])
            elif token in allowed:
                values.append(token)
            else:
                raise ValueError("未知进程: %s" % token)
        return values
    raise ValueError("未知字段类型: %s" % field.kind)
