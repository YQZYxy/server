#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署过程中的 MySQL 数据库操作."""

import os
import subprocess

from ....core.errors import ModuleError
from ....core.platform_utils import FindMysql, HIDDEN_PROCESS_FLAGS
from ....core.topology import SERVER_DB
from . import runtime


def find_mysql():
    """查找 mysql 客户端, 找不到直接报错"""
    try:
        return FindMysql(
            runtime.SETTINGS,
            str(runtime.SETTINGS.Require("deploy.mysql_executable")),
            runtime.MYSQL_SEARCH_VERSIONS,
        )
    except ModuleError as error:
        raise ModuleError(
            "%s\n  请安装 MySQL 或在 %s 中配置 deploy.mysql_executable"
            % (error, os.path.basename(runtime.SETTINGS.config_file))
        ) from error


def mysql_counter(base):
    """数据库连接参数, 取自公共配置的 Counter"""
    counter = base.get("dbserver", {}).get("Counter")
    if not isinstance(counter, dict):
        raise ModuleError("公共配置缺少 dbserver.Counter")
    for key in ("AddrIP", "UserName", "Password"):
        if not isinstance(counter.get(key), str) or not counter.get(key):
            raise ModuleError("公共配置缺少 dbserver.Counter.%s" % key)
    host = counter["AddrIP"].strip()
    if host.startswith("tcp://"):
        host = host[6:]
    return {
        "host": host,
        "port": runtime.MYSQL_PORT,
        "user": counter["UserName"].strip(),
        "password": counter["Password"].strip(),
    }


def run_mysql(mysql_exe, counter, args, stdin_path=None, capture=False):
    """执行 mysql 命令, 密码走 MYSQL_PWD 环境变量避免命令行告警"""
    env = os.environ.copy()
    env["MYSQL_PWD"] = counter["password"]
    command = [
        mysql_exe,
        "-h", counter["host"],
        "-P", str(counter["port"]),
        "-u", counter["user"],
        "--default-character-set=%s" % runtime.MYSQL_CHARSET,
    ] + args

    stdin_handle = open(stdin_path, "rb") if stdin_path else None
    try:
        # 始终捕获输出, 失败时才能把 mysql 的真实报错带回给调用方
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
    finally:
        if stdin_handle:
            stdin_handle.close()

    stdout = result.stdout or b""
    stderr = result.stderr or b""
    if isinstance(stdout, bytes):
        stdout = stdout.decode("utf-8", errors="replace")
    if isinstance(stderr, bytes):
        stderr = stderr.decode("utf-8", errors="replace")

    if result.returncode != 0:
        raise RuntimeError((stderr or stdout).strip() or ("mysql 退出码 %d" % result.returncode))
    if capture:
        return stdout
    if stdout.strip():
        print(stdout.rstrip())
    return stdout


def database_exists(mysql_exe, counter, db_name):
    output = run_mysql(
        mysql_exe,
        counter,
        ["-N", "-B", "-e", "SHOW DATABASES LIKE '%s'" % db_name],
        capture=True,
    )
    return db_name in output.split()


def create_database(mysql_exe, counter, db_name):
    run_mysql(
        mysql_exe,
        counter,
        ["-e", "CREATE DATABASE IF NOT EXISTS `%s` DEFAULT CHARACTER SET %s"
         % (db_name, runtime.MYSQL_CHARSET)],
    )


def drop_database(mysql_exe, counter, db_name):
    run_mysql(mysql_exe, counter, ["-e", "DROP DATABASE IF EXISTS `%s`" % db_name])


def import_schema(mysql_exe, counter, db_name):
    if not runtime.MYSQL_SCHEMA_PATH.is_file():
        raise ModuleError("找不到建表脚本 %s" % runtime.MYSQL_SCHEMA_PATH)
    run_mysql(mysql_exe, counter, [db_name], stdin_path=str(runtime.MYSQL_SCHEMA_PATH))


def db_nodes(nodes):
    """筛选出带 dbserver 的节点"""
    return [node for node in nodes if SERVER_DB in node.executables]


def prepare_databases(base, nodes, dry_run):
    """为每个带数据服的实例创建数据库, 已存在的库不覆盖"""
    targets = db_nodes(nodes)
    if not targets:
        return

    mysql_exe = find_mysql()
    counter = mysql_counter(base)
    print("数据库: %s:%d" % (counter["host"], counter["port"]))
    for node in targets:
        db_name = node.db_name
        if dry_run:
            print("    %-12s %-22s (dry-run)" % (node.name, db_name))
            continue
        try:
            if database_exists(mysql_exe, counter, db_name):
                print("    %-12s %-22s 已存在, 跳过初始化" % (node.name, db_name))
                continue
            create_database(mysql_exe, counter, db_name)
            import_schema(mysql_exe, counter, db_name)
            print("    %-12s %-22s 已创建并导入表结构" % (node.name, db_name))
        except RuntimeError as error:
            raise ModuleError("%s 数据库初始化失败: %s" % (node.name, error)) from error


def reset_database(base, node):
    """删除并重建指定服的数据库"""
    mysql_exe = find_mysql()
    counter = mysql_counter(base)
    db_name = node.db_name
    print("重置数据库: %s (%s)" % (db_name, node.name))
    try:
        drop_database(mysql_exe, counter, db_name)
        create_database(mysql_exe, counter, db_name)
        import_schema(mysql_exe, counter, db_name)
    except RuntimeError as error:
        raise ModuleError("%s 重置失败: %s" % (db_name, error)) from error
    print("[完成] %s 已重建并导入表结构" % db_name)
