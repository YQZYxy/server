#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""环境自检的常量与匹配规则."""

import re

# Python 最低版本
PYTHON_MIN_VERSION = (3, 8)

# 代码里读取配置的调用形式
READ_KEY_PATTERN = re.compile(
    r'(?:Require|Get|Path|OptionalPath|GetWorkDirRaw)\(\s*"([a-z0-9_.]+)"'
)

# Option 的 default_from 也指向配置键
DEFAULT_FROM_PATTERN = re.compile(r'default_from\s*=\s*"([a-z0-9_.]+)"')
