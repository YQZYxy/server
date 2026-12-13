#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""CMakePresets.json 生成."""

import json
import os

from ....core.errors import ModuleError, ScriptError
from ....core.platform_utils import DetectDefaultGenerator, FindCMake, IS_WINDOWS
from ....core.topology import SERVER_GLOBAL, LoadTopology


def PresetPath(settings, path):
    """把路径转成 presets 里的写法, 项目内用 sourceDir 相对路径"""
    path = os.path.abspath(path)
    root = os.path.abspath(settings.project_root)
    try:
        relative = os.path.relpath(path, root)
    except ValueError:
        relative = ""
    if relative and not relative.startswith(".."):
        return "${sourceDir}/" + relative.replace("\\", "/")
    return path.replace("\\", "/")


def WriteFileIfChanged(console, path, text):
    """内容有变化才写文件, 避免每次构建都刷新时间戳"""
    old = ""
    if os.path.isfile(path):
        with open(path, "r", encoding="utf-8") as handle:
            old = handle.read()
    if old == text:
        return
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)
    console.Line("  已更新 %s" % os.path.basename(path))


def DebugGlobalInstance(settings, instance_name):
    """globalserver 调试时使用的实例名

    普通服与跨服连的是本分区中心, 中心服自己就跑 globalserver; 取不到时返回空,
    由 CMake 沿用 SERVER_DEBUG_INSTANCE.
    """
    if not instance_name:
        return ""
    try:
        topology = LoadTopology(settings)
    except ScriptError:
        return ""
    node = topology.Get(str(instance_name))
    if node is None:
        return ""
    if SERVER_GLOBAL in node.executables:
        return node.name
    hub = topology.HubOf(node)
    if hub is None or SERVER_GLOBAL not in hub.executables:
        return ""
    return hub.name


def SyncPresets(settings, console):
    """按当前配置生成 CMakePresets.json

    presets 是派生文件, 唯一来源是构建配置与 local.json 里的工作目录;
    生成后 VS / VS Code / 脚本共用同一份, 保证构建目录与输出目录一致.
    """
    cmake = FindCMake(settings, str(settings.Require("build.cmake_executable")))
    generator = str(settings.Require("build.cmake_generator") or "").strip()
    if not generator:
        generator = DetectDefaultGenerator(cmake)
    if not generator:
        raise ModuleError(
            "无法确定 CMake 生成器, 请在 %s 的 build.cmake_generator 中指定"
            % os.path.basename(settings.config_file)
        )

    build_root = settings.Path("build.build_root")
    output_dir = settings.work_dir

    base = {
        "name": "base",
        "hidden": True,
        "description": "由 auto.py 生成, 请勿手工修改",
        "generator": generator,
        "cacheVariables": {
            "CMAKE_CXX_STANDARD": "17",
            "CMAKE_CXX_STANDARD_REQUIRED": "ON",
            "CMAKE_C_STANDARD": "11",
            "CMAKE_C_STANDARD_REQUIRED": "ON",
        },
    }
    # Visual Studio 生成器需要显式指定架构, 其它生成器由工具自行决定
    if IS_WINDOWS and "Visual Studio" in generator:
        base["architecture"] = settings.Require("build.windows_arch")

    # 全量构建目标的名字随生成器不同: Visual Studio / Xcode 是 ALL_BUILD, 其它是 all;
    # 显式写进 build preset, 避免 CMake Tools 的生成任务在未记录构建目标时回落到 all,
    all_target_name = None
    if "Visual Studio" in generator or "Xcode" in generator:
        all_target_name = "ALL_BUILD"

    configure_presets = [base]
    build_presets = []
    # 调试工作目录必须落到实例目录
    instance_keys = {
        "debug": "build.debug_instance",
        "release": "build.release_instance",
    }
    for build_type, configuration in (("debug", "Debug"), ("release", "Release")):
        instance_name = settings.Require(instance_keys[build_type])
        configure_presets.append(
            {
                "name": build_type,
                "displayName": "%s 配置" % configuration,
                "inherits": "base",
                "binaryDir": PresetPath(settings, os.path.join(build_root, build_type)),
                "cacheVariables": {
                    "CMAKE_BUILD_TYPE": configuration,
                    # 可执行文件直接输出到工作目录
                    "SERVER_OUTPUT_DIR": PresetPath(settings, output_dir),
                    "SERVER_WORK_DIR": PresetPath(settings, output_dir),
                    # VS / CMake Tools 调试工作目录的实例子目录
                    "SERVER_DEBUG_INSTANCE": instance_name,
                    # globalserver 跟着中心服实例走, 与普通服分开调试
                    "SERVER_DEBUG_GLOBAL_INSTANCE": DebugGlobalInstance(
                        settings, instance_name
                    ),
                },
            }
        )
        build_preset = {
            "name": build_type,
            "displayName": "构建 %s" % configuration,
            "configurePreset": build_type,
            "configuration": configuration,
        }
        if all_target_name:
            build_preset["targets"] = [all_target_name]
        build_presets.append(build_preset)

    presets = {
        "version": 3,
        "cmakeMinimumRequired": {"major": 3, "minor": 16, "patch": 0},
        "configurePresets": configure_presets,
        "buildPresets": build_presets,
    }
    WriteFileIfChanged(
        console,
        os.path.join(settings.project_root, "CMakePresets.json"),
        json.dumps(presets, indent=2, ensure_ascii=False) + "\n",
    )
