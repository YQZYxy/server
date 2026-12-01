#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""隔离验证进程的启动、输出收集、结果判定与停止."""

import glob
import os
import subprocess
import threading
import time
from collections import deque

from ....core.console import StripAnsi
from ....core.errors import ModuleError
from ....core.platform_utils import CREATE_NO_WINDOW, IS_WINDOWS, RunHidden
from .constants import (
    CONFIG_READY_MARKERS,
    FAILURE_MARKERS,
    LUA_DONE_MARKERS,
    OUTPUT_MAX_LINES,
    POLL_INTERVAL,
    STOP_WAIT_SECONDS,
)


class ValidateProcess(object):
    """一次隔离验证的 logicserver 进程"""

    def __init__(self, exe_path, exe_dir, work_dir, log_path, console):
        self.m_exe_path = exe_path
        self.m_exe_dir = exe_dir
        self.m_work_dir = work_dir
        self.m_log_path = log_path
        self.m_console = console
        self.m_process = None
        self.m_reader = None
        self.m_output = deque(maxlen=OUTPUT_MAX_LINES)
        self.m_output_lock = threading.Lock()

    def Start(self):
        """用工作目录的可执行文件启动验证进程, 工作目录是隔离的临时目录"""
        env = os.environ.copy()
        # 运行库与 exe 同级, 加入 PATH 兼容按名称加载的情况
        env["PATH"] = self.m_exe_dir + os.pathsep + env.get("PATH", "")

        popen_kwargs = {
            "cwd": self.m_work_dir,
            "env": env,
            "stdin": subprocess.DEVNULL,
            "stdout": subprocess.PIPE,
            "stderr": subprocess.STDOUT,
            "text": True,
            "encoding": "utf-8",
            "errors": "replace",
            "bufsize": 1,
        }
        if IS_WINDOWS:
            # 不创建新窗口, 避免验证时弹黑框
            popen_kwargs["creationflags"] = CREATE_NO_WINDOW
        else:
            popen_kwargs["start_new_session"] = True

        try:
            self.m_process = subprocess.Popen([self.m_exe_path], **popen_kwargs)
        except OSError as error:
            raise ModuleError(
                "启动 logicserver 失败: %s (%s)" % (self.m_exe_path, error)
            ) from error

        self.m_reader = threading.Thread(target=self.ReadOutput, daemon=True)
        self.m_reader.start()

    def ReadOutput(self):
        """后台收集进程标准输出"""
        process = self.m_process
        if process is None or process.stdout is None:
            return
        try:
            for line in process.stdout:
                self.AppendOutput(line)
        except (OSError, ValueError):
            return

    def AppendOutput(self, line):
        text = StripAnsi(line.rstrip("\r\n"))
        if not text:
            return
        with self.m_output_lock:
            self.m_output.append(text)

    def WaitResult(self, timeout):
        """等待启动结果, 返回 (是否成功, 原因)"""
        timeout = max(int(timeout), 1)
        deadline = time.time() + timeout
        while time.time() < deadline:
            text = self.Text()
            failure = self.FindFailure(text)
            if failure:
                return False, failure

            if self.IsSuccess(text):
                return True, ""

            returncode = self.m_process.poll()
            if returncode is not None:
                time.sleep(0.3)
                text = self.Text()
                failure = self.FindFailure(text)
                if failure:
                    return False, failure
                if self.IsSuccess(text):
                    return True, ""
                return False, "logicserver 提前退出, 退出码 %s" % returncode
            time.sleep(POLL_INTERVAL)

        return False, "等待启动超时 (%d 秒)" % timeout

    def IsSuccess(self, text):
        """配置加载, 模块启动和 Lua 初始化都完成才算成功"""
        for marker in CONFIG_READY_MARKERS:
            if marker not in text:
                return False
        for marker in LUA_DONE_MARKERS:
            if marker in text:
                return True
        return False

    def FindFailure(self, text):
        """返回命中的失败关键字"""
        for marker in FAILURE_MARKERS:
            if marker in text:
                return marker
        for line in text.splitlines():
            if "[F]" in line:
                return "出现 FATAL 日志"
        return ""

    def Text(self):
        """合并标准输出与日志文件内容, 供状态匹配"""
        with self.m_output_lock:
            stdout_text = "\n".join(self.m_output)
        return stdout_text + "\n" + self.ReadLogFile()

    def ReadLogFile(self):
        """读取 logicserver 日志文件.

        日志按天轮转后文件名为 serverYYYYMMDD.log, 因此要在日志目录里查找,
        兼容非 Windows 平台没有控制台输出的情况.
        """
        if not self.m_work_dir:
            return ""
        log_dir = os.path.join(self.m_work_dir, "log", "logicserver")
        paths = []
        if self.m_log_path and os.path.isfile(self.m_log_path):
            paths.append(self.m_log_path)
        paths.extend(glob.glob(os.path.join(log_dir, "server*.log")))
        contents = []
        for path in sorted(set(paths), key=self.LogFileTime):
            try:
                with open(path, "r", encoding="utf-8", errors="replace") as handle:
                    contents.append(handle.read())
            except OSError:
                continue
        return StripAnsi("\n".join(contents))

    @staticmethod
    def LogFileTime(path):
        """日志文件修改时间, 文件被清理时按 0 处理"""
        try:
            return os.path.getmtime(path)
        except OSError:
            return 0.0

    def Stop(self):
        """关闭验证进程, 确保不留下后台 logicserver"""
        if self.m_process is None:
            return
        if self.m_process.poll() is None:
            self.m_console.Line("  关闭验证进程 (PID: %d) ..." % self.m_process.pid)
            try:
                self.m_process.terminate()
            except OSError:
                pass
            try:
                self.m_process.wait(timeout=STOP_WAIT_SECONDS)
            except subprocess.TimeoutExpired:
                self.KillProcessTree()
                try:
                    self.m_process.wait(timeout=2.0)
                except subprocess.TimeoutExpired:
                    pass

        if self.m_reader is not None:
            self.m_reader.join(timeout=1.0)
            self.m_reader = None
        if self.m_process is not None and self.m_process.stdout is not None:
            try:
                self.m_process.stdout.close()
            except OSError:
                pass
        self.m_process = None

    def KillProcessTree(self):
        """超时后强杀整棵进程树"""
        if self.m_process is None:
            return
        if IS_WINDOWS:
            try:
                # 无控制台的 GUI 模式下 taskkill 会闪窗口, 统一走静默执行
                RunHidden(["taskkill", "/F", "/T", "/PID", str(self.m_process.pid)])
            except OSError:
                pass
            return
        try:
            os.killpg(self.m_process.pid, 9)
        except OSError:
            try:
                self.m_process.kill()
            except OSError:
                pass
