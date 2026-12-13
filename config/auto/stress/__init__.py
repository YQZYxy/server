#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""压力测试业务包.

面板入口在主界面右侧 (modules/stress.py 的 CreatePanel), 本包只提供业务:
    paths.py      配置路径解析
    protocol.py   proto 描述符与消息编解码
    metrics.py    指标与延迟统计
    bot.py        机器人连接与登录
    scenarios.py  场景注册
    runner.py     压测编排
    sysmon.py     服务端进程采样

扩展场景: 在 stress/scenarios.py 里用 @register_scenario 注册新类, 面板自动识别.
"""

__all__ = [
    "paths",
    "protocol",
    "metrics",
    "bot",
    "scenarios",
    "runner",
    "sysmon",
]
