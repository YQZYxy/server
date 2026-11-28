#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器实例生成与部署模块.

读取部署目录中的脚本配置副本、服务器公共配置与分区清单.

部署目录布局:
  <deploy_dir>/                     可执行文件, PDB 与运行库只保留一份
    <exe>  *.pdb  *.dll
    serverbaseconfig.json           公共骨架, 全部实例共用一份
    serverlistconfig.json           分区清单, 网关生成选服列表需要
  <deploy_dir>/<name>/              实例目录只放配置与资源
    config/serverconfig.json        只保留本实例差异, extends ../serverbaseconfig.json
    config/logicconfig/             逻辑服需要
    luascript/                      逻辑服需要
    dist/                           网关需要
"""

import copy
import json
import os
import shutil
import subprocess
from pathlib import Path

from ...core.errors import ModuleError
from ...core.coredump import ReportCoreDumpStatus
from ...core.menu import Module, Option
from ...core.options import ConfirmOption, InstanceOption
from ...core.platform_utils import (
    EXE_SUFFIX,
    FindMysql,
    HIDDEN_PROCESS_FLAGS,
    LinkDir,
    RemovePath,
)
from ...core.runner import ModuleRunner
from ...core.settings import SERVER_CONFIG_FILE_NAME, write_json
from ...core.topology import (
    ROLE_GLOBAL_HUB,
    ROLE_SERVER,
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_LOGIC,
    LoadTopology,
)
from ..builder.workspace import GenerateWorkspace

# 运行时由 DeployRunner 注入的路径, 全部来自脚本配置
ROOT_DIR = None
SERVER_LIST_PATH = None
BASECONFIG_PATH = None
MYSQL_SCHEMA_PATH = None
SETTINGS = None
MYSQL_PORT = 3306
MYSQL_CHARSET = "utf8mb4"
MYSQL_SEARCH_VERSIONS = []

# 可执行文件后缀
EXE_EXT = EXE_SUFFIX

# 节点类型, 与 PLUGIN_NODE_TYPE 保持一致
NODE_TYPE_GATEWAY = 1
NODE_TYPE_LOGIC = 2
NODE_TYPE_GLOBAL = 3
NODE_TYPE_DB = 4

SERVICE_NODE_TYPE = {
    "gatewayserver": NODE_TYPE_GATEWAY,
    "logicserver": NODE_TYPE_LOGIC,
    "globalserver": NODE_TYPE_GLOBAL,
    "dbserver": NODE_TYPE_DB,
}

# 各进程运行需要的资源目录: (仓库内源路径, 实例内目标路径)
# 实际内容由 ConfigurePaths 根据脚本配置填充
SERVICE_RESOURCES = {}


def ConfigurePaths(settings):
    """把配置中的路径注入到本模块"""
    global ROOT_DIR, SERVER_LIST_PATH, BASECONFIG_PATH, MYSQL_SCHEMA_PATH
    global SETTINGS, MYSQL_PORT, MYSQL_CHARSET
    global MYSQL_SEARCH_VERSIONS, SERVICE_RESOURCES

    SETTINGS = settings
    ROOT_DIR = Path(settings.project_root)
    SERVER_LIST_PATH = Path(settings.Path("paths.server_list", must_exist=True))
    BASECONFIG_PATH = Path(settings.Path("paths.baseconfig", must_exist=True))
    MYSQL_SCHEMA_PATH = Path(settings.Path("paths.mysql_schema", must_exist=True))
    MYSQL_PORT = int(settings.Require("deploy.mysql_port"))
    MYSQL_CHARSET = str(settings.Require("deploy.mysql_character_set"))
    MYSQL_SEARCH_VERSIONS = list(settings.Get("deploy.windows_mysql_search_versions", list))
    SERVICE_RESOURCES = {
        "logicserver": [
            (settings.Path("paths.logic_config_dir"), "config/logicconfig"),
            (settings.Path("paths.luascript_dir"), "luascript"),
        ],
        "gatewayserver": [
            (settings.Path("paths.webui_dist"), "dist"),
        ],
    }

# 不参与 RPC 通道的进程, 避免同一实例目录多进程抢占同一个 RPC 端口
RPC_DISABLED_SERVICES = ("gatewayserver", "dbserver")


def load_json(path):
    with open(path, "r", encoding="utf-8-sig") as handle:
        return json.load(handle)


def build_instance_config(node, topology, base):
    """生成实例差异配置, 公共部分由 extends 继承"""
    zone_id = node.zone_id
    instance_id = base["plugin"]["node"]["instance_id"]
    peers = topology.PeersOf(node)

    # 只声明本实例实际会启动的进程身份, 其余进程不会启动也不需要配置
    services = {}
    for exe in node.executables:
        entry = {
            "node_type": SERVICE_NODE_TYPE[exe],
            "server_id": node.server_id,
            "instance_id": instance_id,
        }
        if exe in RPC_DISABLED_SERVICES:
            entry["rpc"] = {"enabled": False}
        services[exe] = entry

    # 只有分区内、且加入集群的普通服需要分区视图
    if node.role == ROLE_SERVER and SERVER_LOGIC in services and node.Port("rpc") > 0:
        zone_server_ids = [
            item.server_id
            for group in topology.zones
            if group.zone_id == zone_id
            for item in group.nodes
            if item.role == ROLE_SERVER and item.Port("rpc") > 0
        ]
        services[SERVER_LOGIC]["zone"] = {
            "enabled": True,
            "zones": [
                {
                    "zone_id": zone_id,
                    "server_ids": zone_server_ids,
                    "hub_name": "",
                }
            ],
        }

    ports = node.ports
    config = {
        # 实例目录 deploy_dir/<name>/config, 公共骨架在部署根, 需要往上两层
        "extends": "../../%s" % BASECONFIG_PATH.name,
    }
    # 只写本实例实际启动进程的配置段: 中心服只有 globalserver, 不再写网关/逻辑/数据段
    if SERVER_GATEWAY in node.executables:
        config["gatewayserver"] = {"ListenPort": ports["gateway"]}
    if SERVER_LOGIC in node.executables:
        logic_config = {
            "ListenPort": ports["logic"],
            "ServerId": node.server_id,
        }
        # ue 端口只有普通服注册, 跨服不写该字段
        if node.role == ROLE_SERVER:
            logic_config["UeListenPort"] = ports["ue"]
        config["logicserver"] = logic_config
    if SERVER_DB in node.executables:
        config["dbserver"] = {
            "ListenPort": ports["db"],
            "Counter": {"DBName": node.db_name},
        }
    config["plugin"] = {
        "node": {
            "zone_id": zone_id,
            "server_id": node.server_id,
            "node_type": node.node_type,
            "instance_id": instance_id,
        },
        # 没有 rpc 端口表示不加入集群: 关闭 rpc, 不监听, 不连上级中心
        "rpc": {
            "enabled": True,
            "listen_port": ports["rpc"],
            "peers": peers,
        }
        if node.Port("rpc") > 0
        else {"enabled": False},
        "zone": {"enabled": False, "zones": []},
        "services": services,
    }
    return config


def merge_json(base, overlay):
    """与 ConfigInheritance::MergeJson 保持一致: 对象递归合并, 其它类型整体覆盖"""
    if isinstance(base, dict) and isinstance(overlay, dict):
        for key, value in overlay.items():
            if key in base:
                base[key] = merge_json(base[key], value)
            else:
                base[key] = copy.deepcopy(value)
        return base
    return copy.deepcopy(overlay)


def validate_merged(merged, node, topology=None):
    errors = []
    name = node.name

    # 只校验本实例实际启动进程的配置段, 中心服只有 globalserver, 没有其余段
    for section in ("gatewayserver", "logicserver", "dbserver"):
        if section in node.executables and not isinstance(merged.get(section), dict):
            errors.append(f"{name}: 缺少 {section}")

    if SERVER_LOGIC in node.executables and \
            (merged.get("logicserver") or {}).get("ServerId") != node.server_id:
        errors.append(f"{name}: logicserver.ServerId 与 server_id 不一致")

    if SERVER_DB in node.executables:
        counter = (merged.get("dbserver") or {}).get("Counter") or {}
        for key in ("DBName", "UserName", "Password", "AddrIP"):
            if not isinstance(counter.get(key), str) or not counter.get(key):
                errors.append(f"{name}: dbserver.Counter.{key} 缺失")
        if counter.get("DBName") != node.db_name:
            errors.append(f"{name}: dbserver.Counter.DBName 与 db_name 不一致")

    plugin = merged.get("plugin") or {}
    rpc = plugin.get("rpc") or {}
    if node.Port("rpc") > 0:
        if rpc.get("listen_port") != node.Port("rpc"):
            errors.append(f"{name}: plugin.rpc.listen_port 不一致")
    elif rpc.get("enabled") is not False:
        errors.append(f"{name}: rpc 端口为 0 时应关闭 plugin.rpc")
    # 单向上行链: rpc 为 0 或没有可连的上一级中心时不连
    if topology is not None:
        expected_peers = len(topology.PeersOf(node))
    else:
        expected_peers = 0 if (node.role == ROLE_GLOBAL_HUB or node.Port("rpc") <= 0) else 1
    peers = rpc.get("peers") or []
    if len(peers) != expected_peers:
        errors.append(f"{name}: peers 数量应为 {expected_peers}, 实际 {len(peers)}")

    services = plugin.get("services") or {}
    for exe in node.executables:
        service = services.get(exe)
        if not isinstance(service, dict):
            errors.append(f"{name}: 缺少 services.{exe}")
            continue
        if service.get("node_type") != SERVICE_NODE_TYPE[exe]:
            errors.append(f"{name}: services.{exe}.node_type 不一致")
        if service.get("server_id") != node.server_id:
            errors.append(f"{name}: services.{exe}.server_id 不一致")
        if exe in RPC_DISABLED_SERVICES:
            if (service.get("rpc") or {}).get("enabled") is not False:
                errors.append(f"{name}: services.{exe}.rpc 应关闭")

    return errors


def resolve_deploy_dir(settings):
    """返回 (部署目录, 错误说明)"""
    raw = str(settings.deploy_dir or "").strip()
    if not raw:
        return None, "尚未选择部署目录"
    deploy_dir = Path(raw)
    if not deploy_dir.is_dir():
        return None, "%s 目录不存在" % deploy_dir

    # 按构建产物清单检查, 避免 Linux 下 glob("*") 把配置目录误认为可执行文件
    sub_projects = settings.Get("build.sub_projects", list)
    if not sub_projects:
        return None, "build.sub_projects 必须是非空数组"
    if not any((deploy_dir / (str(name) + EXE_EXT)).is_file() for name in sub_projects):
        return None, "%s 目录里没有可执行文件" % deploy_dir
    return deploy_dir, ""


def remove_path(path):
    RemovePath(str(path))


def link_dir(src, dst):
    return LinkDir(str(src), str(dst))


def deploy_resources(instance_dir, node, use_link):
    results = []
    for exe in node.executables:
        for src_rel, dst_rel in SERVICE_RESOURCES.get(exe, []):
            src = ROOT_DIR / src_rel
            dst = instance_dir / dst_rel
            if not src.is_dir():
                continue
            if dst.exists() or dst.is_symlink():
                continue
            if use_link and link_dir(src, dst):
                results.append((dst_rel, "link"))
            else:
                shutil.copytree(src, dst)
                results.append((dst_rel, "copy"))
    return results


def filter_nodes(context, nodes, instance_names):
    """按勾选的实例名过滤节点, 未选择时直接报错"""
    names = [str(name).strip() for name in (instance_names or []) if str(name).strip()]
    if not names:
        raise ModuleError("请至少选择一个服务器")
    selected_names = set(names)
    known_names = {node.name for node in nodes}
    unknown = [name for name in names if name not in known_names]
    if unknown:
        context.console.Warn(
            "  警告: 忽略不可用的服务器: %s" % ", ".join(unknown)
        )
    selected = [node for node in nodes if node.name in selected_names]
    if not selected:
        raise ModuleError("选择的服务器都不可用: %s" % ", ".join(names))
    return selected


# ==============================================
# 数据库操作
# ==============================================
def find_mysql():
    """查找 mysql 客户端, 找不到直接报错"""
    try:
        return FindMysql(
            SETTINGS,
            str(SETTINGS.Require("deploy.mysql_executable")),
            MYSQL_SEARCH_VERSIONS,
        )
    except ModuleError as error:
        raise ModuleError(
            "%s\n  请安装 MySQL 或在 %s 中配置 deploy.mysql_executable"
            % (error, os.path.basename(SETTINGS.config_file))
        ) from error


def mysql_counter(base):
    """数据库连接参数, 取自公共配置的 Counter"""
    counter = base.get("dbserver", {}).get("Counter")
    if not isinstance(counter, dict):
        raise ModuleError("公共配置缺少 dbserver.Counter")
    for key in ("AddrIP", "UserName", "Password"):
        if not isinstance(counter.get(key), str) or not counter.get(key):
            raise ModuleError("公共配置缺少 dbserver.Counter.%s" % key)
    host = counter["AddrIP"].strip()
    if host.startswith("tcp://"):
        host = host[6:]
    return {
        "host": host,
        "port": MYSQL_PORT,
        "user": counter["UserName"].strip(),
        "password": counter["Password"].strip(),
    }


def run_mysql(mysql_exe, counter, args, stdin_path=None, capture=False):
    """执行 mysql 命令, 密码走 MYSQL_PWD 环境变量避免命令行告警"""
    env = os.environ.copy()
    env["MYSQL_PWD"] = counter["password"]
    command = [
        mysql_exe,
        "-h", counter["host"],
        "-P", str(counter["port"]),
        "-u", counter["user"],
        "--default-character-set=%s" % MYSQL_CHARSET,
    ] + args

    stdin_handle = open(stdin_path, "rb") if stdin_path else None
    try:
        # 始终捕获输出, 失败时才能把 mysql 的真实报错带回给调用方
        result = subprocess.run(
            command,
            stdin=stdin_handle,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            env=env,
            check=False,
            # 隐藏子进程控制台, GUI 下不会闪黑框
            creationflags=HIDDEN_PROCESS_FLAGS,
        )
    finally:
        if stdin_handle:
            stdin_handle.close()

    stdout = result.stdout or b""
    stderr = result.stderr or b""
    if isinstance(stdout, bytes):
        stdout = stdout.decode("utf-8", errors="replace")
    if isinstance(stderr, bytes):
        stderr = stderr.decode("utf-8", errors="replace")

    if result.returncode != 0:
        raise RuntimeError((stderr or stdout).strip() or ("mysql 退出码 %d" % result.returncode))
    if capture:
        return stdout
    if stdout.strip():
        print(stdout.rstrip())
    return stdout


def database_exists(mysql_exe, counter, db_name):
    output = run_mysql(
        mysql_exe,
        counter,
        ["-N", "-B", "-e", "SHOW DATABASES LIKE '%s'" % db_name],
        capture=True,
    )
    return db_name in output.split()


def create_database(mysql_exe, counter, db_name):
    run_mysql(
        mysql_exe,
        counter,
        ["-e", "CREATE DATABASE IF NOT EXISTS `%s` DEFAULT CHARACTER SET %s" % (db_name, MYSQL_CHARSET)],
    )


def drop_database(mysql_exe, counter, db_name):
    run_mysql(mysql_exe, counter, ["-e", "DROP DATABASE IF EXISTS `%s`" % db_name])


def import_schema(mysql_exe, counter, db_name):
    if not MYSQL_SCHEMA_PATH.is_file():
        raise ModuleError("找不到建表脚本 %s" % MYSQL_SCHEMA_PATH)
    run_mysql(mysql_exe, counter, [db_name], stdin_path=str(MYSQL_SCHEMA_PATH))


def db_nodes(nodes):
    return [node for node in nodes if SERVER_DB in node.executables]


def prepare_databases(base, nodes, dry_run):
    """为每个带数据服的实例创建数据库, 已存在的库不覆盖"""
    targets = db_nodes(nodes)
    if not targets:
        return

    mysql_exe = find_mysql()
    counter = mysql_counter(base)
    print("数据库: %s:%d" % (counter["host"], counter["port"]))
    for node in targets:
        db_name = node.db_name
        if dry_run:
            print("    %-12s %-22s (dry-run)" % (node.name, db_name))
            continue
        try:
            if database_exists(mysql_exe, counter, db_name):
                print("    %-12s %-22s 已存在, 跳过初始化" % (node.name, db_name))
                continue
            create_database(mysql_exe, counter, db_name)
            import_schema(mysql_exe, counter, db_name)
            print("    %-12s %-22s 已创建并导入表结构" % (node.name, db_name))
        except RuntimeError as error:
            raise ModuleError("%s 数据库初始化失败: %s" % (node.name, error)) from error


def reset_database(base, node):
    """删除并重建指定服的数据库"""
    mysql_exe = find_mysql()
    counter = mysql_counter(base)
    db_name = node.db_name
    print("重置数据库: %s (%s)" % (db_name, node.name))
    try:
        drop_database(mysql_exe, counter, db_name)
        create_database(mysql_exe, counter, db_name)
        import_schema(mysql_exe, counter, db_name)
    except RuntimeError as error:
        raise ModuleError("%s 重置失败: %s" % (db_name, error)) from error
    print("[完成] %s 已重建并导入表结构" % db_name)


# ==============================================
# 模块入口
# ==============================================
class DeployModule(Module):
    """创建或更新服务器实例目录"""

    ID = "deploy"
    TITLE = "创建服务器"
    DESCRIPTION = "勾选服务器并按实例清单生成目录/配置, 并初始化不存在的数据库"

    OPTIONS = (
        Option("link", "资源目录使用链接", "bool",
               default_from="deploy.link"),
        Option("force", "实例目录已存在时删除重建", "bool", default=False),
        Option(
            "update_config",
            "已存在实例只更新 config/%s" % SERVER_CONFIG_FILE_NAME,
            "bool",
            default=False,
        ),
        Option("dry_run", "只校验并打印计划, 不写文件", "bool", default=False),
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
        ConfigurePaths(context.settings)

    def Run(self):
        topology = LoadTopology(self.m_context.settings)
        base = load_json(BASECONFIG_PATH)

        deploy_dir, resolve_error = resolve_deploy_dir(self.m_context.settings)
        if deploy_dir is None:
            raise ModuleError(
                "部署目录不可用 (%s)\n"
                "  当前项目根目录: %s\n"
                "  请确认编译打包与创建服务器在同一个仓库目录/运行环境下执行"
                % (resolve_error, self.m_context.settings.project_root)
            )

        selected_nodes = filter_nodes(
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
            merged = merge_json(copy.deepcopy(base), instance_config)
            merged.pop("extends", None)
            errors.extend(validate_merged(merged, node, topology))
            plans.append((node, instance_config))

        if errors:
            raise ModuleError("实例配置校验失败:\n  " + "\n  ".join(errors))

        self.m_console.Line("  分区清单: %s" % SERVER_LIST_PATH)
        self.m_console.Line(
            "  部署目录: %s (link=%s, force=%s, dry_run=%s)"
            % (deploy_dir, use_link, self.m_options["force"], dry_run)
        )

        created = 0
        skipped = 0
        for node, instance_config in plans:
            instance_dir = deploy_dir / node.name
            if instance_dir.exists() and skip_existing:
                if self.m_options["update_config"] and not dry_run and (instance_dir / "config").is_dir():
                    write_json(instance_dir / "config" / SERVER_CONFIG_FILE_NAME, instance_config)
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
                remove_path(instance_dir)
            instance_dir.mkdir(parents=True, exist_ok=True)

            # 可执行文件与运行库只在部署根保留一份
            missing = [
                exe + EXE_EXT
                for exe in node.executables
                if not (deploy_dir / (exe + EXE_EXT)).is_file()
            ]
            if missing:
                raise ModuleError("%s: 缺少可执行文件 %s" % (node.name, ", ".join(missing)))

            config_dir = instance_dir / "config"
            config_dir.mkdir(parents=True, exist_ok=True)
            write_json(config_dir / SERVER_CONFIG_FILE_NAME, instance_config)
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
        ConfigurePaths(context.settings)

    def Run(self):
        topology = LoadTopology(self.m_context.settings)
        base = load_json(BASECONFIG_PATH)

        targets = db_nodes(topology.nodes)
        if not targets:
            raise ModuleError("分区清单里没有带 dbserver 的实例")

        selected = filter_nodes(
            self.m_context, targets, self.m_options["instances"]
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
