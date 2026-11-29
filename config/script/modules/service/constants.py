#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""启停模块的常量与通用小工具."""

import os
import time

from ...core.process import IsPidAlive

# 轮询间隔
POLL_INTERVAL = 0.25

# 发起停止后等待进程退出的超时与轮询间隔, 端口释放前不能急着重新拉起
STOP_WAIT_TIMEOUT = 5.0
STOP_POLL_INTERVAL = 0.1

# 启动后确认服务存活的等待时间: 端口占用/配置错误会在启动瞬间退出
START_VERIFY_DELAY = 1.5

# 启动失败时回显的日志尾部行数
START_FAIL_LOG_LINES = 12

# 回显日志时只读文件末尾这么多字节, 避免整份日志读进内存
TAIL_READ_BYTES = 8192

# 日志窗口进程的 pid 文件后缀, 与服务器进程 pid 文件区分
LOG_WINDOW_PID_SUFFIX = ".tail"

# 手动打开的跟随窗口用另一个后缀, 避免和启动流程开的日志窗口互相顶掉
LOG_FOLLOW_PID_SUFFIX = ".follow"

# 子进程通过这个环境变量知道自己的 pid 记录用哪个后缀
LOG_PID_SUFFIX_ENV = "AUTO_LOG_PID_SUFFIX"

# 日志窗口就绪标记后缀: 窗口完成首屏定位后写入, 启动流程等它出现再拉起服务器
LOG_WINDOW_READY_SUFFIX = ".ready"

# 日志窗口的等待启动标记, 由启动流程通过环境变量告诉窗口: 服务器还没起来, 先等着
LOG_WAIT_START_ENV = "AUTO_LOG_WAIT_START"

# 等待日志窗口就绪的超时秒数
LOG_WINDOW_READY_TIMEOUT = 10.0

# 日志窗口等待服务器进程出现的超时秒数
LOG_WINDOW_START_TIMEOUT = 30.0

# 服务停止后日志窗口保留的秒数, 留时间看清最后的报错
LOG_WINDOW_CLOSE_DELAY = 3.0

# 服务自己的日志目录(相对实例目录), 真正的报错只写在这里, runlog 只有控制台输出
SERVICE_LOG_DIR = "log"

# 读服务日志时向后多读的字节数, 崩溃栈可能比较长
SERVICE_LOG_READ_BYTES = 65536


def NewestLogFile(log_dir):
    """取目录下最新的 .log 文件, 服务按天切日志时用来定位当前文件"""
    try:
        names = os.listdir(log_dir)
    except OSError:
        return None
    newest = None
    newest_time = -1.0
    for name in names:
        if not name.lower().endswith(".log"):
            continue
        path = os.path.join(log_dir, name)
        try:
            mtime = os.path.getmtime(path)
        except OSError:
            continue
        if mtime > newest_time:
            newest, newest_time = path, mtime
    return newest


def LogTailLines(log_path, count, offset=0, read_bytes=TAIL_READ_BYTES):
    """读日志末尾若干行, 启动失败回显用: 优先给报错行, 没有报错就给最后几行

    offset 用来跳过本轮启动之前写下的旧内容, 服务日志是追加写的.
    """
    if not log_path or not os.path.isfile(log_path):
        return []
    try:
        size = os.path.getsize(log_path)
        start = offset if 0 < offset <= size else 0
        start = max(start, size - read_bytes)
        with open(log_path, "rb") as handle:
            handle.seek(start)
            raw = handle.read()
    except OSError:
        return []
    lines = raw.decode("utf-8", errors="replace").splitlines()
    errors = [line for line in lines if "[E]" in line]
    return (errors or lines)[-count:]


def WaitPidExit(pid, timeout):
    """等待 pid 退出, 超时返回 False"""
    deadline = time.time() + max(timeout, 0.0)
    while time.time() < deadline:
        if not IsPidAlive(pid):
            return True
        time.sleep(STOP_POLL_INTERVAL)
    return not IsPidAlive(pid)


def ParseInstanceNames(value):
    """把实例参数统一成名字列表: 兼容列表与逗号分隔字符串"""
    if isinstance(value, (list, tuple)):
        raw_items = value
    else:
        raw_items = str(value or "").replace(";", ",").split(",")
    return [str(item).strip() for item in raw_items if str(item).strip()]
