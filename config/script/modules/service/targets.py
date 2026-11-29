#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""实例清单过滤与前端运行目录定位."""

import os

from ...core.instances import SERVER_GATEWAY, LoadTargets, SelectTargets


def FilterTargets(context, targets, instance_names):
    """按选中的实例名过滤实例清单, 未选择时直接报错"""
    return SelectTargets(context, targets, instance_names)


def SelectedTargets(context, instance_names, all_instances=False):
    """读取实例清单并按勾选结果返回目标, 实例根目录统一使用部署目录"""
    targets, root_dir, _blueprint = LoadTargets(context.settings)
    if all_instances:
        return targets, root_dir
    return FilterTargets(context, targets, instance_names), root_dir


def WebuiRunlogDir(targets):
    """前端 Vite 的 pid 与日志目录, 一定落在实例目录下"""
    for target in targets:
        if SERVER_GATEWAY in target.services:
            return os.path.join(target.path, "runlog")
    if targets:
        return os.path.join(targets[0].path, "runlog")
    return ""
