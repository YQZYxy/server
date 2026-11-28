#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MySQL 命令行工具封装.

备份, 恢复与执行 SQL 文件的模块共用:
    连接参数取自公共配置的 dbserver.Counter
    密码通过 MYSQL_PWD 环境变量传递, 不出现在命令行里
"""

import json
import os
import subprocess

from .errors import ModuleError
from .platform_utils import HIDDEN_PROCESS_FLAGS, IS_WINDOWS, ResolveTool

# Windows 下查找 mysqldump 时补查的安装目录版本
WINDOWS_MYSQL_VERSIONS = ("8.0", "8.4", "9.0")


def LoadCounter(settings):
    """读取公共配置里的 dbserver.Counter, 返回连接参数"""
    path = settings.Path("paths.baseconfig", must_exist=True)
    try:
        with open(path, "r", encoding="utf-8-sig") as handle:
            data = json.load(handle)
    except (OSError, json.JSONDecodeError) as error:
        raise ModuleError("读取公共配置失败: %s (%s)" % (path, error)) from error

    counter = data.get("dbserver", {}).get("Counter")
    if not isinstance(counter, dict):
        raise ModuleError("公共配置缺少 dbserver.Counter: %s" % path)
    for key in ("AddrIP", "UserName", "Password"):
        if not isinstance(counter.get(key), str) or not counter.get(key):
            raise ModuleError("公共配置缺少 dbserver.Counter.%s: %s" % (key, path))

    host = counter["AddrIP"].strip()
    if host.startswith("tcp://"):
        host = host[6:]
    return {
        "host": host,
        "port": int(settings.Require("deploy.mysql_port")),
        "user": counter["UserName"].strip(),
        "password": counter["Password"].strip(),
        "charset": str(settings.Require("deploy.mysql_character_set")),
    }


def _WindowsCandidates(name):
    """Windows 下 MySQL 常见安装目录里的同名工具"""
    if not IS_WINDOWS:
        return []
    exe_name = name + ".exe"
    return [
        os.path.join(r"C:\Program Files\MySQL\MySQL Server %s\bin" % version, exe_name)
        for version in WINDOWS_MYSQL_VERSIONS
    ]


def FindClient(settings):
    """查找 mysql 客户端"""
    configured = str(settings.Require("deploy.mysql_executable") or "").strip()
    try:
        return ResolveTool(settings, configured, _WindowsCandidates("mysql"))
    except ModuleError as error:
        raise ModuleError(
            "%s\n  请安装 MySQL 或在配置里设置 deploy.mysql_executable" % error
        ) from error


def FindDump(settings):
    """查找 mysqldump, 未配置时按命令名走 PATH"""
    deploy_section = settings.data.get("deploy") or {}
    configured = str(deploy_section.get("mysqldump_executable") or "").strip()
    if not configured:
        configured = "mysqldump"
    try:
        return ResolveTool(settings, configured, _WindowsCandidates("mysqldump"))
    except ModuleError as error:
        raise ModuleError(
            "%s\n  请安装 MySQL 或在配置里设置 deploy.mysqldump_executable" % error
        ) from error


def _Run(tool_exe, counter, args, stdin_path=None):
    """执行 mysql / mysqldump, 返回标准输出, 失败抛 ModuleError"""
    env = os.environ.copy()
    env["MYSQL_PWD"] = counter["password"]
    command = [
        tool_exe,
        "-h", counter["host"],
        "-P", str(counter["port"]),
        "-u", counter["user"],
        "--default-character-set=%s" % counter["charset"],
    ] + args

    stdin_handle = open(stdin_path, "rb") if stdin_path else None
    try:
        result = subprocess.run(
            command,
            stdin=stdin_handle,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            env=env,
            check=False,
            # 隐藏子进程控制台, GUI 下不会闪黑框
            creationflags=HIDDEN_PROCESS_FLAGS,
        )
    except OSError as error:
        raise ModuleError("执行 %s 失败: %s" % (os.path.basename(tool_exe), error)) from error
    finally:
        if stdin_handle:
            stdin_handle.close()

    stdout = (result.stdout or b"").decode("utf-8", errors="replace")
    stderr = (result.stderr or b"").decode("utf-8", errors="replace")
    if result.returncode != 0:
        raise ModuleError(
            (stderr or stdout).strip() or ("%s 退出码 %d" % (os.path.basename(tool_exe), result.returncode))
        )
    return stdout


def RunSql(mysql_exe, counter, args, stdin_path=None):
    """执行 mysql 命令"""
    return _Run(mysql_exe, counter, args, stdin_path)


def RunSqlFile(mysql_exe, counter, db_name, sql_path):
    """把 SQL 文件导入指定数据库"""
    if not os.path.isfile(sql_path):
        raise ModuleError("找不到 SQL 文件: %s" % sql_path)
    return _Run(mysql_exe, counter, [db_name], sql_path)


def RunSqlScript(mysql_exe, counter, sql_path):
    """执行自带 USE 语句的 SQL 脚本, 用于整库备份恢复"""
    if not os.path.isfile(sql_path):
        raise ModuleError("找不到 SQL 文件: %s" % sql_path)
    return _Run(mysql_exe, counter, [], sql_path)


def ListDatabases(mysql_exe, counter):
    """列出全部数据库名"""
    output = _Run(mysql_exe, counter, ["-N", "-B", "-e", "SHOW DATABASES"])
    return [line.strip() for line in output.splitlines() if line.strip()]


def DatabaseExists(mysql_exe, counter, db_name):
    """数据库是否存在"""
    return db_name in ListDatabases(mysql_exe, counter)


def DropDatabase(mysql_exe, counter, db_name):
    """删除数据库"""
    _Run(mysql_exe, counter, ["-e", "DROP DATABASE IF EXISTS `%s`" % db_name])


def DumpDatabase(dump_exe, counter, db_name, out_path, schema_only=False):
    """导出数据库到 .sql 文件

    默认带 --add-drop-database, 恢复时直接覆盖; schema_only 只导结构.
    """
    env = os.environ.copy()
    env["MYSQL_PWD"] = counter["password"]
    command = [
        dump_exe,
        "-h", counter["host"],
        "-P", str(counter["port"]),
        "-u", counter["user"],
        "--default-character-set=%s" % counter["charset"],
        "--single-transaction",
        "--quick",
        "--add-drop-database",
        "--databases", db_name,
    ]
    if schema_only:
        command.append("--no-data")

    folder = os.path.dirname(out_path)
    if folder:
        os.makedirs(folder, exist_ok=True)

    try:
        with open(out_path, "wb") as handle:
            result = subprocess.run(
                command,
                stdout=handle,
                stderr=subprocess.PIPE,
                env=env,
                check=False,
                # ????????, GUI ??????
                creationflags=HIDDEN_PROCESS_FLAGS,
            )
    except OSError as error:
        raise ModuleError("执行 mysqldump 失败: %s" % error) from error

    if result.returncode != 0:
        stderr = (result.stderr or b"").decode("utf-8", errors="replace").strip()
        raise ModuleError(stderr or ("mysqldump 退出码 %d" % result.returncode))
    return out_path


def DumpTablelessData(dump_exe, counter, db_name, out_path):
    """导出数据库数据, 不含建库语句, 便于导入到另一个库

    仍包含 CREATE TABLE, 适合导入到空库; 合并进已有表请用 DumpDataOnly.
    """
    return _DumpData(dump_exe, counter, db_name, out_path, data_only=False, insert_ignore=False)


def DumpDataOnly(dump_exe, counter, db_name, out_path, insert_ignore=False):
    """只导出数据, 不导出建表语句

    用于把源库数据合并进已经存在表的库:
        insert_ignore=True 时生成 INSERT IGNORE, 主键冲突的行保留目标数据
    """
    return _DumpData(dump_exe, counter, db_name, out_path, data_only=True,
                     insert_ignore=insert_ignore)


def _DumpData(dump_exe, counter, db_name, out_path, data_only, insert_ignore):
    """导出数据库, 按需去掉建表语句与冲突报错"""
    env = os.environ.copy()
    env["MYSQL_PWD"] = counter["password"]
    command = [
        dump_exe,
        "-h", counter["host"],
        "-P", str(counter["port"]),
        "-u", counter["user"],
        "--default-character-set=%s" % counter["charset"],
        "--single-transaction",
        "--quick",
        "--skip-add-locks",
    ]
    if data_only:
        command.append("--no-create-info")
        command.append("--skip-triggers")
    if insert_ignore:
        command.append("--insert-ignore")
    command.append(db_name)

    folder = os.path.dirname(out_path)
    if folder:
        os.makedirs(folder, exist_ok=True)

    try:
        with open(out_path, "wb") as handle:
            result = subprocess.run(
                command,
                stdout=handle,
                stderr=subprocess.PIPE,
                env=env,
                check=False,
                # ????????, GUI ??????
                creationflags=HIDDEN_PROCESS_FLAGS,
            )
    except OSError as error:
        raise ModuleError("执行 mysqldump 失败: %s" % error) from error

    if result.returncode != 0:
        stderr = (result.stderr or b"").decode("utf-8", errors="replace").strip()
        raise ModuleError(stderr or ("mysqldump 退出码 %d" % result.returncode))
    return out_path
