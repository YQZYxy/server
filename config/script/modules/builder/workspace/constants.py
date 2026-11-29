#!/usr/bin/env python3
# -*- coding: utf-8 -*-
""".vscode 生成相关的常量与默认值."""

from ....core.instances import SERVER_DB, SERVER_GATEWAY, SERVER_GLOBAL, SERVER_LOGIC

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
