#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""配置校验进程的执行与结果收集."""

import os
import subprocess

from ....core.console import StripAnsi
from ....core.errors import ModuleError
from ....core.platform_utils import CREATE_NO_WINDOW, IS_WINDOWS, RunHidden
from .constants import (
    OUTPUT_MAX_LINES,
    STOP_WAIT_SECONDS,
    VALIDATE_CONFIG_FLAG,
    VALIDATE_EXIT_OK,
)


class ValidateResult(object):
    """一次配置校验的执行结果

    success 由进程退出码决定, output 只用于失败时展示诊断信息.
    """

    def __init__(self, success, reason, output):
        self.success = bool(success)
        self.reason = reason
        self.output = output


def RunValidateConfig(exe_path, exe_dir, work_dir, timeout):
    """执行服务进程的 --validate-config, 以退出码判定结果"""
    env = os.environ.copy()
    # 运行库与 exe 同级, 加入 PATH 兼容按名称加载的情况
    env["PATH"] = exe_dir + os.pathsep + env.get("PATH", "")

    popen_kwargs = {
        "cwd": work_dir,
        "env": env,
        "stdin": subprocess.DEVNULL,
        "stdout": subprocess.PIPE,
        "stderr": subprocess.STDOUT,
        "text": True,
        "encoding": "utf-8",
        "errors": "replace",
    }
    if IS_WINDOWS:
        # 不创建新窗口, 避免验证时弹黑框
        popen_kwargs["creationflags"] = CREATE_NO_WINDOW
    else:
        popen_kwargs["start_new_session"] = True

    try:
        process = subprocess.Popen(
            [exe_path, VALIDATE_CONFIG_FLAG], **popen_kwargs
        )
    except OSError as error:
        raise ModuleError(
            "启动校验进程失败: %s (%s)" % (exe_path, error)
        ) from error

    try:
        output, _ = process.communicate(timeout=max(int(timeout), 1))
    except subprocess.TimeoutExpired:
        KillProcessTree(process)
        try:
            output, _ = process.communicate(timeout=STOP_WAIT_SECONDS)
        except subprocess.TimeoutExpired:
            process.kill()
            output, _ = process.communicate()
        return ValidateResult(
            False,
            "配置校验超时 (%d 秒)" % int(timeout),
            TrimOutput(output),
        )

    output = TrimOutput(output)
    if process.returncode == VALIDATE_EXIT_OK:
        return ValidateResult(True, "", output)
    return ValidateResult(
        False, "配置校验失败 (退出码 %s)" % process.returncode, output,
    )


def KillProcessTree(process):
    """超时后强杀整棵进程树, 避免留下后台校验进程"""
    if process.poll() is not None:
        return
    if IS_WINDOWS:
        try:
            # 无控制台的 GUI 模式下 taskkill 会闪窗口, 统一走静默执行
            RunHidden(["taskkill", "/F", "/T", "/PID", str(process.pid)])
        except OSError:
            pass
        return
    try:
        os.killpg(process.pid, 9)
    except OSError:
        try:
            process.kill()
        except OSError:
            pass


def TrimOutput(text):
    """限制保留的输出行数, 保留末尾部分并去掉终端颜色控制符"""
    lines = StripAnsi(text or "").splitlines()
    if len(lines) > OUTPUT_MAX_LINES:
        lines = lines[-OUTPUT_MAX_LINES:]
    return "\n".join(lines)
