#!/usr/bin/env python3
# -*- coding: utf-8 -*-
""".vscode 三份配置文件的生成入口."""

import os

from ....core.file_utils import WriteJsonIfChanged
from .constants import (
    CPP_PROPERTIES_FILE_NAME,
    LAUNCH_FILE_NAME,
    SETTINGS_FILE_NAME,
    VSCODE_DIR_NAME,
)
from .cppgen import BuildCppProperties
from .launch import BuildLaunchConfig
from .local import CheckIncludePaths, ResolveLocal
from .settingsgen import BuildSettings


def GenerateWorkspace(settings, console=None, options=None):
    """生成 .vscode 下的三个配置文件, 返回有变化的文件名

    options 为空时从本地记录读取, 构建/创建服务器自动刷新都走这条路径.
    """
    local = ResolveLocal(settings)
    if options:
        local.update({key: value for key, value in options.items() if key in local})

    vscode_dir = os.path.join(settings.project_root, VSCODE_DIR_NAME)
    os.makedirs(vscode_dir, exist_ok=True)

    cpp_properties = BuildCppProperties(local)
    CheckIncludePaths(settings, cpp_properties, console)

    changed = []
    files = (
        (LAUNCH_FILE_NAME, BuildLaunchConfig(settings, local)),
        (SETTINGS_FILE_NAME, BuildSettings(local)),
        (CPP_PROPERTIES_FILE_NAME, cpp_properties),
    )
    for name, data in files:
        path = os.path.join(vscode_dir, name)
        if WriteJsonIfChanged(path, data):
            changed.append(name)
            if console:
                console.Line("  %-24s write" % name)
    return changed
