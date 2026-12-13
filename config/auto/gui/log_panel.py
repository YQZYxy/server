#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""GUI 日志面板.

GuiConsole 把模块输出缓存成行交给 Tk 文本控件渲染, TeeStream 把
模块线程里的 print 转发到同一面板.
"""

import queue
import threading

from ..core.console import COLOR_BLUE, COLOR_GREEN, COLOR_RED, COLOR_YELLOW, StripAnsi
from ..core.errors import ScriptError


class GuiConsole(object):
    """把 Console 接口接到 Tkinter 日志区"""

    def __init__(self, root, text_widget):
        self.m_root = root
        self.m_text = text_widget
        self.m_queue = queue.Queue()

    def Write(self, text):
        """非线程安全, 只负责入队, 由主线程刷新"""
        if text:
            self.m_queue.put((StripAnsi(text), None))

    def Line(self, message="", color=None):
        tag = self._tag_for_color(color)
        self.m_queue.put((StripAnsi(message) + "\n", tag))

    def Plain(self, message=""):
        self.Line(message)

    def Success(self, message=""):
        self.Line(message, COLOR_GREEN)

    def Warn(self, message=""):
        self.Line(message, COLOR_YELLOW)

    def Error(self, message=""):
        self.Line(message, COLOR_RED)

    def Info(self, message=""):
        self.Line(message, COLOR_BLUE)

    def Title(self, message):
        self.Line()
        self.Line("=" * 64, COLOR_BLUE)
        self.Line(message, COLOR_BLUE)
        self.Line("=" * 64, COLOR_BLUE)

    def Step(self, message):
        self.Line()
        self.Line("[*] %s" % message, COLOR_GREEN)

    def Ask(self, prompt, default=""):
        from tkinter import simpledialog

        value = self._call_on_main(
            lambda: simpledialog.askstring(
                "输入", prompt, initialvalue=default, parent=self.m_root
            )
        )
        if value is None:
            return default
        value = value.strip()
        return default if value == "" else value

    def AskSecret(self, prompt):
        """密码输入, 用掩码输入框; 返回 None 表示取消, 空字符串表示空密码"""
        from tkinter import simpledialog

        value = self._call_on_main(
            lambda: simpledialog.askstring(
                "输入", prompt, show="*", parent=self.m_root
            )
        )
        if value is None:
            return None
        return value.strip()

    def Confirm(self, prompt, default=False):
        from tkinter import messagebox

        value = self._call_on_main(
            lambda: messagebox.askyesno("确认", prompt, parent=self.m_root)
        )
        return bool(default if value is None else value)

    def Choose(self, prompt, items, default_value=None):
        from tkinter import simpledialog

        default_index = 1
        lines = [prompt]
        for index, item in enumerate(items, start=1):
            label, value = item
            mark = "*" if value == default_value else " "
            lines.append("%s %d. %s" % (mark, index, label))
            if value == default_value:
                default_index = index

        raw = self._call_on_main(
            lambda: simpledialog.askstring(
                "请选择", "\n".join(lines), initialvalue=str(default_index),
                parent=self.m_root,
            )
        )
        if raw is None or raw.strip() == "":
            return items[default_index - 1][1]
        try:
            choice = int(raw.strip())
        except ValueError:
            raise ScriptError("请输入列表中的数字")
        if choice < 1 or choice > len(items):
            raise ScriptError("选择超出范围: %s" % raw)
        return items[choice - 1][1]

    def Pause(self, prompt="按 Enter 继续..."):
        """GUI 不需要暂停"""
        return

    def SetTitle(self, title):
        self._call_on_main(lambda: self.m_root.title(title))

    def Drain(self):
        """主线程定时把队列内容写入日志区"""
        lines = []
        while True:
            try:
                lines.append(self.m_queue.get_nowait())
            except queue.Empty:
                break
        if not lines:
            return
        self.m_text.configure(state="normal")
        for text, tag in lines:
            if tag:
                self.m_text.insert("end", text, tag)
            else:
                self.m_text.insert("end", text)
        self.m_text.see("end")
        self.m_text.configure(state="disabled")

    def _tag_for_color(self, color):
        if color == COLOR_RED:
            return "error"
        if color == COLOR_YELLOW:
            return "warn"
        if color == COLOR_GREEN:
            return "ok"
        if color == COLOR_BLUE:
            return "info"
        return None

    def _call_on_main(self, func):
        """从工作线程切换到主线程执行对话框"""
        done = threading.Event()
        box = {}

        def wrapper():
            try:
                box["value"] = func()
            except BaseException as error:  # noqa: BLE001
                box["error"] = error
            finally:
                done.set()

        try:
            self.m_root.after(0, wrapper)
        except Exception:  # noqa: BLE001
            return None
        done.wait()
        if "error" in box:
            raise box["error"]
        return box.get("value")


class TeeStream(object):
    """把模块里的 print 输出转发到 GUI 日志区"""

    def __init__(self, console):
        self.m_console = console

    def write(self, text):
        self.m_console.Write(text)
        return len(text)

    def flush(self):
        return

    def isatty(self):
        return False
