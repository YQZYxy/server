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
    LARGE_CROSS_END,
    NORMAL_MAX,
    PORT_KEYS,
    BuildTopology,
)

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
    ("plugin", "插件与合服", (
        ConfigField("plugin.node.zone_id", "节点 zone_id", "int", minimum=0),
        ConfigField("plugin.node.instance_id", "节点 instance_id", "int", minimum=0),
        ConfigField("plugin.rpc.enabled", "启用RPC通道", "bool"),
        ConfigField("plugin.rpc.listen_ip", "RPC 监听 IP", "string"),
        ConfigField("plugin.rpc.listen_port", "RPC 监听端口 (0=自动)", "int", minimum=0, maximum=65535),
        ConfigField("plugin.rpc.auth_token", "RPC 认证令牌", "string", allow_empty=True),
        ConfigField("plugin.rpc.heartbeat_interval", "心跳间隔 (秒)", "int", minimum=1),
        ConfigField("plugin.rpc.heartbeat_timeout", "心跳超时 (秒)", "int", minimum=1),
        ConfigField("plugin.rpc.connect_retry_interval", "重连间隔 (秒)", "int", minimum=1),
        ConfigField("plugin.rpc.request_timeout", "请求超时 (秒)", "int", minimum=1),
        ConfigField("plugin.rpc.max_frame_size", "最大帧大小", "int", minimum=1),
        ConfigField("plugin.merged_server_ids", "合服旧 server_id 列表", "int_list",
                    help_text="逗号分隔, 输入 - 表示清空"),
    )),
)

# 分区清单全局字段
SERVER_LIST_FIELDS = (
    ConfigField("deploy.link", "资源目录使用链接", "bool"),
    ConfigField("deploy.skip_existing", "跳过已存在文件", "bool"),
    ConfigField("deploy.copy_pdb", "复制 PDB 文件", "bool"),
    ConfigField("peers_ip", "跨服互联 IP", "string"),
    ConfigField("global.zone_id", "全局服分区号", "int", minimum=1,
                help_text="全局中心与大跨服共用的专号, 与普通分区不重复"),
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
    "ue": "UE端口",
    "db": "数据服端口",
    "rpc": "RPC端口",
}


def NodePortKeys(_role=None):
    """所有节点统一配置全部端口字段"""
    return PORT_KEYS


def NodePortFields(_role=None):
    """所有节点统一配置全部端口字段; 未使用的填 0"""
    return tuple(
        ConfigField("ports.%s" % key, PORT_FIELD_TITLES[key], "int",
                    minimum=0, maximum=65535)
        for key in PORT_KEYS
    )


def NodeFields(role):
    """按角色返回完整节点字段"""
    return NODE_COMMON_FIELDS + NodePortFields(role)


