#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""发布打包模块.

所有实例共用同一份可执行文件与配置, 因此不需要选择实例. 打包内容:
    <包名>/
      *.exe  *.dll  (*.pdb)      工作目录里的可执行文件与运行库
      config/logicconfig/        仓库通用逻辑配置
      serverbaseconfig.json      公共配置
      serverlistconfig.json      分区清单 (网关选服用)
      luascript/                 业务脚本
      dist/                      前端产物

解压后以该目录为工作目录运行.
"""

import os
import shutil
import time

from ...core import runtime_libs
from ...core.errors import ModuleError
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

# 包内根目录名, 所有实例共用同一份可执行文件与配置
PACKAGE_BASE_NAME = "server"


class PackageModule(Module):
    """把工作目录打成发布包"""

    ID = "package"
    TITLE = "发布打包"
    DESCRIPTION = "把工作目录的可执行文件与仓库通用配置, 脚本, 前端资源打成统一压缩包"

    OPTIONS = (
        Option("version", "版本号", "string",
               default_from="package.version",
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
        work_dir = self.m_settings.work_dir
        if not work_dir:
            raise ModuleError("尚未选择工作目录, 请先运行 python auto.py 选择")

        version = str(self.m_options["version"] or "").strip()
        if not version:
            version = time.strftime(VERSION_FORMAT)

        output_dir = self.ResolveOutputDir()
        os.makedirs(output_dir, exist_ok=True)
        stage_root = os.path.join(output_dir, PACK_TMP_DIR)
        stage_dir = os.path.join(stage_root, PACKAGE_BASE_NAME)

        self.m_console.Line("  版本: %s" % version)
        self.m_console.Line("  输出目录: %s" % output_dir)

        try:
            self.SyncRuntimeLibs(work_dir)
            self.StageFiles(work_dir, stage_dir)
            self.StageContents(work_dir, stage_dir)
            archive_base = os.path.join(
                output_dir, "%s_%s" % (PACKAGE_BASE_NAME, version)
            )
            archive_path = shutil.make_archive(
                archive_base,
                self.m_options["archive_format"],
                root_dir=stage_root,
                base_dir=PACKAGE_BASE_NAME,
            )
        finally:
            shutil.rmtree(stage_root, ignore_errors=True)

        size = os.path.getsize(archive_path)
        self.m_console.Success(
            "  打包完成: %s (%.1f MB)" % (archive_path, size / (1024.0 * 1024.0))
        )
        return 0

    def SyncRuntimeLibs(self, work_dir):
        """打包前补齐工作目录的运行库

        正常情况下切换工作目录时已经复制过, 这里只兜底
        """
        lib_dir = self.m_settings.Path("paths.runtime_lib_dir")
        for name, _action in runtime_libs.SyncRuntimeLibs(lib_dir, work_dir):
            self.m_console.Line("  补齐运行库: %s" % name)

    def ResolveOutputDir(self):
        """输出目录, 相对路径按仓库根解析"""
        raw = str(self.m_options["output_dir"] or "").strip()
        if not raw:
            raise ModuleError("输出目录不能为空")
        if os.path.isabs(raw):
            return os.path.normpath(raw)
        return os.path.normpath(os.path.join(self.m_settings.project_root, raw))

    def StageFiles(self, work_dir, stage_dir):
        """把工作目录里的可执行文件与运行库复制到临时目录"""
        shutil.rmtree(stage_dir, ignore_errors=True)
        os.makedirs(stage_dir, exist_ok=True)

        services = [str(name) for name in self.m_settings.Get("build.sub_projects", list)]
        if not services:
            raise ModuleError("build.sub_projects 必须是非空数组")

        include_pdb = bool(self.m_options["include_pdb"])
        copied = 0
        for service in services:
            exe_path = os.path.join(work_dir, service + EXE_SUFFIX)
            if not os.path.isfile(exe_path):
                raise ModuleError(
                    "工作目录缺少可执行文件: %s\n  请先运行编译打包模块" % exe_path
                )
            shutil.copy2(exe_path, os.path.join(stage_dir, os.path.basename(exe_path)))
            copied += 1

            if include_pdb:
                pdb_path = os.path.splitext(exe_path)[0] + ".pdb"
                if os.path.isfile(pdb_path):
                    shutil.copy2(pdb_path, os.path.join(stage_dir, os.path.basename(pdb_path)))
                    copied += 1

        # 工作目录下的运行库
        for name in sorted(os.listdir(work_dir)):
            if not name.lower().endswith((".dll", ".so", ".dylib")):
                continue
            source = os.path.join(work_dir, name)
            if os.path.isfile(source):
                shutil.copy2(source, os.path.join(stage_dir, name))
                copied += 1

        self.m_console.Line("  已收集 %d 个文件" % copied)

    def StageContents(self, work_dir, stage_dir):
        """按勾选的附加资源复制仓库通用配置, 脚本与前端产物"""
        builders = {
            "config": self.StageConfig,
            "luascript": self.StageLua,
            "dist": self.StageDist,
        }
        for name in self.m_options["contents"] or []:
            builder = builders.get(str(name))
            if builder is not None:
                builder(work_dir, stage_dir)

    def StageConfig(self, work_dir, stage_dir):
        """复制仓库通用逻辑配置与工作目录里的公共配置/分区清单"""
        config_dir = os.path.join(stage_dir, "config")
        os.makedirs(config_dir, exist_ok=True)
        self.CopyDir(
            self.m_settings.Path("paths.logic_config_dir"),
            os.path.join(config_dir, "logicconfig"),
            "config/logicconfig",
        )

        for name in ("serverbaseconfig.json", "serverlistconfig.json"):
            source = os.path.join(work_dir, name)
            if not os.path.isfile(source):
                key = "paths.baseconfig" if name == "serverbaseconfig.json" else "paths.server_list"
                source = self.m_settings.Path(key, must_exist=True)
            shutil.copy2(source, os.path.join(stage_dir, name))
            self.m_console.Line("  %-24s 打入包内" % name)

        server_config = os.path.join(self.m_settings.project_root, "config", "serverconfig.json")
        if os.path.isfile(server_config):
            shutil.copy2(server_config, os.path.join(config_dir, "serverconfig.json"))
            self.m_console.Line("  %-24s 打入包内" % "config/serverconfig.json")
        else:
            # 实例统一使用同一份配置, 直接用公共骨架作为 serverconfig, 包内可直接运行
            shutil.copy2(
                os.path.join(stage_dir, "serverbaseconfig.json"),
                os.path.join(config_dir, "serverconfig.json"),
            )
            self.m_console.Line("  %-24s 打入包内" % "config/serverconfig.json")

    def StageLua(self, work_dir, stage_dir):
        """复制仓库 Lua 脚本"""
        self.CopyDir(
            self.m_settings.Path("paths.luascript_dir"),
            os.path.join(stage_dir, "luascript"),
            "luascript",
        )

    def StageDist(self, work_dir, stage_dir):
        """复制仓库前端产物"""
        self.CopyDir(
            self.m_settings.Path("paths.webui_dist"),
            os.path.join(stage_dir, "dist"),
            "dist",
        )

    def CopyDir(self, source, target, label):
        """复制目录到包内, 源目录不存在时给出警告"""
        if not os.path.isdir(source):
            self.m_console.Warn("  警告: 找不到 %s, 跳过" % source)
            return
        shutil.copytree(source, target, dirs_exist_ok=True)
        self.m_console.Line("  %-24s 打入包内" % label)
