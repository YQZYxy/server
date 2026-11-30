#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器实例生成与部署模块.

读取部署目录中的脚本配置副本、服务器公共配置与分区清单.

部署目录布局:
  <deploy_dir>/                     可执行文件, PDB 与运行库只保留一份
    <exe>  *.pdb  *.dll             运行库在切换部署目录时从仓库 lib 复制
    serverbaseconfig.json           公共骨架, 全部实例共用一份
    serverlistconfig.json           分区清单, 网关生成选服列表需要
  <deploy_dir>/<name>/              实例目录只放配置与资源
    config/serverconfig.json        只保留本实例差异, extends ../serverbaseconfig.json
    config/logicconfig/             逻辑服需要
    luascript/                      逻辑服需要
    dist/                           网关需要

按职责拆分:
    consts.py      节点类型与可执行文件后缀
    runtime.py     由脚本配置注入的运行时路径
    configgen.py   实例差异配置的生成/合并/校验
    resources.py   部署目录校验、资源复制、节点过滤
    mysql.py       创建/重置数据库
    modules.py     Module 定义与流程
"""

from .configgen import build_instance_config, load_json, merge_json, validate_merged
from .modules import DeployModule, DeployRunner, ResetDatabaseModule, ResetDatabaseRunner
from .runtime import ConfigurePaths

__all__ = (
    "ConfigurePaths",
    "DeployModule",
    "DeployRunner",
    "ResetDatabaseModule",
    "ResetDatabaseRunner",
    "build_instance_config",
    "load_json",
    "merge_json",
    "validate_merged",
)
