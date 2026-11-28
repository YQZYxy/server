#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""数据库备份与恢复模块.

备份: 勾选实例, 导出各自的数据库到 <部署目录>/<backup_dir>/<库名>_<时间戳>.sql
恢复: 选择备份文件, 校验库名一致后导入实例数据库

连接参数取自公共配置的 dbserver.Counter, 密码走 MYSQL_PWD 环境变量.
"""

import os
import time

from ...core.db_targets import (
    BackupDir,
    DbInstanceItems,
    DbNameOf,
    DbTargets,
    FilterDbTargets,
)
from ...core.errors import ModuleError
from ...core.menu import Module, Option
from ...core.mysql_tools import (
    DumpDatabase,
    FindClient,
    FindDump,
    LoadCounter,
    RunSqlScript,
)
from ...core.options import ConfirmOption, InstanceOption
from ...core.runner import ModuleRunner

# 备份文件名里的时间戳格式
STAMP_FORMAT = "%Y%m%d_%H%M%S"

# 恢复前扫描备份文件头部查找库名的最大行数
HEADER_SCAN_LINES = 200


def BackupFileItems(context):
    """备份文件下拉: 备份目录里的 .sql, 按修改时间倒序"""
    items = []
    try:
        folder = BackupDir(context.settings)
    except Exception:
        return items
    if not os.path.isdir(folder):
        return items

    names = [name for name in os.listdir(folder) if name.lower().endswith(".sql")]
    names.sort(
        key=lambda name: os.path.getmtime(os.path.join(folder, name)),
        reverse=True,
    )
    return [(name, name) for name in names]


def ReadBackupDatabase(path):
    """读取备份文件里的目标库名, 找不到返回空串"""
    try:
        with open(path, "r", encoding="utf-8", errors="replace") as handle:
            for index, line in enumerate(handle):
                if index > HEADER_SCAN_LINES:
                    break
                text = line.strip()
                if not text.upper().startswith("USE `") or not text.endswith("`;"):
                    continue
                return text[5:-2]
    except OSError:
        return ""
    return ""


class BackupDbModule(Module):
    """备份实例数据库"""

    ID = "backup_db"
    TITLE = "备份数据库"
    DESCRIPTION = "按勾选的实例导出数据库到备份目录"

    OPTIONS = (
        InstanceOption("备份实例", required=True, database_only=True),
        Option("schema_only", "只备份表结构", "bool", default=False,
               help_text="勾选后不导出数据, 适合比对表结构"),
    )

    def Run(self, context, options):
        return BackupDbRunner(context, options).Run()


class BackupDbRunner(ModuleRunner):
    """备份流程"""

    def Run(self):
        counter = LoadCounter(self.m_settings)
        dump_exe = FindDump(self.m_settings)
        folder = BackupDir(self.m_settings)
        targets, nodes = FilterDbTargets(self.m_context, self.m_options["instances"])

        self.m_console.Line("  数据库: %s:%d" % (counter["host"], counter["port"]))
        self.m_console.Line("  备份目录: %s" % folder)
        stamp = time.strftime(STAMP_FORMAT)

        created = []
        for target in targets:
            db_name = DbNameOf(nodes.get(target.name))
            out_path = os.path.join(folder, "%s_%s.sql" % (db_name, stamp))
            self.m_console.Line("  [备份] %s: %s" % (target.name, db_name))
            DumpDatabase(
                dump_exe, counter, db_name, out_path,
                schema_only=bool(self.m_options["schema_only"]),
            )
            size = os.path.getsize(out_path)
            self.m_console.Line("         %s (%.1f KB)" % (os.path.basename(out_path), size / 1024.0))
            created.append(out_path)

        self.m_console.Success("  已备份 %d 个数据库" % len(created))
        return 0


class RestoreDbModule(Module):
    """从备份文件恢复实例数据库"""

    ID = "restore_db"
    TITLE = "恢复数据库"
    DESCRIPTION = "选择备份文件导入实例数据库, 导入前校验库名一致"

    OPTIONS = (
        Option("instance", "恢复实例", "choice", items=DbInstanceItems),
        Option("backup_file", "备份文件", "choice",
               items=BackupFileItems,
               editable=True,
               help_text="备份目录里的 .sql, 也可直接输入其它绝对路径"),
        ConfirmOption("跳过恢复确认"),
    )

    def Run(self, context, options):
        return RestoreDbRunner(context, options).Run()


class RestoreDbRunner(ModuleRunner):
    """恢复流程"""

    def Run(self):
        instance_name = str(self.m_options["instance"] or "").strip()
        if not instance_name:
            raise ModuleError("请选择恢复实例")

        targets, nodes = DbTargets(self.m_settings)
        target = next((item for item in targets if item.name == instance_name), None)
        if target is None:
            raise ModuleError("找不到带数据服的实例: %s" % instance_name)
        db_name = DbNameOf(nodes.get(target.name))

        backup_path = self.ResolveBackupPath()
        file_db = ReadBackupDatabase(backup_path)
        if file_db and file_db != db_name:
            raise ModuleError(
                "备份文件的库名与实例不一致: 文件=%s, 实例库=%s\n"
                "  跨库恢复请改用合服模块" % (file_db, db_name)
            )

        counter = LoadCounter(self.m_settings)
        mysql_exe = FindClient(self.m_settings)
        size = os.path.getsize(backup_path)

        self.m_console.Line("  实例: %s" % target.name)
        self.m_console.Line("  数据库: %s @ %s:%d" % (db_name, counter["host"], counter["port"]))
        self.m_console.Line("  备份文件: %s (%.1f KB)" % (backup_path, size / 1024.0))

        if not self.m_options["assume_yes"]:
            if not self.m_console.Confirm("确认用备份覆盖当前数据库?", False):
                self.m_console.Line("已取消")
                return 0

        self.m_console.Line("  [恢复] 导入 %s ..." % os.path.basename(backup_path))
        RunSqlScript(mysql_exe, counter, backup_path)
        self.m_console.Success("  恢复完成: %s" % db_name)
        return 0

    def ResolveBackupPath(self):
        """备份文件路径, 相对路径按备份目录解析"""
        raw = str(self.m_options["backup_file"] or "").strip()
        if not raw:
            raise ModuleError("请选择备份文件")
        if os.path.isabs(raw):
            path = raw
        else:
            path = os.path.join(BackupDir(self.m_settings), raw)
        if not os.path.isfile(path):
            raise ModuleError("备份文件不存在: %s" % path)
        return path
