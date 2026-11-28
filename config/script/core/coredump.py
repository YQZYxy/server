#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Linux core dump 配置.

服务端在 Linux 崩溃现场全部交给内核 core dump, 需要两件事同时成立:
    RLIMIT_CORE     进程 core 文件大小上限, 为 0 时内核不写文件
    core_pattern    写 core 的位置, 相对文件名时按崩溃进程的工作目录落盘
Ubuntu 默认把 core_pattern 指向 apport 管道, core 不会出现在实例目录, 这里负责检查与修正.
"""

import subprocess
import sys

from .console import Console
from .platform_utils import IS_WINDOWS

# core_pattern 配置文件, 只有 Linux 存在
CORE_PATTERN_PATH = "/proc/sys/kernel/core_pattern"

# 相对文件名: 不含斜杠, 内核按崩溃进程的工作目录写 core, 正好落在实例目录
CORE_PATTERN_DEFAULT = "core.%e.%p.%t"

# 无法自动修改 core_pattern 时给出的手动命令
CORE_PATTERN_SUDO_HINT = "sudo sh -c \"echo '%s' > %s\"" % (
    CORE_PATTERN_DEFAULT,
    CORE_PATTERN_PATH,
)


def IsLinux():
    """当前是否为 Linux, 只有 Linux 使用内核 core dump"""
    return (not IS_WINDOWS) and sys.platform.startswith("linux")


def EnableCoreDumpLimit():
    """把本进程的 RLIMIT_CORE 抬到硬上限

    子进程会继承该限制, 因此只需在启动服务器之前调用一次, 不需要 preexec_fn.
    只抬到硬上限不越权: 硬上限为 0 时 (部分容器/发行版默认) 无法生效.
    """
    try:
        import resource
    except ImportError:
        return

    try:
        soft, hard = resource.getrlimit(resource.RLIMIT_CORE)
        if soft == hard:
            return
        resource.setrlimit(resource.RLIMIT_CORE, (hard, hard))
    except (OSError, ValueError):
        return


def CoreLimitIsZero():
    """硬上限为 0 时内核一定不写 core, 需要外部放开"""
    try:
        import resource
    except ImportError:
        return False
    try:
        return resource.getrlimit(resource.RLIMIT_CORE)[1] == 0
    except (OSError, ValueError):
        return False


def ReadCorePattern():
    """读取当前 core_pattern, 读不到返回空字符串"""
    try:
        with open(CORE_PATTERN_PATH, "r", encoding="utf-8", errors="replace") as handle:
            return handle.read().strip()
    except OSError:
        return ""


def DescribePatternProblem(core_pattern):
    """返回 core_pattern 的问题说明, 可用时返回空字符串

    期望形式是不含斜杠的相对文件名; 管道与绝对路径都不会落到实例目录.
    """
    if not core_pattern:
        return "读不到 %s" % CORE_PATTERN_PATH
    if core_pattern.startswith("|"):
        return "当前是管道 %s, core 交给外部服务, 不会落在实例目录" % core_pattern
    if core_pattern.startswith("/"):
        return "当前是绝对路径 %s, 所有实例的 core 会混在同一目录" % core_pattern
    if "/" in core_pattern:
        return "当前含子目录 %s, 子目录不存在时写 core 会失败" % core_pattern
    return ""


def ApplyCorePattern(console):
    """用 sudo -n 改写 core_pattern, 免密 sudo 可用时才会成功

    失败不阻断部署, 只把命令打印出来交给管理员执行.
    """
    command = [
        "sudo", "-n", "sh", "-c",
        "echo '%s' > %s" % (CORE_PATTERN_DEFAULT, CORE_PATTERN_PATH),
    ]
    try:
        result = subprocess.run(
            command,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            check=False,
        )
    except OSError:
        return False

    if result.returncode == 0:
        console.Success("  [core] core_pattern 已设置为 %s" % CORE_PATTERN_DEFAULT)
        return True
    return False


def ReportCoreDumpStatus(console=None, apply=True):
    """检查 Linux core dump 配置, 必要时修正

    部署与启服都会调用: 配置不对时崩溃拿不到 core 文件, 事后无从分析.
    返回当前是否已可用于落盘.
    """
    console = console or Console()
    if not IsLinux():
        return True

    # 子进程继承本进程的限制, 必须早于任何服务器进程启动
    EnableCoreDumpLimit()
    if CoreLimitIsZero():
        console.Warn(
            "  [core] RLIMIT_CORE 硬上限为 0, 内核不会写 core; "
            "请在容器或 systemd 里放开 (LimitCORE=infinity)"
        )

    core_pattern = ReadCorePattern()
    problem = DescribePatternProblem(core_pattern)
    if not problem:
        console.Line("  [core] core_pattern: %s, core 落在进程工作目录" % core_pattern)
        return True

    console.Warn("  [core] %s" % problem)
    if apply and ApplyCorePattern(console):
        return True

    console.Warn("  [core] 需要手动执行一次: %s" % CORE_PATTERN_SUDO_HINT)
    return False
