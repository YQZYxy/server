#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器分区拓扑.

分区清单 (serverlistconfig.json) 描述整个部署的结构:
    globals[]   全局服列表: 每项含全局中心 haN 与若干大跨服 bcN
    zones[]     分区列表: 每项用 "global" 指定所属全局中心, 含中心 hN/跨服 crosses[]/普通服 sN
    节点可用 "uplink": false 关闭本节点到上级中心的上行

cluster 拓扑为单向上行链, 每个节点只被自己下一级连接:
    sN / cN  ->  hN  ->  所属全局中心
    bcN      ->  所属全局中心
中心节点只接受连接, 不主动外连, 因此分区中心只会收到本分区的服务器,
全局中心只收到挂在自己名下的分区中心与大跨服.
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

# 全局服固定占用的分区号, 分区号池为 1~65534 与全局服区分开
GLOBAL_ZONE_ID = 65535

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
PORT_KEYS = ("gateway", "logic", "db", "rpc", "ue")
# 所有端口都要求全局唯一 (0 表示未使用, 不参与唯一性校验)
UNIQUE_PORT_KEYS = PORT_KEYS

# 各角色实际使用的端口, 这些必须大于 0; 其余填 0
USED_PORT_KEYS = {
    ROLE_SERVER: ("gateway", "logic", "db", "ue"),
    ROLE_ZONE_CROSS: ("logic", "db"),
    ROLE_BIG_CROSS: ("logic", "db"),
    ROLE_ZONE_HUB: (),
    ROLE_GLOBAL_HUB: (),
}


def RequiredPortKeys():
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

    def __init__(self, name, role, zone_id, server_id, ports, db_name, executables,
                 uplink=True):
        self.m_name = name
        self.m_role = role
        self.m_zone_id = zone_id
        self.m_server_id = server_id
        self.m_ports = dict(ports)
        self.m_db_name = db_name
        self.m_executables = list(executables)
        self.m_uplink = bool(uplink)  # 是否上行连接上级中心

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
    def uplink(self):
        """是否上行连接上级中心"""
        return self.m_uplink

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
        """集群节点类型, 与 CLUSTER_NODE_TYPE 保持一致"""
        return 3 if self.primary_service == SERVER_GLOBAL else 2

    def Port(self, key):
        return int(self.m_ports.get(key, 0))

    def instance_dir(self, work_dir):
        return os.path.join(work_dir, self.m_name)


class GlobalGroup(object):
    """一个全局服: 全局中心与若干大跨服"""

    def __init__(self, name, hub, big_crosses):
        self.m_name = name
        self.m_hub = hub
        self.m_big_crosses = list(big_crosses)

    @property
    def name(self):
        return self.m_name

    @property
    def hub(self):
        return self.m_hub

    @property
    def big_crosses(self):
        return self.m_big_crosses

    @property
    def nodes(self):
        return [self.m_hub] + self.m_big_crosses


class ZoneGroup(object):
    """一个分区: 所属全局中心, 中心, 跨服与普通服"""

    def __init__(self, zone_id, name, global_name, hub, crosses, servers):
        self.m_zone_id = zone_id
        self.m_name = name
        self.m_global_name = global_name
        self.m_hub = hub
        self.m_crosses = list(crosses)
        self.m_servers = list(servers)
        self.m_nodes = [hub] + self.m_crosses + self.m_servers

    @property
    def zone_id(self):
        return self.m_zone_id

    @property
    def name(self):
        return self.m_name

    @property
    def global_name(self):
        return self.m_global_name

    @property
    def hub(self):
        return self.m_hub

    @property
    def crosses(self):
        return self.m_crosses

    @property
    def servers(self):
        return self.m_servers

    @property
    def nodes(self):
        return self.m_nodes

    def Node(self, role):
        for node in self.m_nodes:
            if node.role == role:
                return node
        return None

    @property
    def names(self):
        return [node.name for node in self.m_nodes]


