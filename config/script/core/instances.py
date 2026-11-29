#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器实例目标与资源同步.

分区结构由 core/topology.py 解析, 这里提供面向模块的便捷封装:
    读取拓扑并装饰成实例目标
    按分区生成多选分组
    读取实例生效配置
    启动前同步资源目录
"""

import json
import os
import shutil

from .errors import ModuleError, ScriptError
from .settings import SERVER_CONFIG_FILE_NAME
from .topology import (
    ROLE_BIG_CROSS,
    ROLE_GLOBAL_HUB,
    ROLE_SERVER,
    ROLE_ZONE_CROSS,
    ROLE_ZONE_HUB,
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    LoadTopology,
    LoadTopologyFromPath,
    ResolveNodeDir,
)

# 服务名
SERVER_WEBUI = "webui"

# 角色到旧版 kind 的映射, 供仍按 kind 分支的模块使用
ROLE_KIND = {
    ROLE_GLOBAL_HUB: "global_hub",
    ROLE_ZONE_HUB: "zone_hub",
    ROLE_ZONE_CROSS: "small_cross",
    ROLE_BIG_CROSS: "big_cross",
    ROLE_SERVER: "normal",
}


class InstanceTarget(object):
    """一个实例目录及其要启动的进程"""

    def __init__(self, node, deploy_root):
        self.m_node = node
        self.m_path = node.instance_dir(deploy_root)

    @property
    def node(self):
        return self.m_node

    @property
    def name(self):
        return self.m_node.name

    @property
    def path(self):
        return self.m_path

    @property
    def services(self):
        return self.m_node.executables

    @property
    def server_id(self):
        return self.m_node.server_id

    @property
    def zone_id(self):
        return self.m_node.zone_id

    @property
    def role(self):
        return self.m_node.role

    @property
    def kind(self):
        return ROLE_KIND.get(self.m_node.role, "normal")


def LoadTargets(settings, instance_root_raw=""):
    """读取分区清单并解析出实例目录

    返回 (实例目标列表, 实例根目录, 分区清单原始字典)
    """
    topology = LoadTopology(settings)
    instance_root = ResolveNodeDir(settings, instance_root_raw)
    targets = [InstanceTarget(node, instance_root) for node in topology.nodes]
    return targets, instance_root, topology.blueprint


def LoadStopTargets(settings):
    """加载停止流程需要的实例清单

    部署目录被删后, 部署目录里的清单副本也一起消失; 停服只需要实例名和目录,
    所以副本缺失时退回项目内的原始清单, 不能因为副本没了就停不掉旧进程.
    """
    try:
        return LoadTargets(settings)
    except ScriptError:
        if not settings.deploy_dir:
            raise

    raw_path = str(settings.Require("paths.server_list") or "").strip()
    if not raw_path:
        raise ModuleError("配置缺少分区清单路径: paths.server_list")
    if not os.path.isabs(raw_path):
        raw_path = os.path.join(settings.project_root, raw_path)
    topology = LoadTopologyFromPath(os.path.normpath(raw_path))
    instance_root = os.path.normpath(settings.deploy_dir)
    targets = [InstanceTarget(node, instance_root) for node in topology.nodes]
    return targets, instance_root, topology.blueprint


def LoadBlueprint(settings):
    """读取分区清单原始字典"""
    return LoadTopology(settings).blueprint


def SelectTargets(context, targets, instance_names, kind="服务器", unknown_hint=""):
    """按勾选的名字过滤目标, 未选择时报错

    kind 用于拼提示语; unknown_hint 可覆盖 "名字不在清单里" 的说明,
    例如带数据服的场景下有些实例只是没有 dbserver.
    """
    names = [
        str(name).strip()
        for name in (instance_names or [])
        if str(name).strip()
    ]
    if not names:
        raise ModuleError("请至少选择一个%s" % kind)

    selected_names = set(names)
    known_names = {target.name for target in targets}
    unknown = [name for name in names if name not in known_names]
    if unknown:
        hint = unknown_hint or ("忽略分区清单中不存在的%s" % kind)
        context.console.Warn("  警告: %s: %s" % (hint, ", ".join(unknown)))

    selected = [target for target in targets if target.name in selected_names]
    if not selected:
        raise ModuleError("选择的%s都不可用: %s" % (kind, ", ".join(names)))
    return selected


def BuildChoiceGroups(context, database_only=False):
    """按分区生成服务器多选分组

    同一分区的中心服, 跨服与普通服放进同一组, 全局服单独一组.
    """
    topology = LoadTopology(context.settings)
    groups = []
    for group in topology.groups:
        items = []
        for node in group.nodes:
            if database_only and SERVER_DB not in node.executables:
                continue
            items.append((node.name, node.name))
        if items:
            groups.append((group.name, items))
    return groups


def InstanceChoiceGroups(context):
    """服务器多选列表: 按分区分组"""
    return BuildChoiceGroups(context, database_only=False)


def DatabaseChoiceGroups(context):
    """带数据服的服务器多选列表: 按分区分组"""
    return BuildChoiceGroups(context, database_only=True)


def InstanceChoiceTips(context):
    """服务器多选列表的鼠标提示: 显示该实例的部署配置"""
    targets, _root, _blueprint = LoadTargets(context.settings)
    tips = {}
    for target in targets:
        node = target.node
        ports = node.ports
        lines = [
            "实例: %s" % target.name,
            "角色: %s" % node.role,
            "分区: %d" % node.zone_id,
            "默认目录: %s" % target.path,
            "server_id: %d" % node.server_id,
            "数据库: %s" % node.db_name,
            "进程: %s" % ", ".join(node.executables),
            "端口: gateway=%s logic=%s ue=%s db=%s rpc=%s"
            % (
                ports.get("gateway", ""),
                ports.get("logic", ""),
                ports.get("ue", ""),
                ports.get("db", ""),
                ports.get("rpc", ""),
            ),
        ]
        tips[target.name] = "\n".join(lines)
    return tips


def ReadInstanceValue(settings, instance_path, section, key):
    """读取实例生效值: 公共配置打底, 实例配置覆盖"""
    value = None
    base_path = settings.Path("paths.baseconfig", must_exist=True)
    paths = (base_path, os.path.join(instance_path, "config", SERVER_CONFIG_FILE_NAME))
    for path in paths:
        if not os.path.isfile(path):
            continue
        try:
            with open(path, "r", encoding="utf-8-sig") as handle:
                data = json.load(handle)
        except (OSError, ValueError):
            continue
        section_data = data.get(section)
        if isinstance(section_data, dict) and key in section_data:
            value = section_data[key]
    return value


def ServiceResources(settings):
    """各进程运行需要的资源目录: (仓库内绝对源路径, 实例内相对目标路径)

    这里只解析路径, 不要求目录已经存在; 缺少的资源由同步逻辑跳过,
    避免只有中心服或未构建前端时不能启服.
    """
    return {
        SERVER_LOGIC: [
            (settings.Path("paths.logic_config_dir"), os.path.join("config", "logicconfig")),
            (settings.Path("paths.luascript_dir"), "luascript"),
        ],
        SERVER_GATEWAY: [
            (settings.Path("paths.webui_dist"), "dist"),
        ],
    }


def FileChanged(src, dst):
    """源文件比目标新或大小不同时视为有变更"""
    if not os.path.isfile(dst):
        return True
    try:
        src_stat = os.stat(src)
        dst_stat = os.stat(dst)
    except OSError:
        return True
    if src_stat.st_size != dst_stat.st_size:
        return True
    return src_stat.st_mtime > dst_stat.st_mtime + 1


def SyncFileIfChanged(src, dst):
    """复制有变化的文件, 目标被占用时跳过"""
    if not FileChanged(src, dst):
        return False
    try:
        folder = os.path.dirname(dst)
        if folder:
            os.makedirs(folder, exist_ok=True)
        shutil.copy2(src, dst)
    except OSError:
        return False
    return True


def SyncDirIfChanged(src_dir, dst_dir, exclude=None):
    """递归同步目录, 不删除目标多余文件

    exclude 为相对源目录的路径(文件或目录), 命中的条目不参与同步.
    """
    exclude_items = [
        os.path.normpath(str(item))
        for item in (exclude or ())
        if str(item).strip()
    ]

    def IsExcluded(rel_path):
        normalized = os.path.normpath(rel_path)
        for item in exclude_items:
            if normalized == item or normalized.startswith(item + os.sep):
                return True
        return False

    changed = False
    for root, dirs, files in os.walk(src_dir):
        rel = os.path.relpath(root, src_dir)
        # 被排除的目录整棵剪掉, 避免继续往下遍历
        dirs[:] = [
            name for name in dirs
            if not IsExcluded(name if rel == "." else os.path.join(rel, name))
        ]
        target_root = dst_dir if rel == "." else os.path.join(dst_dir, rel)
        for name in files:
            if IsExcluded(name if rel == "." else os.path.join(rel, name)):
                continue
            src = os.path.join(root, name)
            dst = os.path.join(target_root, name)
            if SyncFileIfChanged(src, dst):
                changed = True
    return changed


def InstanceNameItems(context):
    """实例名下拉项: 每个实例一条 (名称, 名称)"""
    targets, _root, _blueprint = LoadTargets(context.settings)
    return [(target.name, target.name) for target in targets]


def ServiceNameItems(context):
    """服务名下拉项: 汇总实例清单里出现的全部服务"""
    targets, _root, _blueprint = LoadTargets(context.settings)
    names = []
    for target in targets:
        for service in target.services:
            if service not in names:
                names.append(service)
    return [(name, name) for name in names]


def PickFollowTarget(targets):
    """优先跟随逻辑服日志, 只有中心服时跟随全局服"""
    for target in targets:
        if SERVER_LOGIC in target.services:
            return target, SERVER_LOGIC
    for target in targets:
        if SERVER_GLOBAL in target.services:
            return target, SERVER_GLOBAL
    return None, ""
