#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""前端 protobuf 静态模块生成 (pbjs + pbts)."""

import glob
import json
import os
import subprocess

from ....core.errors import ModuleError
from ....core.platform_utils import HIDDEN_PROCESS_FLAGS, IS_WINDOWS
from .state import Log
from .tsgen import generate_protobuf_index_ts


def _read_package_version(package_json_path):
    """读取 package.json 的 version 字段, 读取失败返回空字符串"""
    try:
        with open(package_json_path, "r", encoding="utf-8") as f:
            return json.load(f).get("version", "")
    except Exception:
        return ""


def _check_frontend_toolchain(config):
    """校验前端 protobuf 运行时与 CLI 版本

    生成器与运行时 API 必须匹配, 版本漂移会让生成的静态代码在运行时直接崩溃
    """
    webui_dir = config["WEBUI_DIR"]
    expected_list = (
        ("protobufjs", config["FRONTEND_PROTOBUF_RUNTIME_VERSION"]),
        ("protobufjs-cli", config["FRONTEND_PROTOBUF_CLI_VERSION"]),
    )
    for name, expected in expected_list:
        pkg_path = os.path.join(webui_dir, "node_modules", name, "package.json")
        actual = _read_package_version(pkg_path)
        if actual != expected:
            raise ModuleError(
                "%s 版本不匹配: 期望 %s, 实际 %s, 请在 client/webui 下执行 npm install"
                % (name, expected, actual or "未安装"))
        Log("  [pbjs/pbts] %s 版本校验通过: %s" % (name, actual))


def _resolve_frontend_cli(config, name):
    """解析前端 protobuf CLI 路径

    只使用 client/webui/node_modules 中锁定的版本, 禁止 npx 临时下载
    """
    webui_dir = config["WEBUI_DIR"]
    bin_dir = os.path.join(webui_dir, "node_modules", ".bin")

    if IS_WINDOWS:
        # Windows 下 CLI 是 .cmd 包装脚本, 需要通过 cmd.exe 执行
        candidate = os.path.join(bin_dir, name + ".cmd")
        if os.path.isfile(candidate):
            return [os.environ.get("COMSPEC", "cmd.exe"), "/c", candidate]
    else:
        candidate = os.path.join(bin_dir, name)
        if os.path.isfile(candidate):
            return [candidate]

    raise ModuleError("未找到 %s 下的 %s, 请在 client/webui 下执行 npm install" % (bin_dir, name))


def _generate_frontend_proto(config):
    """生成前端静态 protobuf 模块 (pbjs + pbts + index.ts)"""
    bd = config["BASE_DIR"]
    frontend_proto_dir = os.path.normpath(os.path.join(bd, config["OUTPUT_FRONTEND_PROTOBUF_DIR"]))
    proto_files_glob = os.path.normpath(os.path.join(bd, config["PROTO_DIR"], "*.proto"))
    output_mjs = os.path.join(frontend_proto_dir, config["OUTPUT_FRONTEND_PROTOBUF_MJS"])
    output_dts = os.path.join(frontend_proto_dir, config["OUTPUT_FRONTEND_PROTOBUF_DTS"])

    os.makedirs(os.path.dirname(output_mjs), exist_ok=True)

    # 用 glob 获取所有 .proto 文件的完整路径
    proto_file_list = glob.glob(proto_files_glob)
    if not proto_file_list:
        return

    # 先校验工具链版本, 版本不一致时禁止生成
    _check_frontend_toolchain(config)

    # 使用 protobufjs-cli 的 pbjs 生成静态模块
    try:
        cmd_pbjs = _resolve_frontend_cli(config, "pbjs") + [
                    "-t", "static-module", "-w", "es6",
                    "--force-number", "--keep-case",
                    "-o", output_mjs] + proto_file_list
        subprocess.run(cmd_pbjs, capture_output=True, text=True, check=True,
                       timeout=60, stdin=subprocess.DEVNULL,
                       creationflags=HIDDEN_PROCESS_FLAGS)
        Log(f"  [pbjs] 已生成: {output_mjs}")

        cmd_pbts = _resolve_frontend_cli(config, "pbts") + ["-o", output_dts, output_mjs]
        subprocess.run(cmd_pbts, capture_output=True, text=True, check=True,
                       timeout=60, stdin=subprocess.DEVNULL,
                       creationflags=HIDDEN_PROCESS_FLAGS)
        Log(f"  [pbts] 已生成: {output_dts}")

        # 校验生成代码与运行时 API 是否匹配
        with open(output_mjs, "r", encoding="utf-8") as f:
            generated = f.read()
        if "reader.size()" in generated:
            raise ModuleError("生成的静态模块使用了 reader.size(), 与运行时 protobufjs 版本不匹配")

        # 生成 index.ts: $Properties 类型别名 (消除 .$Properties 后缀)
        index_ts_path = os.path.join(frontend_proto_dir, "index.ts")
        generate_protobuf_index_ts(output_dts, index_ts_path)
    except subprocess.TimeoutExpired:
        raise ModuleError("pbjs/pbts 执行超时(60s)")
    except subprocess.CalledProcessError as e:
        raise ModuleError("pbjs/pbts 执行失败: %s" % (e.stderr or e))
