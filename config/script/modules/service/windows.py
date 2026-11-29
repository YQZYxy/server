#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""独立日志窗口的编排."""

import os
import subprocess

from ...core.platform_utils import (
    CREATE_NEW_CONSOLE,
    EntryCommand,
    LOG_WINDOW_ENV,
    WINDOW_TITLE_ENV,
)
from ...core.process import WritePidFile
from .constants import LOG_PID_SUFFIX_ENV, LOG_WAIT_START_ENV, LOG_WINDOW_PID_SUFFIX
from .logwindow import ClosePreviousLogWindow, WaitLogWindowReady


class LogWindowMixin(object):
    """按实例与服务打开独立控制台窗口"""

    def LogWindowPairs(self, services):
        """按勾选的服务展开 (实例, 服务) 组合, 只保留实例真的会启动的服务"""
        wanted = [str(item).strip() for item in (services or []) if str(item).strip()]
        if not wanted:
            return []
        pairs = []
        for target in self.m_targets:
            for service in wanted:
                if service in target.services:
                    pairs.append((target, service))
        return pairs

    def OpenLogWindows(self, services):
        """Windows 下按勾选的服务为每个实例单独开日志窗口"""
        pairs = self.LogWindowPairs(services)
        if not pairs:
            return

        opened = 0
        for target, service in pairs:
            if self.OpenLogWindow(target, service):
                opened += 1

        if opened:
            self.m_console.Success("[service] 已打开 %d 个独立日志窗口" % opened)
        else:
            self.m_console.Warn("[service] 警告: 打开日志窗口失败, 改为当前窗口跟随")

    def OpenLogWindow(self, target, service):
        """启动独立控制台窗口跟随指定实例日志"""
        runlog_dir = os.path.join(target.path, "runlog")
        # 首次启动的实例还没有 runlog 目录, 窗口和 pid 文件都需要它
        os.makedirs(runlog_dir, exist_ok=True)
        # 先结束上一轮留下的同一实例日志窗口, 否则每次启动都会多留一个
        ClosePreviousLogWindow(runlog_dir, service)

        options = {
            "instances": target.name,
            "service": service,
            "lines": str(self.m_settings.Require("service.tail_lines")),
            "auto_close": "true",
        }
        command = EntryCommand(self.m_context.entry_script, "logs", options)
        env = os.environ.copy()
        # 子进程一启动就设置标题, 避免 Windows Terminal 先显示默认的 cmd.exe
        env[WINDOW_TITLE_ENV] = "%s %s" % (target.name, service)
        # 本窗口只负责跟随, 不再自己开新的日志窗口
        env[LOG_WINDOW_ENV] = "1"
        env[LOG_PID_SUFFIX_ENV] = LOG_WINDOW_PID_SUFFIX
        # 服务器随后才启动, 窗口要等进程出现而不是立刻判定"服务已停止"
        env[LOG_WAIT_START_ENV] = "1"
        try:
            popen = subprocess.Popen(
                command,
                cwd=self.m_context.project_root,
                env=env,
                creationflags=CREATE_NEW_CONSOLE,
            )
        except OSError as error:
            self.m_console.Error("[service] 打开 %s 日志窗口失败: %s" % (target.name, error))
            return False
        WritePidFile(runlog_dir, service + LOG_WINDOW_PID_SUFFIX, popen.pid)
        self.m_log_windows.append(popen)
        # 等窗口定位好读取位置, 之后拉起的服务器日志才不会漏掉开头
        if not WaitLogWindowReady(runlog_dir, service, popen):
            self.m_console.Warn("[service] %s 日志窗口未就绪, 继续启动服务" % target.name)
        return True
