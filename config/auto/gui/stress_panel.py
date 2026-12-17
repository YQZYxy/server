#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""压测面板.

界面结构 (主窗口右侧):
    顶部  服务器与运行参数
    左侧  场景列表(从 stress/scenarios.py 的注册表生成)
    右侧  实时指标 + 延迟分位
    中部  在线数 / 发送 QPS 曲线
    底部  控制按钮 + 日志

压测业务在 stress 包里, 面板只负责交互与展示.
"""

import os
import time
import tkinter as tk
from collections import deque
from tkinter import ttk

from ..core.errors import ConfigError
from ..core.file_utils import LoadJson, WriteJson
from ..core.platform_utils import FormatSize, RaiseNoFileLimit
from ..core.theme import HeaderFont, LogFont, ThemeCanvas
from ..stress.paths import StressStartupError, load_config
from ..stress.protocol import load_codec
from ..stress.runner import GroupSpec, Runner, RunSpec
from ..stress.scenarios import all_scenarios
from ..stress.sysmon import ProcessMonitor
from .panel import ModulePanel
from .splitter import CreateSplitStateStore, DraggableSplit
from .widgets import Checkbox, ScrolledText, ScrollFrame

# 指标刷新间隔(毫秒); 曲线和日志各占一半频率, 避免每帧都做重活
REFRESH_MS = 500
# 曲线保留点数
MAX_CHART_POINTS = 1800
# 单次刷新最多插入的日志行数
MAX_LOG_LINES_PER_REFRESH = 300
# 日志框保留的最大行数, 超过后丢弃最旧的
MAX_LOG_WIDGET_LINES = 3000
# 历史目标保留条数
MAX_TARGET_HISTORY = 20
# 分栏位置在 ui_state.json 中的状态键
STRESS_MIDDLE_STATE_KEY = "stress.middle"
STRESS_VERTICAL_STATE_KEY = "stress.vertical"
# 场景区与指标区默认分栏比例
STRESS_MIDDLE_DEFAULT_RATIO = 0.6
# 场景区最小宽度
STRESS_SCENARIO_MIN_WIDTH = 260
# 指标区最小宽度
STRESS_METRIC_MIN_WIDTH = 180
# 纵向分栏默认比例: 顶部区域结束位置与曲线区结束位置
STRESS_VERTICAL_DEFAULT_RATIOS = (0.45, 0.72)
# 顶部区域最小高度
STRESS_TOP_MIN_HEIGHT = 140
# 曲线区最小高度
STRESS_CHART_MIN_HEIGHT = 60
# 底部日志区最小高度
STRESS_BOTTOM_MIN_HEIGHT = 80
# 曲线画布默认高度
CHART_DEFAULT_HEIGHT = 180


def ParseParams(text):
    """把 "battle_type=1,slot=0" 解析成 dict, 值自动转数字"""
    params = {}
    if not text or not text.strip():
        return params
    for item in text.split(","):
        item = item.strip()
        if not item or "=" not in item:
            continue
        key, _, raw_value = item.partition("=")
        key = key.strip()
        raw_value = raw_value.strip()
        if not key:
            continue
        params[key] = _ToNumber(raw_value)
    return params


def _ToNumber(text):
    try:
        return int(text)
    except ValueError:
        pass
    try:
        return float(text)
    except ValueError:
        return text


class ScenarioRow(object):
    """场景列表里的一行"""

    def __init__(self, parent, row, scenario_cls, column_widths, theme):
        self.m_scenario_cls = scenario_cls
        enabled_by_default = scenario_cls.name in ("idle", "lineup")
        self.m_enabled_var = tk.BooleanVar(value=enabled_by_default)
        self.m_count_var = tk.StringVar(value="20" if enabled_by_default else "0")
        self.m_interval_var = tk.StringVar(value=str(scenario_cls.default_interval))
        self.m_params_var = tk.StringVar(
            value=self._FormatParams(scenario_cls.default_params)
        )

        self.m_check = Checkbox(parent, self.m_enabled_var, theme)
        self.m_check.grid(row=row, column=0, sticky="w", padx=(6, 2), pady=2)

        ttk.Label(parent, text=scenario_cls.name).grid(
            row=row, column=1, sticky="w", padx=2
        )
        ttk.Label(parent, text=scenario_cls.description).grid(
            row=row, column=2, sticky="w", padx=2
        )

        self.m_count_spin = ttk.Spinbox(
            parent, from_=0, to=10000, increment=10,
            width=column_widths["count"], textvariable=self.m_count_var,
        )
        self.m_count_spin.grid(row=row, column=3, sticky="we", padx=2)

        self.m_interval_entry = ttk.Entry(
            parent, width=column_widths["interval"], textvariable=self.m_interval_var
        )
        self.m_interval_entry.grid(row=row, column=4, sticky="we", padx=2)

        self.m_params_entry = ttk.Entry(
            parent, width=column_widths["params"], textvariable=self.m_params_var
        )
        self.m_params_entry.grid(row=row, column=5, sticky="we", padx=(2, 6))

    @staticmethod
    def _FormatParams(params):
        return ",".join("%s=%s" % (key, value) for key, value in params.items())

    def SetTheme(self, theme):
        self.m_check.SetTheme(theme)

    def ToGroupSpec(self):
        """转换成 GroupSpec, 未启用或人数为 0 返回 None"""
        if not self.m_enabled_var.get():
            return None
        try:
            count = int(self.m_count_var.get() or 0)
        except ValueError:
            count = 0
        if count <= 0:
            return None
        try:
            interval = float(self.m_interval_var.get() or 0)
        except ValueError:
            interval = self.m_scenario_cls.default_interval
        return GroupSpec(
            scenario=self.m_scenario_cls.name,
            bot_count=count,
            interval=max(0.0, interval),
            params=ParseParams(self.m_params_var.get()),
        )


class StressPanel(ModulePanel):
    """压测面板"""

    def __init__(self, parent, context, theme, console):
        super().__init__(parent, context, theme, console)
        self.m_config = None
        self.m_codec = None
        self.m_runner = None
        self.m_monitor = ProcessMonitor()
        self.m_rows = []
        self.m_checks = []
        self.m_header_labels = []
        self.m_metric_labels = []
        self.m_startup_error = ""
        self.m_saved_state = {"host": "127.0.0.1", "port": "3723", "targets": []}
        self.m_targets = []
        self.m_log_cursor = 0
        self.m_last_counters = {}
        self.m_last_sample_time = 0.0
        self.m_history = deque(maxlen=MAX_CHART_POINTS)
        self.m_tick = 0
        self.m_split_store = CreateSplitStateStore(self.m_context.settings)
        self.m_split_v = None
        self.m_split_middle = None
        self.m_log_panel = None
        # 界面是否处于"运行中", 不用读控件状态判断(ttk 的 ["state"] 返回 Tcl_Obj,
        # 和 "normal" 比较恒为 False, 会导致按钮永远恢复不了)
        self.m_ui_running = False
        self.m_refresh_job = None
        self.Build()

    # ---------------- 构建 ----------------

    def Build(self):
        """构建面板, 配置或协议不可用时显示错误页"""
        self.m_frame.pack(fill="both", expand=True)
        try:
            self.m_config = load_config(self.m_context.settings)
            self.m_codec = load_codec(self.m_config["proto_dir"])
        except StressStartupError as error:
            self.ShowStartupError(str(error))
            return
        self.m_runner = Runner(self.m_codec)
        self.m_saved_state = self.LoadState()
        self.BuildUi()
        self.m_monitor.start()

    def Rebuild(self):
        """按当前主题或配置重建面板, 保持原有显示状态"""
        was_visible = bool(self.m_frame.winfo_manager())
        self.DestroyContent()
        self.Build()
        if not was_visible:
            self.m_frame.pack_forget()

    def DestroyContent(self):
        """清空面板控件与控件引用"""
        for child in self.m_frame.winfo_children():
            child.destroy()
        self.m_rows = []
        self.m_checks = []
        self.m_header_labels = []
        self.m_metric_labels = []
        self.m_config = None
        self.m_codec = None
        self.m_runner = None
        self.m_startup_error = ""
        self.m_split_v = None
        self.m_split_middle = None
        self.m_log_panel = None

    def ShowStartupError(self, message):
        """配置/协议不可用时的错误页"""
        self.m_startup_error = message
        self.ShowErrorPage(
            "压测面板无法启动", message,
            "修复配置后使用“配置 → 重新加载配置”刷新",
        )

    def BuildUi(self):
        """构建服务器参数, 场景, 指标, 曲线与日志"""
        outer = ttk.Frame(self.m_frame, padding=8)
        outer.pack(fill="both", expand=True)
        outer.rowconfigure(0, weight=1)
        outer.columnconfigure(0, weight=1)

        splitter = DraggableSplit(
            outer, orient="vertical", theme=self.m_theme,
            layout=self.m_theme["layout"], state_store=self.m_split_store,
            state_key=STRESS_VERTICAL_STATE_KEY,
        )
        splitter.grid(row=0, column=0, sticky="nsew")
        self.m_split_v = splitter

        top = ttk.Frame(splitter)
        top.rowconfigure(1, weight=1)
        top.columnconfigure(0, weight=1)
        self.BuildServerFrame(top, row=0)
        self.BuildMiddle(top, row=1)
        splitter.AddPane(
            top, minsize=STRESS_TOP_MIN_HEIGHT, stretch=True
        )

        chart = self.BuildChart(splitter)
        splitter.AddPane(
            chart, minsize=STRESS_CHART_MIN_HEIGHT, stretch=False
        )

        bottom = self.BuildBottom(splitter)
        splitter.AddPane(
            bottom, minsize=STRESS_BOTTOM_MIN_HEIGHT, stretch=True
        )
        splitter.SetDefaultRatios(STRESS_VERTICAL_DEFAULT_RATIOS)

    def BuildServerFrame(self, parent, row):
        frame = ttk.LabelFrame(parent, text="服务器与运行参数", padding=8)
        frame.grid(row=row, column=0, sticky="we")

        self.m_host_var = tk.StringVar(value=self.m_saved_state["host"])
        self.m_port_var = tk.StringVar(value=self.m_saved_state["port"])
        self.m_path_var = tk.StringVar(value="/ws")
        self.m_prefix_var = tk.StringVar(value="bot")
        self.m_tag_var = tk.StringVar(value="r1")
        self.m_duration_var = tk.StringVar(value="60")
        self.m_ramp_var = tk.StringVar(value="10")
        self.m_heartbeat_var = tk.StringVar(value="5")
        self.m_login_timeout_var = tk.StringVar(value="10")
        self.m_unique_var = tk.BooleanVar(value=True)

        fields = [
            ("路径", self.m_path_var, 8),
            ("账号前缀", self.m_prefix_var, 10),
            ("本轮标记", self.m_tag_var, 10),
            ("时长(s)", self.m_duration_var, 8),
            ("渐变(s)", self.m_ramp_var, 8),
            ("心跳(s)", self.m_heartbeat_var, 8),
            ("登录超时(s)", self.m_login_timeout_var, 8),
        ]

        # 地址/端口用可编辑下拉框, 候选是历史记录
        ttk.Label(frame, text="地址").grid(row=1, column=1, sticky="e", padx=(8, 2), pady=2)
        self.m_host_combo = ttk.Combobox(frame, textvariable=self.m_host_var, width=16)
        self.m_host_combo.grid(row=1, column=2, sticky="w", pady=2)
        self.m_host_combo.bind("<<ComboboxSelected>>", self.OnHostSelected)

        ttk.Label(frame, text="端口").grid(row=1, column=3, sticky="e", padx=(8, 2), pady=2)
        self.m_port_combo = ttk.Combobox(frame, textvariable=self.m_port_var, width=8)
        self.m_port_combo.grid(row=1, column=4, sticky="w", pady=2)

        ttk.Button(
            frame, text="删除历史", width=7, command=self.OnDeleteTarget
        ).grid(row=1, column=5, sticky="w", padx=(4, 0))

        column = 6
        for label, variable, width in fields:
            ttk.Label(frame, text=label).grid(
                row=1, column=column, sticky="e", padx=(8, 2), pady=2
            )
            ttk.Entry(frame, textvariable=variable, width=width).grid(
                row=1, column=column + 1, sticky="w", pady=2
            )
            column += 2

        self.m_targets = list(self.m_saved_state["targets"])
        self.RefreshTargetChoices()

        # 点击文字切换
        unique_box = ttk.Frame(frame)
        unique_box.grid(row=2, column=1, columnspan=6, sticky="w", pady=(4, 0))
        self.m_unique_check = Checkbox(unique_box, self.m_unique_var, self.m_theme)
        self.m_unique_check.pack(side="left")
        self.m_checks.append(self.m_unique_check)
        unique_label = ttk.Label(
            unique_box, text="账号名带时间戳(避免与上一轮角色冲突)"
        )
        unique_label.pack(side="left", padx=(4, 0))
        unique_label.configure(cursor="hand2")
        unique_label.bind("<Button-1>", self.ToggleUnique)

    def ToggleUnique(self, _event=None):
        self.m_unique_check.Toggle()

    def BuildMiddle(self, parent, row):
        splitter = DraggableSplit(
            parent, orient="horizontal", theme=self.m_theme,
            layout=self.m_theme["layout"], state_store=self.m_split_store,
            state_key=STRESS_MIDDLE_STATE_KEY,
        )
        splitter.grid(row=row, column=0, sticky="nsew", pady=(8, 0))
        self.m_split_middle = splitter

        scenario_frame = self.BuildScenarioFrame(splitter)
        metric_frame = self.BuildMetricFrame(splitter)
        splitter.AddPane(
            scenario_frame, minsize=STRESS_SCENARIO_MIN_WIDTH, stretch=True
        )
        splitter.AddPane(
            metric_frame, minsize=STRESS_METRIC_MIN_WIDTH, stretch=True
        )
        splitter.SetDefaultRatios((STRESS_MIDDLE_DEFAULT_RATIO,))

    def BuildScenarioFrame(self, container):
        scenario_frame = ttk.LabelFrame(container, text="场景(勾选并填人数)", padding=6)
        scenario_frame.rowconfigure(0, weight=1)
        scenario_frame.columnconfigure(0, weight=1)

        # 场景较多时高度会超出, 放进可滚动容器
        scenario_scroll = ScrollFrame(scenario_frame, self.m_theme, expand=True)
        scenario_scroll.grid(row=0, column=0, sticky="nsew")
        body = scenario_scroll.body
        body.columnconfigure(2, weight=1)

        headers = ["启用", "场景", "说明", "人数", "间隔(s)", "参数(k=v,...)"]
        widths = {"count": 7, "interval": 8, "params": 34}
        # 表头字号与 GUI 表格保持一致: 比正文小两号加粗
        header_font = HeaderFont(self.m_theme)
        for index, title in enumerate(headers):
            label = ttk.Label(body, text=title, font=header_font)
            label.grid(row=0, column=index, sticky="w", padx=4, pady=(0, 4))
            self.m_header_labels.append(label)

        for index, scenario_cls in enumerate(all_scenarios(), start=1):
            item = ScenarioRow(body, index, scenario_cls, widths, self.m_theme)
            self.m_rows.append(item)
            self.m_checks.append(item.m_check)

        self.m_hint_label = ttk.Label(
            body,
            text="新增场景: 在 stress/scenarios.py 用 @register_scenario 注册即可自动出现",
            foreground=self.m_theme["muted"],
        )
        self.m_hint_label.grid(
            row=len(self.m_rows) + 2, column=0, columnspan=6,
            sticky="w", pady=(8, 0),
        )
        # 场景行创建完再绑定滚轮, 鼠标停在任意一行都能滚动
        scenario_scroll.BindWheelTree()
        return scenario_frame

    def BuildMetricFrame(self, container):
        metric_frame = ttk.LabelFrame(container, text="实时指标", padding=6)
        metric_frame.rowconfigure(0, weight=1)
        metric_frame.columnconfigure(0, weight=1)

        # 指标项较多, 窗口较矮时同样放进可滚动容器
        metric_scroll = ScrollFrame(metric_frame, self.m_theme, expand=True)
        metric_scroll.grid(row=0, column=0, sticky="nsew")
        metric_body = metric_scroll.body
        metric_body.columnconfigure(1, weight=1)

        self.m_metric_vars = {}
        metric_font = LogFont(self.m_theme)
        metric_rows = [
            ("online", "在线 / 目标"),
            ("login", "登录 成功 / 失败"),
            ("connect", "连接 成功 / 失败"),
            ("qps", "QPS 发送 / 接收"),
            ("total", "消息 发送 / 接收"),
            ("traffic", "流量 发送 / 接收"),
            ("connect_ms", "连接耗时 p50 / p99"),
            ("login_ms", "登录耗时 p50 / p99"),
            ("rtt", "RTT p50 / p99"),
            ("error", "超时 / 场景错误"),
            ("server", "服务端 CPU / 内存"),
        ]
        for index, (key, title) in enumerate(metric_rows):
            ttk.Label(metric_body, text=title).grid(
                row=index, column=0, sticky="w", pady=2
            )
            variable = tk.StringVar(value="-")
            self.m_metric_vars[key] = variable
            value_label = ttk.Label(
                metric_body, textvariable=variable, font=metric_font
            )
            value_label.grid(row=index, column=1, sticky="w", padx=(8, 0))
            self.m_metric_labels.append(value_label)

        self.m_status_var = tk.StringVar(value="就绪")
        self.m_status_label = ttk.Label(
            metric_body, textvariable=self.m_status_var,
            foreground=self.m_theme["info"],
        )
        self.m_status_label.grid(
            row=len(metric_rows) + 1, column=0, columnspan=2,
            sticky="w", pady=(8, 0),
        )
        metric_scroll.BindWheelTree()
        return metric_frame

    def BuildChart(self, parent):
        frame = ttk.LabelFrame(parent, text="曲线(在线数 / 发送 QPS)", padding=4)
        self.m_canvas = ThemeCanvas(
            tk.Canvas(frame, height=CHART_DEFAULT_HEIGHT), self.m_theme
        )
        self.m_canvas.pack(fill="both", expand=True)
        return frame

    def BuildBottom(self, parent):
        frame = ttk.Frame(parent)
        frame.rowconfigure(1, weight=1)
        frame.columnconfigure(0, weight=1)

        buttons = ttk.Frame(frame)
        buttons.grid(row=0, column=0, sticky="we", pady=(0, 6))

        self.m_start_button = ttk.Button(
            buttons, text="开始压测", command=self.OnStart
        )
        self.m_start_button.pack(side="left")
        self.m_stop_button = ttk.Button(
            buttons, text="停止", command=self.OnStop, state="disabled"
        )
        self.m_stop_button.pack(side="left", padx=6)
        ttk.Button(buttons, text="导出报告", command=self.OnExport).pack(side="left")
        ttk.Button(buttons, text="清空日志", command=self.OnClearLog).pack(
            side="left", padx=6
        )

        log_frame = ttk.Frame(frame)
        log_frame.grid(row=1, column=0, sticky="nsew")
        log_frame.rowconfigure(0, weight=1)
        log_frame.columnconfigure(0, weight=1)

        self.m_log_panel = ScrolledText(
            log_frame, self.m_theme, height=10, wrap="none",
        )
        self.m_log_panel.grid(row=0, column=0, sticky="nsew")
        self.m_log_text = self.m_log_panel.m_text
        self.ApplyLogTags()
        return frame

    def ApplyLogTags(self):
        self.m_log_text.tag_configure("WARN", foreground=self.m_theme["warning"])
        self.m_log_text.tag_configure("ERROR", foreground=self.m_theme["error"])

    # ---------------- 面板生命周期 ----------------

    def OnShow(self):
        """显示时恢复刷新, 隐藏期间压测线程继续运行"""
        self.ScheduleRefresh()
        try:
            self.m_host_combo.focus_set()
        except tk.TclError:
            pass

    def OnHide(self):
        self.CancelRefresh()

    def RefreshTheme(self, theme):
        """ui.* 变化后重新应用配色与字号"""
        super().RefreshTheme(theme)
        if self.m_startup_error:
            self.Rebuild()
            return
        if self.m_log_panel is not None:
            self.m_log_panel.SetTheme(theme)
        if self.m_split_v is not None:
            self.m_split_v.ApplyTheme(theme)
        if self.m_split_middle is not None:
            self.m_split_middle.ApplyTheme(theme)
        ThemeCanvas(self.m_canvas, theme)
        self.ApplyLogTags()
        header_font = HeaderFont(theme)
        for label in self.m_header_labels:
            label.configure(font=header_font)
        metric_font = LogFont(theme)
        for label in self.m_metric_labels:
            label.configure(font=metric_font)
        for check in self.m_checks:
            check.SetTheme(theme)
        self.m_hint_label.configure(foreground=theme["muted"])
        self.m_status_label.configure(foreground=theme["info"])
        self.DrawChart()

    def RefreshData(self):
        """配置副本重新加载后重新解析压测路径与协议"""
        try:
            config = load_config(self.m_context.settings)
        except StressStartupError as error:
            self.m_console.Error("[压测] %s" % error)
            if self.m_startup_error:
                self.RebuildWithError(str(error))
            return
        if self.m_startup_error:
            # 之前配置不可用, 现在可以启动, 重建整个面板
            self.DestroyContent()
            self.Build()
            self.OnShow()
            return
        need_codec = (
            self.m_config is None
            or self.m_config["proto_dir"] != config["proto_dir"]
        )
        self.m_config = config
        if not need_codec:
            return
        if self.m_runner is not None and self.m_runner.is_running:
            self.m_console.Warn("[压测] 协议目录已变更, 本轮结束后生效")
            return
        try:
            codec = load_codec(config["proto_dir"])
        except StressStartupError as error:
            self.m_console.Error("[压测] %s" % error)
            return
        self.m_codec = codec
        self.m_runner = Runner(codec)

    def RebuildWithError(self, message):
        """配置仍不可用时刷新错误页"""
        self.DestroyContent()
        self.ShowStartupError(message)

    def CanClose(self):
        if self.m_runner is None or not self.m_runner.is_running:
            return True
        return self.ConfirmDialog(
            "退出", "压测仍在运行, 确定退出并停止压测吗?"
        )

    def OnClose(self):
        """主窗口关闭: 停止刷新与压测线程"""
        self.CancelRefresh()
        if self.m_runner is not None:
            self.SaveState()
            self.m_runner.stop()
        self.m_monitor.stop()

    # ---------------- 状态持久化 ----------------

    def LoadState(self):
        """读回上次的地址/端口与历史目标, 读不到就用默认值"""
        state = {"host": "127.0.0.1", "port": "3723", "targets": []}
        try:
            saved = LoadJson(self.m_config["state_file"], ConfigError, "压测界面状态")
        except ConfigError:
            return state
        if not isinstance(saved, dict):
            return state

        if str(saved.get("host", "")).strip():
            state["host"] = str(saved["host"]).strip()
        if str(saved.get("port", "")).strip():
            state["port"] = str(saved["port"]).strip()

        for item in saved.get("targets") or []:
            try:
                host, port = item
            except (TypeError, ValueError):
                continue
            host, port = str(host).strip(), str(port).strip()
            if host and port and (host, port) not in state["targets"]:
                state["targets"].append((host, port))
        del state["targets"][MAX_TARGET_HISTORY:]
        return state

    def SaveState(self):
        """把当前地址/端口与历史目标写回磁盘"""
        if self.m_startup_error:
            return
        data = {
            "host": self.m_host_var.get().strip(),
            "port": self.m_port_var.get().strip(),
            "targets": [list(target) for target in self.m_targets],
        }
        try:
            WriteJson(self.m_config["state_file"], data, indent=2)
        except OSError as error:
            self.m_runner.log("WARN", "保存界面状态失败: %r" % (error,))

    def RememberTarget(self, host, port):
        """把 host:port 记进历史(最近在前, 去重, 限量)"""
        if not host or not port:
            return
        target = (host, port)
        if target in self.m_targets:
            self.m_targets.remove(target)
        self.m_targets.insert(0, target)
        del self.m_targets[MAX_TARGET_HISTORY:]
        self.RefreshTargetChoices()

    def RefreshTargetChoices(self):
        """刷新地址/端口下拉候选"""
        hosts, ports = [], []
        for host, port in self.m_targets:
            if host not in hosts:
                hosts.append(host)
            if port not in ports:
                ports.append(port)
        self.m_host_combo["values"] = hosts
        self.m_port_combo["values"] = ports

    def OnHostSelected(self, _event=None):
        """选地址时自动带出这个地址上次用的端口"""
        host = self.m_host_var.get().strip()
        for history_host, history_port in self.m_targets:
            if history_host == host:
                self.m_port_var.set(history_port)
                return

    def OnDeleteTarget(self):
        """从历史里删掉当前的 地址:端口"""
        host = self.m_host_var.get().strip()
        port = self.m_port_var.get().strip()
        target = (host, port)
        if target not in self.m_targets:
            self.InfoDialog("提示", "%s:%s 不在历史记录里" % (host, port))
            return
        self.m_targets.remove(target)
        self.RefreshTargetChoices()
        self.m_runner.log("INFO", "已从历史删除 %s:%s" % (host, port))

    # ---------------- 交互 ----------------

    def CollectSpec(self):
        groups = [group for group in (row.ToGroupSpec() for row in self.m_rows) if group]
        if not groups:
            self.WarningDialog("提示", "请至少勾选一个场景并填写人数")
            return None

        try:
            spec = RunSpec(
                host=self.m_host_var.get().strip(),
                port=int(self.m_port_var.get()),
                path=self.m_path_var.get().strip() or "/ws",
                prefix=self.m_prefix_var.get().strip() or "bot",
                run_tag=self.m_tag_var.get().strip() or "run",
                unique_accounts=self.m_unique_var.get(),
                duration=float(self.m_duration_var.get() or 0),
                ramp_seconds=float(self.m_ramp_var.get() or 0),
                heartbeat_interval=float(self.m_heartbeat_var.get() or 5),
                login_timeout=float(self.m_login_timeout_var.get() or 10),
                groups=groups,
            )
        except ValueError as error:
            self.ErrorDialog("参数错误", "请输入合法数字: %s" % error)
            return None
        return spec

    def OnStart(self):
        spec = self.CollectSpec()
        if spec is None:
            return
        if not spec.path.startswith("/"):
            spec.path = "/" + spec.path
        self.m_history = []
        self.m_last_counters = {}
        self.m_last_sample_time = time.time()
        # 压测要同时开上千个连接, 先把 fd 上限抬高
        RaiseNoFileLimit(self.m_console)
        if not self.m_runner.start(spec):
            self.ErrorDialog("启动失败", "压测已在运行")
            return
        self.RememberTarget(spec.host, str(spec.port))
        self.m_ui_running = True
        self.m_start_button.configure(state="disabled")
        self.m_stop_button.configure(state="normal")
        self.m_status_var.set("运行中: %s" % spec.describe())

    def OnStop(self):
        if not self.m_runner.is_running:
            return
        self.m_runner.stop()
        self.m_stop_button.configure(state="disabled")
        self.m_status_var.set("正在停止...")

    def OnClearLog(self):
        self.m_log_text.delete("1.0", "end")

    def OnExport(self):
        snapshot = self.m_runner.snapshot()
        spec = self.m_runner.spec
        if spec is None:
            self.WarningDialog("提示", "还没有压测数据")
            return

        report_dir = self.m_config["report_dir"]
        stamp = time.strftime("%Y%m%d_%H%M%S")
        path = os.path.join(report_dir, "report_%s.json" % stamp)
        report = {
            "generated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
            "spec": {
                "target": "%s:%d%s" % (spec.host, spec.port, spec.path),
                "duration": spec.duration,
                "ramp_seconds": spec.ramp_seconds,
                "heartbeat_interval": spec.heartbeat_interval,
                "total_bots": spec.total_bots,
                "groups": [group.__dict__ for group in spec.groups],
            },
            "metrics": snapshot,
            "series": self.m_runner.series_snapshot(),
            "logs": self.m_runner.log_lines(0)[0],
        }
        WriteJson(path, report, indent=2)

        summary_path = path.replace(".json", ".txt")
        with open(summary_path, "w", encoding="utf-8", newline="\n") as handler:
            handler.write(self.BuildTextSummary(spec, snapshot))
        self.InfoDialog("导出完成", "已保存:\n%s\n%s" % (path, summary_path))

    def BuildTextSummary(self, spec, snapshot):
        counters = snapshot.get("counters", {})
        latencies = snapshot.get("latencies", {})
        lines = [
            "压测报告 %s" % time.strftime("%Y-%m-%d %H:%M:%S"),
            "目标: %s:%d%s" % (spec.host, spec.port, spec.path),
            "配置: %s" % spec.describe(),
            "",
            "登录成功 %d / 失败 %d"
            % (counters.get("login_ok", 0), counters.get("login_failed", 0)),
            "连接失败 %d / 游戏服连接失败 %d"
            % (counters.get("connect_failed", 0), counters.get("game_connect_failed", 0)),
            "发送 %d 条 / %d 字节"
            % (counters.get("send_msgs", 0), counters.get("send_bytes", 0)),
            "接收 %d 条 / %d 字节"
            % (counters.get("recv_msgs", 0), counters.get("recv_bytes", 0)),
            "超时 %d / 场景错误 %d / 坏包 %d"
            % (
                counters.get("timeout", 0),
                counters.get("scenario_error", 0),
                counters.get("bad_packet", 0),
            ),
        ]
        for name in ("connect_ms", "login_send_ms", "login_ms", "rtt_ms"):
            stats = latencies.get(name)
            if stats and stats["count"]:
                lines.append(
                    "%s: p50 %.1fms p95 %.1fms p99 %.1fms max %.1fms (样本 %d)"
                    % (
                        name, stats["p50"], stats["p95"], stats["p99"],
                        stats["max"], stats["count"],
                    )
                )
        return "\n".join(lines) + "\n"

    # ---------------- 定时刷新 ----------------

    def ScheduleRefresh(self):
        if self.m_refresh_job is not None or self.m_startup_error:
            return
        self.m_refresh_job = self.m_frame.after(REFRESH_MS, self.Refresh)

    def CancelRefresh(self):
        if self.m_refresh_job is None:
            return
        try:
            self.m_frame.after_cancel(self.m_refresh_job)
        except tk.TclError:
            pass
        self.m_refresh_job = None

    def Refresh(self):
        """每 500ms 一次; 曲线和日志降频, 避免界面卡顿"""
        self.m_refresh_job = None
        try:
            self.m_tick += 1
            self.RefreshMetrics()
            if self.m_tick % 2 == 0:
                self.DrawChart()
            else:
                self.RefreshLog()
        finally:
            self.ScheduleRefresh()

    def RefreshMetrics(self):
        snapshot = self.m_runner.snapshot()
        counters = snapshot.get("counters", {})
        latencies = snapshot.get("latencies", {})

        now = time.time()
        delta_time = (
            max(0.001, now - self.m_last_sample_time) if self.m_last_sample_time else 1.0
        )
        qps_send = max(
            0, counters.get("send_msgs", 0) - self.m_last_counters.get("send_msgs", 0)
        ) / delta_time
        qps_recv = max(
            0, counters.get("recv_msgs", 0) - self.m_last_counters.get("recv_msgs", 0)
        ) / delta_time
        self.m_last_counters = counters
        self.m_last_sample_time = now

        self.m_metric_vars["online"].set(
            "%d / %d" % (counters.get("online", 0), snapshot.get("total_bots", 0))
        )
        self.m_metric_vars["login"].set(
            "%d / %d" % (counters.get("login_ok", 0), counters.get("login_failed", 0))
        )
        self.m_metric_vars["connect"].set(
            "%d / %d"
            % (
                counters.get("connect_ok", 0),
                counters.get("connect_failed", 0)
                + counters.get("game_connect_failed", 0),
            )
        )
        self.m_metric_vars["qps"].set("%.0f / %.0f" % (qps_send, qps_recv))
        self.m_metric_vars["total"].set(
            "%d / %d" % (counters.get("send_msgs", 0), counters.get("recv_msgs", 0))
        )
        self.m_metric_vars["traffic"].set(
            "%s / %s"
            % (
                FormatSize(counters.get("send_bytes", 0)),
                FormatSize(counters.get("recv_bytes", 0)),
            )
        )

        self.m_metric_vars["connect_ms"].set(
            self.FormatLatency(latencies.get("connect_ms"))
        )
        self.m_metric_vars["login_ms"].set(
            self.FormatLatency(latencies.get("login_ms"))
        )
        self.m_metric_vars["rtt"].set(self.FormatLatency(latencies.get("rtt_ms")))
        self.m_metric_vars["error"].set(
            "%d / %d"
            % (counters.get("timeout", 0), counters.get("scenario_error", 0))
        )

        processes = self.m_monitor.latest()
        if processes:
            text = " ".join(
                "%s %.0f%%/%.0fMB" % (name[:5], info["cpu"], info["mem_mb"])
                for name, info in processes.items()
            )
            self.m_metric_vars["server"].set(text)

        if snapshot.get("running"):
            self.m_history.append({
                "t": snapshot.get("elapsed", 0.0),
                "online": counters.get("online", 0),
                "qps_send": qps_send,
                "qps_recv": qps_recv,
            })
        elif self.m_ui_running:
            self.m_ui_running = False
            self.m_start_button.configure(state="normal")
            self.m_stop_button.configure(state="disabled")
            self.m_status_var.set("已结束")

    @staticmethod
    def FormatLatency(stats):
        """延迟分位显示, 没有样本时显示 -"""
        if not stats or not stats["count"]:
            return "-"
        return "%.0f / %.0f ms" % (stats["p50"], stats["p99"])

    def RefreshLog(self):
        lines, cursor = self.m_runner.log_lines(self.m_log_cursor)
        if not lines:
            self.m_log_cursor = cursor
            return
        self.m_log_cursor = cursor

        # 日志暴涨时只插最新的一批, 避免一次性卡住界面
        truncated = len(lines) > MAX_LOG_LINES_PER_REFRESH
        if truncated:
            lines = lines[-MAX_LOG_LINES_PER_REFRESH:]

        for line in lines:
            tag = ""
            if "[ERROR]" in line:
                tag = "ERROR"
            elif "[WARN]" in line:
                tag = "WARN"
            self.m_log_text.insert("end", line + "\n", tag)
        if truncated:
            self.m_log_text.insert("end", "... 日志过多, 已省略中间部分\n", "WARN")

        # 只在用户停在底部时自动滚动
        if self.m_log_text.yview()[1] > 0.99:
            self.m_log_text.see("end")

        # 日志框不能无限增长, 否则越跑越卡
        total_lines = int(self.m_log_text.index("end-1c").split(".")[0])
        if total_lines > MAX_LOG_WIDGET_LINES:
            self.m_log_text.delete(
                "1.0", "%d.0" % (total_lines - MAX_LOG_WIDGET_LINES + 1)
            )

    def DrawChart(self):
        canvas = self.m_canvas
        canvas.delete("all")
        width = canvas.winfo_width()
        height = canvas.winfo_height()
        if width <= 10 or height <= 10:
            return

        points = list(self.m_history)[-120:]
        if len(points) < 2:
            canvas.create_text(
                width / 2, height / 2, text="等待数据...", fill=self.m_theme["muted"]
            )
            return

        max_online = max(point["online"] for point in points) or 1
        max_qps = max(point["qps_send"] for point in points) or 1
        padding = 8

        def build_coords(key, max_value):
            coords = []
            for index, point in enumerate(points):
                x = padding + (width - 2 * padding) * index / (len(points) - 1)
                y = height - padding - (height - 2 * padding) * (point[key] / max_value)
                coords.extend([x, y])
            return coords

        canvas.create_line(
            *build_coords("qps_send", max_qps),
            fill=self.m_theme["chart_qps"], width=2, smooth=True,
        )
        canvas.create_line(
            *build_coords("online", max_online),
            fill=self.m_theme["chart_online"], width=2, smooth=True,
        )

        canvas.create_text(
            padding + 4, padding + 6, anchor="w",
            fill=self.m_theme["chart_qps"],
            text="发送 QPS 峰值 %.0f" % max_qps,
        )
        canvas.create_text(
            padding + 4, padding + 22, anchor="w",
            fill=self.m_theme["chart_online"],
            text="在线数 峰值 %d" % max_online,
        )
