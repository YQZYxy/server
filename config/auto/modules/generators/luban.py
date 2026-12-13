#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Luban 配置表导出模块."""

import glob
import os
import shutil

from ...core import luban
from ...core.errors import ModuleError
from ...core.menu import Module, Option
from ...core.runner import ModuleRunner


def TableFileItems(context):
    """配置表文件下拉: 配置表目录下的 xlsx"""
    try:
        names = luban.ListTableFiles(context.settings)
    except ModuleError:
        return []
    return [(name, name) for name in names]


def TableFileTips(context):
    """每个 xlsx 导出哪些配置, 作为列表里的说明"""
    try:
        mapping = luban.TablesByFile(context.settings)
    except ModuleError:
        return {}
    return {
        name: ", ".join(table.get("output") or table["name"] for table in tables)
        for name, tables in mapping.items()
    }


def TableDataDir(context):
    """配置表目录, 供双击打开与打开目录使用"""
    try:
        return luban.DataDir(context.settings)
    except ModuleError:
        return ""


class ConfigTableModule(Module):
    """导出 Luban 配置表"""

    ID = "config_table"
    TITLE = "导出配置"
    DESCRIPTION = "调用 Luban 导出 Lua/JSON 配置, 可只生成勾选的表"

    OPTIONS = (
        Option("tables", "配置表 (勾选后只生成这些, 全不选=全部)", "multi_choice",
               default_from="config_table.tables",
               items=TableFileItems,
               item_tips=TableFileTips,
               dir_from=TableDataDir,
               dir_config_key="config_table.data_dir",
               layout="file",
               help_text="双击条目打开表格, 支持查找与切换目录"),
        Option("refresh", "清理上次生成过但本次未生成的旧文件", "bool",
               default_from="config_table.refresh", default=False),
    )

    def Run(self, context, options):
        return ConfigTableRunner(context, options).Run()


class ConfigTableRunner(ModuleRunner):
    """配置表生成流程"""

    def __init__(self, context, options):
        super().__init__(context, options)
        self.m_outputs = []
        self.m_schema = []

    def Run(self):
        self.Prepare()
        table_names = luban.TablesOfFiles(self.m_settings, self.m_options.get("tables"))
        if not table_names:
            raise ModuleError(
                "勾选的文件里没有可导出的表, 请检查表定义: %s"
                % luban.TABLE_SCHEMA_FILE
            )

        if len(table_names) >= len(self.m_schema):
            self.m_console.Line("  生成范围: 全部 %d 张表" % len(table_names))
        else:
            self.m_console.Line(
                "  生成范围: %d 张表 (%s)" % (len(table_names), ", ".join(table_names))
            )

        failed = []
        for cfg in self.m_outputs:
            if not self.GenerateOne(cfg, table_names):
                failed.append(cfg["target"])

        if failed:
            raise ModuleError("配置表生成失败: %s" % ", ".join(failed))
        self.m_console.Success("  配置表生成完成")
        return 0

    def Prepare(self):
        """把配置里的输出目标读出来并校验"""
        outputs = self.m_settings.Require("config_table.outputs")
        if not isinstance(outputs, list) or not outputs:
            raise ModuleError("config_table.outputs 必须是非空数组")
        for item in outputs:
            if not isinstance(item, dict):
                raise ModuleError("config_table.outputs 元素必须是对象")
            for key in ("type", "target", "path", "output_key"):
                if not isinstance(item.get(key), str) or not item.get(key):
                    raise ModuleError("config_table.outputs 缺少字符串字段 %s" % key)
        self.m_outputs = outputs
        self.m_schema = luban.LoadSchema(self.m_settings)

    def GenerateOne(self, cfg, table_names):
        """单个输出目标: 暂存生成 -> 复制到正式目录 -> 清理旧产物 -> 重建加载器"""
        target = cfg["target"]
        output_dir = luban.OutputDir(self.m_settings, cfg)
        os.makedirs(output_dir, exist_ok=True)
        staging = luban.StagingDir(self.m_settings, cfg)

        self.m_console.Step("[%s] 生成 -> %s" % (target, output_dir))
        if not luban.RunLuban(
            self.m_settings, cfg, staging, table_names,
            len(self.m_schema), self.m_console,
        ):
            self.m_console.Error("  [错误] %s 配置生成失败" % target)
            return False

        produced = sorted(
            os.path.basename(path)
            for path in glob.glob(os.path.join(staging, "*"))
            if os.path.isfile(path)
        )
        if not produced:
            self.m_console.Warn("  [注意] 暂存目录没有生成任何文件")
            return False

        # 只覆盖同名文件, 输出目录里的其它文件原样保留
        for name in produced:
            shutil.copy2(os.path.join(staging, name), os.path.join(output_dir, name))
        self.m_console.Line("  已写入 %d 个文件" % len(produced))

        is_full_run = len(table_names) >= len(self.m_schema)
        if is_full_run and self.m_options.get("refresh"):
            removed = luban.CleanStaleFiles(self.m_settings, cfg, produced)
            if removed:
                self.m_console.Line(
                    "  清理旧产物 %d 个: %s" % (len(removed), ", ".join(removed))
                )
        if is_full_run:
            luban.SaveManifest(self.m_settings, cfg, produced)

        if cfg.get("gen_loader"):
            count = luban.WriteLoader(output_dir)
            self.m_console.Line(
                "  加载器 %s 收录 %d 个配置" % (luban.LOADER_FILE_NAME, count)
            )
        return True
