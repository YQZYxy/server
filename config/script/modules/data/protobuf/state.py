#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""协议生成的共享运行时状态.

拆分前是一个模块级全局 CONFIG 与结果日志; 拆成子包后由这里统一持有,
各子模块只读同一份对象, 避免出现多份副本。
"""

# 运行时由 RunGeneration 注入的配置
CONFIG = {}

# 结果日志, 在脚本末尾统一打印
RESULT_LOG = []


def Log(msg):
    """收集一条结果日志"""
    RESULT_LOG.append(msg)


def ResetResultLog():
    """清空结果日志"""
    RESULT_LOG.clear()


def ApplyConfig(config):
    """原地更新配置, 保持所有子模块引用的是同一个字典"""
    CONFIG.clear()
    CONFIG.update(config)
