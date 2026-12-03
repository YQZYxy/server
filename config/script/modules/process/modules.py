#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器启停与日志相关的 Module 定义."""

import os

from ...core.menu import Module, Option
from ...core.options import ConfirmOption, InstanceOption
from ...core.platform_utils import IS_WINDOWS, LOG_WINDOW_ENV
from .clean import ClearLogsRunner
from .logwindow import (
    LogPatternItems,
    LogServiceItems,
    LogWindowServiceItems,
    OpenFollowWindows,
)
from .logs import LogsRunner
from .startup import StartRunner
from .stop import StopServices


class StartModule(Module):
    """启动选中的服务器实例"""

    ID = "start"
    TITLE = "启动服务器"
    DESCRIPTION = "勾选要启动的服务器, 支持 Vite 开发服和独立日志窗口"

    OPTIONS = (
        Option("webui", "启动前端 Vite 开发服务器", "bool",
               default_from="service.webui_enabled"),
        Option("foreground", "前台管理服务 (Ctrl+C 停止全部)", "bool",
               default_from="service.foreground"),
        Option("open_log_windows", "Windows 下开独立日志窗口", "bool",
               default_from="service.open_log_windows"),
        Option("log_services", "独立日志窗口的服务", "multi_choice",
               default_from="service.log_services",
               items=LogWindowServiceItems,
               help_text="勾选的服务在启动时按实例各开一个窗口, 不勾则只跟随逻辑服"),
        InstanceOption("启动服务器", "service.start_instances"),
    )

    def Run(self, context, options):
        return StartRunner(context, options).Run()


class StartAllModule(Module):
    """一键启动全部服务器"""

    ID = "start_all"
    TITLE = "启动全部服务器"
    DESCRIPTION = "一键启动实例清单中的全部服务器"

    OPTIONS = tuple(
        option for option in StartModule.OPTIONS if option.name != "instances"
    )

    def Run(self, context, options):
        return StartRunner(context, options, all_instances=True).Run()


class StopModule(Module):
    """停止选中的服务器实例"""

    ID = "stop"
    TITLE = "停止服务器"
    DESCRIPTION = "勾选要停止的服务器, 按 pid 文件与实例目录定位进程, 可同时停止前端 Vite"

    OPTIONS = (
        Option("webui", "同时停止前端 Vite 开发服务器", "bool",
               default_from="service.stop_webui"),
        InstanceOption("停止服务器", "service.stop_instances"),
    )

    def Run(self, context, options):
        return StopServices(
            context,
            options["instances"],
            stop_webui=bool(options["webui"]),
        )


class StopAllModule(Module):
    """一键停止全部服务器"""

    ID = "stop_all"
    TITLE = "停止全部服务器"
    DESCRIPTION = "一键停止实例清单中的全部服务器和前端 Vite 开发服"

    OPTIONS = ()

    def Run(self, context, options):
        return StopServices(context, None, True)


class RestartModule(Module):
    """先停后启"""

    ID = "restart"
    TITLE = "重启服务器"
    DESCRIPTION = "先停止勾选的服务器, 再按启动参数重新启动"

    OPTIONS = StartModule.OPTIONS

    def Run(self, context, options):
        stop_code = StopServices(
            context,
            options["instances"],
            stop_webui=bool(options["webui"]),
        )
        if stop_code != 0:
            # 旧进程还占着端口, 直接启动只会全部绑定失败
            context.console.Error("[service] 旧进程未能全部停止, 已取消启动")
            return stop_code
        return StartRunner(context, options).Run()


class RestartAllModule(Module):
    """一键重启全部服务器"""

    ID = "restart_all"
    TITLE = "重启全部服务器"
    DESCRIPTION = "一键停止并重新启动分区清单中的全部服务器"

    OPTIONS = tuple(
        option for option in StartModule.OPTIONS if option.name != "instances"
    )

    def Run(self, context, options):
        stop_code = StopServices(context, None, stop_webui=bool(options["webui"]))
        if stop_code != 0:
            context.console.Error("[service] 旧进程未能全部停止, 已取消启动")
            return stop_code
        return StartRunner(context, options, all_instances=True).Run()


class ClearLogsModule(Module):
    """清理实例日志文件"""

    ID = "clean_logs"
    TITLE = "清理日志"
    DESCRIPTION = "删除实例 log/runlog 下的日志文件, 保留 pid 与目录结构"

    OPTIONS = (
        Option("scope", "清理范围", "choice",
               default_from="service.default_clear_scope",
               items=[
                   ("服务器日志 log/", "log"),
                   ("运行日志 runlog/", "runlog"),
                   ("全部", "all"),
               ]),
        InstanceOption("清理实例 (不选=全部)", "service.clear_instances"),
        ConfirmOption("跳过删除确认"),
    )

    def Run(self, context, options):
        return ClearLogsRunner(context, options).Run()


class LogsModule(Module):
    """查看或跟随日志"""

    ID = "logs"
    TITLE = "查看日志"
    DESCRIPTION = "勾选服务器, 为每个实例单独打开日志窗口"

    OPTIONS = (
        InstanceOption("查看日志的服务器", "service.log_instances"),
        Option("service", "服务名", "choice",
               default_from="service.default_log_service",
               items=LogServiceItems),
        Option("lines", "首屏历史行数", "int",
               default_from="service.log_view_lines"),
        Option("pattern", "正则过滤", "choice",
               default_from="service.log_pattern",
               default="",
               items=LogPatternItems,
               editable=True,
               help_text="可选常用过滤, 也可直接输入正则; 空表示全部"),
        Option("auto_close", "服务停止后自动关闭", "bool",
               default_from="service.log_auto_close"),
    )

    def Run(self, context, options):
        # 窗口子进程只在本窗口内跟随, 不再继续开新窗口
        if os.environ.get(LOG_WINDOW_ENV) != "1" and IS_WINDOWS:
            return OpenFollowWindows(context, options, context.console)
        return LogsRunner(context, options).Run()
