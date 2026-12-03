#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""svn 命令行定位、版本探测与 info 解析."""

import os
from xml.etree import ElementTree

from ....core.errors import ModuleError
from ....core.platform_utils import IS_WINDOWS, ResolveTool, RunCaptured
from .constants import (
    AUTH_CACHE_DETAIL,
    AUTH_CACHE_MARKERS,
    CONFIG_OPTION_MIN_VERSION,
    DEFAULT_SVN_EXECUTABLE,
    PASSWORD_STDIN_MIN_VERSION,
    PASSWORD_STDIN_SUPPORT,
    POSIX_SVN_CANDIDATES,
    SVN_VERSION_CACHE,
    WINDOWS_SVN_CANDIDATES,
)


def FindSvn(settings):
    """查找 svn 命令行: 配置优先, 其次 PATH, 再查各平台常见安装位置"""
    configured = ""
    section = settings.data.get("svn")
    if isinstance(section, dict):
        configured = str(section.get("executable") or "").strip()

    candidates = list(WINDOWS_SVN_CANDIDATES if IS_WINDOWS else POSIX_SVN_CANDIDATES)
    try:
        return ResolveTool(settings, configured or DEFAULT_SVN_EXECUTABLE, candidates)
    except ModuleError as error:
        raise ModuleError(
            "%s\n  请安装 SVN 命令行, 或在 %s 里配置 svn.executable"
            % (error, os.path.basename(settings.config_file))
        ) from error


def SvnSetting(settings, key):
    """读取可选的配置项 svn.<key>, 缺省返回空字符串

    svn 节点是可选的, 老工作目录的配置副本里可能没有, 这里不做强制校验.
    """
    section = settings.data.get("svn")
    if not isinstance(section, dict) or key not in section:
        return ""
    value = section.get(key)
    return "" if value is None else str(value).strip()


def SvnVersion(svn):
    """解析 svn 版本号为 (major, minor), 解析失败返回空元组"""
    cached = SVN_VERSION_CACHE.get(svn)
    if cached is not None:
        return cached

    version = ()
    code, output = RunCaptured([svn, "--version", "--quiet"])
    if code == 0:
        for token in output.split():
            parts = token.strip().lstrip("vV").split(".")
            if len(parts) >= 2 and parts[0].isdigit() and parts[1].isdigit():
                version = (int(parts[0]), int(parts[1]))
                break
    SVN_VERSION_CACHE[svn] = version
    return version


def SupportsPasswordFromStdin(svn):
    """svn 1.10 起支持 --password-from-stdin, 密码不必出现在命令行里"""
    cached = PASSWORD_STDIN_SUPPORT.get(svn)
    if cached is not None:
        return cached

    supported = SvnVersion(svn) >= PASSWORD_STDIN_MIN_VERSION
    PASSWORD_STDIN_SUPPORT[svn] = supported
    return supported


def AuthCacheDetail(svn):
    """读取 svn --version --verbose 的输出, 判断具体可用的缓存后端"""
    cached = AUTH_CACHE_DETAIL.get(svn)
    if cached is not None:
        return cached

    # 固定输出, 避免本地化文案导致关键字匹配失效
    env = dict(os.environ)
    env["LC_ALL"] = "C"
    env["LANG"] = "C"
    code, output = RunCaptured([svn, "--version", "--verbose"], env=env)
    detail = output.lower() if code == 0 else ""
    AUTH_CACHE_DETAIL[svn] = detail
    return detail


def SupportsAuthCache(svn):
    """svn 是否具备可用的凭据缓存后端, 决定能否依赖 svn 自己保存密码"""
    if SvnVersion(svn) < CONFIG_OPTION_MIN_VERSION:
        return False
    detail = AuthCacheDetail(svn)
    return any(marker in detail for marker in AUTH_CACHE_MARKERS)


def AuthCacheOptions(svn):
    """返回让 svn 自己保存凭据的 --config-option 参数, 不支持时返回空列表"""
    if not SupportsAuthCache(svn):
        return []

    # --config-option 必须带配置文件名前缀, config 指 ~/.subversion/config
    args = ["--config-option", "config:auth:store-auth-creds=yes"]
    if "plaintext" not in AuthCacheDetail(svn):
        # 只有加密后端时不强行指定, 交给 svn 自己的默认配置
        return args

    # 非交互模式下 svn 不会询问是否保存明文密码, 必须显式允许
    args.extend([
        "--config-option", "config:auth:store-plaintext-passwords=yes",
        "--config-option", "config:auth:password-stores=plaintext",
    ])
    return args


def ParseInfoXml(output):
    """解析 svn info --xml 输出, 兼容不支持 --show-item 的旧版 svn"""
    try:
        root = ElementTree.fromstring(output)
    except ElementTree.ParseError:
        return {}

    entry = root.find("entry")
    if entry is None:
        return {}

    result = {"revision": entry.get("revision", "")}
    wc_info = entry.find("wc-info")
    if wc_info is not None:
        node = wc_info.find("wcroot-abspath")
        if node is not None and node.text:
            result["wc-root"] = node.text.strip()
    for item in ("relative-url", "url"):
        node = entry.find(item)
        if node is not None and node.text:
            result[item] = node.text.strip()
    return result
