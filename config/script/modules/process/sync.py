#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""启动前的实例目录校验与资源同步."""

import os

from ...core.coredump import ReportCoreDumpStatus
from ...core.errors import ModuleError
from ...core.instances import ReplaceDir, ServiceResources
from ...core.platform_utils import RaiseNoFileLimit


class SyncMixin(object):
    """实例目录检查与资源同步"""

    def Prepare(self):
        """检查实例目录并同步资源"""
        if not os.path.isdir(self.m_exe_dir):
            raise ModuleError(
                "找不到工作目录 %s\n  请先运行创建服务器模块" % self.m_exe_dir
            )

        missing = [target.name for target in self.m_targets if not os.path.isdir(target.path)]
        if missing:
            raise ModuleError(
                "实例目录不存在: %s\n  请先运行创建服务器模块" % ", ".join(missing)
            )

        self.SyncResources()

        # Linux 崩溃现场交给内核 core dump, 限制与落盘位置必须在拉起进程前确认
        ReportCoreDumpStatus(self.m_console)

        # 网关每个客户端占 2 个 fd
        RaiseNoFileLimit(self.m_console)

        self.m_console.Line("[service] 工作目录: %s" % self.m_exe_dir)
        for target in self.m_targets:
            self.m_console.Line(
                "[service] 实例: %-10s %s" % (target.name, ", ".join(target.services))
            )
        self.m_console.Line()

    def SyncResources(self):
        """启动前同步实例配置与资源目录, 源有变化才覆盖"""
        changed = []
        for target in self.m_targets:
            changed.extend(self.SyncTarget(target))

        if changed:
            preview = ", ".join(changed[:6])
            if len(changed) > 6:
                preview += " ..."
            self.m_console.Line("[sync] 已更新 %d 项: %s" % (len(changed), preview))
        else:
            self.m_console.Line("[sync] 实例文件已是最新")

    def SyncTarget(self, target):
        """同步一个实例目录的配置与资源, 返回发生变化的项目

        可执行文件与运行库只在工作目录保留一份, 不再复制进实例目录.
        实例内资源目录每次启动都整体替换为仓库副本.
        """
        changed = []

        # 逻辑配置 / Lua / 前端产物
        resources = ServiceResources(self.m_settings)
        for service in target.services:
            for src_dir, dst_rel in resources.get(service, []):
                if not os.path.isdir(src_dir):
                    continue
                if ReplaceDir(src_dir, os.path.join(target.path, dst_rel)):
                    changed.append("%s/%s" % (target.name, dst_rel))

        # 分区清单与公共配置放在工作目录, 全部实例共用, 网关按 ../ 读取, 不再复制到实例

        return changed
