#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""合服的导入模式常量."""

# 导入模式
IMPORT_SKIP = "skip"
IMPORT_APPEND = "append"
IMPORT_SEPARATE = "separate"

IMPORT_CHOICES = (
    ("只导出, 不导入", IMPORT_SKIP),
    ("导入目标库 (冲突保留目标数据)", IMPORT_APPEND),
    ("导入独立库 (目标+源, 冲突保留目标)", IMPORT_SEPARATE),
)
