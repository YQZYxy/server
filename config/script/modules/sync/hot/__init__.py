#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器热更模块.

不重启进程的前提下更新运行中的服务器:
    1. 把仓库里改过的资源同步到勾选的实例目录
    2. 通过实例网关发送 GM 指令让逻辑服重新加载
        改动 lua 脚本/配置表(lua)/protobuf -> reloadlua
        改动 config/logicconfig 配置表     -> reloadconfig
前端 dist 由网关静态服务直接读取, 同步后刷新页面即可.

用法:
    python auto.py --module hot_update --option instances=s1,s2 --option content=lua,config
    python auto.py --module hot_update --option instances=s1 --option content=lua,protobuf

按职责拆分:
    constants.py  热更内容标识与 GM 指令
    sync.py       实例过滤与各类资源同步
    modules.py    Module 定义与执行流程
"""

from .modules import HotUpdateModule, HotUpdateRunner

__all__ = ("HotUpdateModule", "HotUpdateRunner")
