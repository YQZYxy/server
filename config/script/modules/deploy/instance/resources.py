#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""部署目录校验、实例资源复制与节点过滤."""

import shutil
from pathlib import Path

from ....core.errors import ModuleError
from ....core.platform_utils import LinkDir, RemovePath
from . import runtime
from .consts import EXE_EXT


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
    """删除目录或文件"""
    RemovePath(str(path))


def link_dir(src, dst):
    """目录建链接, 失败时调用方回退到复制"""
    return LinkDir(str(src), str(dst))


def deploy_resources(instance_dir, node, use_link):
    """把实例需要的资源目录复制或链接到实例目录"""
    results = []
    for exe in node.executables:
        for src_rel, dst_rel in runtime.SERVICE_RESOURCES.get(exe, []):
            src = runtime.ROOT_DIR / src_rel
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
