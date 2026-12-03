#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""合服的 Module 定义与流程."""

import json
import os

from ....core.db_targets import BackupDir, DbInstanceItems, DbNameOf, DbTargets
from ....core.errors import ModuleError
from ....core.menu import Module, Option
from ....core.mysql_tools import (
    DatabaseExists,
    DropDatabase,
    DumpDatabase,
    DumpDataOnly,
    DumpTablelessData,
    FindClient,
    FindDump,
    LoadCounter,
    RunSql,
    RunSqlFile,
)
from ....core.options import ConfirmOption, InstanceOption
from ....core.runner import ModuleRunner
from ....core.settings import SERVER_CONFIG_FILE_NAME, write_json
from ...process import StartRunner, StopServices
from .constants import IMPORT_APPEND, IMPORT_CHOICES, IMPORT_SEPARATE, IMPORT_SKIP


class MergeServerModule(Module):
    """把源服数据合并到目标服"""

    ID = "merge_server"
    TITLE = "合服"
    DESCRIPTION = "停止相关实例, 备份目标库, 导出源库数据并写入 merged_server_ids"

    OPTIONS = (
        InstanceOption("合服服务器 (勾选要合并的实例)", "merge.servers", required=True,
                       database_only=True, name="servers"),
        Option("target", "目标服 (主服)", "choice",
               default_from="merge.target",
               default="",
               items=DbInstanceItems,
               layout="list",
               help_text="从勾选的合服服务器里选一个作为目标服, 其余作为源服"),
        Option("import_mode", "源数据导入方式", "choice",
               default_from="merge.import_mode",
               items=IMPORT_CHOICES,
               default=IMPORT_SKIP),
        Option("stop_first", "先停止相关实例", "bool",
               default_from="merge.stop_first", default=True),
        Option("backup_target", "备份目标库", "bool",
               default_from="merge.backup_target", default=True),
        Option("write_config", "写入 merged_server_ids", "bool",
               default_from="merge.write_config", default=True),
        Option("start_after", "完成后启动目标服", "bool",
               default_from="merge.start_after", default=False),
        ConfirmOption("跳过执行确认"),
    )

    def Run(self, context, options):
        return MergeRunner(context, options).Run()


