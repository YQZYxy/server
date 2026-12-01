#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""脚本配置编辑器.

以 JSON 形式编辑脚本配置, 保存后立即写回并重新加载.
embedded=True 时构建到宿主容器里, 否则开独立窗口.
"""

import json
import tkinter as tk
from tkinter import messagebox, ttk

from ..core.errors import ScriptError
from ..core.platform_utils import ApplyDarkTitleBar, CenterWindow
from ..core.theme import ThemeText


class SettingsEditor(object):
    """JSON 配置编辑器"""

    def __init__(self, parent, context, theme, console, on_saved=None, on_closed=None,
                 embedded=False):
        self.m_parent = parent
        self.m_context = context
        self.m_theme = theme
        self.m_layout = theme["layout"]
        self.m_console = console
        self.m_on_saved = on_saved
        self.m_on_closed = on_closed
        self.m_tk = tk
        self.m_ttk = ttk
        self.m_embedded = bool(embedded)
        # 最近一次加载或保存的文本, 用来判断是否有未保存修改
        self.m_snapshot = ""

        if self.m_embedded:
            # 嵌入主界面右侧: 直接在给定容器里构建, 不创建独立窗口
            self.m_window = parent
            self.m_dialog_parent = parent.winfo_toplevel()
        else:
            self.m_window = tk.Toplevel(parent)
            self.m_dialog_parent = self.m_window
            self.m_window.title("编辑配置 - 脚本配置")
            self.m_window.geometry(
                "%dx%d" % (self.m_layout["editor_width"], self.m_layout["editor_height"])
            )
            self.m_window.configure(background=theme["window_bg"])
            self.m_window.protocol("WM_DELETE_WINDOW", self.Close)

            def on_map(_event):
                ApplyDarkTitleBar(self.m_window, bool(theme.get("dark")))
                # 刷新标题栏会把窗口位置退回, 居中必须放在它后面
                self.m_window.update_idletasks()
                CenterWindow(self.m_window)

            self.m_window.bind("<Map>", on_map, add="+")
            self.m_window.transient(parent)

        self.BuildUi()
        self.LoadAll()
        if not self.m_embedded:
            self.m_window.grab_set()
            self.m_window.focus_force()

    def BuildUi(self):
        outer = self.m_ttk.Frame(self.m_window, padding=8)
        outer.pack(fill="both", expand=True)

        # 操作条先占位: 窗口变矮时由文本区收缩, 按钮始终可见
        self.m_bar = self.m_ttk.Frame(outer)
        self.m_bar.pack(side="bottom", fill="x", pady=(8, 0))
        self.m_status = self.m_ttk.Label(
            self.m_bar, text="", foreground=self.m_theme["muted"]
        )
        self.m_status.pack(side="left")
        self.m_ttk.Button(self.m_bar, text="关闭", command=self.Close).pack(side="right")
        self.m_ttk.Button(self.m_bar, text="保存并重载", command=self.Save).pack(
            side="right", padx=(0, 8)
        )
        self.m_ttk.Button(self.m_bar, text="重新加载", command=self.Reload).pack(
            side="right", padx=(0, 8)
        )

        body = self.m_ttk.Frame(outer)
        body.pack(fill="both", expand=True)
        self.m_text = tk.Text(
            body, wrap="none", undo=True,
            font=(self.m_theme["log_font_family"], self.m_theme["log_font_size"]),
        )
        vbar = self.m_ttk.Scrollbar(body, orient="vertical", command=self.m_text.yview)
        self.m_text.configure(yscrollcommand=vbar.set)
        ThemeText(self.m_text, self.m_theme)
        self.m_text.pack(side="left", fill="both", expand=True)
        vbar.pack(side="right", fill="y")

    def LoadAll(self):
        """把当前内存里的配置以 JSON 形式铺到文本框"""
        content = json.dumps(self.m_context.settings.data, ensure_ascii=False, indent=4)
        self.m_text.delete("1.0", "end")
        self.m_text.insert("1.0", content + "\n")
        self.m_snapshot = self.m_text.get("1.0", "end-1c")
        self.SetStatus("已加载: %s" % self.m_context.settings.config_file)

    def IsDirty(self):
        """文本框内容与最近一次加载/保存是否不同"""
        return self.m_text.get("1.0", "end-1c") != self.m_snapshot

    def SetStatus(self, text):
        self.m_status.configure(text=text)

    def Reload(self):
        try:
            self.m_context.settings.Reload()
        except ScriptError as error:
            messagebox.showerror("重新加载失败", str(error), parent=self.m_dialog_parent)
            return
        self.LoadAll()
        self.m_console.Success("配置已重新加载")

    def Save(self):
        raw = self.m_text.get("1.0", "end-1c")
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as error:
            messagebox.showerror("JSON 错误", str(error), parent=self.m_dialog_parent)
            return False
        try:
            self.m_context.settings.SaveData(data)
        except ScriptError as error:
            messagebox.showerror("保存失败", str(error), parent=self.m_dialog_parent)
            return False
        self.m_snapshot = raw
        self.SetStatus("已保存: %s" % self.m_context.settings.config_file)
        self.m_console.Success(
            "配置已保存并重新加载: %s" % self.m_context.settings.config_file
        )
        if self.m_on_saved is not None:
            self.m_on_saved(self)
        return True

    def Focus(self):
        """把已打开的编辑器提到前面"""
        try:
            self.m_text.focus_set()
        except tk.TclError:
            pass

    def Detach(self):
        """断开宿主回调, 供宿主切换模块时静默收起"""
        self.m_on_closed = None

    def Close(self):
        if self.IsDirty() and not messagebox.askyesno(
            "关闭", "有未保存修改, 确定关闭吗?", parent=self.m_dialog_parent
        ):
            return
        if not self.m_embedded:
            try:
                self.m_window.grab_release()
            except tk.TclError:
                pass
            self.m_window.destroy()
        # 嵌入模式由宿主销毁控件并恢复布局
        if self.m_on_closed is not None:
            self.m_on_closed(self)


def OpenSettingsEditor(parent, context, theme, console, on_saved=None, on_closed=None,
                       embedded=False):
    """创建脚本配置编辑器 (embedded=True 时嵌入给定容器)"""
    return SettingsEditor(
        parent, context, theme, console, on_saved, on_closed, embedded
    )
