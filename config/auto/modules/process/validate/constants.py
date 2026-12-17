#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置校验模式的退出码约定与等待参数.

服务进程支持 --validate-config 时同步执行配置与脚本校验:
    退出码 0 表示校验通过, 非 0 表示校验失败,
    进程输出只用于失败时展示错误诊断, 不再按日志文本判断结果.
"""

# 配置校验模式命令行参数
VALIDATE_CONFIG_FLAG = "--validate-config"

# 校验进程通过时的退出码
VALIDATE_EXIT_OK = 0

# 停止校验进程的等待时间(秒)
STOP_WAIT_SECONDS = 5.0

# 失败时最多保留的输出行数, 防止异常刷屏占内存
OUTPUT_MAX_LINES = 2000
