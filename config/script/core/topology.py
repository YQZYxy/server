#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器分区拓扑.

分区清单 (serverlistconfig.json) 描述整个部署的分区结构:
    global      全局服: 全局中心 ha_0 与大跨服 bc_N, 不属于任何分区
    zones[]     分区列表: 每个分区含中心 h_N, 跨服 c_N 与若干普通服 sN

cluster 拓扑为单向上行链, 每个节点只被自己下一级连接:
    sN / c_N  ->  h_N  ->  ha_0
    bc_N      ->  ha_0
中心节点只接受连接, 不主动外连, 因此分区中心只会收到本分区的服务器,
全局中心只收到各分区中心与大跨服.
"""

import json
import os

from .errors import ModuleError

# 节点角色
ROLE_SERVER = "server"                # 普通服
ROLE_ZONE_HUB = "zone_hub"            # 分区中心
ROLE_ZONE_CROSS = "zone_cross"        # 分区跨服
ROLE_GLOBAL_HUB = "global_hub"        # 全局中心
ROLE_BIG_CROSS = "big_cross"        # 大跨服

# 全局服固定占用的分区号, 与普通分区区分开
GLOBAL_ZONE_ID = 99

# 进程名
SERVER_DB = "dbserver"
SERVER_GLOBAL = "globalserver"
SERVER_LOGIC = "logicserver"
SERVER_GATEWAY = "gatewayserver"

# 各角色默认启动的进程
HUB_ROLES = (ROLE_ZONE_HUB, ROLE_GLOBAL_HUB)
DEFAULT_HUB_EXECUTABLES = [SERVER_GLOBAL]
DEFAULT_SERVER_EXECUTABLES = [SERVER_GATEWAY, SERVER_LOGIC, SERVER_DB]
# 跨服节点不再对客户端提供入口 客户端只连归属服网关
DEFAULT_CROSS_EXECUTABLES = [SERVER_LOGIC, SERVER_DB]

# 所有节点统一配置这些端口字段; 未使用的端口填 0
PORT_KEYS = ("gateway", "logic", "ue", "db", "rpc")
# 所有端口都要求全局唯一 (0 表示未使用, 不参与唯一性校验)
UNIQUE_PORT_KEYS = PORT_KEYS

# 各角色实际使用的端口, 这些必须大于 0; 其余填 0
USED_PORT_KEYS = {
    ROLE_SERVER: ("gateway", "logic", "ue", "db"),
    ROLE_ZONE_CROSS: ("logic", "db"),
    ROLE_BIG_CROSS: ("logic", "db"),
    ROLE_ZONE_HUB: (),
    ROLE_GLOBAL_HUB: (),
}


def RequiredPortKeys(_role=None):
    """所有节点都要求配置全部端口字段 (未使用填 0)"""
    return PORT_KEYS

# server_id 分段, 与 share/share.hpp 保持一致
NORMAL_MAX = 40000
SMALL_CROSS_BEGIN = 40001
SMALL_CROSS_END = 42000
LARGE_CROSS_BEGIN = 42001
LARGE_CROSS_END = 42800


class TopologyNode(object):
    """一个实例节点: 角色, 分区归属与端口"""

    def __init__(self, name, role, zone_id, server_id, ports, db_name, executables):
        self.m_name = name
        self.m_role = role
        self.m_zone_id = zone_id
        self.m_server_id = server_id
        self.m_ports = dict(ports)
        self.m_db_name = db_name
        self.m_executables = list(executables)

    @property
    def name(self):
        return self.m_name

    @property
    def role(self):
        return self.m_role

    @property
    def zone_id(self):
        return self.m_zone_id

    @property
    def server_id(self):
        return self.m_server_id

    @property
    def ports(self):
        return self.m_ports

    @property
    def db_name(self):
        return self.m_db_name

    @property
    def executables(self):
        return self.m_executables

    @property
    def is_hub(self):
        return self.m_role in HUB_ROLES

    @property
    def primary_service(self):
        """决定集群身份的进程: 中心服优先, 其余取逻辑服"""
        if SERVER_GLOBAL in self.m_executables:
            return SERVER_GLOBAL
        if SERVER_LOGIC in self.m_executables:
            return SERVER_LOGIC
        return ""

    @property
    def node_type(self):
        """集群节点类型, 与 PLUGIN_NODE_TYPE 保持一致"""
        return 3 if self.primary_service == SERVER_GLOBAL else 2

    def Port(self, key):
        return int(self.m_ports.get(key, 0))

    def instance_dir(self, work_dir):
        return os.path.join(work_dir, self.m_name)


class ZoneGroup(object):
    """一个分区: 中心, 跨服与普通服"""

    def __init__(self, zone_id, name, nodes):
        self.m_zone_id = zone_id
        self.m_name = name
        self.m_nodes = list(nodes)

    @property
    def zone_id(self):
        return self.m_zone_id

    @property
    def name(self):
        return self.m_name

    @property
    def nodes(self):
        return self.m_nodes

    @property
    def is_global(self):
        return self.m_zone_id == GLOBAL_ZONE_ID

    def Node(self, role):
        for node in self.m_nodes:
            if node.role == role:
                return node
        return None

    @property
    def names(self):
        return [node.name for node in self.m_nodes]


class Topology(object):
    """整个部署的拓扑: 全局服 + 分区列表"""

    def __init__(self, peers_ip, groups, blueprint):
        self.m_peers_ip = peers_ip
        self.m_groups = list(groups)
        self.m_blueprint = blueprint
        self.m_nodes = [node for group in self.m_groups for node in group.nodes]
        self.m_by_name = {node.name: node for node in self.m_nodes}
        self.m_global = next(
            (group for group in self.m_groups if group.is_global), None
        )

    @property
    def peers_ip(self):
        return self.m_peers_ip

    @property
    def groups(self):
        return self.m_groups

    @property
    def nodes(self):
        return self.m_nodes

    @property
    def blueprint(self):
        return self.m_blueprint

    @property
    def global_group(self):
        return self.m_global

    @property
    def zones(self):
        """去掉全局服的普通分区"""
        return [group for group in self.m_groups if not group.is_global]

    def Get(self, name):
        return self.m_by_name.get(str(name or ""))

    def GlobalHub(self):
        if self.m_global is None:
            return None
        return self.m_global.Node(ROLE_GLOBAL_HUB)

    def ZoneHub(self, zone_id):
        for group in self.zones:
            if group.zone_id == zone_id:
                return group.Node(ROLE_ZONE_HUB)
        return None

    def HubOf(self, node):
        """节点在集群里应连接的中心, 也就是它唯一的 peers"""
        if node.role == ROLE_GLOBAL_HUB:
            return None
        if node.role in (ROLE_ZONE_HUB, ROLE_BIG_CROSS):
            return self.GlobalHub()
        return self.ZoneHub(node.zone_id)

    def PeersOf(self, node):
        """节点配置里的 peers 列表

        本节点没有 rpc 端口, 或上一级中心没有 rpc 端口时, 都不建立连接.
        """
        if node.Port("rpc") <= 0:
            return []
        hub = self.HubOf(node)
        if hub is None or hub.Port("rpc") <= 0:
            return []
        return [
            {
                "ip": self.m_peers_ip,
                "port": hub.Port("rpc"),
                "zone_id": hub.zone_id,
                "server_id": hub.server_id,
                "node_type": hub.node_type,
                "instance_id": 1,
                "weight": 1,
            }
        ]


def ResolveNodeDir(settings, raw_value=""):
    """实例根目录, 未指定时使用统一的工作目录"""
    value = str(raw_value or "").strip()
    if not value:
        if not settings.work_dir:
            raise ModuleError("尚未选择工作目录, 请先运行 python auto.py 选择")
        return settings.work_dir
    if not os.path.isabs(value):
        value = os.path.join(settings.project_root, value)
    return os.path.normpath(value)


def LoadBlueprintFile(blueprint_path):
    """读取并校验分区清单文件"""
    try:
        with open(blueprint_path, "r", encoding="utf-8-sig") as handle:
            blueprint = json.load(handle)
    except json.JSONDecodeError as error:
        raise ModuleError(
            "分区清单 JSON 格式错误: %s (%s)" % (blueprint_path, error)
        ) from error
    except OSError as error:
        raise ModuleError("读取分区清单失败: %s (%s)" % (blueprint_path, error)) from error

    if not isinstance(blueprint.get("zones"), list) or not blueprint["zones"]:
        raise ModuleError("分区清单缺少非空 zones 数组: %s" % blueprint_path)
    return blueprint


def LoadBlueprint(settings):
    """读取分区清单, 启用工作目录时读工作目录里的副本"""
    return LoadBlueprintFile(settings.Path("paths.server_list", must_exist=True))


def DefaultName(role, zone_id, server_id):
    """按角色生成实例目录名, 与 C++ 侧的 s 前缀约定保持一致"""
    if role == ROLE_ZONE_HUB:
        return "h_%d" % zone_id
    if role == ROLE_ZONE_CROSS:
        return "c_%d" % server_id
    if role == ROLE_GLOBAL_HUB:
        return "ha_0"
    if role == ROLE_BIG_CROSS:
        return "bc_%d" % server_id
    return "s%d" % server_id


def ParseNode(raw_node, role, zone_id, label):
    """解析单个节点定义, 缺省字段按角色补齐"""
    if not isinstance(raw_node, dict):
        raise ModuleError("%s: 节点定义必须是对象" % label)

    server_id = raw_node.get("server_id")
    if not isinstance(server_id, int) or server_id <= 0 or server_id > LARGE_CROSS_END:
        raise ModuleError("%s: server_id 非法或超出分段范围 %s" % (label, server_id))

    name = str(raw_node.get("name") or "").strip() or DefaultName(role, zone_id, server_id)

    raw_ports = raw_node.get("ports")
    if not isinstance(raw_ports, dict):
        raise ModuleError("%s: 缺少 ports 对象" % label)
    ports = {}
    for key in RequiredPortKeys(role):
        port = raw_ports.get(key)
        if not isinstance(port, int) or port < 0 or port > 65535:
            raise ModuleError("%s: 端口 %s 非法 %s" % (label, key, port))
        # 0 表示该端口不使用, 不写入端口表
        if port > 0:
            ports[key] = port
    for key in USED_PORT_KEYS[role]:
        if ports.get(key, 0) <= 0:
            raise ModuleError("%s: 端口 %s 必须大于 0" % (label, key))

    executables = raw_node.get("executables")
    if executables is None:
        if role in HUB_ROLES:
            executables = list(DEFAULT_HUB_EXECUTABLES)
        elif role in (ROLE_ZONE_CROSS, ROLE_BIG_CROSS):
            executables = list(DEFAULT_CROSS_EXECUTABLES)
        else:
            executables = list(DEFAULT_SERVER_EXECUTABLES)
    if not isinstance(executables, list) or not executables:
        raise ModuleError("%s: executables 不能为空" % label)

    db_name = str(raw_node.get("db_name") or "").strip()
    if not db_name:
        raise ModuleError("%s: 缺少 db_name" % label)

    node = TopologyNode(name, role, zone_id, server_id, ports, db_name, executables)
    # 角色与 server_id 分段必须自洽, 否则跨服筛选会挑错节点
    if role == ROLE_ZONE_CROSS and not (
        SMALL_CROSS_BEGIN <= server_id <= SMALL_CROSS_END
    ):
        raise ModuleError(
            "%s: 分区跨服 server_id 必须落在 %d~%d" % (label, SMALL_CROSS_BEGIN, SMALL_CROSS_END)
        )
    if role == ROLE_BIG_CROSS and not (
        LARGE_CROSS_BEGIN <= server_id <= LARGE_CROSS_END
    ):
        raise ModuleError(
            "%s: 大跨服 server_id 必须落在 %d~%d" % (label, LARGE_CROSS_BEGIN, LARGE_CROSS_END)
        )
    if role in (ROLE_SERVER, ROLE_ZONE_HUB) and server_id > NORMAL_MAX:
        raise ModuleError("%s: server_id 必须不大于 %d" % (label, NORMAL_MAX))
    return node


def ParseZone(raw_zone, index):
    """解析一个分区: 中心必需, 跨服可选, 普通服可为空"""
    if not isinstance(raw_zone, dict):
        raise ModuleError("zones[%d]: 分区定义必须是对象" % index)

    zone_id = raw_zone.get("zone_id")
    if not isinstance(zone_id, int) or zone_id <= 0 or zone_id >= GLOBAL_ZONE_ID:
        raise ModuleError(
            "zones[%d]: zone_id 必须是 1~%d 之间的整数" % (index, GLOBAL_ZONE_ID - 1)
        )
    name = str(raw_zone.get("name") or "").strip() or "分区%d" % zone_id

    nodes = []
    raw_hub = raw_zone.get("hub")
    if raw_hub is None:
        raise ModuleError("zones[%d]: 缺少 hub 中心服定义" % index)
    nodes.append(ParseNode(raw_hub, ROLE_ZONE_HUB, zone_id, "%s/hub" % name))

    raw_cross = raw_zone.get("cross")
    if raw_cross is not None:
        nodes.append(ParseNode(raw_cross, ROLE_ZONE_CROSS, zone_id, "%s/cross" % name))

    raw_servers = raw_zone.get("servers") or []
    if not isinstance(raw_servers, list):
        raise ModuleError("zones[%d]: servers 必须是数组" % index)
    for position, raw_server in enumerate(raw_servers):
        nodes.append(
            ParseNode(raw_server, ROLE_SERVER, zone_id, "%s/servers[%d]" % (name, position))
        )

    return ZoneGroup(zone_id, name, nodes)


def ParseGlobal(raw_global):
    """解析全局服: 全局中心必需, 大跨服可选"""
    if not isinstance(raw_global, dict):
        raise ModuleError("缺少 global 全局服定义")

    name = str(raw_global.get("name") or "").strip() or "全局服"
    nodes = []
    raw_hub = raw_global.get("hub")
    if raw_hub is None:
        raise ModuleError("global: 缺少 hub 全局中心定义")
    nodes.append(
        ParseNode(raw_hub, ROLE_GLOBAL_HUB, GLOBAL_ZONE_ID, "global/hub")
    )

    raw_big_cross = raw_global.get("big_cross")
    if raw_big_cross is not None:
        nodes.append(
            ParseNode(raw_big_cross, ROLE_BIG_CROSS, GLOBAL_ZONE_ID, "global/big_cross")
        )
    return ZoneGroup(GLOBAL_ZONE_ID, name, nodes)


def ValidateTopology(topology):
    """整体校验: 名字唯一, 端口不冲突, 分区号唯一"""
    errors = []
    names = set()
    zone_ids = set()
    used_ports = {key: {} for key in UNIQUE_PORT_KEYS}

    for group in topology.groups:
        if group.zone_id in zone_ids:
            errors.append("zone_id 重复: %d" % group.zone_id)
        zone_ids.add(group.zone_id)

        for node in group.nodes:
            if node.name in names:
                errors.append("实例名重复: %s" % node.name)
            names.add(node.name)

            # 只校验节点实际持有的端口, 中心服只有 rpc
            for key in node.ports:
                if key not in UNIQUE_PORT_KEYS:
                    continue
                port = node.Port(key)
                if port in used_ports[key]:
                    errors.append(
                        "端口 %s 冲突: %d (%s 与 %s)"
                        % (key, port, used_ports[key][port], node.name)
                    )
                used_ports[key][port] = node.name

    return errors


def BuildTopology(blueprint):
    """从已解析的分区清单字典构建拓扑"""
    peers_ip = str(blueprint.get("peers_ip") or "").strip()
    if not peers_ip:
        raise ModuleError("分区清单缺少 peers_ip")

    raw_zones = blueprint.get("zones")
    if not isinstance(raw_zones, list) or not raw_zones:
        raise ModuleError("分区清单缺少非空 zones 数组")

    groups = [ParseGlobal(blueprint.get("global"))]
    for index, raw_zone in enumerate(raw_zones):
        groups.append(ParseZone(raw_zone, index))

    topology = Topology(peers_ip, groups, blueprint)
    errors = ValidateTopology(topology)
    if errors:
        raise ModuleError("分区清单校验失败:\n  " + "\n  ".join(errors))
    return topology


def LoadTopology(settings):
    """读取分区清单并构建拓扑"""
    blueprint = LoadBlueprint(settings)
    return BuildTopology(blueprint)


def LoadTopologyFromPath(blueprint_path):
    """按文件路径构建拓扑, 不经过配置里的工作目录副本映射"""
    return BuildTopology(LoadBlueprintFile(blueprint_path))


def LoadTargets(settings):
    """兼容旧调用: 返回 (拓扑, 实例根目录)"""
    topology = LoadTopology(settings)
    return topology, ResolveNodeDir(settings)


def SelectNodes(context, topology, names, role_hint="服务器"):
    """按勾选的名字过滤节点, 未选择时报错"""
    selected_names = [
        str(name).strip() for name in (names or []) if str(name).strip()
    ]
    if not selected_names:
        raise ModuleError("请至少选择一个%s" % role_hint)

    known = set(topology.m_by_name)
    unknown = [name for name in selected_names if name not in known]
    if unknown:
        context.console.Warn(
            "  警告: 忽略分区清单中不存在的%s: %s" % (role_hint, ", ".join(unknown))
        )

    wanted = set(selected_names)
    selected = [node for node in topology.nodes if node.name in wanted]
    if not selected:
        raise ModuleError("选择的%s都不可用: %s" % (role_hint, ", ".join(selected_names)))
    return selected
