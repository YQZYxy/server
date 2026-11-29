#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SVN 凭据协商: 缓存校验、询问与保存."""

import os

from ....core.platform_utils import IsInteractiveStdin, RunCaptured
from .auth import LoadLocalSvnAuth, LocalAuthPath, RemoveLocalSvnAuth, SaveLocalSvnAuth
from .constants import (
    AUTH_ERROR_KEYWORDS,
    CREDENTIAL_CACHE,
    SVN_PASSWORD_ENV,
    SVN_USERNAME_ENV,
)
from .tools import SupportsAuthCache, SvnSetting


class AuthMixin(object):
    """svn 账号密码的解析、询问与缓存"""

    def RememberCredentials(self, key, path):
        """认证成功后处理凭据: svn 自己能缓存就不落文件, 否则写 local.json"""
        username, password = self.ResolveCredentials(key)
        if not username or password is None:
            # 没有显式凭据, 说明仓库本身允许匿名访问, 不需要保存
            return

        saved = LoadLocalSvnAuth(self.m_settings, key)
        # 已有同样记录说明 svn 缓存不可用, 不必每次成功都重复探测
        if saved == {"username": username, "password": password}:
            return

        if self.AuthCacheVerified(path):
            # svn 缓存已生效, 清掉可能过期的 local.json 副本
            RemoveLocalSvnAuth(self.m_settings, key)
            return

        if SaveLocalSvnAuth(self.m_settings, key, username, password):
            self.m_console.Line(
                "  凭据已保存到 %s (svn 未启用有效的凭据缓存)"
                % LocalAuthPath(self.m_settings)
            )

    def AuthCacheVerified(self, path):
        """确认 svn 已经保存了本次账号

        工作副本上的 svn info 只读本地记录, 不访问仓库, 必须带 -r HEAD 才会
        真正连服务器; 不带凭据也能成功才说明缓存已经生效.
        """
        if not SupportsAuthCache(self.m_svn):
            return False
        code, _ = RunCaptured(
            [self.m_svn, "info", "--non-interactive", "-r", "HEAD", path],
            cwd=path,
        )
        return code == 0

    def CanAskCredentials(self):
        """GUI 用掩码弹窗询问, 命令行必须在真实终端下才问, 避免脚本卡住"""
        if self.m_context.is_cli:
            return IsInteractiveStdin()
        return True

    def CredentialKey(self, path):
        """凭据按仓库 URL 缓存, 拿不到 URL 时退回工作副本根"""
        return self.QueryInfo("url", path) or self.WorkingCopyRoot(path) or path

    def AskCredentials(self, key):
        """询问账号密码, 密码不回显, 成功后本次运行内复用"""
        current = self.ResolveCredentials(key)[0]
        self.m_console.Warn("  需要 SVN 账号密码, 用户名为空则跳过本次重试")
        username = str(self.m_console.Ask("SVN 用户名", current) or "").strip()
        if not username:
            return False
        password = self.m_console.AskSecret("SVN 密码 (%s, 空密码直接回车)" % username)
        if password is None:
            return False
        CREDENTIAL_CACHE[key] = {"username": username, "password": password}
        return True

    def ResolveCredentials(self, key=""):
        """参数优先, 其次环境变量与配置, 再用 local.json 兜底, 最后本次运行缓存

        password 为 None 表示没有提供, 空字符串表示显式使用空密码.
        """
        cached = CREDENTIAL_CACHE.get(key, {})
        local = LoadLocalSvnAuth(self.m_settings, key)
        username = str(self.m_options.get("username") or "").strip()
        if not username:
            username = str(os.environ.get(SVN_USERNAME_ENV) or "").strip()
        if not username:
            username = SvnSetting(self.m_settings, "username")
        if not username:
            username = str(local.get("username") or "").strip()
        if not username:
            username = cached.get("username", "")

        password = str(self.m_options.get("password") or "")
        if password:
            return username, password

        # 环境变量存在即视为显式提供, 允许空值表示空密码
        env_password = os.environ.get(SVN_PASSWORD_ENV)
        if env_password is not None:
            return username, env_password

        # local.json 记录的密码跟随其用户名, 换账号后不沿用旧密码
        if "password" in local and str(local.get("username") or "") == username:
            return username, str(local.get("password") or "")

        if cached.get("username", "") == username and "password" in cached:
            return username, cached["password"]
        return username, None

    def ResolveInteractive(self):
        """交互输入只在命令行终端下有效, GUI 里 svn 等不到输入"""
        if not self.m_options.get("interactive"):
            return False
        if not self.m_context.is_cli or not IsInteractiveStdin():
            self.m_console.Warn(
                "  当前环境无法交互输入账号密码, 已改用 --non-interactive"
            )
            return False
        return True

    def IsAuthFailure(self, lines):
        """从 svn 输出里识别认证或证书失败"""
        for line in lines:
            lowered = line.lower()
            for keyword in AUTH_ERROR_KEYWORDS:
                if keyword in lowered:
                    return True
        return False

    def ReportAuthHint(self):
        """认证失败时给出可操作的解决方式"""
        self.m_console.Warn("  认证/证书校验未通过, 可选处理方式:")
        self.m_console.Line("    1. 重跑时按提示输入账号密码, 本次运行内会记住")
        self.m_console.Line(
            "    2. 设置环境变量 %s / %s (存在即生效, 空值表示空密码)"
            % (SVN_USERNAME_ENV, SVN_PASSWORD_ENV)
        )
        self.m_console.Line(
            "    3. 认证成功后工具会自动保存凭据: 优先交给 svn 缓存 (~/.subversion),"
            " 不支持时写入 AUTO_LOCAL_STATE_FILE_NAME"
        )
        self.m_console.Line("    4. 需要接受自签证书时, 命令行勾选“允许 svn 交互提示 (证书等)”")
