#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""c_cpp_properties.json 生成."""

from ....core.instances import SERVER_DB, SERVER_GATEWAY, SERVER_GLOBAL, SERVER_LOGIC
from .constants import (
    DEFAULT_CPP_DEFINES,
    DEFAULT_DB_INCLUDES,
    DEFAULT_LOGIC_INCLUDES,
    DEFAULT_SERVICE_DIRS,
    DEFAULT_SHARED_INCLUDES,
)
from .options import ParseList, ParseServiceDirs


def CppConfiguration(service, service_dirs, local):
    """单个 IntelliSense 配置, service 为空表示全部服务器"""
    shared = list(DEFAULT_SHARED_INCLUDES) + ParseList(local.get("shared_includes"))
    logic = list(DEFAULT_LOGIC_INCLUDES) + ParseList(local.get("logic_includes"))
    db = list(DEFAULT_DB_INCLUDES) + ParseList(local.get("db_includes"))
    global_extra = ParseList(local.get("global_includes"))

    if service:
        name = service
        includes = ["${workspaceFolder}", "${workspaceFolder}/%s/**" % service_dirs[service]]
        if service == SERVER_LOGIC:
            includes.extend(logic)
        elif service == SERVER_DB:
            includes.extend(db)
        elif service == SERVER_GLOBAL:
            includes.extend(global_extra)
        includes.extend(shared)
    else:
        name = "allserver"
        includes = ["${workspaceFolder}"]
        includes.extend(
            "${workspaceFolder}/%s/**" % service_dirs[item] for item in DEFAULT_SERVICE_DIRS
        )
        includes.extend(logic)
        includes.extend(shared)
        includes.extend(db)
        includes.extend(global_extra)

    defines = list(DEFAULT_CPP_DEFINES)
    for define in ParseList(local.get("extra_defines")):
        if define not in defines:
            defines.append(define)

    return {
        "name": name,
        "includePath": includes,
        "defines": defines,
        "compilerPath": "cl.exe",
        "cStandard": "c11",
        "cppStandard": "c++17",
        "intelliSenseMode": "windows-msvc-x64",
        "browse": {
            "path": ["${workspaceFolder}"],
            "limitSymbolsToIncludedHeaders": True,
        },
    }


def BuildCppProperties(local):
    """按服务生成 IntelliSense 配置"""
    service_dirs = ParseServiceDirs(local.get("service_dirs"))
    configurations = [
        CppConfiguration(SERVER_GATEWAY, service_dirs, local),
        CppConfiguration(SERVER_LOGIC, service_dirs, local),
        CppConfiguration(SERVER_GLOBAL, service_dirs, local),
        CppConfiguration(SERVER_DB, service_dirs, local),
        CppConfiguration("", service_dirs, local),
    ]
    return {
        "configurations": configurations,
        "version": 4,
    }
