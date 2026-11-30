#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""发布打包模块.

把部署目录里的单实例打成一个可分发的压缩包:
    <实例>/
      *.exe  *.dll  (*.pdb)      可执行文件与运行库
      config/                    实例配置
      luascript/                 业务脚本
      dist/                      前端产物

包内可执行文件与实例目录同级, 解压后直接以该目录为工作目录运行.
"""

import os
import shutil
import time

from ...core import runtime_libs
from ...core.errors import ModuleError
from ...core.instances import (
    InstanceNameItems,
    LoadTargets,
)
from ...core.menu import Module, Option
from ...core.platform_utils import EXE_SUFFIX
from ...core.runner import ModuleRunner

# 可选打入包内的资源目录: (显示名, 目录名)
CONTENT_CHOICES = (
    ("config 实例配置", "config"),
    ("luascript 业务脚本", "luascript"),
    ("dist 前端产物", "dist"),
)

# 打包格式
FORMAT_CHOICES = (
    ("zip", "zip"),
    ("tar.gz", "gztar"),
)

# 临时打包目录名
PACK_TMP_DIR = ".pack_tmp"

# 版本号为空时使用的时间戳格式
VERSION_FORMAT = "%Y%m%d_%H%M%S"


class PackageModule(Module):
    """把实例打成发布包"""

    ID = "package"
    TITLE = "发布打包"
    DESCRIPTION = "把单实例的可执行文件, 配置与资源打成压缩包"

    OPTIONS = (
        Option("instance", "打包实例", "choice", items=InstanceNameItems),
        Option("version", "版本号", "string", default="",
               help_text="留空按时间戳命名, 例如 1.0.0"),
        Option("output_dir", "输出目录", "string",
               default_from="package.output_dir",
               help_text="相对仓库根, 包输出到该目录"),
        Option("archive_format", "压缩格式", "choice",
               default_from="package.archive_format",
               items=FORMAT_CHOICES),
        Option("include_pdb", "包含调试符号 pdb", "bool",
               default_from="package.include_pdb"),
        Option("contents", "附加资源", "multi_choice",
               default_from="package.contents",
               items=CONTENT_CHOICES),
    )

    def Run(self, context, options):
        return PackageRunner(context, options).Run()


class PackageRunner(ModuleRunner):
    """打包流程"""

    def Run(self):
        deploy_dir = self.m_settings.deploy_dir
        if not deploy_dir:
            raise ModuleError("尚未选择部署目录, 请先运行 python auto.py 选择")

        instance_name = str(self.m_options["instance"] or "").strip()
        if not instance_name:
            raise ModuleError("请选择要打包的实例")

        targets, _root, _blueprint = LoadTargets(self.m_settings)
        target = next((item for item in targets if item.name == instance_name), None)
        if target is None:
            raise ModuleError("实例清单里找不到实例: %s" % instance_name)
        if not os.path.isdir(target.path):
            raise ModuleError(
                "实例目录不存在: %s\n  请先运行创建服务器模块" % target.path
            )

        version = str(self.m_options["version"] or "").strip()
        if not version:
            version = time.strftime(VERSION_FORMAT)

        output_dir = self.ResolveOutputDir()
        os.makedirs(output_dir, exist_ok=True)
        stage_root = os.path.join(output_dir, PACK_TMP_DIR)
        stage_dir = os.path.join(stage_root, instance_name)

        self.m_console.Line("  实例: %s" % instance_name)
        self.m_console.Line("  版本: %s" % version)
        self.m_console.Line("  输出目录: %s" % output_dir)

        try:
            self.SyncRuntimeLibs(deploy_dir)
            self.StageFiles(deploy_dir, target, stage_dir)
            archive_base = os.path.join(output_dir, "%s_%s" % (instance_name, version))
            archive_path = shutil.make_archive(
                archive_base,
                self.m_options["archive_format"],
                root_dir=stage_root,
                base_dir=instance_name,
            )
        finally:
            shutil.rmtree(stage_root, ignore_errors=True)

        size = os.path.getsize(archive_path)
        self.m_console.Success(
            "  打包完成: %s (%.1f MB)" % (archive_path, size / (1024.0 * 1024.0))
        )
        return 0

    def SyncRuntimeLibs(self, deploy_dir):
        """打包前补齐部署目录的运行库

        正常情况下切换部署目录时已经复制过, 这里只兜底
        """
        lib_dir = self.m_settings.Path("paths.runtime_lib_dir")
        for name, _action in runtime_libs.SyncRuntimeLibs(lib_dir, deploy_dir):
            self.m_console.Line("  补齐运行库: %s" % name)

    def ResolveOutputDir(self):
        """输出目录, 相对路径按仓库根解析"""
        raw = str(self.m_options["output_dir"] or "").strip()
        if not raw:
            raise ModuleError("输出目录不能为空")
        if os.path.isabs(raw):
            return os.path.normpath(raw)
        return os.path.normpath(os.path.join(self.m_settings.project_root, raw))

    def StageFiles(self, deploy_dir, target, stage_dir):
        """把可执行文件, 运行库与可选资源复制到临时目录"""
        shutil.rmtree(stage_dir, ignore_errors=True)
        os.makedirs(stage_dir, exist_ok=True)

        include_pdb = bool(self.m_options["include_pdb"])
        copied = 0
        for service in target.services:
            exe_path = os.path.join(deploy_dir, service + EXE_SUFFIX)
            if not os.path.isfile(exe_path):
                raise ModuleError(
                    "部署目录缺少可执行文件: %s\n  请先运行编译打包模块" % exe_path
                )
            shutil.copy2(exe_path, os.path.join(stage_dir, os.path.basename(exe_path)))
            copied += 1

            if include_pdb:
                pdb_path = os.path.splitext(exe_path)[0] + ".pdb"
                if os.path.isfile(pdb_path):
                    shutil.copy2(pdb_path, os.path.join(stage_dir, os.path.basename(pdb_path)))
                    copied += 1

        # 部署根下的运行库
        for name in sorted(os.listdir(deploy_dir)):
            if not name.lower().endswith((".dll", ".so", ".dylib")):
                continue
            source = os.path.join(deploy_dir, name)
            if os.path.isfile(source):
                shutil.copy2(source, os.path.join(stage_dir, name))
                copied += 1

        # 可选资源目录
        for relative in self.m_options["contents"] or []:
            source = os.path.join(target.path, relative)
            if not os.path.isdir(source):
                self.m_console.Warn("  警告: 实例里没有 %s, 跳过" % relative)
                continue
            shutil.copytree(source, os.path.join(stage_dir, relative))
            self.m_console.Line("  %-12s 打入包内" % relative)

        self.m_console.Line("  已收集 %d 个文件" % copied)
