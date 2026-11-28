#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""分区清单里的数据库目标解析.

备份 / 恢复 / SQL 变更 / 合服共用这套能力: 从分区清单取出带数据服的实例,
并把实例名映射到库名. 这些与具体业务无关, 放在 core 里可以让各模块
只依赖 core, 不必互相 import.
"""

from .errors import ModuleError
from .instances import SERVER_DB, LoadTargets, SelectTargets


def BackupDir(settings):
    """备份目录, 相对部署目录解析"""
    return settings.DeployPath(settings.Require("paths.backup_dir"))


def NodeMap(targets):
    """实例名 -> 拓扑节点"""
    return {target.name: target.node for target in targets}


def DbNameOf(node):
    """拓扑节点里的数据库名"""
    name = str(getattr(node, "db_name", "") or "").strip()
    if not name:
        raise ModuleError("分区清单缺少 db_name: %s" % getattr(node, "name", ""))
    return name


def DbTargets(settings):
    """带数据服的实例, 返回 (目标列表, 节点映射)"""
    targets, _root, _blueprint = LoadTargets(settings)
    nodes = NodeMap(targets)
    return [target for target in targets if SERVER_DB in target.services], nodes


def FilterDbTargets(context, instance_names):
    """按勾选过滤带数据服的实例, 未选择时直接报错"""
    targets, nodes = DbTargets(context.settings)
    selected = SelectTargets(
        context, targets, instance_names,
        kind="实例", unknown_hint="忽略没有数据服的实例",
    )
    return selected, nodes


def DbInstanceItems(context):
    """带数据服的实例下拉"""
    targets, _nodes = DbTargets(context.settings)
    return [(target.name, target.name) for target in targets]
