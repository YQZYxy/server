#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""前端构建与实例资源同步."""

import os
import shutil

from ....core.errors import ModuleError
from ....core.platform_utils import RemovePath, ResolveTool, RunStreaming
from ....core.settings import SERVER_CONFIG_FILE_NAME


def MirrorDirectory(source, target):
    """先删除目标再复制, 与源目录保持一致"""
    if not os.path.isdir(source):
        return
    RemovePath(target)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    shutil.copytree(source, target)


def BuildWebui(settings, console, build_mode):
    """构建前端, 产物只同步进实例目录, 工作目录不放前端资源"""
    webui_dir = settings.Path("paths.webui_dir", must_exist=True)
    dist_dir = settings.Path("paths.webui_dist")
    if not os.path.isdir(webui_dir):
        raise ModuleError("前端目录不存在: %s" % webui_dir)

    console.Step("构建前端")
    npm = ResolveTool(settings, "npm")
    need_install = False
    if build_mode == "clean" and settings.Require("build.webui_install_on_clean"):
        need_install = True
    if not os.path.isdir(os.path.join(webui_dir, "node_modules")):
        need_install = True

    if need_install:
        console.Line("  安装前端依赖 ...")
        code = RunStreaming([npm, "install"], webui_dir, console)
        if code != 0:
            raise ModuleError("前端依赖安装失败 (退出码 %d)" % code)

    console.Line("  构建前端 ...")
    code = RunStreaming([npm, "run", "build"], webui_dir, console)
    if code != 0:
        raise ModuleError("前端构建失败 (退出码 %d)" % code)

    if not os.path.isdir(dist_dir):
        raise ModuleError("前端构建完成但未找到产物目录: %s" % dist_dir)
    # 工作目录只留可执行文件, 实例与公共配置, 前端产物只同步进各实例目录
    console.Success("  前端产物已就绪: %s" % dist_dir)


def SyncInstances(settings, console, output_dir, webui_only=False):
    """把逻辑配置与前端产物同步到所有实例目录"""
    console.Step("同步实例资源")
    logic_dir = settings.Path("paths.logic_config_dir", must_exist=True)
    dist_dir = settings.Path("paths.webui_dist")

    count = 0
    for name in sorted(os.listdir(output_dir)):
        instance_dir = os.path.join(output_dir, name)
        if not os.path.isdir(instance_dir):
            continue
        if not os.path.isfile(os.path.join(instance_dir, "config", SERVER_CONFIG_FILE_NAME)):
            continue

        if not webui_only and os.path.isdir(logic_dir):
            MirrorDirectory(logic_dir, os.path.join(instance_dir, "config", "logicconfig"))
        if os.path.isdir(dist_dir):
            MirrorDirectory(dist_dir, os.path.join(instance_dir, "dist"))
        count += 1

    if count:
        console.Success("  实例资源已同步: %d 个" % count)
    else:
        console.Warn(
            "  提示: 未发现实例目录, 首次部署请在打包后运行创建服务器模块"
        )