class Topology(object):
    """整个部署的拓扑: 多个全局服与各自的分区"""

    def __init__(self, peers_ip, globals_list, zones, blueprint):
        self.m_peers_ip = peers_ip
        self.m_globals = list(globals_list)
        self.m_zones = list(zones)
        self.m_blueprint = blueprint

        self.m_nodes = []
        for group in self.m_globals:
            self.m_nodes.extend(group.nodes)
        for zone in self.m_zones:
            self.m_nodes.extend(zone.nodes)
        self.m_by_name = {node.name: node for node in self.m_nodes}

        self.m_global_of_node = {}
        for group in self.m_globals:
            for node in group.nodes:
                self.m_global_of_node[node.name] = group
        self.m_zone_of_node = {}
        for zone in self.m_zones:
            for node in zone.nodes:
                self.m_zone_of_node[node.name] = zone

    @property
    def peers_ip(self):
        return self.m_peers_ip

    @property
    def globals(self):
        return self.m_globals

    @property
    def zones(self):
        return self.m_zones

    @property
    def nodes(self):
        return self.m_nodes

    @property
    def blueprint(self):
        return self.m_blueprint

    def Get(self, name):
        return self.m_by_name.get(str(name or ""))

    def GlobalHubs(self):
        """全部全局中心节点"""
        return [group.hub for group in self.m_globals]

    def ZonesOf(self, global_name):
        """指定全局中心名下的分区"""
        return [zone for zone in self.m_zones if zone.global_name == global_name]

    def GlobalOf(self, node):
        """节点所属的全局服分组"""
        group = self.m_global_of_node.get(node.name)
        if group is not None:
            return group
        zone = self.m_zone_of_node.get(node.name)
        if zone is None:
            return None
        for group in self.m_globals:
            if group.hub.name == zone.global_name:
                return group
        return None

    def ZoneOf(self, node):
        """节点所属的分区, 全局服节点返回 None"""
        return self.m_zone_of_node.get(node.name)

    def ZoneHub(self, zone_id):
        for zone in self.m_zones:
            if zone.zone_id == zone_id:
                return zone.Node(ROLE_ZONE_HUB)
        return None

    def HubOf(self, node):
        """节点在集群里应连接的中心, 也就是它唯一的 peers"""
        if node.role == ROLE_GLOBAL_HUB:
            return None
        if node.role in (ROLE_ZONE_HUB, ROLE_BIG_CROSS):
            group = self.GlobalOf(node)
            return group.hub if group is not None else None
        zone = self.ZoneOf(node)
        return zone.Node(ROLE_ZONE_HUB) if zone is not None else None

    def PeersOf(self, node):
        """节点配置里的 peers 列表

        本节点没有 rpc 端口, 或上一级中心没有 rpc 端口时, 都不建立连接.
        """
        if node.Port("rpc") <= 0:
            return []
        hub = self.HubOf(node)
        if hub is None or hub.Port("rpc") <= 0:
            return []
        # 显式关闭上行时只断开本节点到上级中心的连接, 上级中心保持对其他节点可用
        if not node.uplink:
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

    if not isinstance(blueprint.get("globals"), list) or not blueprint["globals"]:
        raise ModuleError("分区清单缺少非空 globals 数组: %s" % blueprint_path)
    if not isinstance(blueprint.get("zones"), list) or not blueprint["zones"]:
        raise ModuleError("分区清单缺少非空 zones 数组: %s" % blueprint_path)
    return blueprint


def LoadBlueprint(settings):
    """读取分区清单, 启用工作目录时读工作目录里的副本"""
    return LoadBlueprintFile(settings.Path("paths.server_list", must_exist=True))


def DefaultName(role, zone_id, server_id):
    """按角色生成实例目录名"""
    if role == ROLE_ZONE_HUB:
        return "h%d" % zone_id
    if role == ROLE_ZONE_CROSS:
        return "c%d" % server_id
    if role == ROLE_GLOBAL_HUB:
        return "ha%d" % server_id
    if role == ROLE_BIG_CROSS:
        return "bc%d" % server_id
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
    for key in RequiredPortKeys():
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

    # 只影响本节点到上级中心的上行
    uplink = raw_node.get("uplink", True)
    if not isinstance(uplink, bool):
        raise ModuleError("%s: uplink 必须是布尔值" % label)

    node = TopologyNode(
        name, role, zone_id, server_id, ports, db_name, executables,
        uplink=uplink,
    )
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
    if role in (ROLE_SERVER, ROLE_ZONE_HUB, ROLE_GLOBAL_HUB) and server_id > NORMAL_MAX:
        raise ModuleError("%s: server_id 必须不大于 %d" % (label, NORMAL_MAX))
    return node


def ParseZone(raw_zone, index):
    """解析一个分区: 中心必需, 跨服可多个, 普通服可为空"""
    if not isinstance(raw_zone, dict):
        raise ModuleError("zones[%d]: 分区定义必须是对象" % index)

    zone_id = raw_zone.get("zone_id")
    if not isinstance(zone_id, int) or zone_id <= 0 or zone_id >= GLOBAL_ZONE_ID:
        raise ModuleError(
            "zones[%d]: zone_id 必须是 1~%d 之间的整数" % (index, GLOBAL_ZONE_ID - 1)
        )
    name = str(raw_zone.get("name") or "").strip() or "分区%d" % zone_id
    global_name = str(raw_zone.get("global") or "").strip()
    if not global_name:
        raise ModuleError("zones[%d]: 缺少 global (所属全局中心实例名)" % index)

    raw_hub = raw_zone.get("hub")
    if raw_hub is None:
        raise ModuleError("zones[%d]: 缺少 hub 中心服定义" % index)
    hub = ParseNode(raw_hub, ROLE_ZONE_HUB, zone_id, "%s/hub" % name)

    raw_crosses = raw_zone.get("crosses")
    if raw_crosses is None:
        raw_crosses = []
    if not isinstance(raw_crosses, list):
        raise ModuleError("zones[%d]: crosses 必须是数组" % index)
    crosses = []
    for position, raw_cross in enumerate(raw_crosses):
        crosses.append(
            ParseNode(
                raw_cross, ROLE_ZONE_CROSS, zone_id,
                "%s/crosses[%d]" % (name, position),
            )
        )

    raw_servers = raw_zone.get("servers") or []
    if not isinstance(raw_servers, list):
        raise ModuleError("zones[%d]: servers 必须是数组" % index)
    servers = []
    for position, raw_server in enumerate(raw_servers):
        servers.append(
            ParseNode(raw_server, ROLE_SERVER, zone_id, "%s/servers[%d]" % (name, position))
        )

    return ZoneGroup(zone_id, name, global_name, hub, crosses, servers)


