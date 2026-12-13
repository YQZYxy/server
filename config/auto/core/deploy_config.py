#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署配置读写与校验.

统一管理两份配置副本(工作目录, 默认 debug):
    <work_dir>/serverbaseconfig.json   公共配置
    <work_dir>/serverlistconfig.json   分区清单

仓库里的 config/serverbaseconfig.json, config/serverlistconfig.json 只作为默认模板.
GUI 编辑器和命令行向导共用这里的字段定义与校验规则, 避免两套逻辑漂移.
"""

import copy
import json
import os

from .errors import ConfigError
from .settings import write_json
from .topology import (
    GLOBAL_ZONE_ID,
    LARGE_CROSS_BEGIN,
    LARGE_CROSS_END,
    NORMAL_MAX,
    PORT_KEYS,
    SMALL_CROSS_BEGIN,
    SMALL_CROSS_END,
    BuildTopology,
)

# 各角色实际占用的端口键, 其余端口写 0
ROLE_PORT_KEYS = {
    "hub": ("rpc",),
    "cross": ("logic", "db", "rpc"),
    "big_cross": ("logic", "db", "rpc"),
    "server": PORT_KEYS,
}

class ConfigField(object):
    """一个可编辑配置字段的定义"""

    def __init__(self, path, title, kind, choices=None, help_text="",
                 minimum=None, maximum=None, allow_empty=False, min_items=None):
        self.m_path = path
        self.m_title = title
        self.m_kind = kind
        self.m_choices = choices or ()
        self.m_help_text = help_text
        self.m_minimum = minimum
        self.m_maximum = maximum
        self.m_allow_empty = allow_empty
        self.m_min_items = min_items

    @property
    def path(self):
        return self.m_path

    @property
    def title(self):
        return self.m_title

    @property
    def kind(self):
        return self.m_kind

    @property
    def choices(self):
        return list(self.m_choices)

    @property
    def help_text(self):
        return self.m_help_text

    @property
    def minimum(self):
        return self.m_minimum

    @property
    def maximum(self):
        return self.m_maximum

    @property
    def allow_empty(self):
        return self.m_allow_empty

    @property
    def min_items(self):
        return self.m_min_items


# 基础配置按标签页分组
BASE_TABS = (
    ("gatewayserver", "网关服务器", (
        ConfigField("gatewayserver.ListenIP", "监听 IP", "string"),
        ConfigField("gatewayserver.ListenPort", "监听端口", "int", minimum=1, maximum=65535),
        ConfigField("gatewayserver.ConnectIP", "连接 IP", "string"),
        ConfigField("gatewayserver.StaticDir", "静态目录", "string"),
    )),
    ("logicserver", "逻辑服务器", (
        ConfigField("logicserver.ListenIP", "监听 IP", "string"),
        ConfigField("logicserver.ListenPort", "监听端口", "int", minimum=1, maximum=65535),
        ConfigField("logicserver.ConnectIP", "连接 IP", "string"),
        ConfigField("logicserver.ServerId", "默认 server_id", "int", minimum=1, maximum=LARGE_CROSS_END),
        ConfigField("logicserver.ServerBeginTimestamp", "开服时间", "string"),
        ConfigField("logicserver.LuaScriptDir", "Lua 脚本目录", "string"),
        ConfigField("logicserver.LineMaxPlayers", "单线最大玩家数", "int", minimum=1,
                    help_text="单个场景分线的人数上限, 满了自动开新线"),
        ConfigField("logicserver.CrossHostLostSec", "跨服托管丢失判定 (秒)", "int", minimum=1,
                    help_text="托管节点心跳超时多久后回收托管角色"),
    )),
    ("dbserver", "数据库服务器", (
        ConfigField("dbserver.ListenIP", "监听 IP", "string"),
        ConfigField("dbserver.ListenPort", "监听端口", "int", minimum=1, maximum=65535),
        ConfigField("dbserver.ConnectIP", "连接 IP", "string"),
        ConfigField("dbserver.Counter.DBName", "默认数据库名", "string"),
        ConfigField("dbserver.Counter.UserName", "数据库用户", "string"),
        ConfigField("dbserver.Counter.Password", "数据库密码", "password", allow_empty=True),
        ConfigField("dbserver.Counter.AddrIP", "数据库地址", "string"),
    )),
    ("cluster", "集群与合服", (
        ConfigField("cluster.node.zone_id", "节点 zone_id", "int", minimum=0),
        ConfigField("cluster.node.instance_id", "节点 instance_id", "int", minimum=0),
        ConfigField("cluster.rpc.enabled", "启用RPC通道", "bool"),
        ConfigField("cluster.rpc.listen_ip", "RPC 监听 IP", "string"),
        ConfigField("cluster.rpc.listen_port", "RPC 监听端口 (0=自动)", "int", minimum=0, maximum=65535),
        ConfigField("cluster.rpc.auth_token", "RPC 认证令牌", "string", allow_empty=True),
        ConfigField("cluster.rpc.heartbeat_interval", "心跳间隔 (秒)", "int", minimum=1),
        ConfigField("cluster.rpc.heartbeat_timeout", "心跳超时 (秒)", "int", minimum=1),
        ConfigField("cluster.rpc.connect_retry_interval", "重连间隔 (秒)", "int", minimum=1),
        ConfigField("cluster.rpc.request_timeout", "请求超时 (秒)", "int", minimum=1),
        ConfigField("cluster.rpc.max_frame_size", "最大帧大小", "int", minimum=1),
        ConfigField("cluster.merged_server_ids", "合服旧 server_id 列表", "int_list",
                    help_text="逗号分隔, 输入 - 表示清空"),
    )),
)

# 分区清单全局字段
SERVER_LIST_FIELDS = (
    ConfigField("deploy.link", "资源目录使用链接", "bool"),
    ConfigField("deploy.skip_existing", "跳过已存在文件", "bool"),
    ConfigField("deploy.copy_pdb", "复制 PDB 文件", "bool"),
    ConfigField("peers_ip", "跨服互联 IP", "string"),
)

# 单个实例的公共字段
NODE_COMMON_FIELDS = (
    ConfigField("name", "实例名", "string"),
    ConfigField("server_id", "server_id", "int", minimum=1, maximum=LARGE_CROSS_END),
    ConfigField("db_name", "数据库名", "string"),
)

# 端口键 -> 展示名
PORT_FIELD_TITLES = {
    "gateway": "网关端口",
    "logic": "逻辑端口",
    "db": "数据服端口",
    "rpc": "RPC端口",
    "ue": "UE端口",
}


def NodePortFields():
    """所有节点统一配置全部端口字段; 未使用的填 0"""
    return tuple(
        ConfigField("ports.%s" % key, PORT_FIELD_TITLES[key], "int",
                    minimum=0, maximum=65535)
        for key in PORT_KEYS
    )


def NodeFields():
    """返回完整的节点字段"""
    return NODE_COMMON_FIELDS + NodePortFields()


# 普通服节点的默认字段, 新增/复制实例时使用
NODE_FIELDS = NodeFields()


def ReadJsonObject(path):
    """读取 JSON 对象, 配置缺失或格式错误时直接报错"""
    try:
        with open(path, "r", encoding="utf-8-sig") as handle:
            data = json.load(handle)
    except json.JSONDecodeError as error:
        raise ConfigError("JSON 格式错误: %s (%s)" % (path, error)) from error
    except OSError as error:
        raise ConfigError("读取配置失败: %s (%s)" % (path, error)) from error
    if not isinstance(data, dict):
        raise ConfigError("配置根节点必须是对象: %s" % path)
    return data


def GetValue(data, path):
    """按点号路径读取字段, 缺失时直接报错"""
    current = data
    for part in path.split("."):
        if not isinstance(current, dict):
            raise ConfigError("配置字段不是对象: %s" % path)
        if part not in current:
            raise ConfigError("配置缺少字段: %s" % path)
        current = current[part]
    return current


def SetValue(data, path, value):
    """按点号路径写入字段, 字段不存在时直接报错"""
    parts = path.split(".")
    current = data
    for part in parts[:-1]:
        if not isinstance(current, dict) or part not in current:
            raise ConfigError("配置缺少字段: %s" % path)
        current = current[part]
    if not isinstance(current, dict) or parts[-1] not in current:
        raise ConfigError("配置缺少字段: %s" % path)
    current[parts[-1]] = value


def FormatValue(field, value):
    """把字段值格式化为命令行展示文本"""
    if field.kind == "bool":
        return "是" if value else "否"
    if field.kind == "int_list":
        return ", ".join(str(item) for item in value)
    if field.kind == "multi_choice":
        labels = {item_value: item_label for item_label, item_value in field.choices}
        return ", ".join(labels.get(item, item) for item in value)
    return str(value)


def ValidateField(field, value, prefix=""):
    """校验单个字段, 返回错误列表"""
    label = "%s%s" % (prefix, field.title)
    if field.kind == "bool":
        if not isinstance(value, bool):
            return ["%s 必须是布尔值" % label]
        return []

    if field.kind == "int":
        if not isinstance(value, int) or isinstance(value, bool):
            return ["%s 必须是整数" % label]
        errors = []
        if field.minimum is not None and value < field.minimum:
            errors.append("%s 不能小于 %s" % (label, field.minimum))
        if field.maximum is not None and value > field.maximum:
            errors.append("%s 不能大于 %s" % (label, field.maximum))
        return errors

    if field.kind in ("string", "password"):
        if not isinstance(value, str):
            return ["%s 必须是字符串" % label]
        if not field.allow_empty and not value.strip():
            return ["%s 不能为空" % label]
        return []

    if field.kind == "int_list":
        if not isinstance(value, list):
            return ["%s 必须是整数数组" % label]
        errors = []
        if field.min_items is not None and len(value) < field.min_items:
            errors.append("%s 至少需要 %d 项" % (label, field.min_items))
        for item in value:
            if not isinstance(item, int) or isinstance(item, bool):
                errors.append("%s 包含非整数: %s" % (label, item))
                continue
            if field.minimum is not None and item < field.minimum:
                errors.append("%s 包含过小值: %s" % (label, item))
            if field.maximum is not None and item > field.maximum:
                errors.append("%s 包含过大值: %s" % (label, item))
        return errors

    if field.kind == "multi_choice":
        if not isinstance(value, list):
            return ["%s 必须是数组" % label]
        allowed = {item_value for _label, item_value in field.choices}
        errors = []
        if not value and not field.allow_empty:
            errors.append("%s 至少要选择一项" % label)
        for item in value:
            if item not in allowed:
                errors.append("%s 包含未知选项: %s" % (label, item))
        return errors

    return ["%s 的字段类型未知: %s" % (label, field.kind)]


def ValidateFields(data, fields, prefix=""):
    """按字段定义批量校验"""
    errors = []
    for field in fields:
        try:
            value = GetValue(data, field.path)
        except ConfigError as error:
            errors.append("%s%s" % (prefix, error))
            continue
        errors.extend(ValidateField(field, value, prefix))
    return errors


def FlattenNodes(blueprint):
    """按全局服/分区顺序展开全部节点: (角色, 节点字典, 所属分组字典)

    角色: global_hub / big_cross / hub / cross / server.
    全局节点的所属分组是 globals[] 里的对象, 分区节点是 zones[] 里的对象.
    """
    entries = []
    for global_group in blueprint.get("globals") or []:
        if not isinstance(global_group, dict):
            continue
        hub = global_group.get("hub")
        if isinstance(hub, dict):
            entries.append(("global_hub", hub, global_group))
        for node in global_group.get("big_crosses") or []:
            if isinstance(node, dict):
                entries.append(("big_cross", node, global_group))
    zones = blueprint.get("zones")
    if isinstance(zones, list):
        for zone in zones:
            if not isinstance(zone, dict):
                continue
            hub = zone.get("hub")
            if isinstance(hub, dict):
                entries.append(("hub", hub, zone))
            for node in zone.get("crosses") or []:
                if isinstance(node, dict):
                    entries.append(("cross", node, zone))
            for node in zone.get("servers") or []:
                if isinstance(node, dict):
                    entries.append(("server", node, zone))
    return entries


def GetNodes(store):
    """按分区顺序展开的节点数组"""
    return [node for _role, node, _owner in FlattenNodes(store.cross)]


def ValidateBase(data):
    """校验公共配置"""
    errors = []
    for _key, _title, fields in BASE_TABS:
        errors.extend(ValidateFields(data, fields))
    return errors


def ValidateCross(data, settings):
    """校验分区清单: 字段类型 + 拓扑结构 (端口冲突/角色分段/分区号)"""
    errors = ValidateFields(data, SERVER_LIST_FIELDS, "分区清单: ")
    for index, (_role, node, _owner) in enumerate(FlattenNodes(data), start=1):
        name = str(node.get("name") or "").strip()
        label = "节点[%d] %s: " % (index, name or "?")
        errors.extend(ValidateFields(node, NodeFields(), label))

    # 结构性问题 (端口冲突, server_id 分段, 分区号重复) 交给拓扑校验统一处理
    try:
        BuildTopology(data)
    except ConfigError:
        raise
    except Exception as error:  # noqa: BLE001
        errors.append(str(error))
    return errors


class DeployConfigStore(object):
    """两份部署配置的内存副本与保存入口"""

    def __init__(self, settings):
        self.m_settings = settings
        self.m_base_path = ""
        self.m_cross_path = ""
        self.m_base = {}
        self.m_cross = {}
        self.Reload()

    @property
    def base_path(self):
        return self.m_base_path

    @property
    def cross_path(self):
        return self.m_cross_path

    @property
    def base(self):
        return self.m_base

    @property
    def cross(self):
        return self.m_cross

    def Reload(self):
        """从磁盘重新读取两份配置"""
        self.m_base_path = self.m_settings.Path("paths.baseconfig", must_exist=True)
        self.m_cross_path = self.m_settings.Path("paths.server_list", must_exist=True)
        self.m_base = ReadJsonObject(self.m_base_path)
        self.m_cross = ReadJsonObject(self.m_cross_path)

    def Validate(self):
        """校验两份配置, 返回错误列表"""
        return ValidateBase(self.m_base) + ValidateCross(self.m_cross, self.m_settings)

    def Save(self):
        """校验通过后原子写入两份配置"""
        errors = self.Validate()
        if errors:
            raise ConfigError("部署配置校验失败:\n" + "\n".join(errors))
        WriteJsonAtomic(self.m_base_path, self.m_base)
        WriteJsonAtomic(self.m_cross_path, self.m_cross)

    def GetNodeRole(self, index):
        """按展开顺序读取实例节点的角色: global_hub / big_cross / hub / cross / server"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        return entries[index][0]

    def Globals(self):
        """全局服数组"""
        globals_list = self.m_cross.get("globals")
        if not isinstance(globals_list, list):
            raise ConfigError("分区清单 globals 必须是数组")
        return globals_list

    def GlobalLabel(self, global_group):
        """全局服分组的名称: 分组名 (全局中心名)"""
        hub = global_group.get("hub") if isinstance(global_group, dict) else None
        hub_name = hub.get("name") if isinstance(hub, dict) else ""
        return "%s (%s)" % (
            global_group.get("name") or "全局服", hub_name or "?"
        )

    def Zones(self):
        """分区数组"""
        zones = self.m_cross.get("zones")
        if not isinstance(zones, list):
            raise ConfigError("分区清单 zones 必须是数组")
        return zones

    def ZoneLabel(self, zone):
        """分区选择项的名称: 分区名 (中心服名)"""
        hub = zone.get("hub") if isinstance(zone, dict) else None
        hub_name = hub.get("name") if isinstance(hub, dict) else ""
        return "%s (%s)" % (zone.get("name") or "分区", hub_name or "?")

    def NodeIndex(self, node):
        """节点在展开列表里的下标"""
        for index, (_role, item, _owner) in enumerate(FlattenNodes(self.m_cross)):
            if item is node:
                return index
        raise ConfigError("新增节点未找到, 请检查分区清单")

    def RemoveZone(self, zone_index):
        """删除整个分区: 中心服、跨服与普通服一起移除"""
        zones = self.Zones()
        if zone_index < 0 or zone_index >= len(zones):
            raise ConfigError("分区索引无效: %s" % zone_index)
        if len(zones) <= 1:
            raise ConfigError("至少保留一个分区")
        return zones.pop(zone_index)

    def RemoveGlobal(self, global_index):
        """删除全局服, 连带移除挂在它下面的分区"""
        globals_list = self.Globals()
        if global_index < 0 or global_index >= len(globals_list):
            raise ConfigError("全局服索引无效: %s" % global_index)
        if len(globals_list) <= 1:
            raise ConfigError("至少保留一个全局服")
        group = globals_list[global_index]
        hub = group.get("hub") if isinstance(group, dict) else None
        hub_name = hub.get("name") if isinstance(hub, dict) else ""
        remaining = [
            zone for zone in self.Zones()
            if not isinstance(zone, dict) or zone.get("global") != hub_name
        ]
        if not remaining:
            raise ConfigError("至少保留一个分区")
        self.m_cross["zones"] = remaining
        globals_list.pop(global_index)
        return group

    def RemoveBigCross(self, index):
        """按节点下标删除大跨服"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        role, node, owner = entries[index]
        if role != "big_cross":
            raise ConfigError("选中的不是大跨服")
        items = owner.get("big_crosses")
        for position, item in enumerate(items or []):
            if item is node:
                items.pop(position)
                return
        raise ConfigError("大跨服不在所属全局服的 big_crosses 里")

    def NodeZoneIndex(self, index):
        """节点所属分区下标, 全局服节点返回 -1"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        role, _node, owner = entries[index]
        if role in ("global_hub", "big_cross"):
            return -1
        for zone_index, zone in enumerate(self.Zones()):
            if zone is owner:
                return zone_index
        return -1

    def NodeGlobalIndex(self, index):
        """节点所属全局服下标, 找不到返回 -1"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        _role, _node, owner = entries[index]
        globals_list = self.Globals()
        for global_index, group in enumerate(globals_list):
            if group is owner:
                return global_index
        hub_name = owner.get("global") if isinstance(owner, dict) else ""
        for global_index, group in enumerate(globals_list):
            hub = group.get("hub") if isinstance(group, dict) else None
            if isinstance(hub, dict) and hub.get("name") == hub_name:
                return global_index
        return -1

    def AddServer(self, zone_index):
        """往指定分区新增普通服, 自动分配 server_id 与端口"""
        zones = self.Zones()
        if zone_index < 0 or zone_index >= len(zones):
            raise ConfigError("分区索引无效: %s" % zone_index)
        zone = zones[zone_index]
        if not isinstance(zone, dict):
            raise ConfigError("分区清单 zones 元素必须是对象")
        servers = zone.get("servers")
        if not isinstance(servers, list):
            servers = []
            zone["servers"] = servers
        nodes = GetNodes(self)
        node = self.CreateServerValues(nodes)
        servers.append(node)
        return self.NodeIndex(node)

    def AddZone(self, global_index):
        """在指定全局服下新增分区, 只建中心服"""
        globals_list = self.Globals()
        if global_index < 0 or global_index >= len(globals_list):
            raise ConfigError("全局服索引无效: %s" % global_index)
        group = globals_list[global_index]
        hub = group.get("hub") if isinstance(group, dict) else None
        if not isinstance(hub, dict) or not hub.get("name"):
            raise ConfigError("全局服缺少中心服")
        nodes = GetNodes(self)
        zone_id = NextZoneId(self.m_cross)
        zone_hub = self.CreateZoneHubValues(nodes, zone_id)
        zone = {
            "zone_id": zone_id,
            "name": "分区%d" % zone_id,
            "global": hub.get("name"),
            "hub": zone_hub,
            "crosses": [],
            "servers": [],
        }
        self.Zones().append(zone)
        return self.NodeIndex(zone_hub)

    def AddCross(self, zone_index):
        """给指定分区补一个跨服, 一个分区可以有多个"""
        zones = self.Zones()
        if zone_index < 0 or zone_index >= len(zones):
            raise ConfigError("分区索引无效: %s" % zone_index)
        zone = zones[zone_index]
        if not isinstance(zone, dict):
            raise ConfigError("分区清单 zones 元素必须是对象")
        crosses = zone.get("crosses")
        if not isinstance(crosses, list):
            crosses = []
            zone["crosses"] = crosses
        cross = self.CreateCrossValues(GetNodes(self))
        crosses.append(cross)
        return self.NodeIndex(cross)

    def AddBigCross(self, global_index):
        """给指定全局服新增大跨服"""
        globals_list = self.Globals()
        if global_index < 0 or global_index >= len(globals_list):
            raise ConfigError("全局服索引无效: %s" % global_index)
        group = globals_list[global_index]
        if not isinstance(group, dict):
            raise ConfigError("全局服定义必须是对象")
        items = group.get("big_crosses")
        if not isinstance(items, list):
            items = []
            group["big_crosses"] = items
        big_cross = self.CreateBigCrossValues(GetNodes(self))
        items.append(big_cross)
        return self.NodeIndex(big_cross)

    def AddGlobal(self):
        """新增一个全局服, 只建全局中心"""
        globals_list = self.Globals()
        nodes = GetNodes(self)
        group = {
            "name": NextGlobalName(globals_list),
            "hub": self.CreateGlobalHubValues(nodes),
            "big_crosses": [],
        }
        globals_list.append(group)
        return self.NodeIndex(group["hub"])

    def DuplicateNode(self, index):
        """复制节点并自动分配新 server_id 与端口"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        _role, source, owner = entries[index]
        nodes = GetNodes(self)
        values = self.CreateServerValues(nodes)
        copied = copy.deepcopy(source)
        copied.update(values)
        target = owner.get("servers")
        if not isinstance(target, list):
            raise ConfigError("只能复制普通服, 当前节点不在 servers 里")
        target.append(copied)
        return len(nodes)

    def RemoveNode(self, index):
        """删除普通服或分区跨服"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        role, node, owner = entries[index]
        if role == "cross":
            crosses = owner.get("crosses")
            if not isinstance(crosses, list):
                raise ConfigError("分区缺少 crosses 数组")
            position = next(
                (pos for pos, item in enumerate(crosses) if item is node), -1
            )
            if position < 0:
                raise ConfigError("节点不在所属分区的 crosses 里")
            crosses.pop(position)
            return min(index, len(entries) - 2)
        if role != "server":
            raise ConfigError("只能删除普通服和分区跨服, 中心服/全局服由结构决定")
        servers = owner.get("servers")
        if not isinstance(servers, list):
            raise ConfigError("分区缺少 servers 数组")
        position = next(
            (pos for pos, item in enumerate(servers) if item is node), -1
        )
        if position < 0:
            raise ConfigError("节点不在所属分区的 servers 里")
        if len(servers) <= 1:
            raise ConfigError("每个分区至少保留一个普通服")
        servers.pop(position)
        return min(index, len(entries) - 2)

    def CreateServerValues(self, nodes):
        """普通服: 全局唯一的 server_id/名称/库名 + 端口"""
        server_id = NextServerId(nodes)
        return {
            "name": UniqueName(nodes, "s%d" % server_id),
            "server_id": server_id,
            "ports": AllocatePorts(nodes, "server"),
            "db_name": UniqueDbName(nodes, "xy_s%d" % server_id),
        }

    def CreateZoneHubValues(self, nodes, zone_id):
        """分区中心: server_id 固定 1, 只占 rpc 端口"""
        return {
            "name": UniqueName(nodes, "h%d" % zone_id),
            "server_id": 1,
            "ports": AllocatePorts(nodes, "hub"),
            "db_name": UniqueDbName(nodes, "xy_h%d" % zone_id),
        }

    def CreateGlobalHubValues(self, nodes):
        """全局中心: zone_id 固定 65535, server_id 在全局中心里唯一"""
        hub_nodes = [
            node for role, node, _owner in FlattenNodes(self.m_cross)
            if role == "global_hub"
        ]
        server_id = NextIdInRange(hub_nodes, 1, NORMAL_MAX, "全局中心")
        return {
            "name": UniqueName(nodes, "ha%d" % server_id),
            "server_id": server_id,
            "ports": AllocatePorts(nodes, "hub"),
            "db_name": UniqueDbName(nodes, "xy_ha%d" % server_id),
        }

    def CreateCrossValues(self, nodes):
        """分区跨服: 只跑逻辑服与数据服"""
        server_id = NextIdInRange(nodes, SMALL_CROSS_BEGIN, SMALL_CROSS_END, "分区跨服")
        return {
            "executables": ["logicserver", "dbserver"],
            "name": UniqueName(nodes, "c%d" % server_id),
            "server_id": server_id,
            "ports": AllocatePorts(nodes, "cross"),
            "db_name": UniqueDbName(nodes, "xy_c%d" % server_id),
        }

    def CreateBigCrossValues(self, nodes):
        """大跨服: 只跑逻辑服与数据服"""
        server_id = NextIdInRange(nodes, LARGE_CROSS_BEGIN, LARGE_CROSS_END, "大跨服")
        return {
            "executables": ["logicserver", "dbserver"],
            "name": UniqueName(nodes, "bc%d" % server_id),
            "server_id": server_id,
            "ports": AllocatePorts(nodes, "big_cross"),
            "db_name": UniqueDbName(nodes, "xy_bc%d" % server_id),
        }


def NextIdInRange(nodes, low, high, label):
    """区间内最小的未占用 server_id"""
    used = set()
    for node in nodes:
        value = node.get("server_id") if isinstance(node, dict) else None
        if isinstance(value, int) and not isinstance(value, bool):
            used.add(value)
    for candidate in range(low, high + 1):
        if candidate not in used:
            return candidate
    raise ConfigError("%s server_id 已用尽, 请手工调整: %d~%d" % (label, low, high))


def NextServerId(nodes):
    """普通服 server_id 全局唯一, 名字跟着 id 走"""
    return NextIdInRange(nodes, 1, NORMAL_MAX, "普通服")


def NextZoneId(blueprint):
    """最小的未占用分区号, 全局服固定用 65535 区不参与分配"""
    used = set()
    zones = blueprint.get("zones")
    if isinstance(zones, list):
        for zone in zones:
            if not isinstance(zone, dict):
                continue
            zone_id = zone.get("zone_id")
            if isinstance(zone_id, int) and not isinstance(zone_id, bool):
                used.add(zone_id)
    for candidate in range(1, GLOBAL_ZONE_ID):
        if candidate not in used:
            return candidate
    raise ConfigError("分区号已用尽, 请手工调整: 1~%d" % (GLOBAL_ZONE_ID - 1))


def NextGlobalName(globals_list):
    """下一个未被占用的全局服分组名"""
    used = {
        str(group.get("name")) for group in globals_list
        if isinstance(group, dict)
    }
    index = 1
    while ("全局服%d" % index) in used:
        index += 1
    return "全局服%d" % index


# 没有任何现存节点时, 新增实例的端口块起点
DEFAULT_PORT_START = 38001


def UsedPorts(nodes):
    """所有节点已经占用的端口集合"""
    used = set()
    for node in nodes:
        ports = node.get("ports") if isinstance(node, dict) else None
        if not isinstance(ports, dict):
            continue
        for value in ports.values():
            if isinstance(value, int) and not isinstance(value, bool) and value > 0:
                used.add(value)
    return used


def NextPort(used, reserved):
    """从默认起点找全局最小可用端口

    端口必须在所有节点的所有进程间唯一, 因为默认部署在同一个 IP 上;
    """
    candidate = DEFAULT_PORT_START
    for value in sorted(used | reserved):
        if value < candidate:
            continue
        if value > candidate:
            break
        candidate = value + 1
    if candidate > 65535:
        raise ConfigError("端口已用尽")
    return candidate


def AllocatePorts(nodes, role):
    """按角色逐个端口键取全局最小空闲端口, 同一节点内也不重复"""
    keys = ROLE_PORT_KEYS.get(role)
    if not keys:
        raise ConfigError("未知节点角色: %s" % role)
    used = UsedPorts(nodes)
    ports = {key: 0 for key in PORT_KEYS}
    reserved = set()
    for key in keys:
        port = NextPort(used, reserved)
        ports[key] = port
        reserved.add(port)
    return ports


def UniqueName(nodes, name):
    """生成不重复的实例名"""
    used = {str(node.get("name")) for node in nodes if isinstance(node, dict)}
    candidate = name
    index = 2
    while candidate in used:
        candidate = "%s_%d" % (name, index)
        index += 1
    return candidate


def UniqueDbName(nodes, db_name):
    """生成不重复的数据库名"""
    used = {str(node.get("db_name")) for node in nodes if isinstance(node, dict)}
    candidate = db_name
    index = 2
    while candidate in used:
        candidate = "%s_%d" % (db_name, index)
        index += 1
    return candidate


def NodeSummary(node):
    """节点列表摘要"""
    return "%s  db=%s" % (node.get("name", "?"), node.get("db_name", "?"))


def WriteJsonAtomic(path, data):
    """先写临时文件再替换, 避免写到一半损坏配置"""
    temp_path = path + ".tmp"
    try:
        write_json(temp_path, data)
        os.replace(temp_path, path)
    except OSError as error:
        try:
            if os.path.isfile(temp_path):
                os.unlink(temp_path)
        except OSError:
            pass
        raise ConfigError("写入配置失败: %s (%s)" % (path, error)) from error
