#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""基础环境、配置路径、外部工具与 Python 依赖检查."""

import sys

from ...core.errors import ModuleError
from ...core.platform_utils import (
    IS_WINDOWS,
    FindCMake,
    FindMysql,
    IsGuiAvailable,
    ResolveTool,
)
from ...core.theme import GetTheme
from .constants import PYTHON_MIN_VERSION
from .keys import CollectDefinedKeys, CollectUsedKeys


def CheckPython(errors, console):
    """检查 Python 版本"""
    if sys.version_info < PYTHON_MIN_VERSION:
        errors.append(
            "Python 版本过低: %s, 需要 >= %d.%d"
            % (sys.version.split()[0], PYTHON_MIN_VERSION[0], PYTHON_MIN_VERSION[1])
        )
        return
    console.Line("  [OK] Python: %s" % sys.version.split()[0])


def CheckPath(settings, key, label, errors, console):
    """检查配置里的路径存在"""
    try:
        path = settings.Path(key, must_exist=True)
    except Exception as error:
        errors.append("%s (%s): %s" % (label, key, error))
        return
    console.Line("  [OK] %-12s %s" % (label, path))


def CheckTool(settings, key, label, required, errors, warnings, console):
    """检查外部工具可执行文件"""
    try:
        if key in ("npm", "node"):
            path = ResolveTool(settings, key)
        else:
            path = ResolveTool(settings, str(settings.Require(key)))
    except Exception as error:
        message = "%s 不可用: %s" % (label, error)
        if required:
            errors.append(message)
        else:
            warnings.append(message)
        return
    console.Line("  [OK] %-12s %s" % (label, path))


def CheckConfigKeys(settings, errors, console):
    """校验代码引用的配置键都存在于配置文件

    代码用 Require/Get 读取某个键而配置里没有, 只有在执行到那条路径时才会报错,
    这里提前扫一遍源码, 把缺失的键列出来.
    """
    used = CollectUsedKeys(settings.project_root)
    defined = CollectDefinedKeys(settings.data)
    missing = sorted(key for key in used if key not in defined)
    if not missing:
        console.Line("  [OK] 代码引用的配置键全部存在 (%d 项)" % len(used))
        return
    for key in missing:
        errors.append("配置缺少被代码引用的键: %s" % key)


def CheckTheme(settings, errors, console):
    """检查界面主题配置"""
    try:
        theme = GetTheme(settings)
    except Exception as error:
        errors.append("界面主题配置错误: %s" % error)
        return
    console.Line(
        "  [OK] %-12s %s (%s %dpt, 列表 %dpt)"
        % (
            "theme",
            theme["name"],
            theme["font_family"],
            theme["font_size"],
            theme["module_list_font_size"],
        )
    )


def CheckStress(settings, warnings, console):
    """检查压测配置可读"""
    try:
        from ...stress.paths import load_config as load_stress_config

        config = load_stress_config(settings)
    except Exception as error:
        warnings.append("压测配置不可用: %s" % error)
        return
    console.Line("  [OK] %-12s %s" % ("proto_dir", config["proto_dir"]))
    console.Line("  [OK] %-12s %s" % ("report_dir", config["report_dir"]))


def CheckCMake(settings, errors, console):
    """检查 CMake 可用"""
    try:
        path = FindCMake(settings, str(settings.Require("build.cmake_executable")))
    except Exception as error:
        errors.append("CMake 不可用: %s" % error)
        return
    console.Line("  [OK] %-12s %s" % ("cmake", path))


def CheckMysql(settings, warnings, console):
    """检查 MySQL 客户端可用"""
    try:
        path = FindMysql(
            settings,
            str(settings.Require("deploy.mysql_executable")),
            list(settings.Require("deploy.windows_mysql_search_versions")),
        )
    except Exception as error:
        warnings.append("MySQL 客户端不可用: %s" % error)
        return
    console.Line("  [OK] %-12s %s" % ("mysql", path))


def CheckPythonModule(name, purpose, warnings, console):
    """检查 Python 三方模块是否可导入"""
    try:
        __import__(name)
    except ImportError:
        warnings.append("缺少 Python 模块 %s (%s): pip install %s" % (name, purpose, name))
        return
    console.Line("  [OK] %-12s (%s)" % (name, purpose))


def CheckTkinter(warnings, console):
    """检查 GUI 是否可用"""
    if not IS_WINDOWS:
        console.Line("  [OK] 非 Windows 平台使用命令行模式")
        return
    if IsGuiAvailable():
        console.Line("  [OK] Tkinter GUI 可用")
        return
    warnings.append("Tkinter GUI 不可用, 入口会自动回退命令行模式")
