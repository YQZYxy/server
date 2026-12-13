#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""启动流程: 编排日志窗口、拉起服务、前台跟随与停止.

进程拉起与校验在 launch.py, 资源同步在 sync.py, 日志窗口在 windows.py,
前台跟随在 follow.py; 这里只保留组合与生命周期.
"""

import atexit
import os
import signal
import threading

from ...core.platform_utils import IS_WINDOWS
from ...core.process import RemovePidFile, SendConsoleCtrlC
from ...core.runner import ModuleRunner
from .follow import FollowMixin
from .launch import LaunchMixin
from .sync import SyncMixin
from .targets import SelectedTargets, WebuiRunlogDir
from .windows import LogWindowMixin


class StartRunner(ModuleRunner):
    """启动流程"""

    def __init__(self, context, options, all_instances=False):
        super().__init__(context, options)
        self.m_all_instances = all_instances
        self.m_targets = []
        self.m_exe_dir = ""
        self.m_manager = None

    def Run(self):
        self.m_targets, self.m_exe_dir = SelectedTargets(
            self.m_context,
            self.m_options.get("instances"),
            self.m_all_instances,
        )

        foreground = bool(self.m_options["foreground"])
        if foreground and not self.m_context.is_cli:
            self.m_console.Warn("  GUI 模式不支持前台跟随, 已改为后台启动")
            foreground = False

        self.m_manager = ServiceManager(
            self.m_context,
            self.m_targets,
            self.m_exe_dir,
            foreground,
            bool(self.m_options["webui"]),
        )
        return self.m_manager.Run(
            bool(self.m_options["open_log_windows"]),
            self.m_options.get("log_services"),
        )


class ServiceManager(SyncMixin, LogWindowMixin, LaunchMixin, FollowMixin):
    """按实例目录管理服务启停与日志跟随"""

    def __init__(self, context, targets, exe_dir, foreground, webui):
        self.m_context = context
        self.m_settings = context.settings
        self.m_console = context.console
        self.m_targets = targets
        self.m_exe_dir = exe_dir
        # 工作目录只留可执行文件, 实例与公共配置, 前端 pid/日志归到网关实例目录
        self.m_webui_runlog_dir = WebuiRunlogDir(targets)
        self.m_foreground = foreground
        self.m_webui = webui
        self.m_stop_event = threading.Event()
        self.m_processes = {}
        # 本次启动的服务: key -> {"name","runlog_dir","log_path","managed"}
        self.m_started = {}
        # 启动阶段直接失败的服务名(可执行文件缺失等), 与运行中退出的一起汇报
        self.m_start_failures = []
        self.m_log_windows = []
        self.m_stopped = False
        self.m_logic_exit_warned = False
        # 前台跟随器与跟随目标, 在启动服务之前建立
        self.m_follower = None
        self.m_follow_target = None

    def Run(self, open_log_windows, log_services=None):
        self.Prepare()

        # 日志窗口和前台跟随器都必须先于服务器建立, 否则 tail 从文件末尾开始,
        # 启动过程写进去的日志会全部漏掉
        if IS_WINDOWS and open_log_windows:
            # 前台模式只需要一个窗口时, 直接在当前窗口跟随, 不开独立窗口
            if not self.m_foreground or len(self.LogWindowPairs(log_services)) > 1:
                self.OpenLogWindows(log_services)
        if self.m_foreground:
            self.PrepareFollow()

        self.StartAll()
        failures = self.VerifyStarted()

        if not self.m_foreground:
            self.ReleaseHandles()
            self.m_console.Line()
            if failures:
                # 后台模式进程已脱离, 只能靠返回码让调用方知道这次启动失败
                return 1
            self.m_console.Success("[service] 服务已在后台启动, 本窗口即将退出")
            self.m_console.Line(
                "[service] 停止服务请运行: python auto.py --cli --module stop"
            )
            return 0

        if self.m_context.is_cli:
            InstallSignalHandlers(self.m_stop_event)
            atexit.register(self.Shutdown)

        try:
            self.Follow()
        finally:
            self.Shutdown()
        return 0

    def Shutdown(self):
        """按启动逆序停止服务"""
        if self.m_stopped:
            return
        self.m_stopped = True

        for popen in self.m_log_windows:
            try:
                if popen.poll() is None:
                    popen.terminate()
            except OSError:
                pass
        self.m_log_windows = []

        names = list(reversed(list(self.m_processes.keys())))
        if not names:
            return

        self.m_console.Line()
        self.m_console.Line("[service] 正在停止服务 ...")

        broadcast = IS_WINDOWS and SendConsoleCtrlC()
        stop_timeout = float(self.m_settings.Require("service.stop_timeout"))

        failed = []
        for key in names:
            managed = self.m_processes.pop(key)
            if not managed.Stop(stop_timeout, send_signal=not broadcast):
                failed.append(key)
            if "/" in key:
                instance_name, _, service_name = key.partition("/")
                RemovePidFile(os.path.join(self.m_exe_dir, instance_name, "runlog"), service_name)
            else:
                RemovePidFile(self.m_webui_runlog_dir, key)

        if failed:
            self.m_console.Warn("[service] 警告: %s 仍未退出, 请手动检查" % ", ".join(failed))
        self.m_console.Success("[service] 已停止")


def InstallSignalHandlers(stop_event):
    """Ctrl+C / SIGTERM / 关闭终端时只置标志, 清理交给主流程"""

    def handler(_signum, _frame):
        stop_event.set()

    for signal_name in ("SIGINT", "SIGTERM", "SIGHUP", "SIGBREAK"):
        signal_value = getattr(signal, signal_name, None)
        if signal_value is None:
            continue
        try:
            signal.signal(signal_value, handler)
        except (ValueError, OSError):
            pass
