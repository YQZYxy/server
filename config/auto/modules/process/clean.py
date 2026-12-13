#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""清理实例日志文件."""

import os

from ...core.errors import ModuleError
from ...core.instances import LoadTargets
from ...core.runner import ModuleRunner
from .targets import WebuiRunlogDir


def FormatSize(size):
    """把字节数格式化成易读单位"""
    if size < 1024:
        return "%d B" % size
    if size < 1024 * 1024:
        return "%.1f KB" % (size / 1024.0)
    if size < 1024 * 1024 * 1024:
        return "%.1f MB" % (size / (1024.0 * 1024.0))
    return "%.2f GB" % (size / (1024.0 * 1024.0 * 1024.0))


def CollectLogFiles(root_dir, only_log_suffix=False):
    """收集目录下的文件, runlog 模式只删 .log, 保留 .pid"""
    result = []
    if not os.path.isdir(root_dir):
        return result
    for current, _dirs, files in os.walk(root_dir):
        for name in files:
            if only_log_suffix and not name.lower().endswith(".log"):
                continue
            path = os.path.join(current, name)
            if os.path.isfile(path):
                result.append(path)
    return result


class ClearLogsRunner(ModuleRunner):
    """清理实例日志文件"""

    def Run(self):
        targets, _root_dir, _blueprint = LoadTargets(self.m_settings)
        scope = self.m_options["scope"]
        # 未勾选实例时清理全部, 勾选后只处理这些实例
        selected = [str(name).strip() for name in (self.m_options.get("instances") or [])]
        if selected:
            selected_names = set(selected)
            targets = [target for target in targets if target.name in selected_names]
        files = []

        if scope in ("log", "all"):
            # log/ 下全部是服务日志, 直接清空文件
            for target in targets:
                files.extend(CollectLogFiles(os.path.join(target.path, "log"), False))

        if scope in ("runlog", "all"):
            # runlog/ 下有 pid 文件, 只删除 .log
            for target in targets:
                files.extend(CollectLogFiles(os.path.join(target.path, "runlog"), True))
            webui_runlog = WebuiRunlogDir(targets)
            if webui_runlog:
                files.extend(CollectLogFiles(webui_runlog, True))

        files = sorted(set(files))
        if not files:
            self.m_console.Success("没有需要清理的日志文件")
            return 0

        total_size = 0
        for path in files:
            try:
                total_size += os.path.getsize(path)
            except OSError:
                pass

        self.m_console.Line(
            "将删除 %d 个日志文件, 共 %s" % (len(files), FormatSize(total_size))
        )
        for path in files[:10]:
            self.m_console.Line("  %s" % path)
        if len(files) > 10:
            self.m_console.Line("  ... 其余 %d 个" % (len(files) - 10))

        if not self.m_options["assume_yes"]:
            if not self.m_console.Confirm("确认删除以上日志文件?", False):
                self.m_console.Line("已取消")
                return 0

        deleted = 0
        failed = []
        for path in files:
            try:
                os.remove(path)
                deleted += 1
            except OSError as error:
                failed.append("%s (%s)" % (path, error))

        self.m_console.Success("已删除 %d 个日志文件" % deleted)
        if failed:
            for item in failed[:10]:
                self.m_console.Warn("  " + item)
            raise ModuleError("有 %d 个日志文件删除失败" % len(failed))
        return 0
