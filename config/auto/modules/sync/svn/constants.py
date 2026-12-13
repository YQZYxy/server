#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SVN 更新模块的常量与进程内缓存."""

# 默认 svn 命令, 可在配置副本的 svn.executable 覆盖
DEFAULT_SVN_EXECUTABLE = "svn"

# SVN 凭据环境变量, 避免把密码写进配置或命令行
SVN_USERNAME_ENV = "SVN_USERNAME"
SVN_PASSWORD_ENV = "SVN_PASSWORD"

# svn 1.10 起支持 --password-from-stdin, 老版本只能回退到 --password
PASSWORD_STDIN_MIN_VERSION = (1, 10)

# svn 1.5 起支持 --config-option 临时覆盖配置项
CONFIG_OPTION_MIN_VERSION = (1, 5)

# svn --version --verbose 中表示可用凭据缓存后端的关键字
AUTH_CACHE_MARKERS = (
    "plaintext",
    "gnome keyring",
    "kwallet",
    "gpg-agent",
    "credential manager",
    "wincrypt",
)

# local.json 中保存 svn 凭据的节点名, 仅在 svn 自身缓存不可用时使用
LOCAL_SVN_AUTH_KEY = "svn_auth"

# 认证/证书失败的关键字, 用于失败后给出对应处理提示
AUTH_ERROR_KEYWORDS = (
    "authentication failed",
    "could not authenticate",
    "authorization failed",
    "e170013",
    "e215004",
    "e230001",
    "certificate verification failed",
)

# 进程内凭据缓存: svn 未开启凭据保存时, 同一次运行里不用反复输入
# 键为仓库 URL, 值为 {"username": ..., "password": ...}
CREDENTIAL_CACHE = {}

# svn 是否支持 --password-from-stdin, 按可执行文件缓存, 避免每次重试都查版本
PASSWORD_STDIN_SUPPORT = {}

# svn 版本号缓存, 键为可执行文件路径, 值为 (major, minor)
SVN_VERSION_CACHE = {}

# svn --version --verbose 输出缓存, 用于判断可用的凭据缓存后端
AUTH_CACHE_DETAIL = {}

# Windows 常见 svn 命令行安装位置
WINDOWS_SVN_CANDIDATES = (
    r"C:\Program Files\TortoiseSVN\bin\svn.exe",
    r"C:\Program Files (x86)\TortoiseSVN\bin\svn.exe",
    r"C:\Program Files\SlikSvn\bin\svn.exe",
)

# Linux/macOS 常见 svn 命令行安装位置, PATH 找不到时兜底
POSIX_SVN_CANDIDATES = (
    "/usr/bin/svn",
    "/usr/local/bin/svn",
    "/opt/homebrew/bin/svn",
)

# 更新范围
SCOPE_PROJECT = "project"
SCOPE_WC_ROOT = "wc_root"
SCOPE_CUSTOM = "custom"

# 更新范围选项: (显示名, 标识)
SCOPE_CHOICES = (
    ("当前项目根路径", SCOPE_PROJECT),
    ("SVN 工作副本根路径", SCOPE_WC_ROOT),
    ("自定义路径", SCOPE_CUSTOM),
)

# 冲突状态: C=内容冲突, !=文件缺失
CONFLICT_STATUS = ("C", "!")

# 冲突列表最多打印多少行
MAX_CONFLICT_LINES = 20
