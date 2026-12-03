#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成协议的 Module 定义与主编排流程."""

import os
import shutil
import tempfile

from ....core.errors import ModuleError
from ....core.menu import Module, Option
from .annotations import scan_mht_annotations
from .compiler import (
    _clean_orphan_outputs,
    _compile_proto,
    _prepare_output_dir,
    _scan_proto_files,
    _sync_generated_files,
    _target_output_suffixes,
)
from .config import BuildConfig, ResolveTargets, _check_protoc
from .copy import copy_output
from .cppgen import (
    generate_protobufmht_hpp,
    generate_protomsgmap_header,
    generate_proto_msgtype_hpp,
    generate_protoregister_cpp,
)
from .constants import FRONTEND_OMIT_MODES
from .frontend import _generate_frontend_proto
from .luagen import generate_lua_mhtdef
from .report import print_config, print_final_report
from .state import ApplyConfig, CONFIG, ResetResultLog
from .tsgen import generate_mht_ts


class ProtobufModule(Module):
    """生成协议代码"""

    ID = "protobuf"
    TITLE = "生成协议"
    DESCRIPTION = "编译 proto, 生成 C++/Lua/TypeScript 协议代码与协议号常量"

    # 全部参数持久化到工作目录里的配置副本, 与手工编辑配置等价
    OPTIONS = (
        Option("source_dir", "协议源目录", "path",
               default_from="protobuf.source_dir", path_mode="dir",
               help_text="扫描 .proto 文件的根目录"),
        Option("cpp_output_dir", "C++ 输出目录", "path",
               default_from="protobuf.cpp_output_dir", path_mode="dir",
               help_text="*.pb.cc / *.pb.h 的输出目录"),
        Option("lua_output_dir", "Lua 输出目录", "path",
               default_from="protobuf.lua_output_dir", path_mode="dir",
               help_text="descriptor 与 lua 协议号的输出目录"),
        Option("lua_mht_file", "Lua 协议号文件", "path",
               default_from="protobuf.lua_mht_file", path_mode="file"),
        Option("protoc_executable", "protoc 程序", "path",
               default_from="protobuf.protoc_executable", path_mode="file",
               help_text="只写名字时从 PATH 查找"),
        Option("frontend_enabled", "生成前端协议", "bool",
               default_from="protobuf.frontend_enabled",
               help_text="关闭后跳过 TypeScript 协议文件"),
        Option("frontend_omit", "前端省略的生成函数", "multi_choice",
               default_from="protobuf.frontend_omit",
               items=[(title, value) for title, value, _flag in FRONTEND_OMIT_MODES],
               help_text="勾选后对应函数不再生成, 客户端只用 fromObject/encode/decode/toObject, "
                         "其余都可省略; convert 省略后枚举名无法转换"),
        Option("frontend_output_dir", "前端协议输出目录", "path",
               default_from="protobuf.frontend_output_dir", path_mode="dir"),
        Option("frontend_module_file", "前端协议模块文件名", "text",
               default_from="protobuf.frontend_module_file",
               help_text="输出目录里的 .mjs 文件名"),
        Option("frontend_types_file", "前端协议类型文件名", "text",
               default_from="protobuf.frontend_types_file",
               help_text="输出目录里的 .d.ts 文件名"),
        Option("frontend_protobuf_runtime_version", "前端 protobuf 运行时版本", "text",
               default_from="protobuf.frontend_protobuf_runtime_version"),
        Option("frontend_protobuf_cli_version", "前端 protobuf 生成器版本", "text",
               default_from="protobuf.frontend_protobuf_cli_version"),
        Option("copy_enabled", "生成后复制 proto 文件", "bool",
               default_from="protobuf.copy_enabled",
               help_text="源目录即协议源目录"),
        Option("copy_target", "复制目标目录", "path",
               default_from="protobuf.copy_target", path_mode="dir",
               help_text="留空表示不复制, 开启复制时必须填写"),
        Option("copy_patterns", "复制匹配规则", "list",
               default_from="protobuf.copy_patterns",
               help_text="每行一个通配符, 例如 *.proto"),
        Option("cpp_mht_header", "C++ 协议号头文件", "path",
               default_from="protobuf.cpp_mht_header", path_mode="file"),
        Option("cpp_register_source", "C++ 注册源文件", "path",
               default_from="protobuf.cpp_register_source", path_mode="file"),
        Option("cpp_msg_map_header", "C++ 消息映射头文件", "path",
               default_from="protobuf.cpp_msg_map_header", path_mode="file"),
        Option("cpp_template_header", "C++ 模板头文件", "path",
               default_from="protobuf.cpp_template_header", path_mode="file"),
    )

    def Run(self, context, options):
        return RunGeneration(context.settings)


