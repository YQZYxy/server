#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""在当前进程内跟随日志.

只在没有独立窗口可用时使用: 非 Windows 命令行, 或日志窗口自己的子进程.
"""

import os
import re
import time

from ...core.errors import ModuleError
from ...core.instances import ParseInstanceNames
from ...core.log_follower import CurrentLogFile, LogFollower
from ...core.platform_utils import SetProcessTitle
from ...core.process import IsPidAlive, ReadPidFile, RemovePidFile, WritePidFile
from ...core.runner import ModuleRunner
from .constants import (
    LOG_PID_SUFFIX_ENV,
    LOG_WAIT_START_ENV,
    LOG_WINDOW_CLOSE_DELAY,
    LOG_WINDOW_PID_SUFFIX,
    LOG_WINDOW_READY_SUFFIX,
    LOG_WINDOW_START_TIMEOUT,
    POLL_INTERVAL,
)
from .logwindow import ResolveLogTarget


class LogsRunner(ModuleRunner):
    """在当前进程内跟随日志"""

    def Run(self):
        service = self.m_options["service"]
        names = ParseInstanceNames(self.m_options.get("instances"))
        target = ResolveLogTarget(
            self.m_settings, names[0] if names else "", service
        )
        if len(names) > 1:
            self.m_console.Warn(
                "  当前环境只跟随第一个实例 %s, 其余请在有窗口的平台上查看"
                % target.name
            )

        log_dir = os.path.join(target.path, "log", service)
        runlog_dir = os.path.join(target.path, "runlog")
        # 首次启动的实例还没有 runlog 目录, 就绪标记必须写进这里
        os.makedirs(runlog_dir, exist_ok=True)
        self.m_console.Line("[tail] %s/%s" % (target.name, service))
        self.m_console.Line("[tail] 日志目录: %s" % log_dir)
        SetProcessTitle("%s %s" % (target.name, service))

        pattern = str(self.m_options["pattern"]).strip()
        if pattern:
            try:
                re.compile(pattern)
            except re.error as error:
                raise ModuleError("日志过滤正则不合法: %s (%s)" % (pattern, error)) from error

        follower = LogFollower(
            lambda: CurrentLogFile(log_dir),
            int(self.m_options["lines"]),
            False,
            self.m_console,
            pattern,
        )

        auto_close = bool(self.m_options["auto_close"])
        # 由启动流程打开的窗口会带这个标记: 服务器稍后才拉起, 先等进程出现
        wait_start = os.environ.get(LOG_WAIT_START_ENV) == "1"
        wait_deadline = time.time() + LOG_WINDOW_START_TIMEOUT if wait_start else 0
        seen_running = False
        try:
            # 先定位一次读取位置, 再告诉启动流程"窗口已就绪"
            follower.Poll()
            WritePidFile(runlog_dir, service + LOG_WINDOW_READY_SUFFIX, os.getpid())
            while True:
                follower.Poll()
                if auto_close:
                    pid = ReadPidFile(runlog_dir, service)
                    if pid is not None and IsPidAlive(pid):
                        seen_running = True
                    elif seen_running:
                        self.m_console.Line("[tail] 服务已停止, 关闭窗口")
                        time.sleep(LOG_WINDOW_CLOSE_DELAY)
                        return 0
                    elif wait_deadline and time.time() > wait_deadline:
                        self.m_console.Line("[tail] 服务未启动, 关闭窗口")
                        time.sleep(LOG_WINDOW_CLOSE_DELAY)
                        return 0
                time.sleep(POLL_INTERVAL)
        except KeyboardInterrupt:
            return 0
        finally:
            # 窗口退出后清理自己的 pid 与就绪记录, 下次不会去结束一个空 pid
            # 启动流程开的窗口用手动跟随用的后缀不同, 由环境变量区分
            suffix = os.environ.get(LOG_PID_SUFFIX_ENV) or LOG_WINDOW_PID_SUFFIX
            RemovePidFile(runlog_dir, service + suffix)
            RemovePidFile(runlog_dir, service + LOG_WINDOW_READY_SUFFIX)
