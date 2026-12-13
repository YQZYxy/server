#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署配置面板.

在主界面右侧编辑工作目录中的配置副本:
    serverbaseconfig.json  公共配置
    serverlistconfig.json   分区清单

字段定义和校验规则在 core/deploy_config.py, 命令行向导与这里共用.
"""

import tkinter as tk
from tkinter import messagebox, ttk

from ..core.deploy_config import (
    BASE_TABS,
    SERVER_LIST_FIELDS,
    NodeFields,
    DeployConfigStore,
    FlattenNodes,
    GetNodes,
    GetValue,
    SetValue,
)
from ..core.errors import ConfigError
from ..core.topology import PORT_KEYS
from .panel import ModulePanel
from .widgets import Checkbox, HoverTip, ScrollFrame

# 悬浮提示里的角色名称
ROLE_TITLES = {
    "global_hub": "全局中心",
    "hub": "分区中心",
    "cross": "分区跨服",
    "big_cross": "大跨服",
    "server": "普通服",
}


class FieldBinding(object):
    """一个配置字段与 Tk 控件的绑定"""

    def __init__(self, panel, parent, field, row):
        self.m_panel = panel
        self.m_field = field
        self.m_tk = panel.tk
        self.m_ttk = panel.ttk
        self.m_theme = panel.theme
        self.m_variable = None
        self.m_multi_variables = {}
        self.m_widget = self.CreateWidget(parent, row)

    def CreateWidget(self, parent, row):
        field = self.m_field
        if field.kind == "bool":
            self.m_variable = self.m_tk.BooleanVar(value=False)
            self.m_variable.trace_add("write", self.OnChanged)
            widget = Checkbox(parent, self.m_variable, self.m_theme)
            widget.grid(row=row, column=1, sticky="w", pady=4)
            return widget

        if field.kind == "multi_choice":
            frame = self.m_ttk.Frame(parent)
            frame.grid(row=row, column=1, sticky="w", pady=4)
            for index, (label, value) in enumerate(field.choices):
                variable = self.m_tk.BooleanVar(value=False)
                variable.trace_add("write", self.OnChanged)
                self.m_multi_variables[value] = variable
                column = (index % 2) * 2
                line = index // 2
                checkbox = Checkbox(frame, variable, self.m_theme)
                checkbox.grid(row=line, column=column, sticky="w", padx=(0, 4), pady=2)
                self.m_ttk.Label(frame, text=label).grid(
                    row=line, column=column + 1, sticky="w", padx=(0, 16), pady=2
                )
            return frame

        self.m_variable = self.m_tk.StringVar(value="")
        self.m_variable.trace_add("write", self.OnChanged)
        show = "*" if field.kind == "password" else ""
        widget = self.m_ttk.Entry(parent, textvariable=self.m_variable, show=show)
        widget.grid(row=row, column=1, sticky="ew", pady=4)
        return widget

    def OnChanged(self, *_args):
        self.m_panel.MarkDirty()

    def Load(self, data):
        """从配置对象读取到控件"""
        value = GetValue(data, self.m_field.path)
        if self.m_field.kind == "bool":
            self.m_variable.set(bool(value))
            return
        if self.m_field.kind == "multi_choice":
            selected = set(value or [])
            for item_value, variable in self.m_multi_variables.items():
                variable.set(item_value in selected)
            return
        if self.m_field.kind == "int_list":
            self.m_variable.set(", ".join(str(item) for item in value))
            return
        self.m_variable.set("" if value is None else str(value))

    def Commit(self, data):
        """把控件值写回配置对象"""
        field = self.m_field
        try:
            if field.kind == "bool":
                value = bool(self.m_variable.get())
            elif field.kind == "multi_choice":
                value = [
                    item_value for _label, item_value in field.choices
                    if self.m_multi_variables[item_value].get()
                ]
            elif field.kind == "int":
                text = self.m_variable.get().strip()
                # 允许 0 的字段 (如 rpc) 留空按 0 处理, 表示不启用
                if text == "" and field.m_minimum == 0:
                    value = 0
                else:
                    value = int(text)
            elif field.kind == "int_list":
                text = self.m_variable.get().strip()
                if text in ("", "-", "none", "空"):
                    value = []
                else:
                    value = [int(item.strip()) for item in text.split(",") if item.strip()]
            else:
                value = self.m_variable.get()
        except ValueError as error:
            raise ConfigError("%s 格式错误: %s" % (field.title, error)) from error
        SetValue(data, field.path, value)


class DeployConfigPanel(ModulePanel):
    """部署配置面板"""

    def __init__(self, parent, context, theme, console):
        super().__init__(parent, context, theme, console)
        self.m_store = None
        self.m_tk = tk
        self.m_ttk = ttk
        self.m_base_bindings = []
        self.m_cross_bindings = []
        self.m_node_bindings = []
        self.m_node_index = None
        self.m_node_scroll = None
        self.m_suppress_changes = False
        self.m_dirty = False
        self.m_split_ready = False
        self.Build()

    @property
    def theme(self):
        return self.m_theme

    @property
    def tk(self):
        return self.m_tk

    @property
    def ttk(self):
        return self.m_ttk

    def Build(self):
        """构建面板控件, 配置不可用时显示错误页"""
        self.m_frame.pack(fill="both", expand=True)
        if self.m_store is None:
            try:
                self.m_store = DeployConfigStore(self.m_context.settings)
            except ConfigError as error:
                self.ShowLoadError(str(error))
                return
        self.BuildUi()
        self.LoadAll()

    def ShowLoadError(self, message):
        """配置副本缺失或非法时的错误页"""
        outer = self.m_ttk.Frame(self.m_frame, padding=12)
        outer.pack(fill="both", expand=True)
        self.m_ttk.Label(
            outer, text="部署配置无法加载",
            font=(self.m_theme["font_family"], self.m_theme["font_size"] + 1, "bold"),
            foreground=self.m_theme["error"],
        ).pack(anchor="w")
        self.m_ttk.Label(
            outer, text=message, wraplength=720, justify="left",
        ).pack(anchor="w", pady=(6, 0))
        self.m_ttk.Label(
            outer, text="修复配置后使用“配置 → 重新加载配置”刷新",
            foreground=self.m_theme["muted"],
        ).pack(anchor="w", pady=(6, 0))

    def BuildUi(self):
        outer = self.m_ttk.Frame(self.m_frame, padding=8)
        outer.pack(fill="both", expand=True)

        # 操作条先占位: 窗口变矮时由内容区收缩, 按钮始终可见
        self.m_bar = self.m_ttk.Frame(outer)
        self.m_bar.pack(side="bottom", fill="x", pady=(8, 0))
        self.m_status = self.m_ttk.Label(
            self.m_bar, text="", foreground=self.m_theme["muted"]
        )
        self.m_status.pack(side="left")
        self.m_ttk.Button(self.m_bar, text="保存", command=self.Save).pack(
            side="right", padx=(0, 8)
        )
        self.m_ttk.Button(self.m_bar, text="校验", command=self.Validate).pack(
            side="right", padx=(0, 8)
        )
        self.m_ttk.Button(self.m_bar, text="重新加载", command=self.Reload).pack(
            side="right", padx=(0, 8)
        )

        self.m_notebook = self.m_ttk.Notebook(outer)
        self.m_notebook.pack(fill="both", expand=True)
        self.BuildBaseTab()
        self.BuildCrossTab()

    def ClearContent(self):
        """清空面板控件与控件引用"""
        for child in self.m_frame.winfo_children():
            child.destroy()
        self.m_base_bindings = []
        self.m_cross_bindings = []
        self.m_node_bindings = []
        self.m_node_index = None
        self.m_node_scroll = None
        self.m_node_role = None

    def Rebuild(self):
        """按当前主题重建整个面板, 保留内存中的编辑内容"""
        if self.m_store is None:
            # 处于错误页: 重新尝试加载配置
            self.ClearContent()
            self.Build()
            return
        try:
            # 先提交到内存, 重建控件后再从内存恢复, 不覆盖磁盘上的配置
            self.CommitAll()
        except ConfigError as error:
            self.m_console.Warn("[部署配置] 输入不合法, 暂时保留原界面: %s" % error)
            return
        was_dirty = self.m_dirty
        status_text = self.m_status.cget("text")
        node_index = self.m_node_index or 0
        self.m_suppress_changes = True
        try:
            self.ClearContent()
            self.Build()
            self.LoadNode(node_index)
        finally:
            self.m_suppress_changes = False
        self.m_dirty = was_dirty
        self.SetStatus(status_text)

    def RefreshTheme(self, theme):
        """ui.* 变化后按新主题重建表单, 保留未保存的输入与当前节点"""
        super().RefreshTheme(theme)
        self.Rebuild()

    def RefreshData(self):
        """配置副本重新加载后重置表单, 有未保存修改时保持现状"""
        if self.m_store is None:
            self.Rebuild()
            return
        if self.m_dirty:
            return
        node_index = self.m_node_index or 0
        try:
            self.m_store.Reload()
        except ConfigError as error:
            self.m_console.Error("[部署配置] 重新加载失败: %s" % error)
            return
        self.LoadAll()
        self.LoadNode(node_index)

    def OnShow(self):
        if self.m_store is None:
            return
        self.m_notebook.focus_set()

    def BuildBaseTab(self):
        tab = self.m_ttk.Frame(self.m_notebook, padding=8)
        self.m_notebook.add(tab, text="基础配置")
        inner = self.m_ttk.Notebook(tab)
        inner.pack(fill="both", expand=True)

        for _key, title, fields in BASE_TABS:
            frame = self.m_ttk.Frame(inner, padding=8)
            inner.add(frame, text=title)
            # 字段较多的页签放进可滚动容器, 窗口变矮时也能完整查看
            scroll = ScrollFrame(frame, self.m_theme, expand=True)
            scroll.pack(fill="both", expand=True)
            self.m_base_bindings.extend(self.BuildFields(scroll.body, fields))
            scroll.BindWheelTree()

    def BuildCrossTab(self):
        tab = self.m_ttk.Frame(self.m_notebook, padding=8)
        self.m_notebook.add(tab, text="分区清单")
        inner = self.m_ttk.Notebook(tab)
        inner.pack(fill="both", expand=True)
        self.m_cross_notebook = inner

        general_tab = self.m_ttk.Frame(inner, padding=8)
        inner.add(general_tab, text="部署选项")
        general = self.m_ttk.Frame(general_tab)
        general.pack(fill="x")
        # 全局字段同样放进可滚动容器, 保持与其他页签一致的滚动行为
        general_scroll = ScrollFrame(general, self.m_theme, expand=True)
        general_scroll.pack(fill="x")
        self.m_cross_bindings.extend(
            self.BuildFields(general_scroll.body, SERVER_LIST_FIELDS)
        )
        general_scroll.BindWheelTree()

        nodes_tab = self.m_ttk.Frame(inner, padding=8)
        inner.add(nodes_tab, text="实例节点")
        splitter = self.m_ttk.PanedWindow(nodes_tab, orient="horizontal")
        splitter.pack(fill="both", expand=True)
        self.m_node_split = splitter

        # 左列表与右表单之间可以拖动分隔条, 左栏给一个较宽的初始宽度
        left = self.m_ttk.Frame(splitter, width=470)
        right = self.m_ttk.Frame(splitter, padding=(10, 0, 0, 0))
        splitter.add(left, weight=0)
        splitter.add(right, weight=1)

        list_body = self.m_ttk.Frame(left)
        list_body.pack(fill="both", expand=True)
        self.m_node_tree = self.m_ttk.Treeview(
            list_body,
            columns=("db",),
            show="tree headings",
            selectmode="browse",
            height=16,
        )
        self.m_node_tree.heading("#0", text="实例", anchor="w")
        self.m_node_tree.heading("db", text="数据库", anchor="w")
        self.m_node_tree.column("#0", width=230, minwidth=120, stretch=True)
        self.m_node_tree.column("db", width=150, minwidth=90, stretch=False)
        node_vbar = self.m_ttk.Scrollbar(
            list_body, orient="vertical", command=self.m_node_tree.yview
        )
        self.m_node_tree.configure(yscrollcommand=node_vbar.set)
        self.m_node_tree.pack(side="left", fill="both", expand=True)
        node_vbar.pack(side="right", fill="y")
        self.m_node_tree.bind("<<TreeviewSelect>>", self.OnNodeSelected)
        self.m_node_tip = HoverTip(self.m_node_tree, self.TipText, self.m_theme)

        buttons = self.m_ttk.Frame(left)
        buttons.pack(fill="x", pady=(6, 0))
        for column in range(4):
            buttons.columnconfigure(column, weight=1)
        self.m_ttk.Button(buttons, text="新增全局服", command=self.AddGlobal).grid(
            row=0, column=0, sticky="ew"
        )
        self.m_ttk.Button(buttons, text="新增分区", command=self.AddZone).grid(
            row=0, column=1, sticky="ew", padx=(4, 0)
        )
        self.m_ttk.Button(buttons, text="新增普通服", command=self.AddServer).grid(
            row=0, column=2, sticky="ew", padx=(4, 0)
        )
        self.m_ttk.Button(buttons, text="新增跨服", command=self.AddCross).grid(
            row=0, column=3, sticky="ew", padx=(4, 0)
        )
        self.m_ttk.Button(buttons, text="新增大跨服", command=self.AddBigCross).grid(
            row=1, column=0, sticky="ew", pady=(4, 0)
        )
        self.m_ttk.Button(buttons, text="复制", command=self.DuplicateNode).grid(
            row=1, column=1, sticky="ew", padx=(4, 0), pady=(4, 0)
        )
        self.m_ttk.Button(buttons, text="删除", command=self.RemoveNode).grid(
            row=1, column=2, sticky="ew", padx=(4, 0), pady=(4, 0)
        )

        # 节点字段按角色动态生成: 中心服只有 RPC 端口, 其余节点含各服务端口
        # 字段随角色重建, 放进可滚动容器避免窗口变矮时被裁掉
        self.m_node_scroll = ScrollFrame(right, self.m_theme, expand=True)
        self.m_node_scroll.pack(fill="both", expand=True)
        self.m_node_form = self.m_ttk.Frame(self.m_node_scroll.body)
        self.m_node_form.pack(fill="x")
        # 表单空白处也要能驱动滚动
        self.m_node_scroll.BindWheel(self.m_node_form)
        self.m_node_role = None
        self.m_node_split.bind("<Map>", self.InitNodeSplit, add="+")

    def InitNodeSplit(self, _event=None):
        """分区列表首次显示时给一个较宽宽度, 之后保留用户拖动结果"""
        if self.m_split_ready:
            return
        self.m_split_ready = True
        try:
            if self.m_node_split.winfo_exists():
                self.m_node_split.sashpos(0, 470)
        except tk.TclError:
            pass

    def BuildFields(self, parent, fields):
        """按字段定义生成一行行表单"""
        bindings = []
        for row, field in enumerate(fields):
            self.m_ttk.Label(parent, text=field.title).grid(
                row=row, column=0, sticky="w", padx=(0, 12), pady=4
            )
            bindings.append(FieldBinding(self, parent, field, row))
            if field.help_text:
                self.m_ttk.Label(
                    parent,
                    text=field.help_text,
                    foreground=self.m_theme["muted"],
                ).grid(row=row, column=2, sticky="w", padx=(12, 0))
        parent.columnconfigure(1, weight=1)
        return bindings

    def LoadAll(self):
        """把配置加载到所有控件"""
        self.m_suppress_changes = True
        try:
            for binding in self.m_base_bindings:
                binding.Load(self.m_store.base)
            for binding in self.m_cross_bindings:
                binding.Load(self.m_store.cross)
            self.RefreshNodeList(0)
            self.LoadNode(0)
        finally:
            self.m_suppress_changes = False
        self.m_dirty = False
        self.SetStatus("已加载: %s" % self.m_store.cross_path)

    def LoadNode(self, index):
        """加载指定节点到右侧表单"""
        nodes = self.GetNodes()
        if not nodes:
            self.m_node_index = None
            return
        index = max(0, min(index, len(nodes) - 1))
        self.m_node_index = index
        role = self.m_store.GetNodeRole(index)
        self.m_suppress_changes = True
        try:
            self.RebuildNodeFields(role)
            node = nodes[index]
            for binding in self.m_node_bindings:
                binding.Load(node)
        finally:
            self.m_suppress_changes = False
        iid = "node:%d" % index
        self.m_node_tree.selection_set(iid)
        self.m_node_tree.focus(iid)
        self.m_node_tree.see(iid)

    def RebuildNodeFields(self, role):
        """重建右侧表单; 字段已固定, 角色未变化时复用现有控件"""
        if role == self.m_node_role and self.m_node_bindings:
            return
        for child in self.m_node_form.winfo_children():
            child.destroy()
        self.m_node_bindings = []
        self.m_node_role = role
        self.m_node_bindings.extend(self.BuildFields(self.m_node_form, NodeFields()))
        # 重建字段后只给新控件绑定滚轮, 避免重复绑定时滚轮一次跳多行
        for child in self.m_node_form.winfo_children():
            self.m_node_scroll.BindWheelTree(child)

    def RefreshNodeList(self, select_index=0):
        """按 全局服 -> 分区 -> 节点 重建实例树"""
        self.m_node_tree.delete(*self.m_node_tree.get_children())
        nodes = self.GetNodes()
        globals_list = self.m_store.Globals()
        zones = self.m_store.Zones()
        entries = FlattenNodes(self.m_store.cross)

        global_iids = []
        global_ids = {}
        for global_index, group in enumerate(globals_list):
            gid = "global:%d" % global_index
            global_iids.append(gid)
            global_ids[id(group)] = gid
            self.m_node_tree.insert(
                "", "end",
                iid=gid,
                text=self.m_store.GlobalLabel(group),
                values=("",),
                open=True,
            )

        # 全局节点先挂在全局服下, 再挂分区组, 保证顺序是 中心 -> 大跨服 -> 分区
        for index, (role, node, owner) in enumerate(entries):
            if role not in ("global_hub", "big_cross"):
                continue
            parent = global_ids.get(id(owner)) or global_iids[0]
            self.m_node_tree.insert(
                parent, "end",
                iid="node:%d" % index,
                text=str(node.get("name", "?")),
                values=(str(node.get("db_name", "?")),),
            )

        zone_iids = {}
        for zone_index, zone in enumerate(zones):
            zid = "zone:%d" % zone_index
            zone_iids[id(zone)] = zid
            hub_name = zone.get("global") if isinstance(zone, dict) else ""
            parent = global_iids[0]
            for global_index, group in enumerate(globals_list):
                hub = group.get("hub") if isinstance(group, dict) else None
                if isinstance(hub, dict) and hub.get("name") == hub_name:
                    parent = global_iids[global_index]
                    break
            self.m_node_tree.insert(
                parent, "end",
                iid=zid,
                text=self.m_store.ZoneLabel(zone),
                values=("",),
                open=True,
            )

        for index, (role, node, owner) in enumerate(entries):
            if role in ("global_hub", "big_cross"):
                continue
            parent = zone_iids.get(id(owner))
            if parent is None:
                continue
            self.m_node_tree.insert(
                parent, "end",
                iid="node:%d" % index,
                text=str(node.get("name", "?")),
                values=(str(node.get("db_name", "?")),),
            )

        if nodes:
            select_index = max(0, min(select_index, len(nodes) - 1))
            iid = "node:%d" % select_index
            self.m_node_tree.selection_set(iid)
            self.m_node_tree.focus(iid)
            self.m_node_tree.see(iid)

    def GetNodes(self):
        """读取实例节点数组"""
        return GetNodes(self.m_store)

    def SelectedNodeIndex(self):
        """选中的实例下标, 选中的是分区/全局服时返回 None"""
        selection = self.m_node_tree.selection()
        if not selection:
            return None
        iid = selection[0]
        if not iid.startswith("node:"):
            return None
        return int(iid.split(":", 1)[1])

    def SelectedZoneIndex(self):
        """选中的分区下标: 直接选分区或选中分区内的实例都算"""
        selection = self.m_node_tree.selection()
        if not selection:
            return None
        iid = selection[0]
        if iid.startswith("zone:"):
            return int(iid.split(":", 1)[1])
        if iid.startswith("node:"):
            zone_index = self.m_store.NodeZoneIndex(int(iid.split(":", 1)[1]))
            return zone_index if zone_index >= 0 else None
        return None

    def SelectedGlobalIndex(self):
        """选中的全局服下标: 选全局服/分区/其下节点都算"""
        selection = self.m_node_tree.selection()
        if not selection:
            return None
        iid = selection[0]
        if iid.startswith("global:"):
            return int(iid.split(":", 1)[1])
        if iid.startswith("zone:"):
            zone_index = int(iid.split(":", 1)[1])
            zone = self.m_store.Zones()[zone_index]
            hub_name = zone.get("global") if isinstance(zone, dict) else ""
            return self.GlobalIndexByName(hub_name)
        if iid.startswith("node:"):
            index = int(iid.split(":", 1)[1])
            global_index = self.m_store.NodeGlobalIndex(index)
            return global_index if global_index >= 0 else None
        return None

    def GlobalIndexByName(self, hub_name):
        """按全局中心实例名找全局服下标"""
        for global_index, group in enumerate(self.m_store.Globals()):
            hub = group.get("hub") if isinstance(group, dict) else None
            if isinstance(hub, dict) and hub.get("name") == hub_name:
                return global_index
        return None

    def TipText(self, iid):
        """鼠标悬浮提示文本"""
        try:
            if iid.startswith("global:"):
                return self.GlobalTipText(int(iid.split(":", 1)[1]))
            if iid.startswith("zone:"):
                return self.ZoneTipText(int(iid.split(":", 1)[1]))
            if iid.startswith("node:"):
                return self.NodeTipText(int(iid.split(":", 1)[1]))
        except (ConfigError, ValueError, IndexError):
            return ""
        return ""

    def GlobalTipText(self, global_index):
        """全局服分组的配置摘要"""
        globals_list = self.m_store.Globals()
        if global_index < 0 or global_index >= len(globals_list):
            return ""
        group = globals_list[global_index]
        hub = group.get("hub") if isinstance(group, dict) else None
        lines = [str(group.get("name") or "全局服")]
        if isinstance(hub, dict):
            lines.extend(self.NodeTipLines(hub, "全局中心"))
        big_crosses = group.get("big_crosses") if isinstance(group, dict) else None
        for item in big_crosses or []:
            if isinstance(item, dict):
                lines.append(
                    "大跨服: %s  db=%s" % (item.get("name", "?"), item.get("db_name", "?"))
                )
        if isinstance(hub, dict):
            zones = [
                self.m_store.ZoneLabel(zone) for zone in self.m_store.Zones()
                if isinstance(zone, dict) and zone.get("global") == hub.get("name")
            ]
            if zones:
                lines.append("分区: " + ", ".join(zones))
        return "\n".join(lines)

    def ZoneTipText(self, zone_index):
        """分区摘要: 所属全局, 分区号, 中心, 跨服与普通服"""
        zone = self.m_store.Zones()[zone_index]
        hub = zone.get("hub") if isinstance(zone.get("hub"), dict) else {}
        crosses = zone.get("crosses") if isinstance(zone.get("crosses"), list) else []
        servers = zone.get("servers") if isinstance(zone.get("servers"), list) else []
        lines = [
            self.m_store.ZoneLabel(zone),
            "所属全局: %s" % zone.get("global", "?"),
            "zone_id: %s" % zone.get("zone_id", "?"),
            "中心: %s" % hub.get("name", "?"),
        ]
        cross_names = [
            str(cross.get("name", "?")) for cross in crosses
            if isinstance(cross, dict)
        ]
        lines.append("跨服: %s" % (", ".join(cross_names) if cross_names else "无"))
        names = [
            str(server.get("name", "?")) for server in servers
            if isinstance(server, dict)
        ]
        lines.append("普通服: %s" % (", ".join(names) if names else "无"))
        return "\n".join(lines)

    def NodeTipText(self, index):
        """实例摘要: 角色, 身份, 库名, 端口与进程"""
        entries = FlattenNodes(self.m_store.cross)
        if index < 0 or index >= len(entries):
            return ""
        role, node, _owner = entries[index]
        return "\n".join(self.NodeTipLines(node, ROLE_TITLES.get(role, role)))

    def NodeTipLines(self, node, title):
        lines = [
            "%s %s" % (title, node.get("name", "?")),
            "server_id: %s" % node.get("server_id", "?"),
            "数据库: %s" % node.get("db_name", "?"),
        ]
        ports = node.get("ports")
        if isinstance(ports, dict):
            used = []
            for key in PORT_KEYS:
                port = ports.get(key)
                if isinstance(port, int) and not isinstance(port, bool) and port > 0:
                    used.append("%s=%d" % (key, port))
            if used:
                lines.append("端口: " + " ".join(used))
        executables = node.get("executables")
        if isinstance(executables, list) and executables:
            lines.append("进程: " + ", ".join(str(item) for item in executables))
        return lines

    def OnNodeSelected(self, _event=None):
        """选中实例时先提交旧节点再加载; 选中分区只更新提示"""
        selection = self.m_node_tree.selection()
        if not selection:
            return
        iid = selection[0]
        if not iid.startswith("node:"):
            if iid.startswith("global:"):
                self.SetStatus(
                    "已选择 %s, 可新增分区/大跨服"
                    % self.m_node_tree.item(iid, "text")
                )
            else:
                self.SetStatus(
                    "已选择 %s, 可新增普通服/跨服"
                    % self.m_node_tree.item(iid, "text")
                )
            return
        index = int(iid.split(":", 1)[1])
        if index == self.m_node_index:
            return
        old_index = self.m_node_index
        try:
            self.CommitNode()
        except ConfigError as error:
            self.ShowError(str(error))
            if old_index is not None:
                self.m_node_tree.selection_set("node:%d" % old_index)
            return
        self.LoadNode(index)

    def CommitBase(self):
        for binding in self.m_base_bindings:
            binding.Commit(self.m_store.base)

    def CommitCross(self):
        for binding in self.m_cross_bindings:
            binding.Commit(self.m_store.cross)

    def CommitNode(self):
        if self.m_node_index is None:
            return
        node = self.GetNodes()[self.m_node_index]
        for binding in self.m_node_bindings:
            binding.Commit(node)

    def CommitAll(self):
        """提交所有表单到内存"""
        self.CommitBase()
        self.CommitCross()
        self.CommitNode()

    def Validate(self):
        """校验当前表单"""
        try:
            self.CommitAll()
        except ConfigError as error:
            self.ShowError(str(error))
            return False
        errors = self.m_store.Validate()
        if errors:
            self.ShowErrors(errors)
            return False
        self.SetStatus("校验通过")
        self.m_console.Success("[部署配置] 校验通过")
        return True

    def Save(self):
        """校验并保存"""
        if not self.Validate():
            return
        try:
            self.m_store.Save()
        except ConfigError as error:
            self.ShowError(str(error))
            return
        self.m_dirty = False
        self.SetStatus("已保存")
        self.m_console.Success("[部署配置] 已保存:")
        self.m_console.Line("  %s" % self.m_store.base_path)
        self.m_console.Line("  %s" % self.m_store.cross_path)
        self.NotifyConfigChanged()

    def Reload(self):
        """丢弃内存修改, 从磁盘重新读取"""
        if self.m_dirty and not messagebox.askyesno(
            "重新加载", "有未保存修改, 确定重新加载吗?", parent=self.DialogParent()
        ):
            return
        try:
            self.m_store.Reload()
        except ConfigError as error:
            self.ShowError(str(error))
            return
        self.LoadAll()

    def AddServer(self):
        """在选中的分区里新增普通服"""
        zone_index = self.SelectedZoneIndex()
        if zone_index is None:
            self.SetStatus("请先选中一个分区 (或分区内的实例), 再新增普通服")
            return
        self.AddNodeBy(
            lambda: self.m_store.AddServer(zone_index),
            "已新增普通服, 记得保存",
        )

    def AddZone(self):
        """在选中的全局服下新增分区"""
        global_index = self.SelectedGlobalIndex()
        if global_index is None:
            self.SetStatus("请先选中一个全局服, 再新增分区")
            return
        self.AddNodeBy(
            lambda: self.m_store.AddZone(global_index),
            "已新增分区, 记得保存",
        )

    def AddCross(self):
        """给选中的分区补跨服"""
        zone_index = self.SelectedZoneIndex()
        if zone_index is None:
            self.SetStatus("请先选中一个分区 (或分区内的实例), 再新增跨服")
            return
        self.AddNodeBy(
            lambda: self.m_store.AddCross(zone_index),
            "已新增跨服, 记得保存",
        )

    def AddBigCross(self):
        """给选中的全局服新增大跨服"""
        global_index = self.SelectedGlobalIndex()
        if global_index is None:
            self.SetStatus("请先选中一个全局服, 再新增大跨服")
            return
        self.AddNodeBy(
            lambda: self.m_store.AddBigCross(global_index),
            "已新增大跨服, 记得保存",
        )

    def AddGlobal(self):
        """新增全局服"""
        self.AddNodeBy(self.m_store.AddGlobal, "已新增全局服, 记得保存")

    def AddNodeBy(self, action, status_text):
        """执行新增并选中新节点"""
        try:
            self.CommitNode()
            index = action()
        except ConfigError as error:
            self.ShowError(str(error))
            return
        self.m_dirty = True
        self.RefreshNodeList(index)
        self.LoadNode(index)
        self.SetStatus(status_text)

    def DuplicateNode(self):
        """复制选中的普通服"""
        selected_index = self.SelectedNodeIndex()
        if selected_index is None:
            self.SetStatus("请先选中一个实例")
            return
        try:
            self.CommitNode()
            index = self.m_store.DuplicateNode(selected_index)
        except ConfigError as error:
            self.ShowError(str(error))
            return
        self.m_dirty = True
        self.RefreshNodeList(index)
        self.LoadNode(index)
        self.SetStatus("已复制实例节点, 记得保存")

    def RemoveNode(self):
        """删除选中项: 全局服/分区中心删整组, 普通服/跨服/大跨服单独删"""
        selection = self.m_node_tree.selection()
        if not selection:
            self.SetStatus("请先选中要删除的全局服、分区或实例")
            return
        iid = selection[0]
        try:
            if iid.startswith("global:"):
                self.RemoveGlobal(int(iid.split(":", 1)[1]))
                return
            if iid.startswith("zone:"):
                self.RemoveZone(int(iid.split(":", 1)[1]))
                return
            if not iid.startswith("node:"):
                self.SetStatus("请先选中要删除的全局服、分区或实例")
                return
            index = int(iid.split(":", 1)[1])
            role = self.m_store.GetNodeRole(index)
            if role == "global_hub":
                self.RemoveGlobal(self.m_store.NodeGlobalIndex(index))
                return
            if role == "hub":
                self.RemoveZone(self.m_store.NodeZoneIndex(index))
                return
            if role == "big_cross":
                if not messagebox.askyesno(
                    "删除大跨服", "确定删除大跨服吗?", parent=self.DialogParent()
                ):
                    return
                self.m_store.RemoveBigCross(index)
                self.AfterRemove(0, "已删除大跨服, 记得保存")
                return

            node = self.GetNodes()[index]
            if not messagebox.askyesno(
                "删除实例",
                "确定删除实例 %s 吗?" % node.get("name", "?"),
                parent=self.DialogParent(),
            ):
                return
            new_index = self.m_store.RemoveNode(index)
            self.AfterRemove(new_index, "已删除实例节点, 记得保存")
        except ConfigError as error:
            self.ShowError(str(error))

    def RemoveGlobal(self, global_index):
        """删除整个全局服, 连带它名下的分区"""
        globals_list = self.m_store.Globals()
        if global_index < 0 or global_index >= len(globals_list):
            return
        group = globals_list[global_index]
        hub = group.get("hub") if isinstance(group, dict) else None
        hub_name = hub.get("name") if isinstance(hub, dict) else ""
        zone_count = sum(
            1 for zone in self.m_store.Zones()
            if isinstance(zone, dict) and zone.get("global") == hub_name
        )
        if not messagebox.askyesno(
            "删除全局服",
            "确定删除 %s 吗?\n挂在该全局中心下的 %d 个分区会一起删除."
            % (self.m_store.GlobalLabel(group), zone_count),
            parent=self.DialogParent(),
        ):
            return
        self.m_store.RemoveGlobal(global_index)
        self.AfterRemove(0, "已删除全局服, 记得保存")

    def RemoveZone(self, zone_index):
        """删除整个分区: 中心服、跨服与普通服一起移除"""
        zone = self.m_store.Zones()[zone_index]
        server_count = len(zone.get("servers") or [])
        if not messagebox.askyesno(
            "删除分区",
            "确定删除 %s 吗?\n中心服、跨服与 %d 个普通服会一起删除."
            % (self.m_store.ZoneLabel(zone), server_count),
            parent=self.DialogParent(),
        ):
            return
        self.m_store.RemoveZone(zone_index)
        self.AfterRemove(0, "已删除分区, 记得保存")

    def AfterRemove(self, index, status_text):
        """删除后重建分区树并选中下一个节点"""
        self.m_dirty = True
        self.RefreshNodeList(index)
        self.LoadNode(index)
        self.SetStatus(status_text)

    def MarkDirty(self):
        if self.m_suppress_changes:
            return
        self.m_dirty = True
        self.SetStatus("已修改, 尚未保存")

    def SetStatus(self, text):
        try:
            self.m_status.configure(text=text)
        except tk.TclError:
            pass

    def ShowError(self, message):
        self.m_console.Error("[部署配置] %s" % message)
        messagebox.showerror("部署配置", message, parent=self.DialogParent())

    def ShowErrors(self, errors):
        text = "\n".join(errors[:20])
        if len(errors) > 20:
            text += "\n... 还有 %d 项, 详见输出日志" % (len(errors) - 20)
        self.m_console.Error("[部署配置] 校验失败 %d 项:" % len(errors))
        for error in errors:
            self.m_console.Error("  - %s" % error)
        messagebox.showerror("配置校验失败", text, parent=self.DialogParent())

    def CanClose(self):
        if not self.m_dirty:
            return True
        return messagebox.askyesno(
            "关闭", "有未保存修改, 确定关闭吗?", parent=self.DialogParent()
        )
