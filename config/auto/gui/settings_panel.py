#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""脚本配置面板.

在主界面右侧直接编辑脚本配置副本, 保存后立即写回并重新加载.
"""

import json
import tkinter as tk
from tkinter import messagebox, ttk

from ..core.errors import ScriptError
from ..core.theme import ThemeText
from .panel import ModulePanel


class SettingsPanel(ModulePanel):
    """JSON 配置面板"""

    def __init__(self, parent, context, theme, console):
        super().__init__(parent, context, theme, console)
        # 最近一次加载或保存的文本, 用来判断是否有未保存修改
        self.m_snapshot = ""
        self.Build()
        self.LoadAll()

    def Build(self):
        """构建编辑区与操作条"""
        self.m_frame.pack(fill="both", expand=True)
        outer = ttk.Frame(self.m_frame, padding=8)
        outer.pack(fill="both", expand=True)

        # 操作条先占位: 窗口变矮时由文本区收缩, 按钮始终可见
        self.m_bar = ttk.Frame(outer)
        self.m_bar.pack(side="bottom", fill="x", pady=(8, 0))
        self.m_status = ttk.Label(
            self.m_bar, text="", foreground=self.m_theme["muted"]
        )
        self.m_status.pack(side="left")
        ttk.Button(self.m_bar, text="保存并重载", command=self.Save).pack(
            side="right", padx=(0, 8)
        )
        ttk.Button(self.m_bar, text="重新加载", command=self.Reload).pack(
            side="right", padx=(0, 8)
        )

        body = ttk.Frame(outer)
        body.pack(fill="both", expand=True)
        self.m_text = tk.Text(
            body, wrap="none", undo=True,
            font=(self.m_theme["log_font_family"], self.m_theme["log_font_size"]),
        )
        vbar = ttk.Scrollbar(body, orient="vertical", command=self.m_text.yview)
        self.m_text.configure(yscrollcommand=vbar.set)
        ThemeText(self.m_text, self.m_theme)
        self.m_text.pack(side="left", fill="both", expand=True)
        vbar.pack(side="right", fill="y")

    def RefreshTheme(self, theme):
        """ui.* 变化后重新应用配色与字号, 保留当前编辑内容"""
        super().RefreshTheme(theme)
        self.m_text.configure(
            font=(theme["log_font_family"], theme["log_font_size"])
        )
        ThemeText(self.m_text, theme)
        self.m_status.configure(foreground=theme["muted"])

    def RefreshData(self):
        """配置副本重新加载后同步文本内容"""
        self.LoadAll()

    def OnShow(self):
        self.m_text.focus_set()

    def IsDirty(self):
        """文本框内容与最近一次加载/保存是否不同"""
        return self.m_text.get("1.0", "end-1c") != self.m_snapshot

    def CanClose(self):
        if not self.IsDirty():
            return True
        return messagebox.askyesno(
            "关闭", "有未保存修改, 确定关闭吗?", parent=self.DialogParent()
        )

    def SetStatus(self, text):
        self.m_status.configure(text=text)

    def LoadAll(self):
        """把当前内存里的配置以 JSON 形式铺到文本框"""
        content = json.dumps(self.m_context.settings.data, ensure_ascii=False, indent=4)
        self.m_text.delete("1.0", "end")
        self.m_text.insert("1.0", content + "\n")
        self.m_snapshot = self.m_text.get("1.0", "end-1c")
        self.SetStatus("已加载: %s" % self.m_context.settings.config_file)

    def Reload(self):
        """从磁盘重新加载配置副本, 并通知主窗口刷新界面"""
        try:
            self.m_context.settings.Reload()
        except ScriptError as error:
            messagebox.showerror(
                "重新加载失败", str(error), parent=self.DialogParent()
            )
            return
        self.LoadAll()
        self.m_console.Success("配置已重新加载")
        self.NotifyConfigChanged()

    def Save(self):
        """校验 JSON 后整体写回并重新加载"""
        raw = self.m_text.get("1.0", "end-1c")
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as error:
            messagebox.showerror("JSON 错误", str(error), parent=self.DialogParent())
            return False
        try:
            self.m_context.settings.SaveData(data)
        except ScriptError as error:
            messagebox.showerror("保存失败", str(error), parent=self.DialogParent())
            return False
        self.m_snapshot = raw
        self.SetStatus("已保存: %s" % self.m_context.settings.config_file)
        self.m_console.Success(
            "配置已保存并重新加载: %s" % self.m_context.settings.config_file
        )
        self.NotifyConfigChanged()
        return True
