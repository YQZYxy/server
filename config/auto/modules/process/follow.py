#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""前台日志跟随与服务状态轮询."""

import os
import time

from ...core.instances import PickFollowTarget, SERVER_LOGIC
from ...core.log_follower import CurrentLogFile, LogFollower
from .constants import POLL_INTERVAL


class FollowMixin(object):
    """前台模式下的日志跟随与状态轮询"""

    def PrepareFollow(self):
        """启动服务前先建好前台跟随器

        跟随器第一次轮询时就确定了读取位置, 必须在启动服务之前建立,
        否则启动过程写入的日志会被跳过.
        """
        self.m_follower = None
        self.m_follow_target = None
        # 已经开了独立日志窗口就不在当前窗口跟随
        if self.m_log_windows:
            return
        target, server_name = PickFollowTarget(self.m_targets)
        if target is None:
            return
        log_dir = os.path.join(target.path, "log", server_name)
        self.m_follower = LogFollower(
            lambda: CurrentLogFile(log_dir),
            int(self.m_settings.Require("service.tail_lines")),
            False,
            self.m_console,
        )
        self.m_follow_target = (target, server_name)
        self.m_follower.Poll()

    def Follow(self):
        """前台跟随日志, 同时轮询服务状态, 直到收到停止信号"""
        self.m_console.Line()
        self.m_console.Success("[service] 全部启动完成, Ctrl+C 停止全部服务")

        follower = self.m_follower
        if follower is not None:
            target, server_name = self.m_follow_target
            self.m_console.Line("[service] 跟随日志: %s/log/%s" % (target.name, server_name))
        elif self.m_log_windows:
            self.m_console.Line("[service] 逻辑服日志已在独立窗口显示")

        while not self.m_stop_event.is_set():
            if follower is not None:
                follower.Poll()
            self.CheckServices()
            self.m_stop_event.wait(POLL_INTERVAL)

    def CheckServices(self):
        """逻辑服意外退出时提示一次"""
        if self.m_logic_exit_warned:
            return
        for key, managed in self.m_processes.items():
            if not key.endswith("/" + SERVER_LOGIC):
                continue
            if not managed.IsAlive():
                self.m_logic_exit_warned = True
                self.m_console.Warn()
                self.m_console.Warn("[service] 警告: %s 已退出, 详见 runlog" % key)
                return

    def SleepInterruptible(self, seconds):
        """可被停止请求打断的等待"""
        deadline = time.time() + seconds
        while time.time() < deadline:
            if self.m_stop_event.is_set():
                return False
            remaining = deadline - time.time()
            self.m_stop_event.wait(min(POLL_INTERVAL, max(remaining, 0.01)))
        return not self.m_stop_event.is_set()

    def ReleaseHandles(self):
        """后台模式: 只释放句柄, 不停止进程, 也不关闭日志窗口"""
        for managed in self.m_processes.values():
            managed.Release()
        self.m_processes.clear()
        self.m_log_windows = []
