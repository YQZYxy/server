#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""压测业务路径解析.

统一读取脚本配置副本的 stress 节点:
    stress.proto_dir   protoc 生成的 .pb 描述符目录
    stress.report_dir  压测报告输出目录
    stress.state_file  面板状态(地址/端口/历史目标)

proto_dir 相对仓库根解析, report_dir/state_file 相对统一工作目录解析.
"""

import glob
import os

from ..core.errors import ConfigError, ScriptError


class StressStartupError(ScriptError):
    """压测配置/协议错误, 消息本身可以直接展示给用户"""


def _check_proto_dir(proto_dir, settings):
    """proto_dir 必须是目录且存在 .pb 描述符"""
    if not os.path.isdir(proto_dir):
        raise StressStartupError(
            "stress.proto_dir 不是有效目录: %s\n请检查 %s 里的 stress.proto_dir"
            % (proto_dir, settings.config_file)
        )
    if not glob.glob(os.path.join(proto_dir, "*.pb")):
        raise StressStartupError(
            "stress.proto_dir 下没有 .pb 描述符: %s\n"
            "请运行 python auto.py --cli --module protobuf 生成"
            % proto_dir
        )


def load_config(settings):
    """按当前配置对象解析并校验压测路径"""
    try:
        proto_dir = settings.Path("stress.proto_dir")
        report_dir = settings.WorkPath(settings.Require("stress.report_dir"))
        state_file = settings.WorkPath(settings.Require("stress.state_file"))
    except ConfigError as error:
        raise StressStartupError("读取压测配置失败: %s" % error) from error

    _check_proto_dir(proto_dir, settings)
    return {
        "project_root": settings.project_root,
        "proto_dir": proto_dir,
        "report_dir": report_dir,
        "state_file": state_file,
    }
