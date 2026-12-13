#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""模块参数表单.

按 Option 定义构建控件, 收集当前值并回写配置. 方法依赖宿主窗口提供
m_param_body / m_scroll_frame / m_option_widgets 等成员.
"""

import os

from tkinter import filedialog

from ..core.errors import ScriptError
from ..core.menu import PersistOptionValues
from .widgets import (
    Checkbox,
    FileListBox,
    MultiChoiceBox,
    ShortHelp,
    StringListBox,
    ToolTip,
)


class OptionFormMixin(object):
    """模块参数区的构建与取值"""

    @staticmethod
    def OptionUsesListArea(option):
        """服务器清单这类参数独占下方滚动区域, 其余参数留在固定参数区"""
        layout = getattr(option, "layout", "auto")
        if layout in ("list", "file"):
            return True
        if layout == "row":
            return False
        return option.kind == "multi_choice" and option.has_groups

    def CreateOptionLabel(self, parent, option):
        """标题 + 摘要说明, 省略的详细说明由悬停提示补全, 返回可挂提示的控件"""
        title = self.m_ttk.Label(parent, text=option.title)
        title.pack(side="left", anchor="w")
        labels = [title]
        summary = ShortHelp(option.help_text, self.m_layout["help_summary_limit"])
        if summary:
            summary_label = self.m_ttk.Label(
                parent,
                text=summary,
                foreground=self.m_theme["muted"],
                font=(self.m_theme["font_family"], max(8, self.m_theme["font_size"] - 1)),
            )
            summary_label.pack(side="left", anchor="w", padx=(6, 0))
            labels.append(summary_label)
        return labels

    def AttachOptionTip(self, option, widgets):
        """完整参数说明挂到标题上, 鼠标悬停时显示"""
        text = option.help_text
        if not text:
            return
        for widget in widgets:
            if widget is not None:
                ToolTip(widget, text, self.m_theme)

    def ResolveOptionDefault(self, option, cached):
        """表单缓存优先, 否则读取配置默认值"""
        if option.name in cached:
            return cached[option.name]
        try:
            return option.Default(self.m_context)
        except ScriptError as error:
            self.m_console.Error("[配置错误] %s" % error)
            return None

    def BuildParamRow(self, option, cached, row):
        """固定参数行: 左侧标题与摘要, 右侧控件"""
        label_box = self.m_ttk.Frame(self.m_param_frame)
        label_box.grid(
            row=row, column=0, sticky="w", padx=(0, 10),
            pady=self.m_layout["param_row_padding"],
        )
        label_widgets = self.CreateOptionLabel(label_box, option)

        default = self.ResolveOptionDefault(option, cached)
        try:
            widget = self.BuildOptionWidget(option, default, row)
        except ScriptError as error:
            self.m_console.Error("[参数加载失败] %s" % error)
            widget = self.m_ttk.Label(
                self.m_param_frame,
                text="加载失败: %s" % error,
                foreground=self.m_theme["error"],
            )
            widget.grid(
                row=row, column=1, sticky="w",
                pady=self.m_layout["param_row_padding"],
            )
        # 多选列表的每个条目有自己的悬停提示, 这里只给标题挂参数说明
        if option.kind != "multi_choice":
            self.AttachOptionTip(option, label_widgets + [widget])
        else:
            self.AttachOptionTip(option, label_widgets)

    def BuildListSection(self, option, cached, index):
        """服务器列表块: 标题一行, 列表占满剩余空间并支持上下左右滚动"""
        header = self.m_ttk.Frame(self.m_list_frame)
        header.grid(row=index * 2, column=0, sticky="w", pady=(0, 2))
        label_widgets = self.CreateOptionLabel(header, option)
        self.AttachOptionTip(option, label_widgets)

        # 列表单独加一圈边框, 和上面的固定参数区分开
        border = self.m_tk.Frame(
            self.m_list_frame,
            background=self.m_theme["window_bg"],
            highlightthickness=1,
            highlightbackground=self.m_theme["border"],
            bd=0,
        )
        border.grid(row=index * 2 + 1, column=0, sticky="nsew")

        default = self.ResolveOptionDefault(option, cached)
        try:
            groups = option.ResolveGroups(self.m_context)
            items = option.ResolveItems(self.m_context)
            tips = option.ResolveTips(self.m_context)
            directory = option.ResolveDir(self.m_context)
        except ScriptError as error:
            self.m_console.Error("[参数加载失败] %s" % error)
            groups = []
            items = []
            tips = {}
            directory = ""

        # 文件列表参数: 带查找框, 双击打开
        if option.layout == "file":
            pick_dir = None
            if option.dir_config_key:
                pick_dir = lambda path: self.ChangeOptionDir(option, path)  # noqa: E731
            widget = FileListBox(
                border,
                items,
                default or [],
                self.m_theme,
                command=self.OnOptionChanged,
                tips=tips,
                directory=directory,
                on_pick_dir=pick_dir,
                expand=True,
            )
            widget.pack(fill="both", expand=True, padx=1, pady=1)
            self.m_list_frame.rowconfigure(index * 2 + 1, weight=1)
            self.m_option_widgets.append((option, "multi_choice", widget, items))
            return

        selected = [default] if option.kind == "choice" and default else (default or [])
        widget = MultiChoiceBox(
            border,
            groups,
            selected,
            self.m_theme,
            command=self.OnOptionChanged,
            tips=tips,
            option_tip=option.help_text,
            expand=True,
            compact=True,
            exclusive=(option.kind == "choice"),
        )
        widget.pack(fill="both", expand=True, padx=1, pady=1)
        self.m_list_frame.rowconfigure(index * 2 + 1, weight=1)
        widget_kind = "choice_list" if option.kind == "choice" else "multi_choice"
        self.m_option_widgets.append((option, widget_kind, widget, groups))

    def ChangeOptionDir(self, option, path):
        """切换文件列表参数的目录: 写入配置后重建表单, 列表随之刷新"""
        key = option.dir_config_key
        if not key:
            return
        settings = self.m_context.settings
        try:
            settings.SetValue(key, path)
            settings.Save()
        except ScriptError as error:
            self.m_console.Error("[目录] 保存失败: %s" % error)
            return

        self.m_console.Success("[目录] %s 已设为 %s" % (key, path))
        try:
            settings.Reload()
        except ScriptError as error:
            self.m_console.Error("[目录] 重新加载失败: %s" % error)
            return

        # 目录变了, 旧的勾选值不再适用
        module = self.m_current
        if module is not None:
            self.m_option_cache.pop(module.ID, None)
            self.ShowModule(module)

    def BuildOptionWidget(self, option, default, row):
        """在固定参数区创建控件"""
        if option.kind == "bool":
            variable = self.m_tk.BooleanVar(value=bool(default))
            widget = Checkbox(
                self.m_param_frame,
                variable,
                self.m_theme,
                command=self.OnOptionChanged,
            )
            widget.grid(row=row, column=1, sticky="w", pady=self.m_layout["param_row_padding"])
            self.m_option_widgets.append((option, "bool", variable, None))
            return widget

        if option.kind == "multi_choice":
            try:
                groups = option.ResolveGroups(self.m_context)
                tips = option.ResolveTips(self.m_context)
            except ScriptError as error:
                self.m_console.Error("[参数加载失败] %s" % error)
                groups = []
                tips = {}
            widget = MultiChoiceBox(
                self.m_param_frame,
                groups,
                default or [],
                self.m_theme,
                command=self.OnOptionChanged,
                tips=tips,
                option_tip=option.help_text,
                visible_rows=6,
                compact=True,
            )
            widget.grid(row=row, column=1, sticky="w", pady=self.m_layout["param_row_padding"])
            self.m_option_widgets.append((option, "multi_choice", widget, groups))
            return widget

        if option.kind == "choice":
            items = option.ResolveItems(self.m_context)
            labels = [item[0] for item in items]
            mapping = {item[0]: item[1] for item in items}
            label = labels[0] if labels else ""
            matched = False
            for item_label, item_value in items:
                if item_value == default:
                    label = item_label
                    matched = True
                    break
            # 可编辑下拉且当前值不在候选里时, 直接显示原值
            if not matched and option.editable:
                label = "" if default is None else str(default)
            variable = self.m_tk.StringVar(value=label)
            widget = self.m_ttk.Combobox(
                self.m_param_frame,
                textvariable=variable,
                values=labels,
                state="normal" if option.editable else "readonly",
            )
            widget.grid(row=row, column=1, sticky="ew", pady=self.m_layout["param_row_padding"])
            widget.bind("<<ComboboxSelected>>", self.OnOptionChanged)
            self.m_option_widgets.append((option, "choice", variable, mapping))
            return widget

        if option.kind == "list":
            widget = StringListBox(
                self.m_param_frame,
                default or [],
                self.m_theme,
                command=self.OnOptionChanged,
            )
            widget.grid(row=row, column=1, sticky="ew", pady=self.m_layout["param_row_padding"])
            self.m_option_widgets.append((option, "list", widget, None))
            return widget

        if option.kind == "path":
            return self.BuildPathWidget(option, default, row)

        variable = self.m_tk.StringVar(value="" if default is None else str(default))
        widget = self.m_ttk.Entry(
            self.m_param_frame,
            textvariable=variable,
            show="*" if option.secret else "",
        )
        widget.grid(row=row, column=1, sticky="ew", pady=self.m_layout["param_row_padding"])
        widget.bind("<FocusOut>", self.OnOptionChanged)
        widget.bind("<Return>", self.OnOptionChanged)
        self.m_option_widgets.append((option, "value", variable, None))
        return widget

    def BuildPathWidget(self, option, default, row):
        """路径参数: 输入框加浏览按钮, 保存时统一写成相对项目根的路径"""
        holder = self.m_ttk.Frame(self.m_param_frame)
        holder.grid(row=row, column=1, sticky="ew", pady=self.m_layout["param_row_padding"])
        holder.columnconfigure(0, weight=1)

        variable = self.m_tk.StringVar(value="" if default is None else str(default))
        entry = self.m_ttk.Entry(holder, textvariable=variable)
        entry.grid(row=0, column=0, sticky="ew")
        entry.bind("<FocusOut>", self.OnOptionChanged)
        entry.bind("<Return>", self.OnOptionChanged)

        button = self.m_ttk.Button(
            holder,
            text="浏览...",
            width=6,
            command=lambda: self.PickOptionPath(option, variable),
        )
        button.grid(row=0, column=1, padx=(6, 0))

        self.m_option_widgets.append((option, "value", variable, None))
        return holder

    def PickOptionPath(self, option, variable):
        """浏览选择目录或文件, 选完立即写回配置副本"""
        current = variable.get().strip()
        initial = self.ToAbsolutePath(current)
        if option.path_mode == "file":
            initial_dir = os.path.dirname(initial) if initial else ""
            chosen = filedialog.askopenfilename(
                parent=self.m_root,
                initialdir=initial_dir or None,
                title="选择文件",
            )
        else:
            chosen = filedialog.askdirectory(
                parent=self.m_root,
                initialdir=initial or None,
                mustexist=True,
                title="选择目录",
            )
        if not chosen:
            return
        variable.set(self.ToConfigPath(chosen))
        self.OnOptionChanged()

    def ToAbsolutePath(self, path):
        """配置里的相对路径按项目根解析"""
        if not path:
            return ""
        if os.path.isabs(path):
            return path
        return os.path.join(self.m_context.settings.project_root, path)

    def ToConfigPath(self, path):
        """项目内的绝对路径转成相对项目根, 项目外保留绝对路径"""
        root = os.path.abspath(self.m_context.settings.project_root)
        absolute = os.path.abspath(path)
        try:
            relative = os.path.relpath(absolute, root)
        except ValueError:
            return absolute.replace("\\", "/")
        if relative == os.pardir or relative.startswith(os.pardir + os.sep):
            return absolute.replace("\\", "/")
        return relative.replace("\\", "/")

    def CollectOptions(self):
        options = {}
        for option, kind, variable, mapping in self.m_option_widgets:
            if kind == "bool":
                options[option.name] = bool(variable.get())
            elif kind in ("multi_choice", "list"):
                options[option.name] = variable.Values()
            elif kind == "choice_list":
                values = variable.Values()
                options[option.name] = values[0] if values else ""
            elif kind == "choice":
                label = variable.get()
                if label in mapping:
                    options[option.name] = mapping[label]
                elif option.editable:
                    options[option.name] = option.Coerce(label)
                else:
                    raise ScriptError("参数 %s 选择无效: %s" % (option.name, label))
            else:
                options[option.name] = option.Coerce(variable.get())
        return options

    def CaptureCurrentOptions(self, persist=True):
        """把当前表单值放入内存缓存, 并尝试写回配置.

        内存缓存保证切换模块再回来时不会恢复默认;
        配置写回只处理配置支持的选项, 临时开关只在本次运行期间保留.
        """
        module = self.m_current
        if module is None or not self.m_option_widgets or self.m_rebuilding_options:
            return

        raw = {}
        for option, kind, variable, mapping in self.m_option_widgets:
            if kind == "bool":
                raw[option.name] = bool(variable.get())
            elif kind in ("multi_choice", "list"):
                raw[option.name] = variable.Values()
            elif kind == "choice_list":
                values = variable.Values()
                raw[option.name] = values[0] if values else ""
            elif kind == "choice":
                label = variable.get()
                raw[option.name] = mapping.get(label, label)
            else:
                raw[option.name] = variable.get()
        self.m_option_cache[module.ID] = raw

        if not persist:
            return
        try:
            typed = self.CollectOptions()
        except ScriptError:
            # 输入还不合法时只保留在内存缓存, 不写坏配置
            return
        try:
            PersistOptionValues(self.m_context, module, typed, quiet=True)
        except ScriptError as error:
            self.m_console.Warn("[配置回写失败] %s" % error)

    def OnOptionChanged(self, _event=None):
        """控件值变化时立即缓存并写回"""
        self.CaptureCurrentOptions()

    def ScheduleParamFit(self):
        """等布局稳定后按内容高度决定参数区是否占满"""
        if self.m_param_fit_job is not None:
            try:
                self.m_root.after_cancel(self.m_param_fit_job)
            except self.m_tk.TclError:
                pass
        self.m_param_fit_job = self.m_root.after(
            self.m_layout["param_fit_delay"], self.EnsureParamFit
        )

    def EnsureParamFit(self):
        """参数装得下时用自然高度, 装不下时占满剩余空间并滚动

        有服务器列表区时参数区始终让位, 保持自然高度.
        """
        self.m_param_fit_job = None
        scroll = self.m_scroll_frame
        if scroll is None or not scroll.winfo_exists():
            return
        if self.m_list_frame is not None:
            return
        try:
            available = self.m_option_frame.winfo_height()
        except self.m_tk.TclError:
            return
        if available <= 1:
            return

        needed = scroll.body.winfo_reqheight() + 2
        expand = needed > available
        if expand != scroll.m_expand_pack:
            scroll.SetExpand(expand)

    def EnsureListVisible(self):
        """列表被日志区挤到看不清时, 把分隔条往上提一点"""
        self.m_list_settle_job = None
        if self.m_list_frame is None or not self.m_list_frame.winfo_exists():
            return
        try:
            total_height = self.m_split_v.winfo_height()
            sash_x, sash_y = self.m_split_v.sash_coord(0)
            list_height = self.m_list_frame.winfo_height()
        except self.m_tk.TclError:
            return
        # 布局尚未完成时不做调整, 避免把日志区一次压到底
        if total_height <= 1 or list_height <= 1:
            return
        if list_height >= self.m_layout["list_min_height"]:
            return

        log_height = total_height - sash_y - self.m_layout["splitter_width"]
        movable = max(0, log_height - self.m_layout["splitter_min_log"])
        move = min(self.m_layout["list_min_height"] - list_height, movable)
        if move <= 0:
            return
        self.m_split_v.sash_place(0, sash_x, sash_y + move)

    def ScheduleListSettle(self):
        """等布局稳定后再检查列表可见高度"""
        if self.m_list_settle_job is not None:
            try:
                self.m_root.after_cancel(self.m_list_settle_job)
            except self.m_tk.TclError:
                pass
        self.m_list_settle_job = self.m_root.after(
            self.m_layout["list_settle_delay"], self.EnsureListVisible
        )

