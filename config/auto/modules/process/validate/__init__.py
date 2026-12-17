#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置验证模块.

改完配置表后, 用工作目录里的服务可执行文件做配置校验:
    1. 读取实例生效配置 (实例配置优先, 否则按实例清单 + 公共配置生成)
    2. 在临时目录生成隔离配置, 不改端口不关集群, 校验真实配置内容
    3. 遍历实例内每个服务, 执行可执行文件 --validate-config
    4. 以进程退出码判定结果, 失败时原样展示校验输出末尾部分

按职责拆分:
    constants.py  校验参数与退出码约定
    tools.py      JSON 读取/合并/继承展开、链接安全删除
    process.py    校验进程的执行与结果收集
    modules.py    Module 定义与流程
"""

from .modules import ValidateConfigModule, ValidateConfigRunner

__all__ = ("ValidateConfigModule", "ValidateConfigRunner")