# 普通服节点的默认字段, 新增/复制实例时使用
NODE_FIELDS = NodeFields("server")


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
    """按分区顺序展开全部节点: (角色, 节点字典, 所属分区字典)"""
    entries = []
    global_group = blueprint.get("global")
    if isinstance(global_group, dict):
        for key in ("hub", "big_cross"):
            node = global_group.get(key)
            if isinstance(node, dict):
                entries.append((key, node, global_group))
    zones = blueprint.get("zones")
    if isinstance(zones, list):
        for zone in zones:
            if not isinstance(zone, dict):
                continue
            for key in ("hub", "cross"):
                node = zone.get(key)
                if isinstance(node, dict):
                    entries.append((key, node, zone))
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
    for index, (role, node, _owner) in enumerate(FlattenNodes(data), start=1):
        name = str(node.get("name") or "").strip()
        label = "节点[%d] %s: " % (index, name or "?")
        # 中心服只需要 RPC 端口, 普通服/跨服需要网关/逻辑/UE/数据/RPC 端口
        errors.extend(ValidateFields(node, NodeFields(role), label))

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

    def GetNode(self, index):
        """按展开顺序读取实例节点"""
        nodes = GetNodes(self)
        if index < 0 or index >= len(nodes):
            raise ConfigError("实例节点索引无效: %s" % index)
        return nodes[index]

    def GetNodeRole(self, index):
        """按展开顺序读取实例节点的角色: hub / cross / big_cross / server"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        return entries[index][0]

    def FirstZone(self):
        """第一个分区, 新增实例挂到这里"""
        zones = self.m_cross.get("zones")
        if not isinstance(zones, list) or not zones:
            raise ConfigError("分区清单 zones 不能为空")
        zone = zones[0]
        if not isinstance(zone, dict):
            raise ConfigError("分区清单 zones 元素必须是对象")
        servers = zone.get("servers")
        if not isinstance(servers, list):
            zone["servers"] = []
        return zone

    def AddNode(self):
        """按现有端口和 server_id 自动分配后新增普通服"""
        nodes = GetNodes(self)
        zone = self.FirstZone()
        node = self.CreateNodeValues(nodes)
        node["name"] = UniqueName(nodes, node["name"])
        node["db_name"] = UniqueDbName(nodes, node["db_name"])
        zone["servers"].append(node)
        return len(nodes)

    def DuplicateNode(self, index):
        """复制节点并自动分配新 server_id 与端口"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        _role, source, owner = entries[index]
        nodes = GetNodes(self)
        values = self.CreateNodeValues(nodes)
        values["name"] = UniqueName(nodes, values["name"])
        values["db_name"] = UniqueDbName(nodes, values["db_name"])
        copied = copy.deepcopy(source)
        copied.update(values)
        target = owner.get("servers")
        if not isinstance(target, list):
            raise ConfigError("只能复制普通服, 当前节点不在 servers 里")
        target.append(copied)
        return len(nodes)

    def RemoveNode(self, index):
        """删除节点, 中心服与大跨服不允许删除"""
        entries = FlattenNodes(self.m_cross)
        if index < 0 or index >= len(entries):
            raise ConfigError("实例节点索引无效: %s" % index)
        role, node, owner = entries[index]
        if role != "server":
            raise ConfigError("只能删除普通服, 中心服/跨服由分区结构决定")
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

    def CreateNodeValues(self, nodes):
        """给新节点生成不冲突的 server_id, 名称, 数据库名和连续端口块"""
        server_id = NextServerId(nodes)
        start = NextPortBlockStart(nodes)
        ports = {key: start + offset for offset, key in enumerate(PORT_KEYS)}
        return {
            "name": "s%d" % server_id,
            "server_id": server_id,
            "ports": ports,
            "db_name": "xy_s%d" % server_id,
        }


def NextServerId(nodes):
    """找下一个未占用的普通服 server_id"""
    used = set()
    for node in nodes:
        value = node.get("server_id") if isinstance(node, dict) else None
        if isinstance(value, int) and not isinstance(value, bool):
            used.add(value)
    candidate = 1
    while candidate in used and candidate <= NORMAL_MAX:
        candidate += 1
    if candidate > NORMAL_MAX:
        raise ConfigError("普通服 server_id 已用尽, 请手工调整")
    return candidate


# 没有任何现存节点时, 新增实例的端口块起点
DEFAULT_PORT_START = 38001


def NextPortBlockStart(nodes):
    """取所有已有端口最大值 + 1, 作为新实例连续端口块的起点"""
    values = []
    for node in nodes:
        ports = node.get("ports") if isinstance(node, dict) else None
        if not isinstance(ports, dict):
            continue
        for value in ports.values():
            if isinstance(value, int) and not isinstance(value, bool):
                values.append(value)
    if not values:
        return DEFAULT_PORT_START
    start = max(values) + 1
    if start + len(PORT_KEYS) - 1 > 65535:
        raise ConfigError("端口已用尽")
    return start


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
    """节点列表里显示的摘要"""
    return "%s  server_id=%s  db=%s" % (
        node.get("name", "?"),
        node.get("server_id", "?"),
        node.get("db_name", "?"),
    )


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
