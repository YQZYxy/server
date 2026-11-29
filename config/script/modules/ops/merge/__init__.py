#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""合服模块.

把多个源服的数据库合并到目标服:
    1. 停服 (可选)
    2. 备份目标库 (可选)
    3. 导出源库数据 (可选, 默认保存到备份目录)
    4. 按导入模式处理源数据: 跳过 / 直接导入目标库 / 导入到独立库
    5. 把源服的 server_id 写进目标实例的 plugin.merged_server_ids
    6. 启动目标服 (可选)

数据合并规则由业务决定, 这里只做编排与安全兜底:
    合并到已有表时只导出数据 (--no-create-info), 并用 INSERT IGNORE 保证
    主键冲突的行保留目标服数据, 不会删表或中断导入.

按职责拆分:
    constants.py  导入模式
    items.py      源服下拉
    modules.py    Module 定义与流程
"""

from .modules import MergeRunner, MergeServerModule

__all__ = ("MergeRunner", "MergeServerModule")