def RunGeneration(settings):
    """执行完整的 protocol 生成流程"""
    ApplyConfig(BuildConfig(settings))
    ResetResultLog()

    if CONFIG["COPY_ENABLED"] and not CONFIG["COPY_TARGET"]:
        raise ModuleError("protobuf.copy_enabled=true 时必须配置 protobuf.copy_target")

    protoc_path = _check_protoc()
    enabled_targets = ResolveTargets(CONFIG)
    if not enabled_targets:
        raise ModuleError("没有启用的目标语言, 请检查 protobuf 配置!")

    full_proto_dir = CONFIG["PROTO_DIR"]
    if not os.path.isdir(full_proto_dir):
        raise ModuleError("Proto 目录不存在: %s" % full_proto_dir)

    output_dirs = {}
    for target in enabled_targets:
        output_dirs[target[0]] = _prepare_output_dir(target, CONFIG["BASE_DIR"])

    proto_files = _scan_proto_files(full_proto_dir)

    print_config(enabled_targets, full_proto_dir, output_dirs)

    if not proto_files:
        raise ModuleError("未找到任何 .proto 文件: %s" % full_proto_dir)

    total_count = 0
    fail_count = 0
    success_counts = {t[0]: 0 for t in enabled_targets}
    proto_path_arg = f"--proto_path={full_proto_dir}"

    # 编译到临时目录, 只把内容变化的产物覆盖到输出目录
    compile_tmp_dirs = {}
    for target in enabled_targets:
        compile_tmp_dirs[target[0]] = tempfile.mkdtemp(prefix=f"proto_{target[0]}_")

    for proto_file in proto_files:
        total_count += 1
        basename = os.path.basename(proto_file)
        print(f"[文件 {total_count}] 正在编译: {basename}")

        for target in enabled_targets:
            ok, _ = _compile_proto(
                protoc_path, target, proto_file, proto_path_arg,
                compile_tmp_dirs[target[0]]
            )
            if ok:
                success_counts[target[0]] += 1
            else:
                fail_count += 1

        print()

    # 同步产物: 内容未变的不覆盖, 源已删除的产物才清理
    source_stems = {os.path.splitext(os.path.basename(p))[0] for p in proto_files}
    sync_reports = {}
    for target in enabled_targets:
        target_name = target[0]
        target_out_dir = output_dirs[target_name]
        suffixes = _target_output_suffixes(target)
        changed, unchanged = _sync_generated_files(
            compile_tmp_dirs[target_name], target_out_dir, suffixes)
        removed = _clean_orphan_outputs(target_out_dir, suffixes, source_stems)
        sync_reports[target_name] = (changed, unchanged, removed)
        shutil.rmtree(compile_tmp_dirs[target_name], ignore_errors=True)

    for target_name, (changed, unchanged, removed) in sync_reports.items():
        line = f"[{target_name}] 更新 {len(changed)} 个产物, 未变化跳过 {unchanged} 个"
        if removed:
            line += f", 清理已删除源的产物 {len(removed)} 个: {', '.join(removed)}"
        print(line)

    # 生成 c++ 消息映射表
    bd = CONFIG["BASE_DIR"]
    proto_path = os.path.join(bd, CONFIG["PROTO_DIR"])
    mht_results = scan_mht_annotations(proto_path)
    if mht_results:
        generate_protobufmht_hpp(mht_results, os.path.join(bd, CONFIG["OUTPUT_CPP_MHT"]))
        generate_protoregister_cpp(mht_results, os.path.join(bd, CONFIG["OUTPUT_CPP_PROTOBUF_REGISTER"]))

        # 生成 C++ 消息映射数据头文件 (ProtoLuaManager::Init 时注册)
        generate_protomsgmap_header(mht_results, os.path.join(bd, CONFIG["OUTPUT_CPP_PROTOBUF_MSG_MAP"]))

        # 生成 Lua MHT 常量文件 (供 Lua 侧使用 MHT_LOGIN_CS 等常量)
        generate_lua_mhtdef(mht_results, os.path.join(bd, CONFIG["OUTPUT_LUA_MHT"]))

        # 生成编译期 MsgClass → msg_type 模板特化
        generate_proto_msgtype_hpp(mht_results, os.path.join(bd, CONFIG["OUTPUT_CPP_PROTOBUF_TEMPLATE"]))

    # 生成 TypeScript 文件
    if mht_results and CONFIG["FRONTEND_ENABLED"]:
        ts_dir = os.path.normpath(CONFIG["OUTPUT_FRONTEND_PROTOBUF_DIR"])
        os.makedirs(ts_dir, exist_ok=True)

        # 只生成 mht.ts (MHT 常量 + PROTO_BODY_TYPE 映射)
        generate_mht_ts(mht_results, ts_dir)

        _generate_frontend_proto(CONFIG, mht_results)

    # 复制 C++ 输出到指定路径
    if CONFIG["COPY_ENABLED"]:
        copy_output(CONFIG)

    print_final_report(total_count, success_counts, fail_count, output_dirs)

    if fail_count:
        raise ModuleError("协议编译失败 %d 个, 请查看上方日志" % fail_count)
    return 0
