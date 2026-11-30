#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编译打包的常量与运行库判定.
"""

from ....core.runtime_libs import (  # noqa: F401
    RUNTIME_LIB_SUFFIXES,
    IsRuntimeLibName,
)

__all__ = ("RUNTIME_LIB_SUFFIXES", "IsRuntimeLibName")
