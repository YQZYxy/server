#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""应用 SQL 变更模块.

把 sql 目录里的变更脚本应用到勾选的实例数据库:
    表结构变更, 数据修补都走这里, 不用手工连库执行
执行前打印影响范围并二次确认.
"""

import os

from ...core.db_targets import DbNameOf, FilterDbTargets
from ...core.errors import ModuleError
from ...core.menu import Module, Option
from ...core.mysql_tools import FindClient, LoadCounter, RunSqlFile
from ...core.options import ConfirmOption, InstanceOption
from ...core.runner import ModuleRunner
# 默认变更脚本, 相对 sql 目录
DEFAULT_SCRIPT = "sql_change.sql"


def SqlDir(settings):
    """sql 目录, 取建表脚本所在目录"""
    return os.path.dirname(settings.Path("paths.mysql_schema", must_exist=True))


def SqlFileItems(context):
    """SQL 文件下拉: sql 目录下的 .sql"""
    folder = SqlDir(context.settings)
    if not os.path.isdir(folder):
        return []
    names = sorted(
        name for name in os.listdir(folder) if name.lower().endswith(".sql")
    )
    return [(name, name) for name in names]


class SqlChangeModule(Module):
    """把 SQL 变更脚本应用到实例数据库"""

    ID = "sql_change"
    TITLE = "应用SQL变更"
    DESCRIPTION = "把 sql 目录里的变更脚本执行到勾选的实例数据库"

    OPTIONS = (
        Option("script", "SQL 脚本", "choice",
               default_from="sql_change.script",
               default=DEFAULT_SCRIPT,
               items=SqlFileItems,
               editable=True,
               help_text="sql 目录里的 .sql, 也可直接输入其它绝对路径"),
        InstanceOption("目标实例", "sql_change.instances", required=True, database_only=True),
        ConfirmOption("跳过执行确认"),
    )

    def Run(self, context, options):
        return SqlChangeRunner(context, options).Run()


class SqlChangeRunner(ModuleRunner):
    """变更执行流程"""

    def Run(self):
        script_path = self.ResolveScript()
        targets, nodes = FilterDbTargets(self.m_context, self.m_options["instances"])
        counter = LoadCounter(self.m_settings)
        mysql_exe = FindClient(self.m_settings)

        self.m_console.Line("  脚本: %s" % script_path)
        self.m_console.Line("  数据库: %s:%d" % (counter["host"], counter["port"]))
        for target in targets:
            self.m_console.Line(
                "  目标: %-10s %s" % (target.name, DbNameOf(nodes.get(target.name)))
            )

        if not self.m_options["assume_yes"]:
            if not self.m_console.Confirm("确认在以上数据库执行变更?", False):
                self.m_console.Line("已取消")
                return 0

        for target in targets:
            db_name = DbNameOf(nodes.get(target.name))
            self.m_console.Line("  [执行] %s: %s" % (target.name, db_name))
            RunSqlFile(mysql_exe, counter, db_name, script_path)

        self.m_console.Success("  已应用到 %d 个数据库" % len(targets))
        return 0

    def ResolveScript(self):
        """脚本路径, 相对路径按 sql 目录解析"""
        raw = str(self.m_options["script"] or "").strip()
        if not raw:
            raise ModuleError("请选择 SQL 脚本")
        if os.path.isabs(raw):
            path = raw
        else:
            path = os.path.join(SqlDir(self.m_settings), raw)
        if not os.path.isfile(path):
            raise ModuleError("SQL 脚本不存在: %s" % path)
        return path
