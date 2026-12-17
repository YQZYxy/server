#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""前端 protobuf 静态模块生成 (pbjs + pbts)."""

import os
import subprocess

from ....core.errors import ModuleError
from ....core.file_utils import LoadJson
from ....core.platform_utils import HIDDEN_PROCESS_FLAGS, IS_WINDOWS
from .constants import FRONTEND_OMIT_MODES
from .state import Log
from .tsgen import generate_protobuf_index_ts


# pbts 在存在 64 位 map key 时会补一行 Long 导入, 但生成参数已用 --force-number,
# 类型声明里不会有 Long, 这行导入是死代码, 统一删掉
# 注意 --force-number 只管类型声明, 运行时仍会解码成 Long, 需前端在 codec 里关闭 long 支持
LONG_IMPORT_LINE = 'import Long = require("long");'


def _strip_long_import(dts_path):
    """移除 .d.ts 里未使用的 Long 导入, 让前端协议不依赖 long 类型"""
    with open(dts_path, "r", encoding="utf-8") as f:
        lines = f.readlines()
    kept = [line for line in lines if line.strip() != LONG_IMPORT_LINE]
    if len(kept) == len(lines):
        return False
    with open(dts_path, "w", encoding="utf-8", newline="\n") as f:
        f.writelines(kept)
    Log("  [pbts] 已移除未使用的 Long 导入")
    return True


def _read_package_version(package_json_path):
    """读取 package.json 的 version 字段, 读取失败返回空字符串"""
    try:
        data = LoadJson(package_json_path)
    except Exception:
        return ""
    if not isinstance(data, dict):
        return ""
    return str(data.get("version", ""))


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


def _frontend_proto_files(config, mht_files):
    """前端生成用的 proto 文件

    固定以 protocol.proto 为入口, import 的依赖由 pbjs 自动带入;
    带协议号注释的文件一并传入, 保证 PROTO_BODY_TYPE 里的类型都有编解码类.
    """
    proto_dir = config["PROTO_DIR"]
    names = [config["FRONTEND_PROTO_FILE"]]
    for name in mht_files:
        if name not in names:
            names.append(name)

    files = []
    for name in names:
        path = os.path.normpath(os.path.join(proto_dir, name))
        if not os.path.isfile(path):
            raise ModuleError("前端协议文件不存在: %s" % path)
        files.append(path)
    return files


def _frontend_omit_flags(values):
    """要省略的函数对应的 pbjs 参数"""
    flags = []
    known = {}
    for _title, value, flag in FRONTEND_OMIT_MODES:
        known[value] = flag
    for value in values:
        flag = known.get(value)
        if flag is None:
            raise ModuleError(
                "protobuf.frontend_omit 取值无效: %s (可选: %s)"
                % (value, ", ".join(known))
            )
        flags.append(flag)
    return flags


def _generate_frontend_proto(config, mht_results):
    """生成前端静态 protobuf 模块 (pbjs + pbts + index.ts)

    入口固定为 protocol.proto, frontend_omit 决定省略哪些客户端用不到的生成函数.
    """
    bd = config["BASE_DIR"]
    frontend_proto_dir = os.path.normpath(os.path.join(bd, config["OUTPUT_FRONTEND_PROTOBUF_DIR"]))
    output_mjs = os.path.join(frontend_proto_dir, config["OUTPUT_FRONTEND_PROTOBUF_MJS"])
    output_dts = os.path.join(frontend_proto_dir, config["OUTPUT_FRONTEND_PROTOBUF_DTS"])

    os.makedirs(os.path.dirname(output_mjs), exist_ok=True)

    mht_files = sorted({item[3] for item in mht_results if item[3]})
    proto_file_list = _frontend_proto_files(config, mht_files)
    omit_flags = _frontend_omit_flags(config["FRONTEND_OMIT"])
    Log("  [pbjs] 前端协议文件 %d 个: %s"
        % (len(proto_file_list), ", ".join(os.path.basename(p) for p in proto_file_list)))
    Log("  [pbjs] 省略的生成函数: %s" % (", ".join(config["FRONTEND_OMIT"]) or "无"))

    # 先校验工具链版本, 版本不一致时禁止生成
    _check_frontend_toolchain(config)

    # 使用 protobufjs-cli 的 pbjs 生成静态模块
    try:
        cmd_pbjs = _resolve_frontend_cli(config, "pbjs") + [
                    "-t", "static-module", "-w", "es6",
                    "--force-number", "--keep-case",
                    "-o", output_mjs] + omit_flags + proto_file_list
        subprocess.run(cmd_pbjs, capture_output=True, text=True, check=True,
                       timeout=60, stdin=subprocess.DEVNULL,
                       creationflags=HIDDEN_PROCESS_FLAGS)
        Log(f"  [pbjs] 已生成: {output_mjs}")

        cmd_pbts = _resolve_frontend_cli(config, "pbts") + ["-o", output_dts, output_mjs]
        subprocess.run(cmd_pbts, capture_output=True, text=True, check=True,
                       timeout=60, stdin=subprocess.DEVNULL,
                       creationflags=HIDDEN_PROCESS_FLAGS)
        Log(f"  [pbts] 已生成: {output_dts}")
        _strip_long_import(output_dts)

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
