#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""launch.json 生成."""

import os

from ....core.errors import ModuleError
from ....core.instances import SERVER_GATEWAY, LoadTargets
from ....core.platform_utils import EXE_SUFFIX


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
