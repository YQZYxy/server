#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""实例差异配置的生成、合并与校验."""

import copy
import json

from ....core.topology import (
    ROLE_GLOBAL_HUB,
    ROLE_SERVER,
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_LOGIC,
)
from . import runtime
from .consts import RPC_DISABLED_SERVICES, SERVICE_NODE_TYPE


def load_json(path):
    with open(path, "r", encoding="utf-8-sig") as handle:
        return json.load(handle)


def build_instance_config(node, topology, base):
    """生成实例差异配置, 公共部分由 extends 继承"""
    zone_id = node.zone_id
    instance_id = base["plugin"]["node"]["instance_id"]
    peers = topology.PeersOf(node)

    # 只声明本实例实际会启动的进程身份, 其余进程不会启动也不需要配置
    services = {}
    for exe in node.executables:
        entry = {
            "node_type": SERVICE_NODE_TYPE[exe],
            "server_id": node.server_id,
            "instance_id": instance_id,
        }
        if exe in RPC_DISABLED_SERVICES:
            entry["rpc"] = {"enabled": False}
        services[exe] = entry

    # 只有分区内、且加入集群的普通服需要分区视图
    if node.role == ROLE_SERVER and SERVER_LOGIC in services and node.Port("rpc") > 0:
        zone_server_ids = [
            item.server_id
            for group in topology.zones
            if group.zone_id == zone_id
            for item in group.nodes
            if item.role == ROLE_SERVER and item.Port("rpc") > 0
        ]
        services[SERVER_LOGIC]["zone"] = {
            "enabled": True,
            "zones": [
                {
                    "zone_id": zone_id,
                    "server_ids": zone_server_ids,
                    "hub_name": "",
                }
            ],
        }

    ports = node.ports
    config = {
        # 实例目录 deploy_dir/<name>/config, 公共骨架在部署根, 需要往上两层
        "extends": "../../%s" % runtime.BASECONFIG_PATH.name,
    }
    # 只写本实例实际启动进程的配置段: 中心服只有 globalserver, 不再写网关/逻辑/数据段
    if SERVER_GATEWAY in node.executables:
        config["gatewayserver"] = {"ListenPort": ports["gateway"]}
    if SERVER_LOGIC in node.executables:
        logic_config = {
            "ListenPort": ports["logic"],
            "ServerId": node.server_id,
        }
        # ue 端口只有普通服注册, 跨服不写该字段
        if node.role == ROLE_SERVER:
            logic_config["UeListenPort"] = ports["ue"]
        config["logicserver"] = logic_config
    if SERVER_DB in node.executables:
        config["dbserver"] = {
            "ListenPort": ports["db"],
            "Counter": {"DBName": node.db_name},
        }
    config["plugin"] = {
        "node": {
            "zone_id": zone_id,
            "server_id": node.server_id,
            "node_type": node.node_type,
            "instance_id": instance_id,
        },
        # 没有 rpc 端口表示不加入集群: 关闭 rpc, 不监听, 不连上级中心
        "rpc": {
            "enabled": True,
            "listen_port": ports["rpc"],
            "peers": peers,
        }
        if node.Port("rpc") > 0
        else {"enabled": False},
        "zone": {"enabled": False, "zones": []},
        "services": services,
    }
    return config


def merge_json(base, overlay):
    """与 ConfigInheritance::MergeJson 保持一致: 对象递归合并, 其它类型整体覆盖"""
    if isinstance(base, dict) and isinstance(overlay, dict):
        for key, value in overlay.items():
            if key in base:
                base[key] = merge_json(base[key], value)
            else:
                base[key] = copy.deepcopy(value)
        return base
    return copy.deepcopy(overlay)


def validate_merged(merged, node, topology=None):
    """校验合并后的实例配置"""
    errors = []
    name = node.name

    # 只校验本实例实际启动进程的配置段, 中心服只有 globalserver, 没有其余段
    for section in ("gatewayserver", "logicserver", "dbserver"):
        if section in node.executables and not isinstance(merged.get(section), dict):
            errors.append(f"{name}: 缺少 {section}")

    if SERVER_LOGIC in node.executables and \
            (merged.get("logicserver") or {}).get("ServerId") != node.server_id:
        errors.append(f"{name}: logicserver.ServerId 与 server_id 不一致")

    if SERVER_DB in node.executables:
        counter = (merged.get("dbserver") or {}).get("Counter") or {}
        for key in ("DBName", "UserName", "Password", "AddrIP"):
            if not isinstance(counter.get(key), str) or not counter.get(key):
                errors.append(f"{name}: dbserver.Counter.{key} 缺失")
        if counter.get("DBName") != node.db_name:
            errors.append(f"{name}: dbserver.Counter.DBName 与 db_name 不一致")

    plugin = merged.get("plugin") or {}
    rpc = plugin.get("rpc") or {}
    if node.Port("rpc") > 0:
        if rpc.get("listen_port") != node.Port("rpc"):
            errors.append(f"{name}: plugin.rpc.listen_port 不一致")
    elif rpc.get("enabled") is not False:
        errors.append(f"{name}: rpc 端口为 0 时应关闭 plugin.rpc")
    # 单向上行链: rpc 为 0 或没有可连的上一级中心时不连
    if topology is not None:
        expected_peers = len(topology.PeersOf(node))
    else:
        expected_peers = 0 if (node.role == ROLE_GLOBAL_HUB or node.Port("rpc") <= 0) else 1
    peers = rpc.get("peers") or []
    if len(peers) != expected_peers:
        errors.append(f"{name}: peers 数量应为 {expected_peers}, 实际 {len(peers)}")

    services = plugin.get("services") or {}
    for exe in node.executables:
        service = services.get(exe)
        if not isinstance(service, dict):
            errors.append(f"{name}: 缺少 services.{exe}")
            continue
        if service.get("node_type") != SERVICE_NODE_TYPE[exe]:
            errors.append(f"{name}: services.{exe}.node_type 不一致")
        if service.get("server_id") != node.server_id:
            errors.append(f"{name}: services.{exe}.server_id 不一致")
        if exe in RPC_DISABLED_SERVICES:
            if (service.get("rpc") or {}).get("enabled") is not False:
                errors.append(f"{name}: services.{exe}.rpc 应关闭")

    return errors
