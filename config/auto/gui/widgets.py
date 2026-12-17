#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""GUI 通用控件.

ttk clam 主题的复选框选中时显示叉号, 这里统一用 Canvas 自绘复选框:
    未选中: 空心方框
    选中:   蓝色对勾
主界面参数区和部署配置编辑器共用该控件.
"""

import os
import tkinter as tk
from tkinter import font as tkfont
from tkinter import filedialog
from tkinter import simpledialog
from tkinter import ttk

from ..core.theme import BodyFont, HeaderFont, LogFont, ThemeListbox, ThemeText

# 摘要截断时优先断开的标点
HELP_BREAK_CHARS = ",;，。;:： 、"


class HoverTip(object):
    """Treeview 条目的鼠标悬浮提示

    text_provider(iid) 返回提示文本, 返回空字符串时不显示.
    """

    def __init__(self, tree, text_provider, theme):
        self.m_tree = tree
        self.m_text_provider = text_provider
        self.m_theme = theme
        self.m_tip = None
        self.m_item = ""
        tree.bind("<Motion>", self.OnMotion, add="+")
        tree.bind("<Leave>", self.Hide, add="+")
        tree.bind("<ButtonPress>", self.Hide, add="+")
        tree.bind("<Destroy>", self.Hide, add="+")

    def OnMotion(self, event):
        item = self.m_tree.identify_row(event.y)
        if item == self.m_item:
            return
        self.Hide()
        if not item:
            return
        text = self.m_text_provider(item)
        if not text:
            return
        self.m_item = item
        tip = tk.Toplevel(self.m_tree)
        tip.wm_overrideredirect(True)
        tk.Label(
            tip,
            text=text,
            justify="left",
            anchor="w",
            background=self.m_theme["editor_bg"],
            foreground=self.m_theme["fg"],
            highlightthickness=1,
            highlightbackground=self.m_theme["border"],
            font=BodyFont(self.m_theme),
        ).pack()
        tip.wm_geometry("+%d+%d" % (event.x_root + 14, event.y_root + 18))
        self.m_tip = tip

    def Hide(self, _event=None):
        self.m_item = ""
        if self.m_tip is not None:
            try:
                self.m_tip.destroy()
            except tk.TclError:
                pass
            self.m_tip = None


def ShortPath(path, limit):
    """路径过长时保留开头与结尾, 中间用省略号"""
    text = str(path or "")
    if len(text) <= limit:
        return text
    head = limit // 2 - 2
    tail = limit - head - 3
    return "%s...%s" % (text[:head], text[-tail:])


def ShortHelp(text, limit):
    """把帮助文本压缩成一行摘要, 完整内容由悬停提示展示"""
    value = " ".join(str(text or "").split())
    if not value or len(value) <= limit:
        return value
    head = value[:limit]
    for index in range(len(head) - 1, 4, -1):
        if head[index] in HELP_BREAK_CHARS:
            return value[:index].rstrip() + "…"
    return head.rstrip() + "…"


class ToolTip(object):
    """鼠标悬停提示"""

    def __init__(self, widget, text, theme, delay=350):
        self.m_widget = widget
        self.m_text = str(text or "")
        self.m_theme = theme
        self.m_delay = delay
        self.m_after = None
        self.m_window = None
        widget.bind("<Enter>", self.Schedule, add="+")
        widget.bind("<Leave>", self.Hide, add="+")
        widget.bind("<ButtonPress>", self.Hide, add="+")
        widget.bind("<Destroy>", self.Hide, add="+")

    def Schedule(self, _event=None):
        self.Cancel()
        if self.m_text:
            self.m_after = self.m_widget.after(self.m_delay, self.Show)

    def Cancel(self):
        if self.m_after is not None:
            try:
                self.m_widget.after_cancel(self.m_after)
            except tk.TclError:
                pass
            self.m_after = None

    def Show(self):
        self.m_after = None
        if not self.m_text or self.m_window is not None:
            return
        try:
            x = self.m_widget.winfo_rootx() + 18
            y = self.m_widget.winfo_rooty() + self.m_widget.winfo_height() + 4
        except tk.TclError:
            return

        window = tk.Toplevel(self.m_widget)
        window.wm_overrideredirect(True)
        window.attributes("-topmost", True)
        frame = tk.Frame(window, background=self.m_theme["border"], bd=1)
        frame.pack()
        label = tk.Label(
            frame,
            text=self.m_text,
            justify="left",
            anchor="w",
            background=self.m_theme["panel_bg"],
            foreground=self.m_theme["fg"],
            padx=8,
            pady=6,
            wraplength=420,
            font=BodyFont(self.m_theme),
        )
        label.pack()
        window.geometry("+%d+%d" % (x, y))
        self.m_window = window

    def Hide(self, _event=None):
        self.Cancel()
        if self.m_window is not None:
            try:
                self.m_window.destroy()
            except tk.TclError:
                pass
            self.m_window = None


class ScrolledText(tk.Frame):
    """带主题与垂直滚动条的文本区

    主界面日志区, 压测日志区与配置编辑区共用同一套创建与主题刷新逻辑.
    """

    def __init__(self, parent, theme, height=None, wrap="none", undo=False,
                 state="normal", **kwargs):
        super().__init__(parent, background=theme["window_bg"], **kwargs)
        self.m_theme = theme
        options = {
            "wrap": wrap,
            "undo": bool(undo),
            "state": state,
            "font": LogFont(theme),
        }
        if height is not None:
            options["height"] = int(height)
        self.m_text = tk.Text(self, **options)
        self.m_scroll = ttk.Scrollbar(
            self, orient="vertical", command=self.m_text.yview
        )
        self.m_text.configure(yscrollcommand=self.m_scroll.set)
        ThemeText(self.m_text, theme)
        self.m_text.grid(row=0, column=0, sticky="nsew")
        self.m_scroll.grid(row=0, column=1, sticky="ns")
        self.rowconfigure(0, weight=1)
        self.columnconfigure(0, weight=1)

    def SetTheme(self, theme):
        """主题切换后同步文本区配色与等宽字体"""
        self.m_theme = theme
        self.configure(background=theme["window_bg"])
        ThemeText(self.m_text, theme)
        self.m_text.configure(font=LogFont(theme))


class MultiChoiceBox(tk.Frame):
    """可滚动的分组复选框列表.

    分组按 ChoiceGroup 树渲染: 顶层分组默认展开, 子分组默认折叠;
    父级勾选框与计数汇总整棵子树, 折叠父级会隐藏所有下级.
    expand=True 时跟随容器拉伸, 用满父级剩余空间;
    compact=True 时压缩行高与字体, 适合服务器清单这类条目较多的列表.
    内容超出高度或宽度时自动出现对应的滚动条.
    """

    # 单元格之间的水平间距
    CELL_PAD_X = 8
    # 单个分组最多排几列, 避免条目很少时拉得过散
    MAX_GROUP_COLUMNS = 8
    # 非拉伸模式下的尺寸上限
    MAX_WIDTH = 560
    MAX_HEIGHT = 420
    # 子分组相对父级的水平缩进
    GROUP_INDENT = 14
    # 达到该深度的分组默认折叠, None 表示全部展开
    DEFAULT_COLLAPSE_DEPTH = 1

    def __init__(self, parent, groups, selected, theme, command=None,
                 tips=None, visible_rows=3, width=300, expand=False,
                 compact=False, option_tip="", exclusive=False,
                 collapse_depth=DEFAULT_COLLAPSE_DEPTH, **kwargs):
        super().__init__(parent, background=theme["window_bg"], **kwargs)
        self.m_groups = list(groups or [])
        self.m_items = [
            item
            for group in self.m_groups
            for item in group.AllItems()
        ]
        self.m_theme = theme
        self.m_command = command
        self.m_tips = tips or {}
        self.m_option_tip = str(option_tip or "")
        self.m_exclusive = bool(exclusive)
        self.m_variables = {}
        self.m_tooltips = []
        self.m_group_records = []
        self.m_collapse_depth = collapse_depth
        self.m_expand = bool(expand)
        self.m_compact = bool(compact)
        self.m_layout_job = None

        # 紧凑模式使用小一号字体和更小的勾选框
        item_delta = -2 if self.m_compact else -1
        self.m_item_font = BodyFont(theme, delta=item_delta)
        self.m_header_font = HeaderFont(theme)
        self.m_checkbox_size = 15 if self.m_compact else 18
        self.m_row_height = self.MeasureRowHeight()

        total_rows = sum(self.CountGroupRows(group) for group in self.m_groups)
        rows = max(1, min(total_rows or 1, visible_rows))
        canvas_options = {
            "background": theme["window_bg"],
            "highlightthickness": 0,
            "bd": 0,
        }
        if not self.m_expand:
            canvas_options["width"] = width
            canvas_options["height"] = rows * self.m_row_height
        self.m_canvas = tk.Canvas(self, **canvas_options)
        self.m_vbar = ttk.Scrollbar(self, orient="vertical", command=self.m_canvas.yview)
        self.m_hbar = ttk.Scrollbar(self, orient="horizontal", command=self.m_canvas.xview)
        self.m_canvas.configure(yscrollcommand=self.m_vbar.set, xscrollcommand=self.m_hbar.set)
        self.m_canvas.grid(row=0, column=0, sticky="nsew")
        self.rowconfigure(0, weight=1)
        self.columnconfigure(0, weight=1)

        self.m_body = ttk.Frame(self.m_canvas)
        self.m_window_id = self.m_canvas.create_window((0, 0), window=self.m_body, anchor="nw")
        self.m_body.bind("<Configure>", self.OnBodyConfigure, add="+")
        self.m_canvas.bind("<Configure>", self.OnCanvasConfigure, add="+")
        self.BindWheel(self)
        self.BindWheel(self.m_canvas)
        self.BindWheel(self.m_body)
        self.BindWheel(self.m_vbar)
        self.BindWheel(self.m_hbar)

        selected_values = set(selected or [])
        if not self.m_items:
            self.m_empty_label = ttk.Label(
                self.m_body,
                text="没有可选项",
                foreground=theme["muted"],
                font=self.m_item_font,
            )
            self.m_empty_label.pack(anchor="w", padx=4)
            self.BindWheel(self.m_empty_label)

        for group in self.m_groups:
            self.BuildGroup(self.m_body, group, 0, selected_values)

        self.RefreshGroupStates()
        self.after_idle(self.Relayout)

    def DefaultCollapsed(self, depth):
        """达到折叠深度的分组默认收起"""
        if self.m_collapse_depth is None:
            return False
        return depth >= self.m_collapse_depth

    def CountGroupRows(self, group, depth=0):
        """估算分组占用的行数, 默认折叠的子分组只计标题行"""
        rows = 1 if group.title else 0
        if self.DefaultCollapsed(depth):
            return rows
        if group.items:
            rows += max(
                1,
                (len(group.items) + self.MAX_GROUP_COLUMNS - 1)
                // self.MAX_GROUP_COLUMNS,
            )
        for child in group.children:
            rows += self.CountGroupRows(child, depth + 1)
        return rows

    def BuildGroup(self, parent, group, depth, selected_values):
        """递归构建分组: 标题行, 直属条目网格与子分组容器"""
        container = ttk.Frame(parent)
        container.pack(fill="x", anchor="w", pady=0)
        self.BindWheel(container)
        indent = depth * self.GROUP_INDENT
        record = {
            "title": group.title,
            "items": [value for _text, value in group.AllItems()],
            "frame": None,
            "cells": [],
            "columns": 0,
            "collapsed": False,
            "state": None,
            "content": None,
        }
        self.m_group_records.append(record)

        if group.title:
            header = ttk.Frame(container)
            header.pack(fill="x", anchor="w", padx=(indent + 2, 2), pady=0)

            # 箭头点击折叠, 组勾选框整组全选/全不选
            arrow = ttk.Label(
                header,
                text="▾",
                foreground=self.m_theme["accent"],
                font=self.m_header_font,
                cursor="hand2",
            )
            arrow.pack(side="left")

            group_variable = tk.BooleanVar(value=False)
            group_check = Checkbox(
                header,
                group_variable,
                self.m_theme,
                command=lambda target=record: self.ToggleGroup(target),
                size=self.m_checkbox_size,
                manual=True,
            )
            group_check.pack(side="left", padx=(2, 3), pady=0)

            title_label = ttk.Label(
                header,
                text=group.title,
                foreground=self.m_theme["accent"],
                font=self.m_header_font,
                cursor="hand2",
            )
            title_label.pack(side="left")

            count_label = ttk.Label(
                header,
                text="0/%d" % len(record["items"]),
                foreground=self.m_theme["muted"],
                font=self.m_item_font,
            )
            count_label.pack(side="left", padx=(6, 0))

            for widget in (arrow, title_label):
                widget.bind(
                    "<Button-1>",
                    lambda _event, target=record: self.ToggleCollapse(target),
                    add="+",
                )
            for widget in (header, arrow, group_check, title_label, count_label):
                self.BindWheel(widget)

            record["state"] = {
                "header": header,
                "arrow": arrow,
                "variable": group_variable,
                "check": group_check,
                "count": count_label,
            }

        content = ttk.Frame(container)
        content.pack(fill="x", anchor="w", pady=0)
        self.BindWheel(content)
        record["content"] = content

        grid_frame = ttk.Frame(content)
        grid_frame.pack(fill="x", anchor="w", padx=(indent, 0), pady=0)
        self.BindWheel(grid_frame)
        record["frame"] = grid_frame
        cells = []
        for label_text, value in group.items:
            cell = ttk.Frame(grid_frame)
            variable = tk.BooleanVar(value=value in selected_values)
            self.m_variables[value] = variable
            checkbox = Checkbox(
                cell,
                variable,
                self.m_theme,
                command=lambda v=value: self.OnItemToggle(v),
                size=self.m_checkbox_size,
            )
            checkbox.pack(side="left", padx=(0, 3), pady=0)
            label = ttk.Label(cell, text=label_text, font=self.m_item_font)
            label.pack(side="left", anchor="w", pady=0)
            tip_text = self.m_tips.get(value, "") or self.m_option_tip
            if tip_text:
                self.m_tooltips.append(ToolTip(checkbox, tip_text, self.m_theme))
                self.m_tooltips.append(ToolTip(label, tip_text, self.m_theme))
            for widget in (cell, checkbox, label):
                self.BindWheel(widget)
            cells.append(cell)
        record["cells"] = cells

        for child in group.children:
            self.BuildGroup(content, child, depth + 1, selected_values)

        if group.title and self.DefaultCollapsed(depth):
            record["collapsed"] = True
            content.pack_forget()
            record["state"]["arrow"].configure(text="▸")

    def MeasureRowHeight(self):
        """按字体行高计算单元格高度, 紧凑模式收紧留白"""
        try:
            item_font = tkfont.Font(root=self, font=self.m_item_font)
            linespace = int(item_font.metrics("linespace"))
        except tk.TclError:
            linespace = self.m_theme["font_size"] + 6
        padding = 1 if self.m_compact else 4
        return max(linespace, self.m_checkbox_size) + padding

    def BindWheel(self, widget):
        """列表内所有控件都响应滚轮与 Shift+滚轮"""
        widget.bind("<MouseWheel>", self.OnWheel, add="+")
        widget.bind("<Shift-MouseWheel>", self.OnShiftWheel, add="+")

    def OnBodyConfigure(self, _event=None):
        self.m_canvas.configure(scrollregion=self.m_canvas.bbox("all"))
        self.UpdateLayout()

    def OnCanvasConfigure(self, _event=None):
        """画布尺寸变化时重新分配列数, 让列表保持密集"""
        self.Relayout()

    def Relayout(self):
        """按可用宽度重新计算每组列数并刷新滚动区域"""
        if not self.winfo_exists():
            return
        available_width = self.LayoutWidth()
        for group in self.m_group_records:
            columns = self.CalcColumns(group["cells"], available_width)
            if columns == group["columns"]:
                continue
            group["columns"] = columns
            self.GridCells(group["frame"], group["cells"], columns)
        self.m_canvas.configure(scrollregion=self.m_canvas.bbox("all"))
        self.UpdateLayout()

    def LayoutWidth(self):
        """计算列数使用的宽度: 拉伸模式跟随画布, 否则按宽度上限排成紧凑的几行"""
        if self.m_expand:
            return self.AvailableWidth()
        return self.MAX_WIDTH

    def RecheckLayout(self):
        """滚动条显隐后重新校准尺寸"""
        self.m_layout_job = None
        self.UpdateLayout()

    def AvailableWidth(self):
        """画布当前可用宽度, 尚未完成布局时用配置宽度兜底"""
        try:
            width = self.m_canvas.winfo_width()
            if width <= 1:
                width = int(self.m_canvas.cget("width") or 0)
        except (tk.TclError, TypeError, ValueError):
            width = 0
        return width

    def CalcColumns(self, cells, available_width):
        """按单元格自然宽度决定每行排几列, 尽量排满一行"""
        if not cells or available_width <= 1:
            return 1
        try:
            cell_width = max(cell.winfo_reqwidth() for cell in cells) + self.CELL_PAD_X
        except tk.TclError:
            return 1
        if cell_width <= self.CELL_PAD_X:
            cell_width = 80 + self.CELL_PAD_X
        columns = int(available_width // cell_width)
        return max(1, min(columns, len(cells), self.MAX_GROUP_COLUMNS))

    def GridCells(self, grid_frame, cells, columns):
        """按列数重新摆放单元格"""
        for index, cell in enumerate(cells):
            cell.grid(
                row=index // columns,
                column=index % columns,
                sticky="w",
                padx=(0, self.CELL_PAD_X),
                pady=0,
            )

    def UpdateLayout(self):
        """同步内容宽度并按需要显示横竖滚动条"""
        if not self.winfo_exists():
            return
        body_width = self.m_body.winfo_reqwidth()
        body_height = self.m_body.winfo_reqheight()
        canvas_width = self.m_canvas.winfo_width()
        canvas_height = self.m_canvas.winfo_height()

        # 内容比画布窄时铺满, 比画布宽时保持自然宽度以支持横向滚动
        target_width = max(canvas_width, body_width)
        try:
            current_width = int(float(self.m_canvas.itemcget(self.m_window_id, "width") or 0))
        except (tk.TclError, TypeError, ValueError):
            current_width = 0
        if target_width > 0 and abs(current_width - target_width) > 1:
            self.m_canvas.itemconfigure(self.m_window_id, width=target_width)

        need_vscroll = body_height > canvas_height + 2
        need_hscroll = body_width > canvas_width + 2
        changed = False
        if need_vscroll != bool(self.m_vbar.winfo_manager()):
            if need_vscroll:
                self.m_vbar.grid(row=0, column=1, sticky="ns")
            else:
                self.m_vbar.grid_remove()
            changed = True
        if need_hscroll != bool(self.m_hbar.winfo_manager()):
            if need_hscroll:
                self.m_hbar.grid(row=1, column=0, sticky="ew")
            else:
                self.m_hbar.grid_remove()
            changed = True
        # 滚动条显隐会改变画布可用空间, 空闲时再校准一次
        if changed and self.m_layout_job is None:
            self.m_layout_job = self.after_idle(self.RecheckLayout)

        if self.m_expand:
            return

        # 非拉伸模式: 尺寸贴合内容, 避免出现大片空白
        try:
            current_width = int(self.m_canvas.cget("width"))
        except (TypeError, ValueError):
            current_width = 0
        target_width = max(160, min(self.MAX_WIDTH, body_width + 12))
        if abs(current_width - target_width) > 2:
            self.m_canvas.configure(width=target_width)
            return

        try:
            current_height = int(self.m_canvas.cget("height"))
        except (TypeError, ValueError):
            current_height = 0
        target_height = max(self.m_row_height, min(self.MAX_HEIGHT, body_height + 4))
        if abs(current_height - target_height) > 2:
            self.m_canvas.configure(height=target_height)

    def OnWheel(self, event):
        """滚轮纵向滚动, Shift+滚轮交给横向滚动"""
        if event.state & 0x0001:
            return self.OnShiftWheel(event)
        first, last = self.m_canvas.yview()
        if first <= 0.0 and last >= 1.0:
            return "break"
        step = -1 if event.delta > 0 else 1
        self.m_canvas.yview_scroll(step, "units")
        return "break"

    def OnShiftWheel(self, event):
        """Shift+滚轮横向滚动"""
        first, last = self.m_canvas.xview()
        if first <= 0.0 and last >= 1.0:
            return "break"
        step = -1 if event.delta > 0 else 1
        self.m_canvas.xview_scroll(step, "units")
        return "break"

    def OnItemToggle(self, value):
        """单项切换; 单选模式下自动取消其它项"""
        if self.m_exclusive and self.m_variables[value].get():
            for other, variable in self.m_variables.items():
                if other != value and variable.get():
                    variable.set(False)
        self.OnChanged()

    def OnChanged(self):
        # 单项变化后同步分区勾选框的整组状态
        self.RefreshGroupStates()
        if self.m_command is not None:
            self.m_command()

    def ToggleCollapse(self, group):
        """折叠或展开一个分组, 父级折叠会隐藏全部子分组"""
        if group is None or group["state"] is None:
            return
        collapsed = not group["collapsed"]
        group["collapsed"] = collapsed
        content = group["content"]
        if collapsed:
            content.pack_forget()
            group["state"]["arrow"].configure(text="▸")
        else:
            content.pack(fill="x", anchor="w", pady=0)
            group["state"]["arrow"].configure(text="▾")
        self.m_canvas.configure(scrollregion=self.m_canvas.bbox("all"))
        self.UpdateLayout()

    def ToggleGroup(self, group):
        """整组全选或全不选: 已全选时取消, 否则全选整棵子树"""
        if group is None:
            return
        items = group["items"]
        all_checked = bool(items) and all(
            self.m_variables[value].get() for value in items
        )
        target = not all_checked
        for value in items:
            self.m_variables[value].set(target)
        self.RefreshGroupStates()
        if self.m_command is not None:
            self.m_command()

    def RefreshGroupStates(self):
        """按组内选中数量刷新分组勾选框与计数, 父级统计整棵子树"""
        for group in self.m_group_records:
            state = group["state"]
            if state is None:
                continue
            items = group["items"]
            total = len(items)
            selected = sum(1 for value in items if self.m_variables[value].get())
            state["count"].configure(text="%d/%d" % (selected, total))
            if total > 0 and selected == total:
                if not state["variable"].get():
                    state["variable"].set(True)
                state["check"].SetPartial(False)
            elif selected > 0:
                if state["variable"].get():
                    state["variable"].set(False)
                state["check"].SetPartial(True)
            else:
                if state["variable"].get():
                    state["variable"].set(False)
                state["check"].SetPartial(False)

    def Values(self):
        return [
            value for _label, value in self.m_items
            if self.m_variables[value].get()
        ]

    def SetValues(self, values):
        selected = set(values or [])
        for value, variable in self.m_variables.items():
            variable.set(value in selected)
        self.RefreshGroupStates()


class ScrollFrame(tk.Frame):
    """带垂直滚动条的容器

    参数较多或列表控件较高时, 内容超出高度可以滚动查看;
    子控件放进 body, 滚动条按需自动显示/隐藏.
    """

    # 内容高度上限, 超过后改为滚动查看
    MAX_HEIGHT = 320

    # 自带滚轮行为的控件类, 递归绑定时跳过
    OWN_WHEEL_CLASSES = ("listbox", "text", "spinbox", "tspinbox", "combobox", "tcombobox")

    def __init__(self, parent, theme, max_height=None, expand=False, **kwargs):
        super().__init__(parent, background=theme["window_bg"], **kwargs)
        self.m_theme = theme
        self.m_max_height = int(max_height or self.MAX_HEIGHT)
        # expand=True 时跟随容器拉伸, 不再按内容高度自适应
        self.m_expand = bool(expand)
        # 记录当前 pack 是否拉伸, 供外层按可用高度切换
        self.m_expand_pack = self.m_expand
        self.m_canvas = tk.Canvas(
            self,
            background=theme["window_bg"],
            highlightthickness=0,
            bd=0,
        )
        self.m_vbar = ttk.Scrollbar(self, orient="vertical", command=self.m_canvas.yview)
        self.m_canvas.configure(yscrollcommand=self.OnScrollSet)
        self.m_canvas.grid(row=0, column=0, sticky="nsew")
        self.m_vbar.grid(row=0, column=1, sticky="ns")
        self.m_vbar.grid_remove()
        self.rowconfigure(0, weight=1)
        self.columnconfigure(0, weight=1)

        self.body = ttk.Frame(self.m_canvas)
        self.m_window_id = self.m_canvas.create_window((0, 0), window=self.body, anchor="nw")
        self.body.bind("<Configure>", self.OnBodyConfigure, add="+")
        self.m_canvas.bind("<Configure>", self.OnCanvasConfigure, add="+")
        self.BindWheel(self)
        self.BindWheel(self.m_canvas)
        self.BindWheel(self.body)
        self.BindWheel(self.m_vbar)

    def BindWheel(self, widget):
        """绑定滚轮滚动, 交互控件(输入框/列表)保持自己的滚轮行为"""
        widget.bind("<MouseWheel>", self.OnWheel, add="+")

    def BindWheelTree(self, widget=None):
        """递归给子控件绑定滚轮, 自带滚轮的控件跳过"""
        target = self if widget is None else widget
        if target is not self and target.winfo_class().lower() in self.OWN_WHEEL_CLASSES:
            return
        self.BindWheel(target)
        for child in target.winfo_children():
            self.BindWheelTree(child)

    def OnWheel(self, event):
        first, last = self.m_canvas.yview()
        if first <= 0.0 and last >= 1.0:
            # 内容装得下, 交给外层继续处理
            return None
        step = -1 if event.delta > 0 else 1
        self.m_canvas.yview_scroll(step, "units")
        return "break"

    def OnScrollSet(self, first, last):
        """滚动范围变化后按实际高度决定滚动条显隐"""
        self.m_vbar.set(first, last)
        self.after_idle(self.UpdateScrollbar)

    def UpdateScrollbar(self):
        """内容超出可视高度时才显示滚动条"""
        if not self.winfo_exists():
            return
        body_height = self.body.winfo_reqheight()
        if self.m_expand:
            canvas_height = self.m_canvas.winfo_height()
        else:
            try:
                canvas_height = int(self.m_canvas.cget("height"))
            except (TypeError, ValueError):
                canvas_height = 0
        need = body_height > canvas_height + 4
        if need != bool(self.m_vbar.winfo_manager()):
            if need:
                self.m_vbar.grid()
            else:
                self.m_vbar.grid_remove()

    def OnBodyConfigure(self, _event=None):
        """内容尺寸变化后同步滚动范围与显示高度"""
        if not self.winfo_exists():
            return
        self.m_canvas.configure(scrollregion=self.m_canvas.bbox("all"))
        width = self.m_canvas.winfo_width()
        if width > 1:
            self.m_canvas.itemconfigure(self.m_window_id, width=width)

        # 高度贴合内容, 超过上限后固定在上限内滚动
        body_height = self.body.winfo_reqheight()
        target = max(1, min(body_height, self.m_max_height))
        try:
            current = int(self.m_canvas.cget("height"))
        except (TypeError, ValueError):
            current = 0
        if abs(current - target) > 2:
            self.m_canvas.configure(height=target)
        self.UpdateScrollbar()

    def OnCanvasConfigure(self, _event=None):
        """画布尺寸变化后让内容跟随宽度"""
        if not self.winfo_exists():
            return
        width = self.m_canvas.winfo_width()
        if width > 1:
            self.m_canvas.itemconfigure(self.m_window_id, width=width)
        self.OnBodyConfigure()

    def SetExpand(self, expand):
        """切换拉伸模式: 内容装得下时用自然高度, 装不下时占满并滚动"""
        self.m_expand = bool(expand)
        self.m_expand_pack = self.m_expand
        try:
            if self.m_expand:
                self.pack_configure(fill="both", expand=True)
            else:
                self.pack_configure(fill="x", expand=False)
        except tk.TclError:
            pass
        self.OnBodyConfigure()


class StringListBox(tk.Frame):
    """可增删改的字符串列表编辑器

    用于 glob 规则、include 目录、宏这类条目数量不固定的参数:
    左侧列出当前条目, 右侧是 添加 / 修改 / 删除 按钮,
    双击条目等同修改, 选中后按 Delete 键等同删除.
    """

    # 列表可见行数范围
    MIN_ROWS = 3
    MAX_ROWS = 6

    def __init__(self, parent, values, theme, command=None, width=44,
                 visible_rows=None, **kwargs):
        super().__init__(parent, background=theme["window_bg"], **kwargs)
        self.m_theme = theme
        self.m_command = command
        values = [str(item) for item in (values or [])]
        rows = visible_rows or min(self.MAX_ROWS, max(self.MIN_ROWS, len(values)))
        font = BodyFont(theme, delta=-1)

        self.m_list = tk.Listbox(
            self,
            height=rows,
            width=width,
            exportselection=False,
            activestyle="none",
            borderwidth=0,
            font=font,
        )
        ThemeListbox(self.m_list, theme)
        self.m_list.grid(row=0, column=0, sticky="nsew")
        self.m_scroll = ttk.Scrollbar(self, orient="vertical", command=self.m_list.yview)
        self.m_list.configure(yscrollcommand=self.m_scroll.set)
        self.m_scroll.grid(row=0, column=1, sticky="ns")

        buttons = ttk.Frame(self)
        buttons.grid(row=0, column=2, sticky="ns", padx=(6, 0))
        self.m_add_button = ttk.Button(buttons, text="添加", width=6, command=self.AddValue)
        self.m_edit_button = ttk.Button(buttons, text="修改", width=6, command=self.EditValue)
        self.m_delete_button = ttk.Button(buttons, text="删除", width=6, command=self.DeleteValue)
        for button in (self.m_add_button, self.m_edit_button, self.m_delete_button):
            button.pack(fill="x", pady=(0, 4))

        self.columnconfigure(0, weight=1)
        self.rowconfigure(0, weight=1)
        self.m_list.bind("<Double-Button-1>", lambda _event: self.EditValue())
        self.m_list.bind("<Delete>", lambda _event: self.DeleteValue())
        self.SetValues(values)

    def Values(self):
        """当前全部条目"""
        return list(self.m_list.get(0, "end"))

    def SetValues(self, values):
        """整体替换条目"""
        self.m_list.delete(0, "end")
        for item in values or []:
            self.m_list.insert("end", item)

    def AddValue(self):
        """添加一条, 默认追加在末尾"""
        value = self.AskValue("添加条目", "")
        if value:
            self.m_list.insert("end", value)
            self.m_list.see("end")
            self.Notify()

    def EditValue(self):
        """修改选中条目"""
        index = self.SelectedIndex()
        if index is None:
            return
        value = self.AskValue("修改条目", self.m_list.get(index))
        if value:
            self.m_list.delete(index)
            self.m_list.insert(index, value)
            self.m_list.selection_set(index)
            self.Notify()

    def DeleteValue(self):
        """删除选中条目"""
        index = self.SelectedIndex()
        if index is None:
            return
        self.m_list.delete(index)
        self.Notify()

    def SelectedIndex(self):
        """选中行序号, 未选中返回 None"""
        selection = self.m_list.curselection()
        if not selection:
            return None
        return int(selection[0])

    def AskValue(self, title, initial):
        """弹窗输入单条内容, 取消返回空字符串"""
        return simpledialog.askstring(
            title, "内容:", initialvalue=initial, parent=self
        ) or ""

    def Notify(self):
        if self.m_command is not None:
            self.m_command()


class Checkbox(tk.Canvas):
    """带打勾样式的复选框

    manual=True 时不自行翻转变量, 只回调 command, 由调用方决定状态,
    供分区级"全选/全不选"这类需要自行计算的复选框使用.
    SetPartial 让复选框显示减号, 表示组内只有部分条目被选中.
    """

    def __init__(self, parent, variable, theme, command=None, size=None,
                 manual=False, **kwargs):
        self.m_variable = variable
        self.m_theme = theme
        self.m_command = command
        self.m_manual = bool(manual)
        self.m_partial = False
        scale = max(parent.winfo_fpixels("1i") / 96.0, 1.0)
        base_size = 18 if size is None else int(size)
        self.m_size = max(base_size, int(base_size * scale))
        self.m_pad = max(2, int(2 * scale))
        self.m_line_width = max(2, int(2 * scale))

        options = {
            "width": self.m_size,
            "height": self.m_size,
            "background": theme["window_bg"],
            "highlightthickness": 0,
            "bd": 0,
            "takefocus": 1,
            "cursor": "hand2",
        }
        options.update(kwargs)
        super().__init__(parent, **options)

        self.bind("<Button-1>", self.Toggle)
        self.bind("<space>", self.Toggle)
        self.bind("<Return>", self.Toggle)
        self.bind("<FocusIn>", lambda _event: self.Draw(focused=True))
        self.bind("<FocusOut>", lambda _event: self.Draw())
        self.m_variable.trace_add("write", self.Draw)
        self.Draw()

    def Toggle(self, _event=None):
        """点击或键盘切换选中状态"""
        if not self.m_manual:
            self.m_variable.set(not self.m_variable.get())
        if self.m_command is not None:
            self.m_command()
        return "break"

    def SetPartial(self, partial):
        """显示减号状态, 表示组内只有部分条目被选中"""
        partial = bool(partial)
        if partial == self.m_partial:
            return
        self.m_partial = partial
        self.Draw()

    def SetTheme(self, theme):
        """切换主题后按新配色重绘"""
        self.m_theme = theme
        try:
            self.configure(background=theme["window_bg"])
        except tk.TclError:
            return
        self.Draw()

    def Draw(self, *_args, focused=False):
        """按当前变量和主题重绘"""
        try:
            if not self.winfo_exists():
                return
        except tk.TclError:
            return

        self.delete("all")
        checked = bool(self.m_variable.get())
        fill = self.m_theme["input_bg"] if checked else self.m_theme["window_bg"]
        self.create_rectangle(
            self.m_pad,
            self.m_pad,
            self.m_size - self.m_pad,
            self.m_size - self.m_pad,
            outline=self.m_theme["border"],
            fill=fill,
            width=1,
        )
        if checked:
            self.create_line(
                self.m_size * 0.24,
                self.m_size * 0.52,
                self.m_size * 0.43,
                self.m_size * 0.72,
                self.m_size * 0.78,
                self.m_size * 0.28,
                fill=self.m_theme["accent"],
                width=self.m_line_width,
                capstyle="round",
                joinstyle="round",
            )
        elif self.m_partial:
            # 减号表示组内只有部分条目被选中
            self.create_line(
                self.m_size * 0.26,
                self.m_size * 0.5,
                self.m_size * 0.74,
                self.m_size * 0.5,
                fill=self.m_theme["accent"],
                width=self.m_line_width,
                capstyle="round",
            )
        if focused:
            self.create_rectangle(
                0,
                0,
                self.m_size - 1,
                self.m_size - 1,
                outline=self.m_theme["accent"],
                width=1,
            )

class FileListBox(tk.Frame):
    """带查找的文件勾选列表.

    顶部是查找框与工具按钮, 下面按行列出可勾选的文件:
        勾选框 + 文件名 + 说明(灰色)
        双击条目用系统默认程序打开
    适合配置表这类"文件集合"参数.
    """

    # 说明文字与文件名之间的间距
    DETAIL_PAD = 12

    def __init__(self, parent, items, selected, theme, command=None,
                 tips=None, directory="", on_pick_dir=None, expand=False, **kwargs):
        super().__init__(parent, background=theme["window_bg"], **kwargs)
        self.m_items = [(str(label), str(value)) for label, value in items]
        self.m_theme = theme
        self.m_command = command
        self.m_tips = {str(key): str(value) for key, value in (tips or {}).items()}
        self.m_directory = str(directory or "")
        self.m_on_pick_dir = on_pick_dir
        self.m_variables = {}
        self.m_rows = []
        self.m_expand = bool(expand)

        self.m_search = tk.StringVar()
        self.m_search.trace_add("write", self.OnSearchChanged)

        self.BuildToolbar()
        self.BuildList()
        self.SetValues(selected or [])

    def BuildToolbar(self):
        """查找框与工具按钮"""
        bar = ttk.Frame(self)
        bar.pack(fill="x", pady=(0, 4))
        ttk.Label(bar, text="查找").pack(side="left")
        ttk.Entry(bar, textvariable=self.m_search, width=16).pack(
            side="left", padx=(4, 8)
        )
        ttk.Button(bar, text="打开目录", command=self.OpenDirectory).pack(side="left")
        if self.m_on_pick_dir is not None:
            ttk.Button(bar, text="选择目录", command=self.PickDirectory).pack(
                side="left", padx=(6, 0)
            )
        ttk.Button(bar, text="全不选", command=self.UncheckAll).pack(side="right")
        ttk.Button(bar, text="全选", command=self.CheckAll).pack(
            side="right", padx=(0, 6)
        )

        # 当前目录单独一行, 太长时截断, 完整路径见悬停提示
        hint = ttk.Label(
            self,
            text=ShortPath(self.m_directory, self.m_theme["layout"]["short_path_limit"]),
            foreground=self.m_theme["muted"],
        )
        hint.pack(fill="x", pady=(0, 4))
        if self.m_directory:
            ToolTip(hint, self.m_directory, self.m_theme)

    def BuildList(self):
        """可滚动的勾选列表"""
        self.m_scroll = ScrollFrame(self, self.m_theme, expand=self.m_expand)
        self.m_scroll.pack(fill="both", expand=True)
        body = self.m_scroll.body
        body.columnconfigure(2, weight=1)

        for index, (label, value) in enumerate(self.m_items):
            variable = tk.BooleanVar(value=False)
            variable.trace_add("write", self.OnChanged)
            self.m_variables[value] = variable

            check = Checkbox(body, variable, self.m_theme)
            check.grid(row=index, column=0, sticky="w", padx=(4, 4), pady=1)
            name = ttk.Label(body, text=label)
            name.grid(row=index, column=1, sticky="w", padx=(0, self.DETAIL_PAD), pady=1)
            detail_text = self.m_tips.get(value, "")
            detail = ttk.Label(
                body, text=detail_text, foreground=self.m_theme["muted"]
            )
            detail.grid(row=index, column=2, sticky="w", pady=1)

            for widget in (name, detail):
                widget.bind(
                    "<Double-Button-1>",
                    lambda _event, item=value: self.OpenFile(item),
                )
            self.m_rows.append((value, (check, name, detail), detail_text))

    def OnSearchChanged(self, *_args):
        keyword = self.m_search.get().strip().lower()
        for value, widgets, detail_text in self.m_rows:
            haystack = ("%s %s" % (value, detail_text)).lower()
            visible = not keyword or keyword in haystack
            for widget in widgets:
                if visible:
                    widget.grid()
                else:
                    widget.grid_remove()

    def OnChanged(self, *_args):
        if self.m_command is not None:
            self.m_command()

    def CheckAll(self):
        for variable in self.m_variables.values():
            variable.set(True)

    def UncheckAll(self):
        for variable in self.m_variables.values():
            variable.set(False)

    def Values(self):
        return [value for value, variable in self.m_variables.items() if variable.get()]

    def SetValues(self, values):
        wanted = {str(item) for item in (values or [])}
        for value, variable in self.m_variables.items():
            variable.set(value in wanted)

    def OpenFile(self, name):
        """双击条目: 用系统程序打开文件"""
        if not self.m_directory:
            return
        from ..core.platform_utils import OpenPath

        try:
            OpenPath(os.path.join(self.m_directory, name))
        except Exception:  # noqa: BLE001
            pass

    def OpenDirectory(self):
        if not self.m_directory:
            return
        from ..core.platform_utils import OpenPath

        try:
            OpenPath(self.m_directory)
        except Exception:  # noqa: BLE001
            pass

    def PickDirectory(self):
        """选择目录, 由宿主决定如何保存"""
        if self.m_on_pick_dir is None:
            return
        chosen = filedialog.askdirectory(
            parent=self, initialdir=self.m_directory or None, mustexist=True,
            title="选择目录",
        )
        if not chosen:
            return
        self.m_on_pick_dir(chosen)