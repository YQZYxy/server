#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Windows Tkinter GUI.

入口在 Windows 且检测到可用 GUI 时加载本模块.
GUI 与命令行共用同一套 Module / Option 定义, 新增模块会自动出现在左侧列表.
"""

import subprocess
import sys
import threading
import traceback

from ..core.console import COLOR_BLUE
from ..core.errors import ScriptError
from ..core.menu import Module, PersistOptionValues  # noqa: F401
from ..core.platform_utils import (
    CREATE_NEW_CONSOLE,
    ApplyDarkTitleBar,
    CenterWindow,
    ConsolePythonExecutable,
    EnableDpiAwareness,
    HideOwnConsoleWindow,
    OpenPath,
)
from ..core.theme import ApplyTkTheme, GetTheme, ThemeListbox, ThemeText
from .log_panel import GuiConsole, TeeStream
from .module_menu import ModuleMenuMixin
from .option_form import OptionFormMixin
from .widgets import (
    Checkbox,
    MultiChoiceBox,
    ScrollFrame,
    ShortHelp,
    StringListBox,
    ToolTip,
)

# 嵌入主界面上方的编辑器类型, 与模块的 GUI_EDITOR 声明对应
EDITOR_KINDS = ("deploy_config", "settings")

def ScreenMargin(root, layout):
    """标题栏与任务栏的预留尺寸, 按 DPI 缩放换算"""
    scale = float(root.tk.call("tk", "scaling")) / (96.0 / 72.0)
    return (
        int(layout["screen_margin_width"] * scale),
        int(layout["screen_margin_height"] * scale),
    )

def InitialWindowSize(root, layout):
    """计算初始窗口尺寸与最小尺寸, 屏幕放不下时收窄到可见区域

    返回 (宽, 高, 最小宽, 最小高)
    """
    margin_width, margin_height = ScreenMargin(root, layout)
    max_width = max(
        root.winfo_screenwidth() - margin_width, layout["window_floor_width"]
    )
    max_height = max(
        root.winfo_screenheight() - margin_height, layout["window_floor_height"]
    )
    width = min(layout["window_width"], max_width)
    height = min(layout["window_height"], max_height)
    return (
        width,
        height,
        min(layout["window_min_width"], width),
        min(layout["window_min_height"], height),
    )


def CenterGeometry(root, width, height):
    """把窗口摆到屏幕中央, 返回 geometry 需要的 WxH+X+Y"""
    screen_width = root.winfo_screenwidth()
    screen_height = root.winfo_screenheight()
    left = max(0, (screen_width - width) // 2)
    top = max(0, (screen_height - height) // 2)
    return "%dx%d+%d+%d" % (width, height, left, top)


class ToolWindow(OptionFormMixin, ModuleMenuMixin):
    """主窗口"""

    def __init__(self, root, context, modules):
        import tkinter as tk
        from tkinter import ttk

        self.m_tk = tk
        self.m_ttk = ttk
        self.m_root = root
        self.m_context = context
        self.m_modules = modules
        self.m_current = None
        self.m_option_widgets = []
        self.m_option_cache = {}
        self.m_param_frame = None
        self.m_scroll_frame = None
        self.m_list_frame = None
        self.m_rebuilding_options = False
        self.m_running = False
        self.m_run_failed = False
        self.m_centered = False
        self.m_theme = GetTheme(context.settings)
        self.m_layout = self.m_theme["layout"]
        self.m_embedded_editor = None
        self.m_editor_kind = ""
        self.m_suppress_editor_auto = False
        self.m_list_settle_job = None
        self.m_param_fit_job = None
        self.m_menus = []
        self.m_menu_buttons = []

        root.title("服务器脚本工具")
        width, height, min_width, min_height = InitialWindowSize(root, self.m_layout)
        # 启动时居中显示, 避免出现在屏幕左上角或上次的随机位置
        root.geometry(CenterGeometry(root, width, height))
        root.minsize(min_width, min_height)
        root.resizable(True, True)
        ApplyTkTheme(root, self.m_theme)

        self.BuildMenu()

        main = ttk.Frame(root, padding=8)
        main.pack(fill="both", expand=True)

        # 左侧模块列表与右侧内容之间用分隔条, 可以拖动调整宽度
        self.m_split_h = tk.PanedWindow(
            main, orient="horizontal",
            sashwidth=self.m_layout["splitter_width"], sashrelief="flat",
            sashcursor="sb_h_double_arrow", opaqueresize=True, bd=0,
            background=self.m_theme["border"],
        )
        self.m_split_h.pack(fill="both", expand=True)

        left = ttk.Frame(self.m_split_h, width=200)
        left.pack_propagate(False)
        self.m_split_h.add(
            left, minsize=self.m_layout["splitter_min_left"], stretch="never"
        )
        self.m_left_panel = left

        ttk.Label(
            left, text="模块",
            font=(self.m_theme["font_family"], self.m_theme["font_size"] + 1, "bold"),
        ).pack(anchor="w")
        self.m_listbox = tk.Listbox(
            left, exportselection=False,
            font=(self.m_theme["font_family"], self.m_theme["module_list_font_size"]),
        )
        ThemeListbox(self.m_listbox, self.m_theme)
        self.m_listbox.pack(fill="both", expand=True, pady=(4, 0))
        self.m_listbox.bind("<<ListboxSelect>>", self.OnSelectModule)
        for index, module in enumerate(self.m_modules, start=1):
            self.m_listbox.insert("end", "%2d. %s" % (index, module.TITLE))

        right = ttk.Frame(self.m_split_h)
        self.m_split_h.add(
            right, minsize=self.m_layout["splitter_min_right"], stretch="always"
        )
        self.m_right_panel = right
        right.columnconfigure(0, weight=1)
        right.rowconfigure(2, weight=1)
        self.m_title = ttk.Label(
            right, text="",
            font=(self.m_theme["font_family"], self.m_theme["font_size"] + 2, "bold"),
            foreground=self.m_theme["title_fg"],
        )
        self.m_title.grid(row=0, column=0, sticky="w")

        self.m_desc = ttk.Label(
            right, text="", wraplength=760, justify="left",
            foreground=self.m_theme["muted"],
        )
        self.m_desc.grid(row=1, column=0, sticky="w", pady=(2, 8))

        # 参数区与日志区之间同样用分隔条, 可以拖动调整日志高度
        self.m_split_v = tk.PanedWindow(
            right, orient="vertical",
            sashwidth=self.m_layout["splitter_width"], sashrelief="flat",
            sashcursor="sb_v_double_arrow", opaqueresize=True, bd=0,
            background=self.m_theme["border"],
        )
        self.m_split_v.grid(row=2, column=0, sticky="nsew")

        # 上方参数区/编辑器共用一个容器, 下方始终保留输出日志
        self.m_top_host = ttk.Frame(self.m_split_v)
        self.m_split_v.add(
            self.m_top_host, minsize=self.m_layout["splitter_min_options"], stretch="always"
        )
        self.m_option_frame = ttk.Frame(self.m_top_host, padding=8)
        self.m_option_frame.pack(fill="both", expand=True)
        self.m_editor_frame = ttk.Frame(self.m_top_host)

        log_frame = ttk.LabelFrame(self.m_split_v, text="输出日志", padding=4)
        self.m_split_v.add(
            log_frame, minsize=self.m_layout["splitter_min_log"], stretch="never"
        )
        self.m_log_frame = log_frame

        self.m_log = self.CreateLogText(log_frame)
        self.m_log.tag_configure("error", foreground=self.m_theme["error"])
        self.m_log.tag_configure("warn", foreground=self.m_theme["warning"])
        self.m_log.tag_configure("ok", foreground=self.m_theme["success"])
        self.m_log.tag_configure("info", foreground=self.m_theme["info"])

        bottom = ttk.Frame(right)
        bottom.grid(row=3, column=0, sticky="ew", pady=(8, 0))
        self.m_run_button = ttk.Button(bottom, text="运行", command=self.RunCurrent)
        self.m_run_button.pack(side="right")
        self.m_clear_button = ttk.Button(bottom, text="清空日志", command=self.ClearLog)
        self.m_clear_button.pack(side="right", padx=(0, 8))
        self.m_status = ttk.Label(bottom, text="就绪", foreground=self.m_theme["muted"])
        self.m_status.pack(side="left")

        self.m_console = GuiConsole(root, self.m_log)
        self.m_context.m_console = self.m_console

        root.protocol("WM_DELETE_WINDOW", self.OnClose)
        root.bind("<Configure>", self.OnWindowConfigure, add="+")
        root.bind("<Map>", self.OnWindowMapped, add="+")
        self.ApplyLayout()
        self.ApplyWindowTheme()
        self.m_listbox.selection_set(0)
        self.OnSelectModule(None)
        self.PollConsole()

    def CreateLogText(self, parent, height=6):
        """带 ttk 滚动条的文本区.

        Windows 下经典 tk.Scrollbar 由系统绘制, 深色主题会露出浅色滚动条,
        所以日志和配置编辑统一使用 ttk 滚动条.
        """
        text = self.m_tk.Text(
            parent, height=height, state="disabled",
            font=(self.m_theme["log_font_family"], self.m_theme["log_font_size"]),
        )
        vbar = self.m_ttk.Scrollbar(parent, orient="vertical", command=text.yview)
        text.configure(yscrollcommand=vbar.set)
        ThemeText(text, self.m_theme)
        text.pack(side="left", fill="both", expand=True)
        vbar.pack(side="right", fill="y")
        return text

    def ApplyWindowTheme(self):
        """系统标题栏跟随主题, 只在 Windows 生效"""
        ApplyDarkTitleBar(self.m_root, bool(self.m_theme.get("dark")))

    def TopPaneMinSize(self):
        """上方区域的最小高度: 编辑器比参数区高, 避免拖拽时裁掉操作条"""
        if self.m_embedded_editor is not None:
            return self.m_layout["splitter_min_editor"]
        return self.m_layout["splitter_min_options"]

    def ApplyLayout(self):
        """把配置里的分隔条宽度与各区域最小尺寸同步到当前窗口"""
        splitter_width = self.m_layout["splitter_width"]
        self.m_split_h.configure(sashwidth=splitter_width)
        self.m_split_v.configure(sashwidth=splitter_width)
        self.m_split_h.paneconfigure(
            self.m_left_panel, minsize=self.m_layout["splitter_min_left"]
        )
        self.m_split_h.paneconfigure(
            self.m_right_panel, minsize=self.m_layout["splitter_min_right"]
        )
        self.m_split_v.paneconfigure(
            self.m_top_host, minsize=self.TopPaneMinSize()
        )
        self.m_split_v.paneconfigure(
            self.m_log_frame, minsize=self.m_layout["splitter_min_log"]
        )

    def OnWindowMapped(self, event):
        """窗口显示后再应用一次, 避免标题栏属性丢在未映射的窗口上"""
        if event.widget is not self.m_root:
            return
        self.ApplyWindowTheme()
        # 首次映射时的标题栏刷新会把窗口退回原位置, 这里补一次居中
        if not self.m_centered:
            self.m_centered = True
            self.m_root.update_idletasks()
            CenterWindow(self.m_root)

    def ClearLog(self):
        """清空输出日志区"""
        self.m_log.configure(state="normal")
        self.m_log.delete("1.0", "end")
        self.m_log.configure(state="disabled")

    def SwitchTheme(self, theme_name):
        """切换主题并写回配置"""
        if theme_name == self.m_theme["name"]:
            return
        try:
            self.m_context.settings.SetValue("ui.theme", theme_name)
            self.m_context.settings.Save()
        except ScriptError as error:
            self.m_console.Error("[错误] 切换主题失败: %s" % error)
            self.m_theme_var.set(self.m_theme["name"])
            return
        self.RefreshTheme()
        self.m_console.Success("主题已切换: %s" % theme_name)

    def RefreshTheme(self):
        """配置里的 ui.* 变化后重新应用主题与布局"""
        self.m_theme = GetTheme(self.m_context.settings)
        self.m_layout = self.m_theme["layout"]
        if hasattr(self, "m_theme_var"):
            self.m_theme_var.set(self.m_theme["name"])
        ApplyTkTheme(self.m_root, self.m_theme)
        ThemeListbox(self.m_listbox, self.m_theme)
        ThemeText(self.m_log, self.m_theme)
        for split in (self.m_split_h, self.m_split_v):
            split.configure(background=self.m_theme["border"])
        self.m_listbox.configure(
            font=(self.m_theme["font_family"], self.m_theme["module_list_font_size"])
        )
        self.m_log.configure(
            font=(self.m_theme["log_font_family"], self.m_theme["log_font_size"])
        )
        self.m_log.tag_configure("error", foreground=self.m_theme["error"])
        self.m_log.tag_configure("warn", foreground=self.m_theme["warning"])
        self.m_log.tag_configure("ok", foreground=self.m_theme["success"])
        self.m_log.tag_configure("info", foreground=self.m_theme["info"])
        self.m_title.configure(foreground=self.m_theme["title_fg"])
        self.m_desc.configure(foreground=self.m_theme["muted"])
        self.m_status.configure(foreground=self.m_theme["muted"])
        self.RefreshMenuTheme()
        self.ApplyLayout()
        self.ApplyWindowTheme()
        if self.m_current is not None:
            self.ShowModule(self.m_current)

    def ShowModule(self, module):
        self.m_current = module
        self.m_title.configure(text="%s  (%s)" % (module.TITLE, module.ID))
        self.m_desc.configure(text=module.DESCRIPTION)
        # 编辑器占用上方区域, 切到其他模块时先静默收起
        editor_kind = str(getattr(module, "GUI_EDITOR", "") or "")
        if self.m_embedded_editor is not None and editor_kind != self.m_editor_kind:
            self.TeardownEmbeddedEditor()
        self.m_rebuilding_options = True
        try:
            for child in self.m_option_frame.winfo_children():
                child.destroy()
            self.m_option_widgets = []
            self.m_param_frame = None
            self.m_scroll_frame = None
            self.m_list_frame = None

            # 图形编辑器类模块的操作都在独立窗口里
            if getattr(module, "GUI_EDITOR", "") or not module.OPTIONS:
                if getattr(module, "GUI_EDITOR", ""):
                    # 选中模块即展开编辑器
                    if not self.m_suppress_editor_auto:
                        self.OpenEditor(editor_kind, module)
                        return
                    hint = "点击“运行”打开编辑器"
                else:
                    hint = "该模块没有参数"
                self.m_ttk.Label(self.m_option_frame, text=hint).pack(anchor="w")
                return

            cached = self.m_option_cache.get(module.ID, {})
            row_options = []
            list_options = []
            for option in module.OPTIONS:
                if self.OptionUsesListArea(option):
                    list_options.append(option)
                else:
                    row_options.append(option)

            # 固定参数固定在最上面, 服务器列表独占下方空间
            # 没有列表区时参数区自己占满高度
            has_list_area = bool(list_options)
            self.m_scroll_frame = ScrollFrame(
                self.m_option_frame, self.m_theme, expand=not has_list_area
            )
            if has_list_area:
                self.m_scroll_frame.pack(fill="x", anchor="nw")
            else:
                self.m_scroll_frame.pack(fill="both", expand=True, anchor="nw")
            self.m_param_frame = self.m_ttk.Frame(self.m_scroll_frame.body)
            self.m_param_frame.pack(fill="x", anchor="nw")
            self.m_param_frame.columnconfigure(1, weight=1)
            for row, option in enumerate(row_options):
                self.BuildParamRow(option, cached, row)
            self.m_scroll_frame.BindWheelTree()

            if list_options:
                self.m_list_frame = self.m_ttk.Frame(self.m_option_frame)
                self.m_list_frame.pack(fill="both", expand=True, anchor="nw", pady=(4, 0))
                self.m_list_frame.columnconfigure(0, weight=1)
                for index, option in enumerate(list_options):
                    self.BuildListSection(option, cached, index)
                self.ScheduleListSettle()
            self.ScheduleParamFit()
        finally:
            self.m_rebuilding_options = False

    def OnWindowConfigure(self, event):
        """窗口尺寸变化后重新确认列表可见高度与参数区高度"""
        if event.widget is not self.m_root:
            return
        self.ScheduleListSettle()
        self.ScheduleParamFit()

    def RunCurrent(self):
        if self.m_running:
            return
        module = self.m_current
        if module is None:
            return

        # 特殊编辑器模块在 GUI 下直接打开嵌入编辑器
        editor = str(getattr(module, "GUI_EDITOR", "") or "")
        if editor:
            self.OpenEditor(editor, module)
            return

        try:
            options = self.CollectOptions()
        except ScriptError as error:
            self.m_console.Error("[参数错误] %s" % error)
            return

        # GUI 不能前台跟随, 明确关闭并写回, 避免下次反复提示
        if module.ID in ("start", "start_all", "restart") and options.get("foreground"):
            self.m_console.Warn("GUI 模式不支持前台跟随, foreground 已关闭并写回配置")
            options["foreground"] = False

        # 运行值同时作为下次打开该模块时的表单值
        self.m_option_cache[module.ID] = dict(options)

        self.m_console.Step("执行模块: %s (%s)" % (module.TITLE, module.ID))
        try:
            PersistOptionValues(self.m_context, module, options)
        except ScriptError as error:
            self.m_console.Error("[配置写回失败] %s" % error)
            return

        self.m_running = True
        self.m_run_failed = False
        self.m_run_button.configure(state="disabled")
        self.m_status.configure(text="运行中: %s" % module.TITLE)
        self.m_console.Line()
        self.m_console.Line("=" * 64, COLOR_BLUE)

        thread = threading.Thread(target=self.RunModuleThread, args=(module, options), daemon=True)
        thread.start()

    def RunModuleThread(self, module, options):
        old_stdout = sys.stdout
        old_stderr = sys.stderr
        sys.stdout = TeeStream(self.m_console)
        sys.stderr = TeeStream(self.m_console)
        try:
            result = module.Run(self.m_context, options)
            if isinstance(result, int) and result != 0:
                # 模块自己报了失败原因, 这里补一条结论并让状态栏停在失败
                self.m_run_failed = True
                self.m_console.Error("[失败] %s (返回码: %d)" % (module.TITLE, result))
        except SystemExit as error:
            code = error.code if isinstance(error.code, int) else 1
            if code:
                self.m_run_failed = True
                self.m_console.Error("[退出] 模块返回码: %d" % code)
        except ScriptError as error:
            self.m_run_failed = True
            self.m_console.Error("[错误] %s" % error)
        except BaseException:  # noqa: BLE001
            self.m_run_failed = True
            self.m_console.Error("[错误] 模块执行异常:")
            self.m_console.Line(traceback.format_exc())
        finally:
            sys.stdout = old_stdout
            sys.stderr = old_stderr
            try:
                self.m_root.after(0, self.OnRunFinished)
            except Exception:
                # 窗口已经关闭时不再更新界面
                pass

    def OnRunFinished(self):
        self.m_running = False
        try:
            self.m_run_button.configure(state="normal")
            if self.m_run_failed:
                self.m_status.configure(text="失败: %s" % self.m_current.TITLE)
            else:
                self.m_status.configure(text="就绪")
        except Exception:  # noqa: BLE001
            pass

    def PollConsole(self):
        try:
            self.m_console.Drain()
        except Exception:  # noqa: BLE001
            pass
        self.m_root.after(80, self.PollConsole)

    def OpenConfigEditor(self):
        """菜单入口: 在右侧嵌入脚本配置编辑器"""
        self.m_title.configure(text="编辑配置  (settings)")
        self.m_desc.configure(text="直接编辑脚本配置副本, 保存后立即重新加载")
        self.OpenEmbeddedEditor("settings")

    def OpenConfigFile(self):
        try:
            OpenPath(self.m_context.settings.config_file)
        except ScriptError as error:
            self.m_console.Error("[错误] %s" % error)

    def OpenEditor(self, kind, module=None):
        """按模块声明的 GUI_EDITOR 打开对应编辑器"""
        if kind in EDITOR_KINDS:
            self.OpenEmbeddedEditor(kind)
            return
        self.m_console.Error("[界面] 未知的编辑器类型: %s" % kind)

    def OpenEmbeddedEditor(self, kind):
        """在主界面上方嵌入编辑器, 同类型已打开时只聚焦"""
        if self.m_embedded_editor is not None:
            if self.m_editor_kind == kind:
                self.m_embedded_editor.Focus()
                return
            # 换成另一种编辑器, 先静默收起旧的
            self.TeardownEmbeddedEditor()

        for child in self.m_editor_frame.winfo_children():
            child.destroy()
        # 只替换上方参数区, 输出日志保持可见
        self.m_option_frame.pack_forget()
        self.m_editor_frame.pack(fill="both", expand=True)
        self.m_root.after_idle(self.ExpandEditorPane)
        self.m_editor_kind = kind
        self.m_run_button.configure(state="disabled")
        # 编辑器比参数区高, 抬高上方最小高度避免拖拽时裁掉操作条
        self.m_split_v.paneconfigure(
            self.m_top_host, minsize=self.m_layout["splitter_min_editor"]
        )
        try:
            if kind == "deploy_config":
                from .deploy_config_editor import OpenDeployConfigEditor

                self.m_embedded_editor = OpenDeployConfigEditor(
                    self.m_editor_frame,
                    self.m_context,
                    self.m_theme,
                    self.m_console,
                    on_saved=self.OnEmbeddedEditorSaved,
                    on_closed=self.OnEmbeddedEditorClosed,
                    embedded=True,
                )
            else:
                from .settings_editor import OpenSettingsEditor

                self.m_embedded_editor = OpenSettingsEditor(
                    self.m_editor_frame,
                    self.m_context,
                    self.m_theme,
                    self.m_console,
                    on_saved=self.OnEmbeddedEditorSaved,
                    on_closed=self.OnEmbeddedEditorClosed,
                    embedded=True,
                )
        except ScriptError as error:
            self.m_console.Error("[界面] 编辑器打开失败: %s" % error)
            self.OnEmbeddedEditorClosed(None)
        except Exception:  # noqa: BLE001
            self.m_console.Error("[界面] 编辑器打开失败:")
            self.m_console.Line(traceback.format_exc())
            self.OnEmbeddedEditorClosed(None)

    def OnEmbeddedEditorSaved(self, _editor):
        """编辑器保存后配置整体变化, 清掉表单缓存并按新配置刷新"""
        self.m_option_cache.clear()
        self.RefreshTheme()

    def RestoreOptionsPane(self):
        """收起编辑器后把上方区域交还参数区"""
        for child in self.m_editor_frame.winfo_children():
            child.destroy()
        self.m_editor_frame.pack_forget()
        self.m_option_frame.pack(fill="both", expand=True)
        self.m_split_v.paneconfigure(
            self.m_top_host, minsize=self.m_layout["splitter_min_options"]
        )
        self.m_run_button.configure(state="normal")

    def OnEmbeddedEditorClosed(self, editor):
        if editor is not None and self.m_embedded_editor is not editor:
            return
        self.m_embedded_editor = None
        self.m_editor_kind = ""
        self.RestoreOptionsPane()
        if self.m_current is not None:
            # 主动关闭后保持收起状态, 重新选择模块或点“运行”才再展开
            self.m_suppress_editor_auto = True
            try:
                self.ShowModule(self.m_current)
            finally:
                self.m_suppress_editor_auto = False

    def TeardownEmbeddedEditor(self):
        """静默收起嵌入式编辑器, 恢复上方参数区 (不触发关闭回调)"""
        editor = self.m_embedded_editor
        self.m_embedded_editor = None
        self.m_editor_kind = ""
        if editor is not None:
            editor.Detach()
        self.RestoreOptionsPane()

    def ExpandEditorPane(self):
        """打开编辑器时把上方参数区拉高, 给编辑器留出空间"""
        try:
            self.m_split_v.update_idletasks()
            height = self.m_split_v.winfo_height()
            if height > 0:
                self.m_split_v.sash_place(0, 0, int(height * 0.7))
        except Exception:  # noqa: BLE001
            pass

    def ReloadConfig(self):
        try:
            self.m_context.settings.Reload()
        except ScriptError as error:
            self.m_console.Error("[错误] %s" % error)
            return
        self.m_console.Success("配置已重新加载")
        # 外部配置优先, 清掉内存里的临时表单值
        self.m_option_cache.clear()
        self.RefreshTheme()

    def OpenCli(self):
        command = [ConsolePythonExecutable(), self.m_context.entry_script, "--cli"]
        try:
            subprocess.Popen(
                command,
                cwd=self.m_context.project_root,
                creationflags=CREATE_NEW_CONSOLE,
            )
        except OSError as error:
            self.m_console.Error("[错误] 打开命令行模式失败: %s" % error)

    def OnClose(self):
        # 关闭前保存当前表单里的有效参数
        self.CaptureCurrentOptions()
        if self.m_running:
            from tkinter import messagebox

            if not messagebox.askyesno("退出", "模块仍在运行, 确定退出吗?", parent=self.m_root):
                return
        self.m_root.destroy()

def LaunchGui(context, modules):
    """启动 GUI 主循环"""
    import tkinter as tk
    from tkinter import messagebox

    EnableDpiAwareness()
    # 双击启动时先藏掉脚本自带的控制台, 只留 GUI 窗口
    HideOwnConsoleWindow()
    root = tk.Tk()
    root.withdraw()
    window = None
    try:
        window = ToolWindow(root, context, modules)
    except BaseException as error:
        try:
            messagebox.showerror("服务器脚本工具启动失败", str(error), parent=root)
        except Exception:
            pass
        root.destroy()
        raise
    root.deiconify()
    root.update_idletasks()
    # 窗口映射后系统标题栏才稳定, 这里再应用一次深色标题栏
    if window is not None:
        window.ApplyWindowTheme()
    # 刷新标题栏会让窗口退回原位置, 所以精确居中放在最后做
    root.update_idletasks()
    CenterWindow(root)
    root.mainloop()
    return 0