class MergeRunner(ModuleRunner):
    """合服流程"""

    def __init__(self, context, options):
        super().__init__(context, options)
        self.m_backup_dir = ""

    def Run(self):
        target, sources, nodes = self.ResolveTargets()
        self.m_backup_dir = BackupDir(self.m_settings)

        self.m_console.Line("  目标服: %s (%s)" % (target.name, DbNameOf(nodes.get(target.name))))
        for item in sources:
            self.m_console.Line(
                "  源服:   %s (%s, server_id=%s)"
                % (item.name, DbNameOf(nodes.get(item.name)), nodes.get(item.name, {}).get("server_id"))
            )
        self.m_console.Line("  导入方式: %s" % self.m_options["import_mode"])

        if not self.m_options["assume_yes"]:
            if not self.m_console.Confirm("合服会修改数据库与实例配置, 确认继续?", False):
                self.m_console.Line("已取消")
                return 0

        counter = LoadCounter(self.m_settings)
        mysql_exe = FindClient(self.m_settings)
        dump_exe = FindDump(self.m_settings)

        if self.m_options["stop_first"]:
            self.StopInstances([target] + sources)

        if self.m_options["backup_target"]:
            self.BackupTarget(dump_exe, counter, target, nodes)

        for item in sources:
            self.MergeSource(mysql_exe, dump_exe, counter, target, item, nodes)

        if self.m_options["write_config"]:
            self.WriteMergedIds(target, sources, nodes)

        if self.m_options["start_after"]:
            self.StartTarget(target)

        self.m_console.Success("  合服流程完成")
        return 0

    def ResolveTargets(self):
        """校验并返回 (目标实例, 源实例列表, 节点映射)"""
        targets, nodes = DbTargets(self.m_settings)
        by_name = {target.name: target for target in targets}

        servers = [
            str(name).strip()
            for name in (self.m_options["servers"] or [])
            if str(name).strip()
        ]
        if not servers:
            raise ModuleError("请至少选择一个合服服务器")

        target_name = str(self.m_options["target"] or "").strip()
        if not target_name:
            raise ModuleError("请从合服服务器里选择目标服 (主服)")
        if target_name not in servers:
            raise ModuleError("目标服必须包含在勾选的合服服务器里: %s" % target_name)

        target = by_name.get(target_name)
        if target is None:
            raise ModuleError("目标服必须是带数据服的实例: %s" % target_name)

        names = [name for name in servers if name != target_name]
        if not names:
            raise ModuleError("请至少选择一个源服")

        sources = []
        for name in names:
            item = by_name.get(name)
            if item is None:
                self.m_console.Warn("  警告: 忽略没有数据服的实例: %s" % name)
                continue
            sources.append(item)
        if not sources:
            raise ModuleError("选择的源服都不可用")

        target_db = DbNameOf(nodes.get(target.name))
        for item in sources:
            if DbNameOf(nodes.get(item.name)) == target_db:
                raise ModuleError("源服与目标服使用同一个数据库: %s" % target_db)
        return target, sources, nodes

    def StopInstances(self, targets):
        """停止涉及的实例, 避免合服时还在写库"""
        names = [target.name for target in targets]
        self.m_console.Step("停止相关实例")
        StopServices(self.m_context, names, stop_webui=False)

    def BackupTarget(self, dump_exe, counter, target, nodes):
        """合服前先备份目标库, 出问题可以直接恢复"""
        db_name = DbNameOf(nodes.get(target.name))
        out_path = os.path.join(self.m_backup_dir, "%s_before_merge.sql" % db_name)
        self.m_console.Step("备份目标库")
        DumpDatabase(dump_exe, counter, db_name, out_path)
        self.m_console.Line(
            "  %s (%.1f KB)" % (out_path, os.path.getsize(out_path) / 1024.0)
        )

    def MergeSource(self, mysql_exe, dump_exe, counter, target, source, nodes):
        """导出并处理一个源服的数据"""
        target_db = DbNameOf(nodes.get(target.name))
        source_db = DbNameOf(nodes.get(source.name))
        mode = self.m_options["import_mode"]
        dump_path = os.path.join(
            self.m_backup_dir, "%s_to_%s.sql" % (source_db, target_db)
        )

        self.m_console.Step("导出源服 %s" % source.name)
        if mode == IMPORT_SKIP:
            # 完整导出, 交给外部工具处理
            DumpTablelessData(dump_exe, counter, source_db, dump_path)
            self.m_console.Line(
                "  %s (%.1f KB)" % (dump_path, os.path.getsize(dump_path) / 1024.0)
            )
            self.m_console.Line("  [跳过导入] 数据已保存, 可自行合并")
            return

        # 合并到已有表的库: 只导数据, 冲突行保留目标数据
        DumpDataOnly(dump_exe, counter, source_db, dump_path, insert_ignore=True)
        self.m_console.Line(
            "  %s (%.1f KB)" % (dump_path, os.path.getsize(dump_path) / 1024.0)
        )

        if mode == IMPORT_APPEND:
            RunSqlFile(mysql_exe, counter, target_db, dump_path)
            self.m_console.Success(
                "  已合并 %s -> %s (冲突行保留目标数据)" % (source_db, target_db)
            )
            return

        # 独立库: 先铺目标库, 再叠加源库, 得到两边都有的合并数据
        merge_db = "%s_merge_%s" % (target_db, source_db)
        target_dump = os.path.join(self.m_backup_dir, "%s_full.sql" % target_db)
        if DatabaseExists(mysql_exe, counter, merge_db):
            DropDatabase(mysql_exe, counter, merge_db)
        RunSql(
            mysql_exe, counter,
            ["-e", "CREATE DATABASE `%s` DEFAULT CHARACTER SET %s" % (merge_db, counter["charset"])],
        )

        self.m_console.Line("  导入目标库数据 %s -> %s" % (target_db, merge_db))
        DumpTablelessData(dump_exe, counter, target_db, target_dump)
        RunSqlFile(mysql_exe, counter, merge_db, target_dump)

        self.m_console.Line("  叠加源库数据 %s -> %s" % (source_db, merge_db))
        RunSqlFile(mysql_exe, counter, merge_db, dump_path)

        self.m_console.Success(
            "  合并库已生成: %s (目标结构+目标数据+源数据, 冲突行保留目标)"
            % merge_db
        )

    def WriteMergedIds(self, target, sources, nodes):
        """把源服 server_id 写进目标实例配置"""
        server_ids = []
        for item in sources:
            server_id = nodes.get(item.name, {}).get("server_id")
            if isinstance(server_id, int) and server_id > 0:
                server_ids.append(server_id)
        if not server_ids:
            raise ModuleError("源服清单里没有可用的 server_id")

        path = os.path.join(target.path, "config", SERVER_CONFIG_FILE_NAME)
        if not os.path.isfile(path):
            raise ModuleError(
                "目标实例配置不存在: %s\n  请先运行创建服务器模块生成实例" % path
            )
        with open(path, "r", encoding="utf-8-sig") as handle:
            data = json.load(handle)
        # 部署生成的实例配置一定带 extends, 缺了说明配置残缺, 写进去会让服务起不来
        if not isinstance(data.get("extends"), str):
            raise ModuleError(
                "目标实例配置缺少 extends, 已损坏: %s\n"
                "  请先运行创建服务器模块恢复配置" % path
            )
        plugin = data.get("plugin")
        if not isinstance(plugin, dict):
            plugin = {}
            data["plugin"] = plugin
        merged = plugin.get("merged_server_ids")
        if not isinstance(merged, list):
            merged = []
        for server_id in server_ids:
            if server_id not in merged:
                merged.append(server_id)
        plugin["merged_server_ids"] = sorted(merged)

        write_json(path, data)
        self.m_console.Line(
            "  %s: merged_server_ids = %s" % (target.name, plugin["merged_server_ids"])
        )
        self.m_console.Success("  已写入合服配置: %s" % path)

    def StartTarget(self, target):
        """合服完成后启动目标服"""
        self.m_console.Step("启动目标服")
        options = {
            "webui": False,
            "foreground": False,
            "open_log_windows": False,
            "instances": [target.name],
        }
        StartRunner(self.m_context, options).Run()
