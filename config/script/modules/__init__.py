#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""脚本模块注册表.

模块按功能域放在子包里, 顶层只留不属于某一功能域的单文件模块:
    builder/      编译, 编辑器配置生成
    deploy/       实例生成, 实例配置编辑, 工作目录
    generators/   协议与配置表生成 (protobuf / Lua 绑定 / Luban 导表 / MySQL 表定义)
    maintenance/  备份 / SQL 变更 / 合服 / 打包 / 状态 / GM
    process/      服务器启停, 日志跟随, 日志清理, 配置校验
    sync/         SVN 更新 / 热更

扩展新模块:
    1. 在对应子包里新建模块文件, 继承 core.menu.Module
    2. 在 create_modules() 的列表里追加实例
    3. 命令行菜单编号和 GUI 列表会自动更新

左侧隐藏:
    模块类设置 HIDDEN_IN_MENU = True, 或在 create_modules() 里写成
    SettingsModule(hidden_in_menu=True); 隐藏只作用于 GUI 左侧列表,
    顶部菜单快捷入口与命令行编号仍然可用.

左侧顺序:
    GUI 左侧列表长按拖动调整, 顺序写入配置 ui.module_order, 下次启动沿用.
"""

import os

# 功能域子包, 用于启动时检查目录是否完整
SUBPACKAGES = ("builder", "generators", "deploy", "maintenance", "process", "sync")


def CheckSubpackages():
    """检查功能域子包是否齐全

    用目录同步工具搬运代码时, 名字里带 build / dist / bin 这类词的目录
    常被默认排除, 表现为启动时报 ModuleNotFoundError. 这里提前给出准确提示.
    """
    module_dir = os.path.dirname(os.path.abspath(__file__))
    missing = [
        name
        for name in SUBPACKAGES
        if not os.path.isfile(os.path.join(module_dir, name, "__init__.py"))
    ]
    if missing:
        raise SystemExit(
            "脚本模块子包缺失: %s\n"
            "  期望位置: %s/<子包名>/\n"
            "  请确认代码已完整同步 (同步工具可能默认排除了同名目录)"
            % (", ".join(missing), module_dir)
        )


CheckSubpackages()

from .builder.compile import BuildModule
from .builder.workspace import WorkspaceModule
from .generators.luabindings import LuaBindingsModule
from .generators.protobuf import ProtobufModule
from .generators.dbschema import MysqlDefModule
from .generators.luban import ConfigTableModule
from .deploy.config import DeployConfigModule
from .deploy.workdir import WorkDirModule
from .deploy.instance import DeployModule, ResetDatabaseModule
from .doctor import DoctorModule
from .maintenance.backup import BackupDbModule, RestoreDbModule
from .maintenance.gm import GmModule
from .maintenance.merge import MergeServerModule
from .maintenance.package import PackageModule
from .maintenance.sql_change import SqlChangeModule
from .maintenance.status import StatusModule
from .process import (
    ClearLogsModule,
    LogsModule,
    RestartAllModule,
    RestartModule,
    StartAllModule,
    StartModule,
    StopAllModule,
    StopModule,
)
from .settings_tool import SettingsModule
from .stress import StressModule
from .sync.hot import HotUpdateModule
from .sync.svn import SvnUpdateModule
from .process.validate import ValidateConfigModule


def create_modules():
    """返回按菜单顺序排列的模块"""
    return [
        SvnUpdateModule(),
        BuildModule(),
        RestartModule(),
        StartModule(),
        StopModule(),
        RestartAllModule(),
        StartAllModule(),
        StopAllModule(),
        ConfigTableModule(),
        ValidateConfigModule(),
        HotUpdateModule(),
        MysqlDefModule(),
        ProtobufModule(),
        LuaBindingsModule(),
        LogsModule(),
        ClearLogsModule(),
        StatusModule(),
        GmModule(),
        StressModule(),
        DoctorModule(),
        SettingsModule(),
        WorkDirModule(),
        DeployConfigModule(),
        DeployModule(),
        ResetDatabaseModule(),
        BackupDbModule(),
        RestoreDbModule(),
        SqlChangeModule(),
        MergeServerModule(),
        PackageModule(),
        WorkspaceModule(),
    ]
