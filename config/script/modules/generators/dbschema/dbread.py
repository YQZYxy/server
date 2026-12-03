#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MySQL 连接配置读取与表结构查询."""

import json
import os

from ....core.errors import ModuleError
from . import runtime

try:
    import pymysql
except ImportError:
    pymysql = None


def IsPymysqlReady():
    """pymysql 是否可用"""
    return pymysql is not None


def read_db_config(database):
    """从公共配置中读取 MySQL 连接信息"""
    if not os.path.isfile(runtime.SOURCE_CONFIG):
        raise ModuleError("配置文件不存在: %s" % runtime.SOURCE_CONFIG)

    with open(runtime.SOURCE_CONFIG, "r", encoding="utf-8-sig") as f:
        cfg = json.load(f)

    counter = cfg
    for part in runtime.COUNTER_PATH.split("."):
        if not isinstance(counter, dict) or part not in counter:
            raise ModuleError(
                "配置文件中未找到 %s 节点: %s" % (runtime.COUNTER_PATH, runtime.SOURCE_CONFIG)
            )
        counter = counter[part]
    if not isinstance(counter, dict):
        raise ModuleError("%s 必须是对象: %s" % (runtime.COUNTER_PATH, runtime.SOURCE_CONFIG))

    for key in ("AddrIP", "UserName", "Password"):
        if not isinstance(counter.get(key), str) or not counter.get(key):
            raise ModuleError(
                "配置缺少 %s.%s: %s" % (runtime.COUNTER_PATH, key, runtime.SOURCE_CONFIG)
            )

    host = counter["AddrIP"].strip()
    # pymysql 需要纯主机名, 去掉协议前缀
    if host.startswith("tcp://"):
        host = host[6:]

    return {
        "host": host,
        "port": runtime.PORT,
        "user": counter["UserName"].strip(),
        "password": counter["Password"].strip(),
        "database": database,
        "db_version": runtime.DB_VERSION,
    }


def get_all_tables_and_fields(config):
    """读取所有表和字段信息"""
    table_fields = {}

    # 去掉 tcp:// 前缀用于 pymysql 连接
    host_raw = config["host"]
    if host_raw.startswith("tcp://"):
        host_raw = host_raw[6:]

    conn = pymysql.connect(
        host=host_raw,
        port=config["port"],
        user=config["user"],
        password=config["password"],
        database=config["database"],
        charset=runtime.CHARACTER_SET,
    )

    try:
        with conn.cursor() as cursor:
            # 获取所有表名
            cursor.execute("SHOW TABLES")
            tables = [row[0] for row in cursor.fetchall()]

            # 获取每个表的字段详细信息
            for table in tables:
                fields = []
                cursor.execute(f"SHOW FULL COLUMNS FROM `{table}`")
                col_rows = cursor.fetchall()
                # SHOW FULL COLUMNS 返回:
                # Field, Type, Collation, Null, Key, Default, Extra, Privileges, Comment
                for row in col_rows:
                    field_info = {
                        "name": row[0],
                        "type": row[1],
                        "is_nullable": row[3],
                        "key": row[4],
                        "default_value": row[5] if row[5] is not None else "",
                        "extra": row[6],
                        "comment": row[8] if len(row) > 8 else "",
                    }
                    fields.append(field_info)
                table_fields[table] = fields
    finally:
        conn.close()

    return table_fields
