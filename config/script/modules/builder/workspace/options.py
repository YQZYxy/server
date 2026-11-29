#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""编辑器参数的解析与下拉候选."""

from ....core.errors import ScriptError
from ....core.instances import SERVER_GATEWAY, LoadTargets
from ....core.menu import Option
from .constants import (
    DEFAULT_AGENT_MEMORY_DIR,
    DEFAULT_DB_INCLUDES,
    DEFAULT_FILES_EXCLUDE,
    DEFAULT_GLOBAL_INCLUDES,
    DEFAULT_SEARCH_EXCLUDE,
    DEFAULT_SERVICE_DIRS,
    DEFAULT_WATCHER_EXCLUDE,
    DEFAULT_WEBUI_URL,
    LIST_SEPARATOR,
    LOCAL_PREFIX,
    SERVICE_DIR_SEPARATOR,
)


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


# 参数只影响本机的编辑器体验, 全部写进本地记录文件 autolocalconfig.json
WORKSPACE_OPTIONS = (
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
