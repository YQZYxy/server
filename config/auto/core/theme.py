#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tkinter 主题与界面尺寸.

主题, 字体, 窗口尺寸与布局参数都由工作目录中配置副本的 ui 节点提供:
    ui.theme             vscode-dark / vscode-light
    ui.font_family       界面字体
    ui.font_size         界面字号
    ui.log_font_family   日志字体
    ui.log_font_size     日志字号
    ui.window.*          主窗口初始尺寸, 最小尺寸, 屏幕预留与下限
    ui.editor_window.*   右侧面板尺寸 (面板高度)
    ui.layout.*          分隔条, 参数区布局与文本截断长度

以上字段都支持运行中修改配置后重新加载: GUI 会重新读取并立即应用.
新增主题: 在 THEMES 里增加一份颜色表即可, 界面代码只读取颜色键.
"""

from .errors import ConfigError

# VS Code Dark+ 配色
VSCODE_DARK = {
    "dark": True,
    "window_bg": "#1e1e1e",
    "panel_bg": "#252526",
    "editor_bg": "#1e1e1e",
    "input_bg": "#3c3c3c",
    "fg": "#cccccc",
    "title_fg": "#e7e7e7",
    "muted": "#858585",
    "border": "#3f3f46",
    "accent": "#007acc",
    "accent_hover": "#1177bb",
    "selection_bg": "#094771",
    "selection_fg": "#ffffff",
    "button_bg": "#3c3c3c",
    "button_active": "#505050",
    "disabled_fg": "#6b6b6b",
    "error": "#f48771",
    "warning": "#cca700",
    "success": "#89d185",
    "info": "#75beff",
    "chart_qps": "#569cd6",
    "chart_online": "#6a9955",
    "log_bg": "#1e1e1e",
    "log_fg": "#d4d4d4",
    "caret": "#aeafad",
    "menu_bg": "#252526",
    "menu_fg": "#cccccc",
}

# VS Code Light+ 配色
VSCODE_LIGHT = {
    "dark": False,
    "window_bg": "#ffffff",
    "panel_bg": "#f3f3f3",
    "editor_bg": "#ffffff",
    "input_bg": "#ffffff",
    "fg": "#333333",
    "title_fg": "#1f1f1f",
    "muted": "#717171",
    "border": "#cecece",
    "accent": "#007acc",
    "accent_hover": "#0062a3",
    "selection_bg": "#add6ff",
    "selection_fg": "#000000",
    "button_bg": "#f3f3f3",
    "button_active": "#e5e5e5",
    "disabled_fg": "#a0a0a0",
    "error": "#a1260d",
    "warning": "#bf8803",
    "success": "#388a34",
    "info": "#1a85ff",
    "chart_qps": "#007acc",
    "chart_online": "#388a34",
    "log_bg": "#ffffff",
    "log_fg": "#333333",
    "caret": "#000000",
    "menu_bg": "#f3f3f3",
    "menu_fg": "#333333",
}

# 主题表, 键名就是配置里 ui.theme 的取值
THEMES = {
    "vscode-dark": VSCODE_DARK,
    "vscode-light": VSCODE_LIGHT,
}

# 最小字号, 防止配置字号较小加减后变成不可读字号
MIN_FONT_SIZE = 8


def ThemeFont(theme, size_key="font_size", delta=0, bold=False, family_key="font_family"):
    """按主题构造 Tk 字体元组, 统一处理字号下限与加粗标记"""
    family = theme[family_key]
    size = max(MIN_FONT_SIZE, int(theme[size_key]) + delta)
    if bold:
        return (family, size, "bold")
    return (family, size)


def BodyFont(theme, delta=0, bold=False):
    """正文字体, 可按相对字号偏移与加粗标记微调"""
    return ThemeFont(theme, delta=delta, bold=bold)


def TitleFont(theme, delta=0):
    """标题字体, 默认加粗"""
    return ThemeFont(theme, delta=delta, bold=True)


def HeaderFont(theme):
    """表头字体, 比正文小两号并加粗"""
    return ThemeFont(theme, delta=-2, bold=True)


def LogFont(theme, bold=False):
    """日志与指标等宽字体"""
    return ThemeFont(
        theme, size_key="log_font_size",
        family_key="log_font_family", bold=bold,
    )


def ModuleListFont(theme):
    """左侧模块列表字体"""
    return ThemeFont(theme, size_key="module_list_font_size")


def ReadLayout(settings):
    """读取窗口尺寸与布局参数, 字段必须存在于配置副本"""
    layout = {
        "window_width": settings.Get("ui.window.width", int),
        "window_height": settings.Get("ui.window.height", int),
        "window_min_width": settings.Get("ui.window.min_width", int),
        "window_min_height": settings.Get("ui.window.min_height", int),
        "screen_margin_width": settings.Get("ui.window.screen_margin_width", int),
        "screen_margin_height": settings.Get("ui.window.screen_margin_height", int),
        "window_floor_width": settings.Get("ui.window.floor_width", int),
        "window_floor_height": settings.Get("ui.window.floor_height", int),
        "editor_width": settings.Get("ui.editor_window.width", int),
        "editor_height": settings.Get("ui.editor_window.height", int),
        "splitter_width": settings.Get("ui.layout.splitter_width", int),
        "splitter_min_left": settings.Get("ui.layout.splitter_min_left", int),
        "splitter_min_right": settings.Get("ui.layout.splitter_min_right", int),
        "splitter_min_options": settings.Get("ui.layout.splitter_min_options", int),
        "splitter_min_editor": settings.Get("ui.layout.splitter_min_editor", int),
        "splitter_min_log": settings.Get("ui.layout.splitter_min_log", int),
        "list_min_height": settings.Get("ui.layout.list_min_height", int),
        "list_settle_delay": settings.Get("ui.layout.list_settle_delay", int),
        "param_fit_delay": settings.Get("ui.layout.param_fit_delay", int),
        "param_row_padding": settings.Get("ui.layout.param_row_padding", int),
        "help_summary_limit": settings.Get("ui.layout.help_summary_limit", int),
        "short_path_limit": settings.Get("ui.layout.short_path_limit", int),
    }
    for key, value in layout.items():
        # 参数行间距允许为 0, 其余布局尺寸必须大于 0
        if key == "param_row_padding":
            if value < 0:
                raise ConfigError("ui.layout.param_row_padding 不能为负: %d" % value)
        elif value <= 0:
            raise ConfigError("界面布局参数必须大于 0: %s = %d" % (key, value))
    return layout


def GetTheme(settings):
    """从配置读取主题, 字体与界面布局, 返回完整颜色字典"""
    name = str(settings.Require("ui.theme")).strip()
    base = THEMES.get(name)
    if base is None:
        raise ConfigError(
            "未知 ui.theme: %s (可选: %s)" % (name, ", ".join(sorted(THEMES)))
        )

    theme = dict(base)
    theme["name"] = name
    theme["font_family"] = str(settings.Require("ui.font_family"))
    theme["log_font_family"] = str(settings.Require("ui.log_font_family"))
    theme["font_size"] = int(settings.Require("ui.font_size"))
    theme["module_list_font_size"] = int(settings.Require("ui.module_list_font_size"))
    theme["log_font_size"] = int(settings.Require("ui.log_font_size"))
    if theme["font_size"] <= 0 or theme["log_font_size"] <= 0:
        raise ConfigError("ui.font_size / ui.log_font_size 必须大于 0")
    if theme["module_list_font_size"] <= 0:
        raise ConfigError("ui.module_list_font_size 必须大于 0")
    theme["layout"] = ReadLayout(settings)
    return theme


def ApplyTkTheme(root, theme):
    """应用 ttk 样式与经典控件的公共选项"""
    from tkinter import ttk

    root.configure(background=theme["window_bg"])
    root.option_add("*Font", (theme["font_family"], theme["font_size"]))
    root.option_add("*Menu.background", theme["menu_bg"])
    root.option_add("*Menu.foreground", theme["menu_fg"])
    root.option_add("*Menu.activeBackground", theme["selection_bg"])
    root.option_add("*Menu.activeForeground", theme["selection_fg"])
    root.option_add("*TCombobox*Listbox.background", theme["input_bg"])
    root.option_add("*TCombobox*Listbox.foreground", theme["fg"])
    root.option_add("*TCombobox*Listbox.selectBackground", theme["selection_bg"])
    root.option_add("*TCombobox*Listbox.selectForeground", theme["selection_fg"])

    style = ttk.Style(root)
    # clam 主题允许完整自定义背景色, vista 在 Windows 下会忽略部分颜色
    try:
        style.theme_use("clam")
    except Exception:
        pass

    style.configure(
        ".",
        background=theme["window_bg"],
        foreground=theme["fg"],
        fieldbackground=theme["input_bg"],
        bordercolor=theme["border"],
        lightcolor=theme["border"],
        darkcolor=theme["border"],
        troughcolor=theme["panel_bg"],
        focuscolor=theme["accent"],
        font=BodyFont(theme),
    )
    style.configure("TFrame", background=theme["window_bg"])
    style.configure("TLabelframe", background=theme["window_bg"],
                    foreground=theme["fg"], bordercolor=theme["border"])
    style.configure("TLabelframe.Label", background=theme["window_bg"],
                    foreground=theme["accent"])
    style.configure("TLabel", background=theme["window_bg"], foreground=theme["fg"])
    style.configure("TButton", background=theme["button_bg"], foreground=theme["fg"],
                    bordercolor=theme["border"], focuscolor=theme["accent"])
    style.map(
        "TButton",
        background=[("active", theme["button_active"]), ("pressed", theme["accent"])],
        foreground=[("disabled", theme["disabled_fg"])],
    )
    style.configure("TCheckbutton", background=theme["window_bg"], foreground=theme["fg"])
    style.map("TCheckbutton", background=[("active", theme["window_bg"])])
    style.configure("TRadiobutton", background=theme["window_bg"], foreground=theme["fg"])
    style.map("TRadiobutton", background=[("active", theme["window_bg"])])
    style.configure("TEntry", fieldbackground=theme["input_bg"], foreground=theme["fg"],
                    insertcolor=theme["caret"], bordercolor=theme["border"])
    style.configure("TCombobox", fieldbackground=theme["input_bg"],
                    background=theme["button_bg"], foreground=theme["fg"],
                    arrowcolor=theme["fg"], bordercolor=theme["border"])
    style.map(
        "TCombobox",
        fieldbackground=[("readonly", theme["input_bg"])],
        foreground=[("readonly", theme["fg"])],
        selectbackground=[("readonly", theme["input_bg"])],
        selectforeground=[("readonly", theme["fg"])],
    )
    style.configure("TSpinbox", fieldbackground=theme["input_bg"], foreground=theme["fg"],
                    background=theme["button_bg"], arrowcolor=theme["fg"],
                    bordercolor=theme["border"])
    style.configure("TScrollbar", background=theme["button_bg"],
                    troughcolor=theme["panel_bg"], bordercolor=theme["border"],
                    arrowcolor=theme["fg"], gripcount=0, arrowsize=12)
    style.map(
        "TScrollbar",
        background=[("pressed", theme["accent"]), ("active", theme["button_active"])],
        arrowcolor=[("pressed", theme["selection_fg"]), ("active", theme["fg"])],
        bordercolor=[("active", theme["border"])],
    )
    style.configure("TNotebook", background=theme["window_bg"],
                    bordercolor=theme["border"])
    style.configure("TNotebook.Tab", background=theme["button_bg"],
                    foreground=theme["fg"], padding=(8, 3))
    style.map(
        "TNotebook.Tab",
        background=[("selected", theme["panel_bg"])],
        foreground=[("selected", theme["accent"])],
    )
    style.configure("Treeview", background=theme["editor_bg"],
                    fieldbackground=theme["editor_bg"], foreground=theme["fg"],
                    bordercolor=theme["border"])
    style.map(
        "Treeview",
        background=[("selected", theme["selection_bg"])],
        foreground=[("selected", theme["selection_fg"])],
    )
    style.configure("TProgressbar", background=theme["accent"],
                    troughcolor=theme["panel_bg"])
    return style


def ThemeText(widget, theme):
    """给 tk.Text / ScrolledText 应用编辑器配色"""
    import tkinter as tk

    widget.configure(
        background=theme["log_bg"],
        foreground=theme["log_fg"],
        insertbackground=theme["caret"],
        selectbackground=theme["selection_bg"],
        selectforeground=theme["selection_fg"],
        highlightthickness=1,
        highlightbackground=theme["border"],
        highlightcolor=theme["accent"],
        relief="flat",
    )
    # ScrolledText 的容器是经典 Frame, 不配色会在深色主题下露出系统浅色
    container = getattr(widget, "frame", None)
    if container is not None:
        try:
            container.configure(background=theme["window_bg"])
        except tk.TclError:
            pass
    # 经典 tk.Scrollbar 在 Windows 由系统绘制, 这里仍按主题配色, X11 下生效
    vbar = getattr(widget, "vbar", None)
    if vbar is not None:
        vbar.configure(
            background=theme["button_bg"],
            troughcolor=theme["panel_bg"],
            activebackground=theme["accent"],
            highlightbackground=theme["border"],
            relief="flat",
        )
    return widget


def ThemeListbox(widget, theme):
    """给 tk.Listbox 应用侧边栏配色"""
    widget.configure(
        background=theme["panel_bg"],
        foreground=theme["fg"],
        selectbackground=theme["selection_bg"],
        selectforeground=theme["selection_fg"],
        highlightthickness=1,
        highlightbackground=theme["border"],
        highlightcolor=theme["accent"],
        relief="flat",
    )
    return widget


def ThemeCanvas(widget, theme):
    """给 tk.Canvas 应用编辑器配色"""
    widget.configure(
        background=theme["editor_bg"],
        highlightthickness=1,
        highlightbackground=theme["border"],
        highlightcolor=theme["accent"],
    )
    return widget
