#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""主界面右侧模块面板基类.

所有模块界面都放在主窗口右侧, 不创建独立窗口, 也不另起进程:
    主窗口负责构建 (构造时调用 Build), 切换 (OnShow / OnHide),
    主题刷新 (RefreshTheme), 配置重载 (RefreshData) 与关闭收尾.
    模块只需要在 Module.CreatePanel 里返回自己的面板类.

生命周期:
    Build()          构建控件到 self.m_frame, 首次创建时调用
    OnShow()         面板显示到右侧时调用, 每次切换回来都会触发
    OnHide()         切到其他模块时调用, 面板控件保留, 内部状态不丢
    RefreshTheme()   ui.* 变化后重新应用配色与字号
    RefreshData()    配置副本重新加载后刷新面板数据
    CanClose()       主窗口关闭前询问, 返回 False 阻止关闭
    Close()          主窗口关闭时释放控件与后台资源
"""

import tkinter as tk
from tkinter import messagebox, ttk

from ..core.theme import TitleFont

# 错误页说明文字的换行宽度
ERROR_PAGE_WRAP = 720


class ModulePanel(object):
    """模块面板基类"""

    def __init__(self, parent, context, theme, console):
        self.m_parent = parent
        self.m_context = context
        self.m_theme = theme
        self.m_console = console
        self.m_frame = ttk.Frame(parent)
        self.m_on_config_changed = None

    # ---------------- 宿主接口 ----------------

    def SetConfigChangedHandler(self, handler):
        """注册配置变化回调, 由主窗口重新应用主题与布局"""
        self.m_on_config_changed = handler

    def NotifyConfigChanged(self):
        """面板保存或重新加载配置后通知主窗口"""
        if self.m_on_config_changed is not None:
            self.m_on_config_changed()

    def DialogParent(self):
        """对话框统一挂在主窗口上, 面板隐藏时也能在前台弹出"""
        return self.m_frame.winfo_toplevel()

    def InfoDialog(self, title, message):
        """在面板对应主窗口上显示提示弹窗"""
        messagebox.showinfo(title, message, parent=self.DialogParent())

    def WarningDialog(self, title, message):
        """在面板对应主窗口上显示警告弹窗"""
        messagebox.showwarning(title, message, parent=self.DialogParent())

    def ErrorDialog(self, title, message):
        """在面板对应主窗口上显示错误弹窗"""
        messagebox.showerror(title, message, parent=self.DialogParent())

    def ConfirmDialog(self, title, message):
        """在面板对应主窗口上询问是/否"""
        return bool(
            messagebox.askyesno(title, message, parent=self.DialogParent())
        )

    def ShowErrorPage(self, title, message, hint=""):
        """在面板内显示统一样式的启动失败页"""
        outer = ttk.Frame(self.m_frame, padding=12)
        outer.pack(fill="both", expand=True)
        ttk.Label(
            outer, text=title, font=TitleFont(self.m_theme, 1),
            foreground=self.m_theme["error"],
        ).pack(anchor="w")
        ttk.Label(
            outer, text=message, wraplength=ERROR_PAGE_WRAP, justify="left",
        ).pack(anchor="w", pady=(6, 0))
        if hint:
            ttk.Label(
                outer, text=hint, foreground=self.m_theme["muted"],
            ).pack(anchor="w", pady=(6, 0))

    # ---------------- 子类扩展点 ----------------

    def Build(self):
        """构建控件到 self.m_frame, 子类必须实现"""
        raise NotImplementedError

    def OnShow(self):
        """面板显示到右侧时调用"""

    def OnHide(self):
        """切换到其他模块时调用"""

    def RefreshTheme(self, theme):
        """ui.* 变化后重新应用配色与字号, 子类覆盖时需调用基类实现"""
        self.m_theme = theme

    def RefreshData(self):
        """配置副本重新加载后刷新面板数据"""

    def CanClose(self):
        """主窗口关闭前询问, 返回 False 阻止关闭"""
        return True

    def OnClose(self):
        """主窗口关闭时释放后台资源, 子类按需覆盖"""

    def Close(self):
        """主窗口关闭时永久释放面板"""
        self.OnClose()
        try:
            self.m_frame.destroy()
        except tk.TclError:
            pass
