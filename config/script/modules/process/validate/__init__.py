#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置验证模块.

改完配置表后, 用工作目录那份 logicserver 做一次真实启动验证:
    1. 读取实例生效配置 (实例配置优先, 否则按实例清单 + 公共配置生成)
    2. 在临时目录生成隔离配置 (改用空闲端口并关闭集群/分区), 避免影响正在运行的服务
    3. 拉起 logicserver, 等配置里的监听端口出现"监听成功"日志, 再观察一段时间无失败日志
    4. 成功立即关闭, 失败打印错误日志

按职责拆分:
    constants.py  判定关键字与等待参数
    tools.py      端口申请、JSON 读取/合并/继承展开、链接安全删除
    items.py      验证实例下拉
    process.py    隔离进程的启动/输出/判定/停止
    modules.py    Module 定义与流程
"""

from .modules import ValidateConfigModule, ValidateConfigRunner

__all__ = ("ValidateConfigModule", "ValidateConfigRunner")
