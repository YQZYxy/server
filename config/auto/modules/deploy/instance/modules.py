#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""创建服务器与重置数据库的 Module 定义与流程."""

import copy

from ....core.coredump import ReportCoreDumpStatus
from ....core.errors import ModuleError
from ....core.file_utils import LoadJson, MergeJson, WriteJson
from ....core.instances import SelectTargets
from ....core.menu import Module, Option
from ....core.options import ConfirmOption, InstanceOption
from ....core.runner import ModuleRunner
from ....core.settings import SERVER_CONFIG_FILE_NAME
from ....core.topology import LoadTopology
from ...builder.workspace import GenerateWorkspace
from . import runtime
from .configgen import build_instance_config, validate_merged
from .consts import EXE_EXT
from .mysql import db_nodes, prepare_databases, reset_database
from .resources import deploy_resources, remove_path, resolve_work_dir


class DeployModule(Module):
    """创建或更新服务器实例目录"""

    ID = "deploy"
    TITLE = "创建服务器"
    DESCRIPTION = "勾选服务器并按实例清单生成目录/配置, 并初始化不存在的数据库"

    OPTIONS = (
        Option("link", "资源目录使用链接", "bool",
               default_from="deploy.link"),
        Option("force", "实例目录已存在时删除重建", "bool",
               default_from="deploy.force", default=False),
        Option(
            "update_config",
            "已存在实例只更新 config/%s" % SERVER_CONFIG_FILE_NAME,
            "bool",
            default_from="deploy.update_config",
            default=False,
        ),
        Option("dry_run", "只校验并打印计划, 不写文件", "bool",
               default_from="deploy.dry_run", default=False),
        Option("init_db", "初始化不存在的数据库", "bool",
               default_from="deploy.create_database"),
        InstanceOption("创建服务器", "deploy.instances"),
    )

    def Run(self, context, options):
        return DeployRunner(context, options).Run()


class ResetDatabaseModule(Module):
    """删除并重建指定实例的数据库"""

    ID = "reset_db"
    TITLE = "重置数据库"
    DESCRIPTION = "勾选服务器, 删除对应数据库并重新导入 sql/xy.sql"

    OPTIONS = (
        ConfirmOption("跳过删除确认"),
        InstanceOption("重置数据库", "reset_db.instances", database_only=True),
    )

    def Run(self, context, options):
        return ResetDatabaseRunner(context, options).Run()


class DeployRunner(ModuleRunner):
    """完整部署流程"""

    def __init__(self, context, options):
        super().__init__(context, options)
        runtime.ConfigurePaths(context.settings)

    def Run(self):
        topology = LoadTopology(self.m_context.settings)
        base = LoadJson(runtime.BASECONFIG_PATH)

        work_dir, resolve_error = resolve_work_dir(self.m_context.settings)
        if work_dir is None:
            raise ModuleError(
                "工作目录不可用 (%s)\n"
                "  当前项目根目录: %s\n"
                "  请确认编译打包与创建服务器在同一个仓库目录/运行环境下执行"
                % (resolve_error, self.m_context.settings.project_root)
            )

        selected_nodes = SelectTargets(
            self.m_context, topology.nodes, self.m_options["instances"]
        )

        use_link = bool(self.m_options["link"])
        skip_existing = bool(self.m_context.settings.Require("deploy.skip_existing")) and not self.m_options["force"]
        dry_run = bool(self.m_options["dry_run"])

        # 先构建并校验全部配置, 校验不过不落盘
        errors = []
        plans = []
        for node in selected_nodes:
            instance_config = build_instance_config(node, topology, base)
            merged = MergeJson(copy.deepcopy(base), instance_config)
            merged.pop("extends", None)
            errors.extend(validate_merged(merged, node, topology))
            plans.append((node, instance_config))

        if errors:
            raise ModuleError("实例配置校验失败:\n  " + "\n  ".join(errors))

        self.m_console.Line("  分区清单: %s" % runtime.SERVER_LIST_PATH)
        self.m_console.Line(
            "  工作目录: %s (link=%s, force=%s, dry_run=%s)"
            % (work_dir, use_link, self.m_options["force"], dry_run)
        )

        created = 0
        skipped = 0
        for node, instance_config in plans:
            instance_dir = work_dir / node.name
            if instance_dir.exists() and skip_existing:
                if self.m_options["update_config"] and not dry_run and (instance_dir / "config").is_dir():
                    WriteJson(instance_dir / "config" / SERVER_CONFIG_FILE_NAME, instance_config)
                    self.m_console.Line(
                        "  [更新配置] %s: config/%s" % (node.name, SERVER_CONFIG_FILE_NAME)
                    )
                else:
                    self.m_console.Line("  [跳过] %s: 目录已存在 %s" % (node.name, instance_dir))
                skipped += 1
                continue

            self.m_console.Step("生成实例 %s" % node.name)
            if dry_run:
                created += 1
                continue

            if instance_dir.exists():
                try:
                    remove_path(instance_dir)
                except OSError as error:
                    raise ModuleError(
                        "%s: 实例目录正在被占用, 请先停止该实例的服务再重建\n  %s\n  %s"
                        % (node.name, instance_dir, error)
                    )
            instance_dir.mkdir(parents=True, exist_ok=True)

            # 可执行文件与运行库只在工作目录保留一份
            missing = [
                exe + EXE_EXT
                for exe in node.executables
                if not (work_dir / (exe + EXE_EXT)).is_file()
            ]
            if missing:
                raise ModuleError("%s: 缺少可执行文件 %s" % (node.name, ", ".join(missing)))

            config_dir = instance_dir / "config"
            config_dir.mkdir(parents=True, exist_ok=True)
            WriteJson(config_dir / SERVER_CONFIG_FILE_NAME, instance_config)
            self.m_console.Line("    %-24s write" % ("config/" + SERVER_CONFIG_FILE_NAME))

            for name, mode_text in deploy_resources(instance_dir, node, use_link):
                self.m_console.Line("    %-24s %s" % (name, mode_text))

            created += 1

        self.m_console.Success("  完成: 生成 %d 个, 跳过 %d 个" % (created, skipped))

        if not dry_run:
            GenerateWorkspace(self.m_context.settings, self.m_console)
            # Linux 部署后顺手确认 core dump 配置, 崩溃才能在实例目录留下 core
            ReportCoreDumpStatus(self.m_console)

        if self.m_options["init_db"]:
            prepare_databases(base, [node for node, _ in plans], dry_run)
        return 0


class ResetDatabaseRunner(ModuleRunner):
    """重置数据库流程"""

    def __init__(self, context, options):
        super().__init__(context, options)
        runtime.ConfigurePaths(context.settings)

    def Run(self):
        topology = LoadTopology(self.m_context.settings)
        base = LoadJson(runtime.BASECONFIG_PATH)

        targets = db_nodes(topology.nodes)
        if not targets:
            raise ModuleError("分区清单里没有带 dbserver 的实例")

        selected = SelectTargets(
            self.m_context, targets, self.m_options["instances"],
            kind="带数据服的实例",
        )

        if not self.m_options["assume_yes"]:
            db_names = ", ".join(node.db_name for node in selected)
            if not self.m_console.Confirm(
                "将删除数据库 %s 并重新导入表结构, 继续?" % db_names, False
            ):
                self.m_console.Line("已取消")
                return 0

        for node in selected:
            reset_database(base, node)
        return 0
