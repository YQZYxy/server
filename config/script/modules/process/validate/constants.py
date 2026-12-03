#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置验证的判定关键字与等待参数.

成功判据来自 logicserver 实际输出的日志, 与 C++ 侧保持一致:
    IoModuleBase::Listen 打印 "<模块> 监听成功 port:<端口> listen_netid:<id>",
    说明配置已解析并且监听端口已绑定;
    监听成功后再观察一段时间, 期间没有失败日志且进程仍存活才算通过.
"""

# 启动过程轮询间隔(秒)
POLL_INTERVAL = 0.1

# 停止验证进程的等待时间(秒)
STOP_WAIT_SECONDS = 5.0

# 监听成功后继续观察的时间(秒), 让 Lua 初始化等后续步骤有机会报错
START_SETTLE_SECONDS = 1.5

# 进程输出最多保留多少行, 防止异常刷屏占内存
OUTPUT_MAX_LINES = 2000

# 监听成功日志模板, 对应 share/module/network/iomodule.cpp 的 Listen 日志
LISTEN_SUCCESS_TEMPLATE = "监听成功 port:%d"

# 出现即判定为启动失败的关键日志, 文案取自 C++ 侧的 LOG_ERROR / LOG_WARN
FAILURE_MARKERS = (
    # 配置与模块装配
    "创建配置类型失败",
    "加载配置类型失败",
    "加载配置失败",
    "日志模块初始化失败",
    "工作线程模块初始化失败",
    "主线程模块初始化失败",
    "工作线程模块启动失败",
    "主线程模块启动失败",
    "模块启动失败",
    "主程注册失败",
    "Listen error",
    # Lua 初始化与启动
    "初始化Lua管理器失败",
    "初始化LuaStateManager失败",
    "初始化全局lua错误",
    "启动LuaManager失败",
    "启动加载主脚本失败",
    "加载入口主lua脚本失败",
    "Lua初始化失败",
    "启动Lua失败",
    # 主循环运行期
    "主线程模块更新失败",
    "主线程模块处理异常",
    "主线程模块未知异常",
)
