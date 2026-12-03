#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从配置副本生成协议生成器需要的运行时配置."""

import os
import shutil
import subprocess

from ....core.errors import ModuleError
from ....core.platform_utils import HIDDEN_PROCESS_FLAGS, IS_WINDOWS
from .constants import FRONTEND_PROTO_FILE, RANGE_MARKS, TARGETS
from .state import CONFIG


def BuildConfig(settings):
    """从配置副本生成运行时配置"""
    root = settings.project_root
    copy_target = settings.OptionalPath("protobuf.copy_target")
    return {
        "BASE_DIR": root,
        "CONFIG_NAME": os.path.basename(settings.config_file),
        "PROTO_DIR": settings.Path("protobuf.source_dir", must_exist=True),
        "OUTPUT_CPP_DIR": settings.Path("protobuf.cpp_output_dir"),
        "OUTPUT_CPP_MHT": settings.Path("protobuf.cpp_mht_header"),
        "OUTPUT_CPP_PROTOBUF_REGISTER": settings.Path("protobuf.cpp_register_source"),
        "OUTPUT_CPP_PROTOBUF_MSG_MAP": settings.Path("protobuf.cpp_msg_map_header"),
        "OUTPUT_CPP_PROTOBUF_TEMPLATE": settings.Path("protobuf.cpp_template_header"),
        "OUTPUT_LUA_MHT": settings.Path("protobuf.lua_mht_file"),
        "OUTPUT_LUA_PROTO_DIR": settings.Path("protobuf.lua_output_dir"),
        "WEBUI_DIR": settings.Path("paths.webui_dir", must_exist=True),
        "OUTPUT_FRONTEND_PROTOBUF_DIR": settings.Path("protobuf.frontend_output_dir"),
        "OUTPUT_FRONTEND_PROTOBUF_MJS": str(settings.Require("protobuf.frontend_module_file")),
        "OUTPUT_FRONTEND_PROTOBUF_DTS": str(settings.Require("protobuf.frontend_types_file")),
        "FRONTEND_PROTO_FILE": FRONTEND_PROTO_FILE,
        "FRONTEND_OMIT": list(settings.Get("protobuf.frontend_omit", list)),
        "PROTOC_EXECUTABLE": str(settings.Require("protobuf.protoc_executable")),
        "FRONTEND_ENABLED": bool(settings.Require("protobuf.frontend_enabled")),
        "FRONTEND_PROTOBUF_RUNTIME_VERSION": str(
            settings.Require("protobuf.frontend_protobuf_runtime_version")),
        "FRONTEND_PROTOBUF_CLI_VERSION": str(
            settings.Require("protobuf.frontend_protobuf_cli_version")),
        "TARGETS": TARGETS,
        "COPY_ENABLED": bool(settings.Require("protobuf.copy_enabled")),
        "COPY_TARGET": copy_target,
        "COPY_PATTERNS": list(settings.Get("protobuf.copy_patterns", list)),
        "RANGE_MARKS": RANGE_MARKS,
    }


def ResolveTargets(config):
    """将 TARGETS 中的输出目录键解析为实际路径"""
    result = []
    for name, flag, output_key, patterns, recursive in config["TARGETS"]:
        out_dir = config.get(output_key, output_key)
        result.append((name, flag, out_dir, patterns, recursive))
    return result


def _check_protoc():
    """检查 protoc 是否可用, 返回完整路径, 失败直接报错"""
    raw = CONFIG["PROTOC_EXECUTABLE"].strip()
    if not raw:
        raise ModuleError("protobuf.protoc_executable 配置不能为空")

    searched = []
    protoc_path = ""
    if os.path.isabs(raw) or os.sep in raw or (os.altsep and os.altsep in raw):
        candidate = raw if os.path.isabs(raw) else os.path.join(CONFIG["BASE_DIR"], raw)
        candidates = [candidate]
        if IS_WINDOWS and not candidate.lower().endswith(".exe"):
            # Windows 下优先用 .exe, 避免命中同目录的 Linux 版二进制
            candidates = [candidate + ".exe", candidate]
        for item in candidates:
            searched.append(item)
            if os.path.isfile(item):
                protoc_path = item
                break
    else:
        searched.append("PATH:%s" % raw)
        protoc_path = shutil.which(raw) or ""

    if not protoc_path:
        raise ModuleError(
            "未找到 protoc 编译器\n  已尝试: %s\n  请修改工作目录中 %s 副本的 protobuf.protoc_executable"
            % (", ".join(searched), CONFIG["CONFIG_NAME"])
        )

    try:
        result = subprocess.run(
            [protoc_path, "--version"], capture_output=True, text=True, check=False,
            creationflags=HIDDEN_PROCESS_FLAGS
        )
    except OSError as error:
        raise ModuleError("尝试执行 protoc 失败: %s (%s)" % (protoc_path, error)) from error

    if result.returncode == 0:
        print("[信息] 找到 protoc: %s (%s)" % (protoc_path, result.stdout.strip()))
        return protoc_path

    message = "[错误] protoc 执行失败 (returncode=%d): %s" % (result.returncode, protoc_path)
    if result.stderr.strip():
        message += "\n      " + result.stderr.strip()
    if result.returncode < 0:
        message += "\n      提示: 若为 macOS 自带的 protoc, 可能是隔离属性导致被杀"
        message += "\n            可执行: chmod u+w '%s' && xattr -c '%s'" % (protoc_path, protoc_path)
    raise ModuleError(message)
