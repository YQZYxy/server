#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""环境自检的常量与匹配规则."""

import os
import re

# Python 最低版本
PYTHON_MIN_VERSION = (3, 8)

# 脚本包目录, 扫描配置键引用时跳过第三方与产物目录
SCRIPT_PACKAGE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 代码里读取配置的调用形式
READ_KEY_PATTERN = re.compile(
    r'(?:Require|Get|Path|OptionalPath|LocalValue|GetDeployDirRaw)\(\s*"([a-z0-9_.]+)"'
)

# Option 的 default_from 也指向配置键
DEFAULT_FROM_PATTERN = re.compile(r'default_from\s*=\s*"([a-z0-9_.]+)"')
