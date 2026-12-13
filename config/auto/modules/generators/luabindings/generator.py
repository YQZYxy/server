#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lua 绑定声明的生成流程."""

import io
import os

from ....core.errors import ModuleError
from . import runtime
from .definefile import (
    build_auto_block,
    declared_names,
    ensure_define_file,
    ensure_meta_header,
    has_meta_header,
    split_define_file,
    warn_other_lua_files,
)
from .parser import collect_registrations


def RunGeneration(settings, check_only, define_file=""):
    """执行生成或检查

    define_file 为空时使用配置里的 lua_bindings.define_file.
    """
    runtime.Configure(settings)

    target = str(define_file or "").strip() or runtime.DEFAULT_DEFINE_FILE
    if check_only and not os.path.exists(target):
        raise ModuleError("声明文件不存在: %s" % target)

    ensure_define_file(target)
    warn_other_lua_files(target)

    with io.open(target, encoding='utf-8') as handle:
        content = handle.read()

    manual_part, auto_part, tail_part = split_define_file(content)
    manual_names = declared_names(manual_part)
    registrations = collect_registrations()
    auto_block = build_auto_block(registrations, manual_names)

    missing = [name for name, _, _ in registrations if name not in manual_names]
    if check_only:
        meta_ok = has_meta_header(content)
        block_ok = auto_block.strip() == auto_part.strip()
        if meta_ok and block_ok:
            print('声明文件已是最新')
            return 0
        message = ['声明文件需要更新']
        if not meta_ok:
            message.append('  (缺少 ---@meta 文件头)')
        if not block_ok:
            message.append('  缺失的函数:')
            for name in missing:
                message.append('    ' + name)
        raise ModuleError('\n'.join(message))

    new_content = manual_part + runtime.AUTO_BEGIN + '\n'
    if auto_block:
        new_content += '\n' + auto_block + '\n\n'
    new_content += runtime.AUTO_END + tail_part
    new_content = ensure_meta_header(new_content.rstrip('\n') + '\n')

    if new_content != content:
        with io.open(target, 'w', encoding='utf-8', newline='\n') as handle:
            handle.write(new_content)
        print('已更新: %s' % target)
        print('自动补充的函数: %d 个' % len(missing))
    else:
        print('无需更新: %s' % target)
    return 0
