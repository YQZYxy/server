#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SVN 更新的 Module 定义与执行流程.

认证协商在 runauth.py, 这里只保留命令构造、info 查询与冲突汇报.
"""

import os

from ....core.errors import ModuleError
from ....core.menu import Module, Option
from ....core.platform_utils import RunCaptured, RunStreaming
from ....core.runner import ModuleRunner
from ....core.settings import AUTO_CONFIG_FILE_NAME
from .constants import (
    CONFLICT_STATUS,
    MAX_CONFLICT_LINES,
    SCOPE_CHOICES,
    SCOPE_CUSTOM,
    SCOPE_PROJECT,
    SCOPE_WC_ROOT,
    SVN_PASSWORD_ENV,
    SVN_USERNAME_ENV,
)
from .items import ProjectPathItems, RevisionItems, UsernameItems
from .runauth import AuthMixin
from .tools import AuthCacheOptions, FindSvn, ParseInfoXml, SupportsPasswordFromStdin


class SvnUpdateModule(Module):
    """更新 SVN 工作副本"""

    ID = "svn_update"
    TITLE = "SVN 更新"
    DESCRIPTION = "更新当前根路径或指定目录的 SVN 工作副本, 输出版本变化与冲突"

    OPTIONS = (
        Option("scope", "更新范围", "choice",
               default_from="svn.scope", default=SCOPE_PROJECT, items=SCOPE_CHOICES),
        Option(
            "path", "自定义路径", "choice",
            default_from="svn.path",
            default=".",
            items=ProjectPathItems,
            editable=True,
            help_text="更新范围为自定义路径时生效, 可选项目根下的一级目录, 也可输入其它路径",
        ),
        Option(
            "revision", "目标版本", "choice",
            default_from="svn.revision",
            default="HEAD",
            items=RevisionItems,
            editable=True,
            help_text="HEAD 表示更新到最新, 也可直接输入具体版本号",
        ),
        Option(
            "username", "SVN 用户名", "choice",
            default_from="svn.username",
            default="",
            items=UsernameItems,
            editable=True,
            help_text="留空则读环境变量 %s, 其次 %s 的 svn.username"
            % (SVN_USERNAME_ENV, AUTO_CONFIG_FILE_NAME),
        ),
        Option(
            "password", "SVN 密码", "string",
            default="",
            persist=False,
            secret=True,
            help_text="留空则读环境变量 %s (存在即生效, 空值表示空密码), 不写入配置" % SVN_PASSWORD_ENV,
        ),
        Option(
            "interactive", "允许 svn 交互提示 (证书等)", "bool",
            default_from="svn.interactive",
            default=False,
            help_text="仅命令行终端有效; 账号密码由工具询问, 这里用于接受自签证书等提示",
        ),
    )

    def Run(self, context, options):
        return SvnUpdateRunner(context, options).Run()


class SvnUpdateRunner(AuthMixin, ModuleRunner):
    """执行 svn info / svn update / svn status"""

    def __init__(self, context, options):
        super().__init__(context, options)
        self.m_svn = ""
        self.m_info_cache = {}
        self.m_stdin_text = None
        self.m_interactive = False

    def Run(self):
        self.m_svn = FindSvn(self.m_settings)
        path = self.ResolveTarget()
        if not os.path.isdir(path):
            raise ModuleError("更新路径不存在: %s" % path)

        wc_root = self.WorkingCopyRoot(path)
        if not wc_root:
            raise ModuleError("该路径不是 SVN 工作副本: %s" % path)

        before_revision = self.QueryInfo("revision", path)
        relative_url = self.QueryInfo("relative-url", path)
        key = self.CredentialKey(path)

        self.m_console.Step("SVN 更新")
        self.m_console.Line("  更新路径: %s" % path)
        self.m_console.Line("  工作副本根: %s" % wc_root)
        if relative_url:
            self.m_console.Line("  相对地址: %s" % relative_url)
        self.m_console.Line("  当前版本: %s" % (before_revision or "未知"))
        self.m_console.Line()

        command = self.BuildCommand(path, key)
        output_lines = []
        code = self.RunUpdate(command, output_lines)
        # 认证失败时问一次账号密码, 密码不回显, 成功后本次运行内复用
        if code != 0 and self.IsAuthFailure(output_lines) and self.CanAskCredentials():
            if self.AskCredentials(key):
                self.m_console.Line()
                command = self.BuildCommand(path, key)
                code = self.RunUpdate(command, output_lines)
        if code != 0:
            if self.IsAuthFailure(output_lines):
                self.ReportAuthHint()
            raise ModuleError("svn update 失败, 退出码 %d" % code)

        after_revision = self.QueryInfo("revision", path)
        self.m_console.Line()
        self.m_console.Success(
            "SVN 更新完成: %s -> %s"
            % (before_revision or "未知", after_revision or "未知")
        )
        self.RememberCredentials(key, path)
        self.ReportConflicts(path)
        return 0

    def RunUpdate(self, command, output_lines):
        """执行 svn update, 输出行同时写入 output_lines 便于失败后判断"""
        del output_lines[:]
        return RunStreaming(
            command,
            self.m_settings.project_root,
            self.m_console,
            stdin_text=self.m_stdin_text,
            interactive=self.m_interactive,
            capture_lines=output_lines,
        )

    def BuildCommand(self, path, key=""):
        """拼装 svn update 命令, 按凭据与交互设置决定认证参数"""
        username, password = self.ResolveCredentials(key)
        self.m_interactive = self.ResolveInteractive()
        command = [self.m_svn, "update"]
        if not self.m_interactive:
            command.append("--non-interactive")
            # 非交互下 svn 不会询问是否保存密码, 显式打开凭据缓存
            command.extend(AuthCacheOptions(self.m_svn))
        if username:
            command.extend(["--username", username])

        # 密码走标准输入, 不出现在命令行和日志里; 空密码或老版本 svn 直接传参
        self.m_stdin_text = None
        if password is not None:
            if password == "" or not SupportsPasswordFromStdin(self.m_svn):
                command.extend(["--password", password])
            else:
                command.append("--password-from-stdin")
                self.m_stdin_text = password

        revision = str(self.m_options.get("revision") or "").strip()
        if revision and revision.upper() != "HEAD":
            command.extend(["-r", revision])
        command.append(path)
        return command

    def ResolveTarget(self):
        """按更新范围解析出要更新的目录"""
        scope = str(self.m_options.get("scope") or SCOPE_PROJECT)
        if scope == SCOPE_PROJECT:
            return self.m_settings.project_root
        if scope == SCOPE_WC_ROOT:
            wc_root = self.WorkingCopyRoot(self.m_settings.project_root)
            if not wc_root:
                raise ModuleError(
                    "当前项目根路径不在 SVN 工作副本中: %s" % self.m_settings.project_root
                )
            return wc_root
        if scope != SCOPE_CUSTOM:
            raise ModuleError("未知的更新范围: %s" % scope)

        raw = str(self.m_options.get("path") or "").strip()
        if not raw:
            raise ModuleError("更新范围为自定义路径时, 必须填写 path")
        if not os.path.isabs(raw):
            raw = os.path.join(self.m_settings.project_root, raw)
        return os.path.normpath(raw)

    def WorkingCopyRoot(self, path):
        """读取工作副本根目录, 不是工作副本时返回空字符串"""
        value = self.QueryInfo("wc-root", path)
        return os.path.normpath(value) if value else ""

    def QueryInfo(self, item, path):
        """读取 svn info 的单个字段, 失败返回空字符串

        优先用 svn 1.9+ 的 --show-item, 老版本回退到 --xml,
        兼容 Linux 发行版自带的 svn 1.7/1.8.
        """
        code, output = RunCaptured(
            [self.m_svn, "info", "--show-item", item, path],
            cwd=path,
        )
        if code == 0:
            lines = [line.strip() for line in output.splitlines() if line.strip()]
            if lines:
                return lines[-1]
        return self.InfoFromXml(item, path)

    def InfoFromXml(self, item, path):
        """解析 svn info --xml 结果, 同一路径只查一次"""
        cached = self.m_info_cache.get(path)
        if cached is None:
            code, output = RunCaptured([self.m_svn, "info", "--xml", path], cwd=path)
            cached = ParseInfoXml(output) if code == 0 else {}
            self.m_info_cache[path] = cached
        return cached.get(item, "")

    def ReportConflicts(self, path):
        """更新后检查状态, 有冲突或缺失文件时提示用户处理"""
        code, output = RunCaptured([self.m_svn, "status", path], cwd=path)
        if code != 0:
            return

        conflicts = [
            line for line in output.splitlines()
            if line[:1] in CONFLICT_STATUS
        ]
        if not conflicts:
            return

        self.m_console.Warn("  以下文件存在冲突或缺失, 请手动处理:")
        for line in conflicts[:MAX_CONFLICT_LINES]:
            self.m_console.Line("    %s" % line)
        if len(conflicts) > MAX_CONFLICT_LINES:
            self.m_console.Warn("    ... 其余 %d 项省略" % (len(conflicts) - MAX_CONFLICT_LINES))
