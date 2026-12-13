#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""表定义生成的运行时配置与结果日志."""

# 运行时由 RunGeneration 注入
SOURCE_CONFIG = ""
COUNTER_PATH = "dbserver.Counter"
PORT = 3306
CHARACTER_SET = "utf8mb4"
NAMESPACE_NAME = "tbdef"
DB_VERSION = ""

# 结果日志收集 (在脚本末尾统一打印)
RESULT_LOG = []


def Log(msg):
    """收集一条结果日志"""
    RESULT_LOG.append(msg)


def ResetResultLog():
    """清空结果日志"""
    RESULT_LOG.clear()


def Configure(settings):
    """把配置注入运行时状态"""
    global SOURCE_CONFIG, COUNTER_PATH, PORT, CHARACTER_SET, NAMESPACE_NAME, DB_VERSION

    SOURCE_CONFIG = settings.Path("mysql_def.source_config", must_exist=True)
    COUNTER_PATH = str(settings.Require("mysql_def.counter_path"))
    PORT = int(settings.Require("mysql_def.port"))
    CHARACTER_SET = str(settings.Require("mysql_def.character_set"))
    NAMESPACE_NAME = str(settings.Require("mysql_def.namespace"))
    DB_VERSION = str(settings.Require("mysql_def.db_version"))
