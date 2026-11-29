#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""系统进程表的一行数据."""

import os


class ProcessInfo(object):
    """只保留定位服务需要的字段

    exe_path 是可执行文件全路径, command_line 是原始命令行,
    work_dir 是进程当前工作目录; 平台拿不到的字段留空.
    """

    def __init__(self, pid, exe_path, command_line, work_dir):
        self.m_pid = pid
        self.m_exe_path = exe_path or ""
        self.m_command_line = command_line or ""
        self.m_work_dir = work_dir or ""

    @property
    def pid(self):
        return self.m_pid

    @property
    def exe_path(self):
        return self.m_exe_path

    @property
    def command_line(self):
        return self.m_command_line

    @property
    def work_dir(self):
        return self.m_work_dir

    def Argv0(self):
        """命令行第一个词, POSIX 下就是启动时指定的 argv0"""
        text = self.m_command_line.strip()
        if not text:
            return ""
        if text[0] == '"':
            end = text.find('"', 1)
            return text[1:end] if end > 0 else text.strip('"')
        return text.split(None, 1)[0]

    def ExecutableName(self):
        """可执行文件名, 不含目录"""
        path = self.m_exe_path or self.Argv0()
        if not path:
            return ""
        return os.path.basename(path.strip('"'))