def ParseGlobal(raw_global, index):
    """解析一个全局服: 全局中心必需, 大跨服可以有多个"""
    if not isinstance(raw_global, dict):
        raise ModuleError("globals[%d]: 全局服定义必须是对象" % index)

    name = str(raw_global.get("name") or "").strip() or "全局服%d" % (index + 1)
    raw_hub = raw_global.get("hub")
    if raw_hub is None:
        raise ModuleError("%s: 缺少 hub 全局中心定义" % name)
    hub = ParseNode(raw_hub, ROLE_GLOBAL_HUB, GLOBAL_ZONE_ID, "%s/hub" % name)

    raw_big_crosses = raw_global.get("big_crosses")
    if raw_big_crosses is None:
        raw_big_crosses = []
    if not isinstance(raw_big_crosses, list):
        raise ModuleError("%s: big_crosses 必须是数组" % name)

    big_crosses = []
    for position, raw_big_cross in enumerate(raw_big_crosses):
        big_crosses.append(
            ParseNode(
                raw_big_cross, ROLE_BIG_CROSS, GLOBAL_ZONE_ID,
                "%s/big_crosses[%d]" % (name, position),
            )
        )
    return GlobalGroup(name, hub, big_crosses)


def CheckNodeUnique(node, names, used_ports, node_ids):
    """单节点唯一性: 名字, 端口与集群节点身份"""
    errors = []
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

    # 集群身份: 分区号 + server_id + 节点类型, 全局中心共用 65535 区靠 server_id 区分
    identity = (node.zone_id, node.server_id, node.node_type)
    if identity in node_ids:
        errors.append(
            "集群节点身份重复: %s 与 %s (%d.%d.%d)"
            % (node_ids[identity], node.name, node.zone_id, node.server_id, node.node_type)
        )
    node_ids[identity] = node.name
    return errors


def ValidateTopology(topology):
    """整体校验: 名字/节点身份唯一, 端口不冲突, 分区号唯一, 分区归属有效"""
    errors = []
    names = set()
    zone_ids = set()
    used_ports = {key: {} for key in UNIQUE_PORT_KEYS}
    node_ids = {}
    global_names = set()
    global_hubs = set()

    for group in topology.globals:
        if group.name in global_names:
            errors.append("全局服名称重复: %s" % group.name)
        global_names.add(group.name)
        if group.hub.name in global_hubs:
            errors.append("全局中心重复: %s" % group.hub.name)
        global_hubs.add(group.hub.name)
        for node in group.nodes:
            errors.extend(CheckNodeUnique(node, names, used_ports, node_ids))

    for zone in topology.zones:
        if zone.zone_id in zone_ids:
            errors.append("zone_id 重复: %d" % zone.zone_id)
        zone_ids.add(zone.zone_id)
        if zone.global_name not in global_hubs:
            errors.append(
                "%s: 所属全局中心不存在: %s" % (zone.name, zone.global_name)
            )
        for node in zone.nodes:
            errors.extend(CheckNodeUnique(node, names, used_ports, node_ids))

    return errors


def BuildTopology(blueprint):
    """从已解析的分区清单字典构建拓扑"""
    peers_ip = str(blueprint.get("peers_ip") or "").strip()
    if not peers_ip:
        raise ModuleError("分区清单缺少 peers_ip")

    raw_globals = blueprint.get("globals")
    if not isinstance(raw_globals, list) or not raw_globals:
        raise ModuleError("分区清单缺少非空 globals 数组")

    raw_zones = blueprint.get("zones")
    if not isinstance(raw_zones, list) or not raw_zones:
        raise ModuleError("分区清单缺少非空 zones 数组")

    globals_list = [
        ParseGlobal(raw_global, index)
        for index, raw_global in enumerate(raw_globals)
    ]
    zones = [ParseZone(raw_zone, index) for index, raw_zone in enumerate(raw_zones)]

    topology = Topology(peers_ip, globals_list, zones, blueprint)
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
