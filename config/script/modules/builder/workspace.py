#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编辑器配置生成模块.

.vscode 下的 launch.json / settings.json / c_cpp_properties.json 都是派生文件:
    launch.json           按分区清单生成, 每个实例的每个进程一条调试配置
    settings.json         编辑器/终端/CMake Tools 通用设置
    c_cpp_properties.json 按服务生成 IntelliSense 的 include 与宏

构建与创建服务器后自动刷新.
"""

import json
import os

from ...core.errors import ModuleError, ScriptError
from ...core.instances import (
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    LoadTargets,
)
from ...core.menu import Module, Option
from ...core.platform_utils import EXE_SUFFIX
from ...core.settings import write_json

# 生成文件所在目录
VSCODE_DIR_NAME = ".vscode"

# 生成的文件名
LAUNCH_FILE_NAME = "launch.json"
SETTINGS_FILE_NAME = "settings.json"
CPP_PROPERTIES_FILE_NAME = "c_cpp_properties.json"

# 本地记录键前缀, 编辑器参数写在 AUTO_LOCAL_STATE_FILE_NAME 的 workspace 节点下
LOCAL_PREFIX = "workspace"

# 服务的默认源码目录
DEFAULT_SERVICE_DIRS = {
    SERVER_GATEWAY: "gatewayserver",
    SERVER_LOGIC: "logicserver",
    SERVER_DB: "dbserver",
    SERVER_GLOBAL: "globalserver",
}

# 所有服务共享的默认 include
DEFAULT_SHARED_INCLUDES = (
    "${workspaceFolder}/share",
    "${workspaceFolder}/share/protobuf/src",
    "${workspaceFolder}/share/abseil",
    "${workspaceFolder}/share/protobuf/third_party/utf8_range",
    "${workspaceFolder}/include",
)

# 逻辑服默认的 Lua 头文件
DEFAULT_LOGIC_INCLUDES = (
    "${workspaceFolder}/share/lua",
    "${workspaceFolder}/share/lua/lua-5.4",
    "${workspaceFolder}/share/lua/lua-protobuf",
)

# 数据服默认的 MySQL 头文件, 与 dbserver/CMakeLists.txt 的 include 目录保持一致
DEFAULT_DB_INCLUDES = (
    "${workspaceFolder}/dbserver/mysqlconnector",
    "${workspaceFolder}/include/db",
)

# 全局服默认的 CUDA 头文件, 本机安装路径, 换机器可在编辑器配置模块里改
DEFAULT_GLOBAL_INCLUDES = (
    "C:/Program Files/NVIDIA GPU Computing Toolkit/CUDA/v13.3/include",
)

# IntelliSense 默认宏
DEFAULT_CPP_DEFINES = (
    "WIN32", "_WIN32", "_WINDOWS", "_CONSOLE", "_DEBUG",
    "UNICODE", "_UNICODE",
    "_SCL_SECURE_NO_WARNINGS", "_CRT_SECURE_NO_WARNINGS",
)

# agent 调试的默认记忆目录
DEFAULT_AGENT_MEMORY_DIR = "D:/YQZY/agent_memory"

# 前端调试默认地址
DEFAULT_WEBUI_URL = "http://localhost:5173"

# 列表型参数的分隔符
LIST_SEPARATOR = ";"

# 服务目录映射的连接符
SERVICE_DIR_SEPARATOR = "="

# 默认排除规则: 资源管理器 / 全局搜索 / 文件监控 各一份, 都可以在模块参数里增删
DEFAULT_FILES_EXCLUDE = (
    "**/.git",
    "**/__pycache__",
    "**/build",
    "**/.vs",
    "**/ipch",
    "**/*.pdb",
    "**/*.lib",
    "**/*.dll",
    "**/*.obj",
    "**/*.tlog",
    "**/lib",
    "**/debug/**",
    "**/release/",
    "**/node_modules/",
    "**/dist/",
    "include/",
    "luban-4.5.0/",
)

# 全局搜索默认排除
DEFAULT_SEARCH_EXCLUDE = (
    "**/build/**",
    "**/.vs/**",
    "**/lib/**",
    "**/node_modules/",
    "**/dist/",
    "luban-4.5.0/",
    "**/.git/**",
    "**/ipch/**",
    "**/.pb**",
)

# 文件监控默认排除
DEFAULT_WATCHER_EXCLUDE = (
    "**/build/**",
    "**/.vs/**",
    "**/lib/**",
    "**/node_modules/",
    "**/dist/",
    "luban-4.5.0/",
    "**/.git/**",
)

# settings.json 固定内容, 排除规则由模块参数生成
SETTINGS_TEMPLATE = {
    "C_Cpp.files.exclude": {
        "**/build/**": True,
    },
    "files.encoding": "utf8",
    "files.autoGuessEncoding": False,
    "editor.minimap.enabled": True,
    "workbench.startupEditor": "none",
    "terminal.integrated.defaultProfile.windows": "PowerShell",
    "js/ts.tsserver.experimental.enableProjectDiagnostics": False,
    "terminal.integrated.profiles.windows": {
        "PowerShell": {
            "source": "PowerShell",
            "args": [
                "-NoExit",
                "-Command",
                "chcp 65001 | Out-Null; [Console]::OutputEncoding = [System.Text.Encoding]::UTF8; "
                "$PSDefaultParameterValues['*:Encoding'] = 'utf8'",
            ],
        },
        "Windows Terminal": {
            "path": "wt.exe",
            "args": [],
        },
    },
    "terminal.integrated.fontFamily": "Consolas",
    "terminal.integrated.env.windows": {
        "PYTHONIOENCODING": "utf-8",
    },
    "Lua.diagnostics.globalsRegex": [
        "^cpp_",
    ],
    "C_Cpp.default.compilerPath": "cl.exe",
    "cmake.useCMakePresets": "always",
}


def ServiceDirDefaults():
    """服务目录映射的默认值, 列表里每条是 服务名=目录"""
    return [
        "%s%s%s" % (name, SERVICE_DIR_SEPARATOR, path)
        for name, path in DEFAULT_SERVICE_DIRS.items()
    ]


def ParseList(value):
    """列表参数或分号/换行分隔的文本转成列表, 统一成正斜杠路径"""
    if isinstance(value, (list, tuple)):
        items = []
        for item in value:
            text = str(item).strip().replace("\\", "/")
            if text:
                items.append(text)
        return items

    items = []
    text = str(value or "").replace("\r", "").replace("\n", LIST_SEPARATOR)
    for chunk in text.split(LIST_SEPARATOR):
        item = chunk.strip().replace("\\", "/")
        if item:
            items.append(item)
    return items


def ParseServiceDirs(text):
    """解析服务目录映射, 缺失或写错的服务回退默认目录"""
    service_dirs = dict(DEFAULT_SERVICE_DIRS)
    for chunk in ParseList(text):
        name, separator, path = chunk.partition(SERVICE_DIR_SEPARATOR)
        name = name.strip()
        path = path.strip()
        if not separator or not name or not path:
            continue
        service_dirs[name] = path
    return service_dirs


def WebuiUrlItems(context):
    """前端调试地址下拉: 各网关实例的访问地址, 也允许直接输入其它地址"""
    items = []
    try:
        targets, _root, _blueprint = LoadTargets(context.settings)
    except ScriptError:
        targets = []

    for target in targets:
        if SERVER_GATEWAY not in target.services:
            continue
        port = target.node.Port("gateway")
        if not isinstance(port, int) or port <= 0:
            continue
        url = "http://127.0.0.1:%d" % port
        items.append(("%s -> %s" % (target.name, url), url))
    return items


class WorkspaceModule(Module):
    """生成 .vscode 下的调试与编辑器配置"""

    ID = "workspace"
    TITLE = "生成.vscode配置"
    DESCRIPTION = "按分区清单生成 .vscode 下的 launch/settings/c_cpp_properties"

    # 参数只影响本机的编辑器体验, 全部写进本地记录文件 autolocalconfig.json
    OPTIONS = (
        Option(
            "service_dirs", "服务源码目录", "list",
            default_from=LOCAL_PREFIX + ".service_dirs",
            default=ServiceDirDefaults(),
            local=True,
            help_text="每行一条, 格式 服务名=目录, 决定 IntelliSense 的源码目录",
        ),
        Option(
            "shared_includes", "公共服务附加 include", "list",
            default_from=LOCAL_PREFIX + ".shared_includes",
            default=[],
            local=True,
            help_text="每行一个目录, 追加到每个服务的 includePath",
        ),
        Option(
            "logic_includes", "逻辑服附加 include", "list",
            default_from=LOCAL_PREFIX + ".logic_includes",
            default=[],
            local=True,
            help_text="每行一个目录, 追加到 logicserver 与 allserver",
        ),
        Option(
            "db_includes", "数据服附加 include", "list",
            default_from=LOCAL_PREFIX + ".db_includes",
            default=[],
            local=True,
            help_text="每行一个目录, 追加到 dbserver 与 allserver",
        ),
        Option(
            "global_includes", "全局服 include", "list",
            default_from=LOCAL_PREFIX + ".global_includes",
            default=list(DEFAULT_GLOBAL_INCLUDES),
            local=True,
            help_text="每行一个目录, CUDA 等本机头文件, 全部删除则不添加",
        ),
        Option(
            "extra_defines", "附加编译宏", "list",
            default_from=LOCAL_PREFIX + ".extra_defines",
            default=[],
            local=True,
            help_text="每行一个宏, 追加到 IntelliSense 的 defines",
        ),
        Option(
            "agent_memory_dir", "agent 记忆目录", "string",
            default_from=LOCAL_PREFIX + ".agent_memory_dir",
            default=DEFAULT_AGENT_MEMORY_DIR,
            local=True,
            help_text="agent 调试配置里 WEBUI_MEMORY_DIR 的值",
        ),
        Option(
            "webui_url", "前端调试地址", "choice",
            default_from=LOCAL_PREFIX + ".webui_url",
            default=DEFAULT_WEBUI_URL,
            items=WebuiUrlItems,
            editable=True,
            local=True,
            help_text="可选各网关实例地址, 也可直接输入其它地址",
        ),
        Option(
            "files_exclude", "资源管理器排除", "list",
            default_from=LOCAL_PREFIX + ".files_exclude",
            default=list(DEFAULT_FILES_EXCLUDE),
            local=True,
            help_text="每行一条 glob, 生成 settings.json 的 files.exclude, 全部删除表示不排除",
        ),
        Option(
            "search_exclude", "全局搜索排除", "list",
            default_from=LOCAL_PREFIX + ".search_exclude",
            default=list(DEFAULT_SEARCH_EXCLUDE),
            local=True,
            help_text="每行一条 glob, 生成 settings.json 的 search.exclude, 全部删除表示不排除",
        ),
        Option(
            "watcher_exclude", "文件监控排除", "list",
            default_from=LOCAL_PREFIX + ".watcher_exclude",
            default=list(DEFAULT_WATCHER_EXCLUDE),
            local=True,
            help_text="每行一条 glob, 生成 settings.json 的 files.watcherExclude, 全部删除表示不排除",
        ),
    )

    def Run(self, context, options):
        names = GenerateWorkspace(context.settings, context.console, options)
        if names:
            context.console.Success("  已生成: %s" % ", ".join(names))
        else:
            context.console.Success("  编辑器配置已是最新")
        return 0


def ResolveLocal(settings):
    """读取本地记录里的编辑器参数, 缺失时用模块默认值"""
    local = {}
    for option in WorkspaceModule.OPTIONS:
        value = settings.LocalValue(option.default_from, option.m_default)
        local[option.name] = option.Coerce(value)
    return local


def ResolveIncludeFolder(project_root, path):
    """把 includePath 条目解析成本地目录, 无法本地解析时返回空串"""
    root_token = "${workspaceFolder}"
    if root_token in path:
        tail = path.split(root_token, 1)[1].lstrip("/\\")
    elif path.startswith("${"):
        # 其它变量(如 ${env:...})在生成阶段无法解析
        return ""
    elif os.path.isabs(path):
        return path
    else:
        tail = path.lstrip("/\\")

    # 去掉通配符, 只校验真实存在的前缀
    for suffix in ("/**", "/*"):
        if tail.endswith(suffix):
            tail = tail[: -len(suffix)]
    if not tail:
        return ""
    return os.path.join(project_root, tail.replace("/", os.sep).replace("\\", os.sep))


def CheckIncludePaths(settings, data, console=None, warnings=None):
    """校验 includePath 里的本地路径都存在, 返回不存在的路径列表

    支持三种写法: ${workspaceFolder}/xxx (相对项目根), 绝对路径, 以及
    手填的相对路径(同样按项目根解析). 含其它变量的条目(如 ${env:...})跳过.
    配置里留一个不存在的路径时, 编辑器只会提示"无法找到", 很难看出是脚本
    生成的默认值错了, 所以生成时主动检查一遍.
    """
    missing = []
    for configuration in data.get("configurations") or []:
        for raw in configuration.get("includePath") or []:
            path = str(raw).strip()
            if not path:
                continue
            folder = ResolveIncludeFolder(settings.project_root, path)
            if not folder:
                continue
            if not os.path.exists(folder) and path not in missing:
                missing.append(path)

    if missing and console is not None:
        for path in missing:
            console.Warn("  [workspace] include 路径不存在: %s" % path)
    if missing and warnings is not None:
        warnings.extend(missing)
    return missing


def GenerateWorkspace(settings, console=None, options=None):
    """生成 .vscode 下的三个配置文件, 返回有变化的文件名

    options 为空时从本地记录读取, 构建/创建服务器自动刷新都走这条路径.
    """
    local = ResolveLocal(settings)
    if options:
        local.update({key: value for key, value in options.items() if key in local})

    vscode_dir = os.path.join(settings.project_root, VSCODE_DIR_NAME)
    os.makedirs(vscode_dir, exist_ok=True)

    cpp_properties = BuildCppProperties(local)
    CheckIncludePaths(settings, cpp_properties, console)

    changed = []
    files = (
        (LAUNCH_FILE_NAME, BuildLaunchConfig(settings, local)),
        (SETTINGS_FILE_NAME, BuildSettings(local)),
        (CPP_PROPERTIES_FILE_NAME, cpp_properties),
    )
    for name, data in files:
        path = os.path.join(vscode_dir, name)
        if WriteJsonIfChanged(path, data):
            changed.append(name)
            if console:
                console.Line("  %-24s write" % name)
    return changed


def BuildSettings(local):
    """settings.json: 三段排除规则由参数生成, 其余是固定模板"""
    settings = {
        "files.exclude": BuildExcludeMap(local.get("files_exclude")),
        "search.exclude": BuildExcludeMap(local.get("search_exclude")),
        "files.watcherExclude": BuildExcludeMap(local.get("watcher_exclude")),
    }
    settings.update(SETTINGS_TEMPLATE)
    return settings


def BuildExcludeMap(text):
    """分号分隔的 glob 转成排除表, 空字符串表示不排除任何路径"""
    return dict.fromkeys(ParseList(text), True)


def BuildLaunchConfig(settings, local):
    """按分区清单生成 launch.json"""
    targets, _root, _blueprint = LoadTargets(settings)
    prefix = DeployPrefix(settings)

    configurations = FixedLaunchConfigs(local)
    compounds = []
    gateway_instance = ""
    for target in targets:
        names = []
        for service in target.services:
            name = "%s: %s" % (target.name, service)
            configurations.append(
                {
                    "name": name,
                    "type": "cppvsdbg",
                    "request": "launch",
                    # 与实例无关, 可执行文件只有部署根一份
                    "program": "%s/%s%s" % (prefix, service, EXE_SUFFIX),
                    "args": [],
                    "console": "integratedTerminal",
                    # 工作目录是实例目录, 服务器按工作目录读取 config/serverconfig.json
                    "cwd": "%s/%s" % (prefix, target.name),
                }
            )
            names.append(name)
            if service == SERVER_GATEWAY and not gateway_instance:
                gateway_instance = target.name
        compounds.append(
            {
                "name": "%s: 全部进程" % target.name,
                "configurations": names,
            }
        )

    if gateway_instance:
        gateway_config = "%s: %s" % (gateway_instance, SERVER_GATEWAY)
        compounds.append(
            {
                "name": "前端调试",
                "configurations": [gateway_config, "webui"],
            }
        )
        compounds.append(
            {
                "name": "前端+agent调试",
                "configurations": ["agent", gateway_config, "webui"],
            }
        )

    return {
        "version": "0.2.0",
        "configurations": configurations,
        "compounds": compounds,
    }


def FixedLaunchConfigs(local):
    """与服务器实例无关的固定调试项"""
    return [
        {
            "name": "agent",
            "type": "debugpy",
            "request": "launch",
            "program": "${workspaceFolder}/client/agent/server.py",
            "console": "internalConsole",
            "internalConsoleOptions": "openOnSessionStart",
            "justMyCode": False,
            "env": {
                "WEBUI_MEMORY_DIR": local["agent_memory_dir"],
            },
        },
        {
            "name": "webui",
            "type": "msedge",
            "request": "launch",
            "url": local["webui_url"],
            "webRoot": "${workspaceFolder}/client/webui/src",
            "sourceMapPathOverrides": {
                "/@fs/*": "${workspaceFolder}/*",
                "/src/*": "${workspaceFolder}/client/webui/src/*",
            },
        },
    ]


def BuildCppProperties(local):
    """按服务生成 IntelliSense 配置"""
    service_dirs = ParseServiceDirs(local.get("service_dirs"))
    configurations = [
        CppConfiguration(SERVER_GATEWAY, service_dirs, local),
        CppConfiguration(SERVER_LOGIC, service_dirs, local),
        CppConfiguration(SERVER_GLOBAL, service_dirs, local),
        CppConfiguration(SERVER_DB, service_dirs, local),
        CppConfiguration("", service_dirs, local),
    ]
    return {
        "configurations": configurations,
        "version": 4,
    }


def CppConfiguration(service, service_dirs, local):
    """单个 IntelliSense 配置, service 为空表示全部服务器"""
    shared = list(DEFAULT_SHARED_INCLUDES) + ParseList(local.get("shared_includes"))
    logic = list(DEFAULT_LOGIC_INCLUDES) + ParseList(local.get("logic_includes"))
    db = list(DEFAULT_DB_INCLUDES) + ParseList(local.get("db_includes"))
    global_extra = ParseList(local.get("global_includes"))

    if service:
        name = service
        includes = ["${workspaceFolder}", "${workspaceFolder}/%s/**" % service_dirs[service]]
        if service == SERVER_LOGIC:
            includes.extend(logic)
        elif service == SERVER_DB:
            includes.extend(db)
        elif service == SERVER_GLOBAL:
            includes.extend(global_extra)
        includes.extend(shared)
    else:
        name = "allserver"
        includes = ["${workspaceFolder}"]
        includes.extend(
            "${workspaceFolder}/%s/**" % service_dirs[item] for item in DEFAULT_SERVICE_DIRS
        )
        includes.extend(logic)
        includes.extend(shared)
        includes.extend(db)
        includes.extend(global_extra)

    defines = list(DEFAULT_CPP_DEFINES)
    for define in ParseList(local.get("extra_defines")):
        if define not in defines:
            defines.append(define)

    return {
        "name": name,
        "includePath": includes,
        "defines": defines,
        "compilerPath": "cl.exe",
        "cStandard": "c11",
        "cppStandard": "c++17",
        "intelliSenseMode": "windows-msvc-x64",
        "browse": {
            "path": ["${workspaceFolder}"],
            "limitSymbolsToIncludedHeaders": True,
        },
    }


def DeployPrefix(settings):
    """部署目录在 json 里的写法, 项目内用 ${workspaceFolder} 相对路径"""
    deploy_dir = str(settings.deploy_dir or "").strip()
    if not deploy_dir:
        raise ModuleError("尚未选择部署目录, 请先运行 python auto.py 选择")

    root = os.path.abspath(settings.project_root)
    target = os.path.abspath(deploy_dir)
    try:
        relative = os.path.relpath(target, root)
    except ValueError:
        relative = ""
    if relative and not relative.startswith(".."):
        return "${workspaceFolder}/" + relative.replace("\\", "/")
    return target.replace("\\", "/")


def WriteJsonIfChanged(path, data):
    """内容有变化才写文件, 避免每次构建都刷新时间戳"""
    text = json.dumps(data, ensure_ascii=False, indent=4) + "\n"
    old = ""
    if os.path.isfile(path):
        with open(path, "r", encoding="utf-8") as handle:
            old = handle.read()
    if old == text:
        return False
    write_json(path, data)
    return True
