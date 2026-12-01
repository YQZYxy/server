#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务进程的拉起、校验与前端启动."""

import os

from ...core.errors import ModuleError
from ...core.instances import (
    ReadInstanceValue,
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    SERVER_WEBUI,
)
from ...core.platform_utils import ResolveTool
from ...core.process import (
    ExecutablePath,
    IsPidAlive,
    ManagedProcess,
    PidMatchesExecutable,
    ReadPidFile,
    RemovePidFile,
    WritePidFile,
)
from .constants import (
    SERVICE_LOG_DIR,
    SERVICE_LOG_READ_BYTES,
    START_FAIL_LOG_LINES,
    START_VERIFY_DELAY,
    LogTailLines,
    NewestLogFile,
)


class LaunchMixin(object):
    """服务进程的启动与启动结果校验"""

    def StartAll(self):
        """启动顺序: 中心服 -> 数据服 -> 逻辑服 -> 网关"""
        for target in self.m_targets:
            if SERVER_GLOBAL in target.services:
                self.StartService(target, SERVER_GLOBAL)

        for target in self.m_targets:
            if SERVER_DB in target.services:
                self.StartService(target, SERVER_DB)

        for target in self.m_targets:
            if SERVER_LOGIC in target.services:
                self.StartService(target, SERVER_LOGIC)

        if any(SERVER_GATEWAY in target.services for target in self.m_targets):
            delay = float(self.m_settings.Require("service.start_delay"))
            self.m_console.Line("[service] 等待 %.0f 秒后启动 gatewayserver ..." % delay)
            if not self.SleepInterruptible(delay):
                return
            for target in self.m_targets:
                if SERVER_GATEWAY in target.services:
                    self.StartService(target, SERVER_GATEWAY)
            if self.m_webui:
                self.StartWebui()
            else:
                self.m_console.Line("[service] 未启动前端 Vite")

    def StartService(self, target, name):
        """拉起一个服务进程"""
        # 可执行文件只有工作目录一份, 工作目录仍然是实例目录
        exe_path = ExecutablePath(self.m_exe_dir, name)
        key = "%s/%s" % (target.name, name)
        if not os.path.isfile(exe_path):
            self.m_console.Warn("[service] 警告: 找不到可执行文件 %s, 跳过" % exe_path)
            self.m_start_failures.append(key)
            return None

        runlog_dir = os.path.join(target.path, "runlog")
        os.makedirs(runlog_dir, exist_ok=True)
        log_path = os.path.join(runlog_dir, name + ".log")
        service_log, service_offset = self.SnapshotServiceLog(target.path, name)

        reused_pid = self.ReclaimPid(runlog_dir, name, exe_path)
        if reused_pid is not None:
            managed = ManagedProcess(
                key, None, target.path, "",
                reuse_pid=reused_pid,
                detached=not self.m_foreground,
                console=self.m_console,
            )
            self.m_processes[key] = managed
            self.m_started[key] = {
                "name": name,
                "runlog_dir": runlog_dir,
                "log_path": log_path,
                "managed": managed,
                "service_log": service_log,
                "service_offset": service_offset,
            }
            self.m_console.Line("%s 已在运行 (PID: %d), 复用" % (key, reused_pid))
            return managed

        managed = ManagedProcess(
            key, [exe_path], target.path, log_path,
            detached=not self.m_foreground,
            console=self.m_console,
            # POSIX 下进程列表里显示为 debug/s1/logicserver,
            argv0="%s/%s" % (target.path, name),
        )
        try:
            pid = managed.Start()
        except OSError as error:
            managed.Release()
            self.m_console.Error("[service] 错误: 启动 %s 失败: %s" % (key, error))
            self.m_start_failures.append(key)
            return None

        WritePidFile(runlog_dir, name, pid)
        self.m_processes[key] = managed
        self.m_started[key] = {
            "name": name,
            "runlog_dir": runlog_dir,
            "log_path": log_path,
            "managed": managed,
            "service_log": service_log,
            "service_offset": service_offset,
        }
        self.m_console.Success(
            "%s 启动 (PID: %d) 日志: %s"
            % (key, pid, os.path.join(target.name, "runlog", name + ".log"))
        )
        return managed

    def VerifyStarted(self):
        """启动后确认服务还活着, 端口占用/配置错误会在启动瞬间退出

        返回失败服务名列表; 失败服务的日志尾部已经打到控制台, 调用方据此报错.
        """
        failures = list(self.m_start_failures)
        if self.m_started:
            # 留出初始化时间, 进程没退出才认为是启动成功
            self.SleepInterruptible(START_VERIFY_DELAY)

        for key in sorted(self.m_started):
            info = self.m_started[key]
            if info["managed"].IsAlive():
                continue
            failures.append(key)
            self.ReportStartFailure(key, info)

        if failures:
            self.m_console.Line()
            self.m_console.Error(
                "[service] 启动失败 %d 个服务: %s" % (len(failures), ", ".join(failures))
            )
            self.m_console.Error(
                "[service] 请查看上面回显的日志, 修正配置或端口后重新启动"
            )
        return failures

    def SnapshotServiceLog(self, instance_path, name):
        """记录服务自身日志当前大小, 失败时只回显本轮新写入的部分"""
        service_log = NewestLogFile(os.path.join(instance_path, SERVICE_LOG_DIR, name))
        if not service_log:
            return None, 0
        try:
            return service_log, os.path.getsize(service_log)
        except OSError:
            return service_log, 0

    def ReportStartFailure(self, key, info):
        """回显失败服务的日志尾部, 便于直接看到端口占用这类原因"""
        managed = info["managed"]
        pid_text = str(managed.pid) if managed.pid else "-"
        self.m_console.Error(
            "[service] %s 启动后已退出 (PID: %s), 日志: %s"
            % (key, pid_text, info["log_path"])
        )
        for line in LogTailLines(info["log_path"], START_FAIL_LOG_LINES):
            self.m_console.Line("    " + line)

        # 控制台常常只有一句"模块启动失败", 真正的报错写在服务自己的日志文件里
        instance_path = os.path.dirname(info["runlog_dir"])
        current_log = NewestLogFile(os.path.join(instance_path, SERVICE_LOG_DIR, info["name"]))
        offset = 0
        if current_log and current_log == info.get("service_log"):
            offset = info.get("service_offset", 0)
        detail = LogTailLines(current_log, START_FAIL_LOG_LINES, offset, SERVICE_LOG_READ_BYTES)
        if detail:
            self.m_console.Error("[service] %s 服务日志 %s:" % (key, current_log))
            for line in detail:
                self.m_console.Line("    " + line)

        # 已退出的进程没有复用价值, 清掉 pid 文件避免下次启动误判
        RemovePidFile(info["runlog_dir"], info["name"])
        managed.Release()

    def StartWebui(self):
        """启动前端 Vite 开发服务器"""
        try:
            webui_dir = self.m_settings.Path("paths.webui_dir", must_exist=True)
            npm_path = ResolveTool(self.m_settings, "npm")
        except ModuleError as error:
            self.m_console.Warn("[service] 跳过 webui: %s" % error)
            return None

        if not self.m_webui_runlog_dir:
            self.m_console.Warn("[service] 跳过 webui: 没有可用实例目录存放日志与 pid")
            return None

        # 前端日志和 pid 跟网关实例放一起, 工作目录不留运行目录
        os.makedirs(self.m_webui_runlog_dir, exist_ok=True)
        log_path = os.path.join(self.m_webui_runlog_dir, SERVER_WEBUI + ".log")
        env = os.environ.copy()
        gateway_target = self.WebuiGatewayTarget()
        if gateway_target:
            env["VITE_GATEWAY_URL"] = gateway_target
            self.m_console.Line("[service] 前端代理目标: %s" % gateway_target)

        managed = ManagedProcess(
            SERVER_WEBUI, [npm_path, "run", "dev"], webui_dir, log_path,
            env=env, detached=not self.m_foreground, console=self.m_console,
        )
        try:
            pid = managed.Start()
        except OSError as error:
            managed.Release()
            self.m_console.Error("[service] 错误: 启动 webui 失败: %s" % error)
            return None

        WritePidFile(self.m_webui_runlog_dir, SERVER_WEBUI, pid)
        self.m_processes[SERVER_WEBUI] = managed
        self.m_console.Success(
            "webui 启动 (PID: %d) 日志: %s"
            % (pid, os.path.join(self.m_webui_runlog_dir, SERVER_WEBUI + ".log"))
        )
        return managed

    def WebuiGatewayTarget(self):
        """Vite 开发代理指向第一个网关实例"""
        for target in self.m_targets:
            if SERVER_GATEWAY not in target.services:
                continue
            port = ReadInstanceValue(self.m_settings, target.path, "gatewayserver", "ListenPort")
            if isinstance(port, int) and port > 0:
                return "http://127.0.0.1:%d" % port
        return ""

    def ReclaimPid(self, runlog_dir, name, exe_path):
        """pid 文件仍然有效时复用, 失效则清掉避免误杀"""
        pid = ReadPidFile(runlog_dir, name)
        if pid is None:
            return None
        if IsPidAlive(pid) and PidMatchesExecutable(pid, exe_path):
            return pid
        RemovePidFile(runlog_dir, name)
        return None
