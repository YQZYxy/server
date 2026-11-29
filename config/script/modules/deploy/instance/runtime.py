#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""由脚本配置注入的运行时路径.

拆分前是模块级全局; 子模块统一通过 `runtime.XXX` 访问, 保证 ConfigurePaths
重新赋值后各处读到的是最新值.
"""

from pathlib import Path

# 运行时由 DeployRunner 注入的路径, 全部来自脚本配置
ROOT_DIR = None
SERVER_LIST_PATH = None
BASECONFIG_PATH = None
MYSQL_SCHEMA_PATH = None
SETTINGS = None
MYSQL_PORT = 3306
MYSQL_CHARSET = "utf8mb4"
MYSQL_SEARCH_VERSIONS = []

# 各进程运行需要的资源目录: (仓库内源路径, 实例内目标路径)
SERVICE_RESOURCES = {}


def ConfigurePaths(settings):
    """把配置中的路径注入到本模块"""
    global ROOT_DIR, SERVER_LIST_PATH, BASECONFIG_PATH, MYSQL_SCHEMA_PATH
    global SETTINGS, MYSQL_PORT, MYSQL_CHARSET
    global MYSQL_SEARCH_VERSIONS, SERVICE_RESOURCES

    SETTINGS = settings
    ROOT_DIR = Path(settings.project_root)
    SERVER_LIST_PATH = Path(settings.Path("paths.server_list", must_exist=True))
    BASECONFIG_PATH = Path(settings.Path("paths.baseconfig", must_exist=True))
    MYSQL_SCHEMA_PATH = Path(settings.Path("paths.mysql_schema", must_exist=True))
    MYSQL_PORT = int(settings.Require("deploy.mysql_port"))
    MYSQL_CHARSET = str(settings.Require("deploy.mysql_character_set"))
    MYSQL_SEARCH_VERSIONS = list(settings.Get("deploy.windows_mysql_search_versions", list))
    SERVICE_RESOURCES = {
        "logicserver": [
            (settings.Path("paths.logic_config_dir"), "config/logicconfig"),
            (settings.Path("paths.luascript_dir"), "luascript"),
        ],
        "gatewayserver": [
            (settings.Path("paths.webui_dist"), "dist"),
        ],
    }
