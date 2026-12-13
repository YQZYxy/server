#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署配置的命令行分步编辑向导."""

from ....core.deploy_config import (
    BASE_TABS,
    NODE_FIELDS,
    NodeFields,
    DeployConfigStore,
    FormatValue,
    GetNodes,
    GetValue,
    NodeSummary,
    SERVER_LIST_FIELDS,
    SetValue,
    ValidateField,
)
from ....core.errors import ConfigError, ScriptError
from .fields import ParseRaw, PromptRaw


class DeployConfigWizard(object):
    """命令行分步编辑向导"""

    def __init__(self, context):
        self.m_context = context
        self.m_console = context.console
        self.m_store = DeployConfigStore(context.settings)
        self.m_dirty = False

    def Run(self):
        self.m_console.Step("部署配置")
        self.m_console.Line("  基础配置: %s" % self.m_store.base_path)
        self.m_console.Line("  分区清单: %s" % self.m_store.cross_path)
        self.m_console.Line("  实例数量: %d" % len(self.GetNodes()))

        while True:
            action = self.m_console.Choose(
                "请选择操作",
                [
                    ("编辑基础配置", "base"),
                    ("编辑分区清单", "cross"),
                    ("校验两份配置", "validate"),
                    ("保存并退出", "save"),
                    ("放弃修改并退出", "cancel"),
                ],
                "base",
            )
            if action == "base":
                self.EditBase()
            elif action == "cross":
                self.EditCross()
            elif action == "validate":
                self.Validate()
            elif action == "save":
                if self.Save():
                    return 0
            elif action == "cancel":
                if not self.m_dirty or self.m_console.Confirm("有未保存修改, 确定放弃吗", False):
                    self.m_console.Warn("  已放弃本次修改")
                    return 0

    def EditBase(self):
        """选择基础配置分组并逐项编辑"""
        items = [(title, key) for key, title, _fields in BASE_TABS]
        items.append(("返回", "back"))
        group = self.m_console.Choose("选择配置分组", items, items[0][1])
        if group == "back":
            return
        for key, _title, fields in BASE_TABS:
            if key == group:
                self.EditFieldList(self.m_store.base, fields, "基础配置")
                return

    def EditCross(self):
        """编辑部署选项或实例节点"""
        while True:
            action = self.m_console.Choose(
                "分区清单",
                [
                    ("编辑部署选项", "general"),
                    ("编辑实例节点", "node"),
                    ("新增实例节点", "add"),
                    ("复制实例节点", "duplicate"),
                    ("删除实例节点", "remove"),
                    ("返回", "back"),
                ],
                "general",
            )
            if action == "back":
                return
            if action == "general":
                self.EditFieldList(self.m_store.cross, SERVER_LIST_FIELDS, "部署选项")
            elif action == "node":
                index = self.PickNode("选择要编辑的实例")
                if index is not None:
                    fields = NodeFields()
                    self.EditFieldList(self.GetNodes()[index], fields, "实例 %s" % self.GetNodes()[index].get("name", "?"))
            elif action == "add":
                self.AddNode()
            elif action == "duplicate":
                self.DuplicateNode()
            elif action == "remove":
                self.RemoveNode()

    def EditFieldList(self, data, fields, scope):
        """编辑一组字段, 直到用户返回"""
        while True:
            items = []
            for field in fields:
                try:
                    value = FormatValue(field, GetValue(data, field.path))
                except ConfigError as error:
                    value = "读取失败: %s" % error
                items.append(("%s = %s" % (field.title, value), field.path))
            items.append(("返回", "back"))

            selected = self.m_console.Choose("%s: 选择字段" % scope, items, items[0][1])
            if selected == "back":
                return

            field = next((item for item in fields if item.path == selected), None)
            if field is None:
                continue
            try:
                current = GetValue(data, field.path)
            except ConfigError as error:
                self.m_console.Error("  %s" % error)
                continue

            if field.help_text:
                self.m_console.Line("  %s" % field.help_text)
            value = self.PromptField(field, current)
            if value is None:
                continue
            try:
                SetValue(data, field.path, value)
            except ConfigError as error:
                self.m_console.Error("  %s" % error)
                continue
            self.m_dirty = True
            self.m_console.Success("  已更新: %s = %s" % (field.title, FormatValue(field, value)))
            self.m_console.Line("  (修改只在内存中, 记得保存)")

    def PromptField(self, field, current):
        """交互式读取一个字段, 校验失败时重新输入"""
        while True:
            try:
                raw = PromptRaw(field, current, self.m_console)
                if raw is None:
                    return None
                value = ParseRaw(field, raw, current)
            except (ValueError, ConfigError) as error:
                self.m_console.Error("  输入无效: %s" % error)
                continue
            errors = ValidateField(field, value)
            if errors:
                for error in errors:
                    self.m_console.Error("  %s" % error)
                continue
            return value

    def AddNode(self):
        """新增节点: 选择全局服/分区与角色"""
        try:
            globals_list = self.m_store.Globals()
            zones = self.m_store.Zones()
        except ConfigError as error:
            self.m_console.Error("  %s" % error)
            return

        items = [("新增全局服 (只建全局中心)", "global")]
        for index, group in enumerate(globals_list):
            label = self.m_store.GlobalLabel(group)
            items.append(("新增分区: %s" % label, "zone:%d" % index))
            items.append(("新增大跨服: %s" % label, "big_cross:%d" % index))
        for index, zone in enumerate(zones):
            label = self.m_store.ZoneLabel(zone)
            items.append(("普通服: %s" % label, "server:%d" % index))
            items.append(("分区跨服: %s" % label, "cross:%d" % index))

        action = self.m_console.Choose("新增实例", items, items[0][1])
        try:
            if action == "global":
                index = self.m_store.AddGlobal()
            elif action.startswith("zone:"):
                index = self.m_store.AddZone(int(action.split(":", 1)[1]))
            elif action.startswith("big_cross:"):
                index = self.m_store.AddBigCross(int(action.split(":", 1)[1]))
            elif action.startswith("cross:"):
                index = self.m_store.AddCross(int(action.split(":", 1)[1]))
            else:
                index = self.m_store.AddServer(int(action.split(":", 1)[1]))
        except ConfigError as error:
            self.m_console.Error("  %s" % error)
            return
        self.m_dirty = True
        node = self.GetNodes()[index]
        self.m_console.Success("  已新增: %s" % NodeSummary(node))
        if self.m_console.Confirm("是否立即编辑新节点", True):
            self.EditFieldList(node, NODE_FIELDS, "新实例")

    def DuplicateNode(self):
        """复制节点并自动分配新的身份和端口"""
        index = self.PickNode("选择要复制的实例")
        if index is None:
            return
        try:
            new_index = self.m_store.DuplicateNode(index)
        except ConfigError as error:
            self.m_console.Error("  %s" % error)
            return
        self.m_dirty = True
        self.m_console.Success("  已复制: %s" % NodeSummary(self.GetNodes()[new_index]))

    def RemoveNode(self):
        """删除节点: 全局中心删全局服, 分区中心删整个分区, 其余单独删"""
        index = self.PickNode("选择要删除的实例")
        if index is None:
            return
        try:
            role = self.m_store.GetNodeRole(index)
            if role == "global_hub":
                global_index = self.m_store.NodeGlobalIndex(index)
                group = self.m_store.Globals()[global_index]
                label = self.m_store.GlobalLabel(group)
                if not self.m_console.Confirm(
                    "确定删除 %s 吗? 该全局服名下的分区会一起删除" % label,
                    False,
                ):
                    return
                self.m_store.RemoveGlobal(global_index)
                self.m_dirty = True
                self.m_console.Success("  已删除全局服: %s" % label)
                return

            if role == "hub":
                zone_index = self.m_store.NodeZoneIndex(index)
                zone = self.m_store.Zones()[zone_index]
                label = self.m_store.ZoneLabel(zone)
                if not self.m_console.Confirm(
                    "确定删除 %s 吗? 中心服/跨服/普通服会一起删除" % label,
                    False,
                ):
                    return
                self.m_store.RemoveZone(zone_index)
                self.m_dirty = True
                self.m_console.Success("  已删除分区: %s" % label)
                return

            if role == "big_cross":
                if not self.m_console.Confirm("确定删除大跨服吗", False):
                    return
                self.m_store.RemoveBigCross(index)
                self.m_dirty = True
                self.m_console.Success("  已删除大跨服")
                return

            node = self.GetNodes()[index]
            if not self.m_console.Confirm(
                "确定删除实例 %s 吗" % node.get("name", "?"), False
            ):
                return
            self.m_store.RemoveNode(index)
            self.m_dirty = True
            self.m_console.Success("  已删除实例: %s" % node.get("name", "?"))
        except ConfigError as error:
            self.m_console.Error("  %s" % error)

    def PickNode(self, prompt):
        """从实例列表中选择一个节点, 返回索引"""
        nodes = self.GetNodes()
        items = [(NodeSummary(node), str(index)) for index, node in enumerate(nodes)]
        if not items:
            self.m_console.Error("  没有可操作的实例节点")
            return None
        value = self.m_console.Choose(prompt, items, items[0][1])
        try:
            return int(value)
        except (TypeError, ValueError):
            return None

    def GetNodes(self):
        """读取实例节点数组"""
        return GetNodes(self.m_store)

    def Validate(self):
        """校验并打印结果"""
        try:
            errors = self.m_store.Validate()
        except ScriptError as error:
            self.m_console.Error("  %s" % error)
            return False
        if errors:
            self.m_console.Error("  校验失败 %d 项:" % len(errors))
            for error in errors:
                self.m_console.Error("    - %s" % error)
            return False
        self.m_console.Success("  校验通过")
        return True

    def Save(self):
        """校验并保存两份配置"""
        if not self.Validate():
            return False
        try:
            self.m_store.Save()
        except ConfigError as error:
            self.m_console.Error("  保存失败: %s" % error)
            return False
        self.m_dirty = False
        self.m_console.Success("  已保存:")
        self.m_console.Line("    %s" % self.m_store.base_path)
        self.m_console.Line("    %s" % self.m_store.cross_path)
        return True
