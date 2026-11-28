#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""服务器启停与日志模块.

替代原来的 gateway.py / start.sh / stop.sh / restart.sh / taillog.sh:
    启服: 勾选实例启动, 可选前台跟随或后台独立日志窗口
    停服: 按 pid 文件停止勾选实例
    重启: 先停所选实例, 再按启动参数启动
    日志: 跟随指定实例的指定服务日志, 支持正则过滤
"""

import atexit
import os
import re
import signal
import subprocess
import threading
import time

from ..core.errors import ModuleError, ScriptError
from ..core.coredump import ReportCoreDumpStatus
from ..core.instances import (
    PickFollowTarget,
    ReadInstanceValue,
    SERVER_DB,
    SERVER_GATEWAY,
    SERVER_GLOBAL,
    SERVER_LOGIC,
    SERVER_WEBUI,
    LoadTargets,
    SelectTargets,
    ServiceNameItems,
    ServiceResources,
    SyncDirIfChanged,
)
from ..core.log_follower import CurrentLogFile, LogFollower
from ..core.menu import Module, Option
from ..core.options import ConfirmOption, InstanceOption
from ..core.platform_utils import (
    CREATE_NEW_CONSOLE,
    IS_WINDOWS,
    LOG_WINDOW_ENV,
    WINDOW_TITLE_ENV,
    EntryCommand,
    RaiseNoFileLimit,
    ResolveTool,
    RunHidden,
    SetProcessTitle,
)
from ..core.process import (
    ExecutablePath,
    IsPidAlive,
    ManagedProcess,
    PidMatchesExecutable,
    ReadPidFile,
    RemovePidFile,
    SendConsoleCtrlC,
    WritePidFile,
)
from ..core.runner import ModuleRunner

# 轮询间隔
POLL_INTERVAL = 0.25

# 发起停止后等待进程退出的超时与轮询间隔, 端口释放前不能急着重新拉起
STOP_WAIT_TIMEOUT = 5.0
STOP_POLL_INTERVAL = 0.1

# 启动后确认服务存活的等待时间: 端口占用/配置错误会在启动瞬间退出
START_VERIFY_DELAY = 1.5

# 启动失败时回显的日志尾部行数
START_FAIL_LOG_LINES = 12

# 回显日志时只读文件末尾这么多字节, 避免整份日志读进内存
TAIL_READ_BYTES = 8192

# 日志窗口进程的 pid 文件后缀, 与服务器进程 pid 文件区分
LOG_WINDOW_PID_SUFFIX = ".tail"

# 手动打开的跟随窗口用另一个后缀, 避免和启动流程开的日志窗口互相顶掉
LOG_FOLLOW_PID_SUFFIX = ".follow"

# 子进程通过这个环境变量知道自己的 pid 记录用哪个后缀
LOG_PID_SUFFIX_ENV = "AUTO_LOG_PID_SUFFIX"

# 日志窗口就绪标记后缀: 窗口完成首屏定位后写入, 启动流程等它出现再拉起服务器
LOG_WINDOW_READY_SUFFIX = ".ready"

# 日志窗口的等待启动标记, 由启动流程通过环境变量告诉窗口: 服务器还没起来, 先等着
LOG_WAIT_START_ENV = "AUTO_LOG_WAIT_START"

# 等待日志窗口就绪的超时秒数
LOG_WINDOW_READY_TIMEOUT = 10.0

# 日志窗口等待服务器进程出现的超时秒数
LOG_WINDOW_START_TIMEOUT = 30.0

# 服务停止后日志窗口保留的秒数, 留时间看清最后的报错
LOG_WINDOW_CLOSE_DELAY = 3.0

# 服务自己的日志目录(相对实例目录), 真正的报错只写在这里, runlog 只有控制台输出
SERVICE_LOG_DIR = "log"

# 读服务日志时向后多读的字节数, 崩溃栈可能比较长
SERVICE_LOG_READ_BYTES = 65536


def NewestLogFile(log_dir):
    """取目录下最新的 .log 文件, 服务按天切日志时用来定位当前文件"""
    try:
        names = os.listdir(log_dir)
    except OSError:
        return None
    newest = None
    newest_time = -1.0
    for name in names:
        if not name.lower().endswith(".log"):
            continue
        path = os.path.join(log_dir, name)
        try:
            mtime = os.path.getmtime(path)
        except OSError:
            continue
        if mtime > newest_time:
            newest, newest_time = path, mtime
    return newest


def LogTailLines(log_path, count, offset=0, read_bytes=TAIL_READ_BYTES):
    """读日志末尾若干行, 启动失败回显用: 优先给报错行, 没有报错就给最后几行

    offset 用来跳过本轮启动之前写下的旧内容, 服务日志是追加写的.
    """
    if not log_path or not os.path.isfile(log_path):
        return []
    try:
        size = os.path.getsize(log_path)
        start = offset if 0 < offset <= size else 0
        start = max(start, size - read_bytes)
        with open(log_path, "rb") as handle:
            handle.seek(start)
            raw = handle.read()
    except OSError:
        return []
    lines = raw.decode("utf-8", errors="replace").splitlines()
    errors = [line for line in lines if "[E]" in line]
    return (errors or lines)[-count:]


def WaitPidExit(pid, timeout):
    """等待 pid 退出, 超时返回 False"""
    deadline = time.time() + max(timeout, 0.0)
    while time.time() < deadline:
        if not IsPidAlive(pid):
            return True
        time.sleep(STOP_POLL_INTERVAL)
    return not IsPidAlive(pid)


def ParseInstanceNames(value):
    """把实例参数统一成名字列表: 兼容列表与逗号分隔字符串"""
    if isinstance(value, (list, tuple)):
        raw_items = value
    else:
        raw_items = str(value or "").replace(";", ",").split(",")
    return [str(item).strip() for item in raw_items if str(item).strip()]


def LogServiceItems(context):
    """日志服务下拉: 实例清单里出现过的服务, 清单不可用时用配置值兜底"""
    try:
        items = ServiceNameItems(context)
    except ScriptError:
        items = []
    current = str(context.settings.Require("service.default_log_service") or "").strip()
    if current and current not in [value for _label, value in items]:
        items.insert(0, (current, current))
    return items


# 日志窗口可选服务的固定顺序与显示名: 中心 -> 数据 -> 逻辑 -> 网关
LOG_WINDOW_SERVICE_TITLES = (
    (SERVER_GLOBAL, "中心服 globalserver"),
    (SERVER_DB, "数据服 dbserver"),
    (SERVER_LOGIC, "逻辑服 logicserver"),
    (SERVER_GATEWAY, "网关 gatewayserver"),
)


def LogWindowServiceItems(context):
    """日志窗口可勾选的服务: 只列出实例清单里实际存在的服务"""
    try:
        available = {value for _label, value in ServiceNameItems(context)}
    except ScriptError:
        available = set()
    if not available:
        return list(LOG_WINDOW_SERVICE_TITLES)
    return [
        (title, name)
        for name, title in LOG_WINDOW_SERVICE_TITLES
        if name in available
    ]


def LogPatternItems(context):
    """日志过滤下拉: 常用正则, 也允许直接输入其它正则"""
    return [
        ("全部", ""),
        ("只看错误", "error|错误"),
        ("错误与警告", "error|warn|错误|警告"),
        ("掉线/断连", "disconnect|timeout|超时"),
    ]


def ClosePreviousLogWindow(runlog_dir, service, suffix=LOG_WINDOW_PID_SUFFIX):
    """结束上一轮留下的同一实例日志窗口

    日志窗口的 pid 记在 <服务><suffix> 里; 每次启动服务器都会重新开窗口,
    不清理的话旧窗口会一直累积.
    """
    name = service + suffix
    pid = ReadPidFile(runlog_dir, name)
    if pid is not None:
        if IsPidAlive(pid) and pid != os.getpid():
            # Windows 下直接结束进程树, 避免日志窗口残留
            RunHidden(["taskkill", "/F", "/T", "/PID", str(pid)])
        RemovePidFile(runlog_dir, name)
    if suffix == LOG_WINDOW_PID_SUFFIX:
        # 上一轮的就绪标记同样作废, 否则会被当成新窗口已就绪
        RemovePidFile(runlog_dir, service + LOG_WINDOW_READY_SUFFIX)


def WaitLogWindowReady(runlog_dir, service, popen=None, timeout=LOG_WINDOW_READY_TIMEOUT):
    """等待日志窗口完成首屏定位

    窗口必须先起来再拉服务器, 才能收到完整的启动日志. 窗口第一次轮询时
    就确定了读取位置, 然后写下就绪标记, 这里等它出现即可.
    popen 用来提前发现窗口已经异常退出, 不用干等到超时.
    """
    name = service + LOG_WINDOW_READY_SUFFIX
    deadline = time.time() + timeout
    while time.time() < deadline:
        pid = ReadPidFile(runlog_dir, name)
        if pid is not None and IsPidAlive(pid):
            return True
        if popen is not None and popen.poll() is not None:
            return False
        time.sleep(0.05)
    return False


def ResolveLogTarget(settings, instance_name, service):
    """定位要跟随日志的实例

    指定实例时按名字找; 未指定时取第一个运行该服务的实例.
    """
    targets, _root, _blueprint = LoadTargets(settings)
    instance_name = str(instance_name or "").strip()

    if instance_name:
        for item in targets:
            if item.name == instance_name:
                if service not in item.services:
                    raise ModuleError("实例 %s 没有启动 %s" % (item.name, service))
                return item
        raise ModuleError("找不到实例: %s" % instance_name)

    for item in targets:
        if service in item.services:
            return item
    target, _service = PickFollowTarget(targets)
    if target is None:
        target = targets[0]
    raise ModuleError("没有实例运行 %s, 请先启动服务器" % service)


def OpenFollowWindow(context, target, service, options, console):
    """为单个实例打开独立控制台窗口跟随日志

    """
    runlog_dir = os.path.join(target.path, "runlog")
    os.makedirs(runlog_dir, exist_ok=True)
    # 同一实例同一服务只保留一个跟随窗口
    ClosePreviousLogWindow(runlog_dir, service, LOG_FOLLOW_PID_SUFFIX)

    title = "%s %s" % (target.name, service)
    env = os.environ.copy()
    # 子进程一启动就设置标题, 避免先显示默认的 cmd.exe
    env[WINDOW_TITLE_ENV] = title
    env[LOG_PID_SUFFIX_ENV] = LOG_FOLLOW_PID_SUFFIX
    env[LOG_WINDOW_ENV] = "1"

    child_options = dict(options)
    child_options["instances"] = target.name
    command = EntryCommand(context.entry_script, "logs", child_options)
    try:
        popen = subprocess.Popen(
            command,
            cwd=context.project_root,
            env=env,
            creationflags=CREATE_NEW_CONSOLE,
        )
    except OSError as error:
        console.Error("[logs] 打开 %s 日志窗口失败: %s" % (title, error))
        return False

    WritePidFile(runlog_dir, service + LOG_FOLLOW_PID_SUFFIX, popen.pid)
    return True


def OpenFollowWindows(context, options, console):
    """按勾选的服务器逐个打开日志窗口, 本进程只负责启动, 立即返回"""
    service = str(options.get("service") or "").strip()
    names = ParseInstanceNames(options.get("instances"))
    if not names:
        raise ModuleError("请至少选择一个服务器")

    targets, _root, _blueprint = LoadTargets(context.settings)
    selected = [target for target in targets if target.name in set(names)]

    opened = 0
    skipped = []
    for target in selected:
        if service not in target.services:
            skipped.append(target.name)
            continue
        if OpenFollowWindow(context, target, service, options, console):
            opened += 1
            console.Line("  [logs] %s %s -> 独立窗口" % (target.name, service))

    if skipped:
        console.Warn("  [logs] 跳过未运行 %s 的实例: %s" % (service, ", ".join(skipped)))
    if not opened:
        raise ModuleError("没有可跟随的实例, 请确认勾选的服务器运行 %s" % service)

    console.Success(
        "[logs] 已打开 %d 个日志窗口, 关掉窗口或 Ctrl+C 结束" % opened
    )
    return 0


def FilterTargets(context, targets, instance_names):
    """按选中的实例名过滤实例清单, 未选择时直接报错"""
    return SelectTargets(context, targets, instance_names)


def SelectedTargets(context, instance_names, all_instances=False):
    """读取实例清单并按勾选结果返回目标, 实例根目录统一使用部署目录"""
    targets, root_dir, _blueprint = LoadTargets(context.settings)
    if all_instances:
        return targets, root_dir
    return FilterTargets(context, targets, instance_names), root_dir


def WebuiRunlogDir(targets):
    """前端 Vite 的 pid 与日志目录, 一定落在实例目录下
    """
    for target in targets:
        if SERVER_GATEWAY in target.services:
            return os.path.join(target.path, "runlog")
    if targets:
        return os.path.join(targets[0].path, "runlog")
    return ""


class StartModule(Module):
    """启动选中的服务器实例"""

    ID = "start"
    TITLE = "启动服务器"
    DESCRIPTION = "勾选要启动的服务器, 支持 Vite 开发服和独立日志窗口"

    OPTIONS = (
        Option("webui", "启动前端 Vite 开发服务器", "bool",
               default_from="service.webui_enabled"),
        Option("foreground", "前台管理服务 (Ctrl+C 停止全部)", "bool",
               default_from="service.foreground"),
        Option("open_log_windows", "Windows 下开独立日志窗口", "bool",
               default_from="service.open_log_windows"),
        Option("log_services", "独立日志窗口的服务", "multi_choice",
               default_from="service.log_services",
               items=LogWindowServiceItems,
               help_text="勾选的服务在启动时按实例各开一个窗口, 不勾则只跟随逻辑服"),
        InstanceOption("启动服务器", "service.start_instances"),
    )

    def Run(self, context, options):
        return StartRunner(context, options).Run()


class StartAllModule(Module):
    """一键启动全部服务器"""

    ID = "start_all"
    TITLE = "启动全部服务器"
    DESCRIPTION = "一键启动实例清单中的全部服务器"

    OPTIONS = tuple(
        option for option in StartModule.OPTIONS if option.name != "instances"
    )

    def Run(self, context, options):
        return StartRunner(context, options, all_instances=True).Run()


class StopModule(Module):
    """停止选中的服务器实例"""

    ID = "stop"
    TITLE = "停止服务器"
    DESCRIPTION = "勾选要停止的服务器, 按 pid 文件精确停止, 可同时停止前端 Vite"

    OPTIONS = (
        Option("webui", "同时停止前端 Vite 开发服务器", "bool",
               default_from="service.stop_webui"),
        InstanceOption("停止服务器", "service.stop_instances"),
    )

    def Run(self, context, options):
        return StopServices(
            context,
            options["instances"],
            stop_webui=bool(options["webui"]),
        )


class StopAllModule(Module):
    """一键停止全部服务器"""

    ID = "stop_all"
    TITLE = "停止全部服务器"
    DESCRIPTION = "一键停止实例清单中的全部服务器和前端 Vite 开发服"

    OPTIONS = ()

    def Run(self, context, options):
        return StopServices(context, None, True)


class RestartModule(Module):
    """先停后启"""

    ID = "restart"
    TITLE = "重启服务器"
    DESCRIPTION = "先停止勾选的服务器, 再按启动参数重新启动"

    OPTIONS = StartModule.OPTIONS

    def Run(self, context, options):
        stop_code = StopServices(
            context,
            options["instances"],
            stop_webui=bool(options["webui"]),
        )
        if stop_code != 0:
            # 旧进程还占着端口, 直接启动只会全部绑定失败
            context.console.Error("[service] 旧进程未能全部停止, 已取消启动")
            return stop_code
        return StartRunner(context, options).Run()


class RestartAllModule(Module):
    """一键重启全部服务器"""

    ID = "restart_all"
    TITLE = "重启全部服务器"
    DESCRIPTION = "一键停止并重新启动分区清单中的全部服务器"

    OPTIONS = tuple(
        option for option in StartModule.OPTIONS if option.name != "instances"
    )

    def Run(self, context, options):
        stop_code = StopServices(context, None, stop_webui=bool(options["webui"]))
        if stop_code != 0:
            context.console.Error("[service] 旧进程未能全部停止, 已取消启动")
            return stop_code
        return StartRunner(context, options, all_instances=True).Run()


class ClearLogsModule(Module):
    """清理实例日志文件"""

    ID = "clean_logs"
    TITLE = "清理日志"
    DESCRIPTION = "删除实例 log/runlog 下的日志文件, 保留 pid 与目录结构"

    OPTIONS = (
        Option("scope", "清理范围", "choice",
               default_from="service.default_clear_scope",
               items=[
                   ("服务器日志 log/", "log"),
                   ("运行日志 runlog/", "runlog"),
                   ("全部", "all"),
               ]),
        InstanceOption("清理实例 (不选=全部)", "service.clear_instances"),
        ConfirmOption("跳过删除确认"),
    )

    def Run(self, context, options):
        return ClearLogsRunner(context, options).Run()


class LogsModule(Module):
    """查看或跟随日志"""

    ID = "logs"
    TITLE = "查看日志"
    DESCRIPTION = "勾选服务器, 为每个实例单独打开日志窗口"

    OPTIONS = (
        InstanceOption("查看日志的服务器", "service.log_instances"),
        Option("service", "服务名", "choice",
               default_from="service.default_log_service",
               items=LogServiceItems),
        Option("lines", "首屏历史行数", "int",
               default_from="service.log_view_lines"),
        Option("pattern", "正则过滤", "choice",
               default="",
               items=LogPatternItems,
               editable=True,
               help_text="可选常用过滤, 也可直接输入正则; 空表示全部"),
        Option("auto_close", "服务停止后自动关闭", "bool",
               default_from="service.log_auto_close"),
    )

    def Run(self, context, options):
        # 窗口子进程只在本窗口内跟随, 不再继续开新窗口
        if os.environ.get(LOG_WINDOW_ENV) != "1" and IS_WINDOWS:
            return OpenFollowWindows(context, options, context.console)
        return LogsRunner(context, options).Run()


class StartRunner(ModuleRunner):
    """启动流程"""

    def __init__(self, context, options, all_instances=False):
        super().__init__(context, options)
        self.m_all_instances = all_instances
        self.m_targets = []
        self.m_exe_dir = ""
        self.m_manager = None

    def Run(self):
        self.m_targets, self.m_exe_dir = SelectedTargets(
            self.m_context,
            self.m_options.get("instances"),
            self.m_all_instances,
        )

        foreground = bool(self.m_options["foreground"])
        if foreground and not self.m_context.is_cli:
            self.m_console.Warn("  GUI 模式不支持前台跟随, 已改为后台启动")
            foreground = False

        self.m_manager = ServiceManager(
            self.m_context,
            self.m_targets,
            self.m_exe_dir,
            foreground,
            bool(self.m_options["webui"]),
        )
        return self.m_manager.Run(
            bool(self.m_options["open_log_windows"]),
            self.m_options.get("log_services"),
        )


class ServiceManager(object):
    """按实例目录管理服务启停与日志跟随"""

    def __init__(self, context, targets, exe_dir, foreground, webui):
        self.m_context = context
        self.m_settings = context.settings
        self.m_console = context.console
        self.m_targets = targets
        self.m_exe_dir = exe_dir
        # 部署根只留可执行文件, 实例与公共配置, 前端 pid/日志归到网关实例目录
        self.m_webui_runlog_dir = WebuiRunlogDir(targets)
        self.m_foreground = foreground
        self.m_webui = webui
        self.m_stop_event = threading.Event()
        self.m_processes = {}
        # 本次启动的服务: key -> {"name","runlog_dir","log_path","managed"}
        self.m_started = {}
        # 启动阶段直接失败的服务名(可执行文件缺失等), 与运行中退出的一起汇报
        self.m_start_failures = []
        self.m_log_windows = []
        self.m_stopped = False
        self.m_logic_exit_warned = False
        # 前台跟随器与跟随目标, 在启动服务之前建立
        self.m_follower = None
        self.m_follow_target = None

    def Run(self, open_log_windows, log_services=None):
        self.Prepare()

        # 日志窗口和前台跟随器都必须先于服务器建立, 否则 tail 从文件末尾开始,
        # 启动过程写进去的日志会全部漏掉
        if IS_WINDOWS and open_log_windows:
            # 前台模式只需要一个窗口时, 直接在当前窗口跟随, 不开独立窗口
            if not self.m_foreground or len(self.LogWindowPairs(log_services)) > 1:
                self.OpenLogWindows(log_services)
        if self.m_foreground:
            self.PrepareFollow()

        self.StartAll()
        failures = self.VerifyStarted()

        if not self.m_foreground:
            self.ReleaseHandles()
            self.m_console.Line()
            if failures:
                # 后台模式进程已脱离, 只能靠返回码让调用方知道这次启动失败
                return 1
            self.m_console.Success("[service] 服务已在后台启动, 本窗口即将退出")
            self.m_console.Line(
                "[service] 停止服务请运行: python auto.py --cli --module stop"
            )
            return 0

        if self.m_context.is_cli:
            InstallSignalHandlers(self.m_stop_event)
            atexit.register(self.Shutdown)

        try:
            self.Follow()
        finally:
            self.Shutdown()
        return 0

    def Prepare(self):
        """检查实例目录并同步资源"""
        if not os.path.isdir(self.m_exe_dir):
            raise ModuleError(
                "找不到部署目录 %s\n  请先运行创建服务器模块" % self.m_exe_dir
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

        self.m_console.Line("[service] 部署目录: %s" % self.m_exe_dir)
        for target in self.m_targets:
            self.m_console.Line(
                "[service] 实例: %-10s %s" % (target.name, ", ".join(target.services))
            )
        self.m_console.Line()

    def SyncResources(self):
        """启动前同步实例配置与资源目录, 源有变化才覆盖"""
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

        可执行文件与运行库只在部署目录保留一份, 不再复制进实例目录.
        """
        changed = []

        # 逻辑配置 / Lua / 前端产物
        resources = ServiceResources(self.m_settings)
        for service in target.services:
            for src_dir, dst_rel in resources.get(service, []):
                if not os.path.isdir(src_dir):
                    continue
                if SyncDirIfChanged(src_dir, os.path.join(target.path, dst_rel)):
                    changed.append("%s/%s" % (target.name, dst_rel))

        # 分区清单与公共配置放在部署根, 全部实例共用, 网关按 ../ 读取, 不再复制到实例

        return changed

    def LogWindowPairs(self, services):
        """按勾选的服务展开 (实例, 服务) 组合, 只保留实例真的会启动的服务"""
        wanted = [str(item).strip() for item in (services or []) if str(item).strip()]
        if not wanted:
            return []
        pairs = []
        for target in self.m_targets:
            for service in wanted:
                if service in target.services:
                    pairs.append((target, service))
        return pairs

    def OpenLogWindows(self, services):
        """Windows 下按勾选的服务为每个实例单独开日志窗口"""
        pairs = self.LogWindowPairs(services)
        if not pairs:
            return

        opened = 0
        for target, service in pairs:
            if self.OpenLogWindow(target, service):
                opened += 1

        if opened:
            self.m_console.Success("[service] 已打开 %d 个独立日志窗口" % opened)
        else:
            self.m_console.Warn("[service] 警告: 打开日志窗口失败, 改为当前窗口跟随")

    def OpenLogWindow(self, target, service):
        """启动独立控制台窗口跟随指定实例日志"""
        runlog_dir = os.path.join(target.path, "runlog")
        # 首次启动的实例还没有 runlog 目录, 窗口和 pid 文件都需要它
        os.makedirs(runlog_dir, exist_ok=True)
        # 先结束上一轮留下的同一实例日志窗口, 否则每次启动都会多留一个
        ClosePreviousLogWindow(runlog_dir, service)

        options = {
            "instances": target.name,
            "service": service,
            "lines": str(self.m_settings.Require("service.tail_lines")),
            "auto_close": "true",
        }
        command = EntryCommand(self.m_context.entry_script, "logs", options)
        env = os.environ.copy()
        # 子进程一启动就设置标题, 避免 Windows Terminal 先显示默认的 cmd.exe
        env[WINDOW_TITLE_ENV] = "%s %s" % (target.name, service)
        # 本窗口只负责跟随, 不再自己开新的日志窗口
        env[LOG_WINDOW_ENV] = "1"
        env[LOG_PID_SUFFIX_ENV] = LOG_WINDOW_PID_SUFFIX
        # 服务器随后才启动, 窗口要等进程出现而不是立刻判定"服务已停止"
        env[LOG_WAIT_START_ENV] = "1"
        try:
            popen = subprocess.Popen(
                command,
                cwd=self.m_context.project_root,
                env=env,
                creationflags=CREATE_NEW_CONSOLE,
            )
        except OSError as error:
            self.m_console.Error("[service] 打开 %s 日志窗口失败: %s" % (target.name, error))
            return False
        WritePidFile(runlog_dir, service + LOG_WINDOW_PID_SUFFIX, popen.pid)
        self.m_log_windows.append(popen)
        # 等窗口定位好读取位置, 之后拉起的服务器日志才不会漏掉开头
        if not WaitLogWindowReady(runlog_dir, service, popen):
            self.m_console.Warn("[service] %s 日志窗口未就绪, 继续启动服务" % target.name)
        return True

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
        # 可执行文件只有部署目录一份, 工作目录仍然是实例目录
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

        # 前端日志和 pid 跟网关实例放一起, 部署根不留运行目录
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

    def PrepareFollow(self):
        """启动服务前先建好前台跟随器

        跟随器第一次轮询时就确定了读取位置, 必须在启动服务之前建立,
        否则启动过程写入的日志会被跳过.
        """
        self.m_follower = None
        self.m_follow_target = None
        # 已经开了独立日志窗口就不在当前窗口跟随
        if self.m_log_windows:
            return
        target, server_name = PickFollowTarget(self.m_targets)
        if target is None:
            return
        log_dir = os.path.join(target.path, "log", server_name)
        self.m_follower = LogFollower(
            lambda: CurrentLogFile(log_dir),
            int(self.m_settings.Require("service.tail_lines")),
            False,
            self.m_console,
        )
        self.m_follow_target = (target, server_name)
        self.m_follower.Poll()

    def Follow(self):
        """前台跟随日志, 同时轮询服务状态, 直到收到停止信号"""
        self.m_console.Line()
        self.m_console.Success("[service] 全部启动完成, Ctrl+C 停止全部服务")

        follower = self.m_follower
        if follower is not None:
            target, server_name = self.m_follow_target
            self.m_console.Line("[service] 跟随日志: %s/log/%s" % (target.name, server_name))
        elif self.m_log_windows:
            self.m_console.Line("[service] 逻辑服日志已在独立窗口显示")

        while not self.m_stop_event.is_set():
            if follower is not None:
                follower.Poll()
            self.CheckServices()
            self.m_stop_event.wait(POLL_INTERVAL)

    def CheckServices(self):
        """逻辑服意外退出时提示一次"""
        if self.m_logic_exit_warned:
            return
        for key, managed in self.m_processes.items():
            if not key.endswith("/" + SERVER_LOGIC):
                continue
            if not managed.IsAlive():
                self.m_logic_exit_warned = True
                self.m_console.Warn()
                self.m_console.Warn("[service] 警告: %s 已退出, 详见 runlog" % key)
                return

    def SleepInterruptible(self, seconds):
        """可被停止请求打断的等待"""
        deadline = time.time() + seconds
        while time.time() < deadline:
            if self.m_stop_event.is_set():
                return False
            remaining = deadline - time.time()
            self.m_stop_event.wait(min(POLL_INTERVAL, max(remaining, 0.01)))
        return not self.m_stop_event.is_set()

    def ReleaseHandles(self):
        """后台模式: 只释放句柄, 不停止进程, 也不关闭日志窗口"""
        for managed in self.m_processes.values():
            managed.Release()
        self.m_processes.clear()
        self.m_log_windows = []

    def Shutdown(self):
        """按启动逆序停止服务"""
        if self.m_stopped:
            return
        self.m_stopped = True

        for popen in self.m_log_windows:
            try:
                if popen.poll() is None:
                    popen.terminate()
            except OSError:
                pass
        self.m_log_windows = []

        names = list(reversed(list(self.m_processes.keys())))
        if not names:
            return

        self.m_console.Line()
        self.m_console.Line("[service] 正在停止服务 ...")

        broadcast = IS_WINDOWS and SendConsoleCtrlC()
        stop_timeout = float(self.m_settings.Require("service.stop_timeout"))

        failed = []
        for key in names:
            managed = self.m_processes.pop(key)
            if not managed.Stop(stop_timeout, send_signal=not broadcast):
                failed.append(key)
            if "/" in key:
                instance_name, _, service_name = key.partition("/")
                RemovePidFile(os.path.join(self.m_exe_dir, instance_name, "runlog"), service_name)
            else:
                RemovePidFile(self.m_webui_runlog_dir, key)

        if failed:
            self.m_console.Warn("[service] 警告: %s 仍未退出, 请手动检查" % ", ".join(failed))
        self.m_console.Success("[service] 已停止")


def InstallSignalHandlers(stop_event):
    """Ctrl+C / SIGTERM / 关闭终端时只置标志, 清理交给主流程"""

    def handler(_signum, _frame):
        stop_event.set()

    for signal_name in ("SIGINT", "SIGTERM", "SIGHUP", "SIGBREAK"):
        signal_value = getattr(signal, signal_name, None)
        if signal_value is None:
            continue
        try:
            signal.signal(signal_value, handler)
        except (ValueError, OSError):
            pass


def CollectStopEntries(targets, stop_webui, root_dir):
    """收集需要停止的进程: (显示名, pid, 工作目录, pid目录, pid文件名)"""
    entries = []
    services = (SERVER_GATEWAY, SERVER_LOGIC, SERVER_GLOBAL, SERVER_DB)

    # 前端 Vite 的 pid 跟网关实例放在一起
    if stop_webui:
        webui_runlog = WebuiRunlogDir(targets)
        webui_pid = ReadPidFile(webui_runlog, SERVER_WEBUI) if webui_runlog else None
        if webui_pid is not None:
            entries.append((SERVER_WEBUI, webui_pid, root_dir, webui_runlog, SERVER_WEBUI))

    for target in targets:
        runlog_dir = os.path.join(target.path, "runlog")
        for service in services:
            pid = ReadPidFile(runlog_dir, service)
            if pid is None:
                continue
            entries.append(("%s/%s" % (target.name, service), pid, target.path, runlog_dir, service))
    return entries


def StopPid(context, name, pid, working_dir):
    """停止单个 pid, 返回进程是否已退出"""
    console = context.console
    if not IsPidAlive(pid):
        return True

    console.Line("停止 %s (PID: %d)" % (name, pid))
    if IS_WINDOWS:
        # Windows 直接结束进程树, 避免服务端不响应控制台事件时长时间等待
        try:
            # RunHidden 保证 GUI 无控制台时不会为每个 taskkill 闪一个窗口
            RunHidden(["taskkill", "/F", "/T", "/PID", str(pid)])
        except OSError:
            pass
        # taskkill 返回时监听端口可能还没释放, 必须等进程真正退出再继续
        return WaitPidExit(pid, STOP_WAIT_TIMEOUT)

    timeout = float(context.settings.Require("service.stop_timeout"))
    managed = ManagedProcess(
        name, None, working_dir, "", reuse_pid=pid, console=console
    )
    return managed.Stop(timeout)


def StopServices(context, instance_names=None, stop_webui=None):
    """停止勾选的实例服务并清理 pid 文件.

    instance_names 为 None 时表示全部实例; stop_webui 默认只在停止全部时关闭 Vite.
    """
    settings = context.settings
    console = context.console
    targets, root_dir, _blueprint = LoadTargets(settings)
    if instance_names is None:
        selected = targets
    else:
        selected = FilterTargets(context, targets, instance_names)
    if stop_webui is None:
        stop_webui = instance_names is None

    entries = CollectStopEntries(selected, stop_webui, root_dir)
    if not entries:
        console.Success("[service] 没有需要停止的服务进程")
        return 0

    stopped = 0
    failed = []

    if IS_WINDOWS:
        for display_name, pid, working_dir, runlog_dir, pid_name in entries:
            if StopPid(context, display_name, pid, working_dir):
                stopped += 1
                RemovePidFile(runlog_dir, pid_name)
            elif IsPidAlive(pid):
                failed.append(display_name)
    else:
        # POSIX: 先给全部进程发 SIGTERM, 再逐个等待, 避免串行等待叠加
        timeout = float(settings.Require("service.stop_timeout"))
        pending = []
        for display_name, pid, working_dir, runlog_dir, pid_name in entries:
            if not IsPidAlive(pid):
                RemovePidFile(runlog_dir, pid_name)
                continue
            managed = ManagedProcess(
                display_name, None, working_dir, "", reuse_pid=pid, console=console
            )
            managed.BeginStop()
            pending.append((managed, display_name, runlog_dir, pid_name))

        for managed, display_name, runlog_dir, pid_name in pending:
            if managed.Stop(timeout, send_signal=False):
                stopped += 1
                RemovePidFile(runlog_dir, pid_name)
            else:
                failed.append(display_name)

    if failed:
        console.Warn(
            "[service] 警告: %s 仍未退出, pid 文件已保留, 可重试停止" % ", ".join(failed)
        )
    console.Success("[service] 已停止 %d 个服务进程" % stopped)
    # 有进程没停下来时告诉调用方, 重启流程不该继续抢端口
    return 1 if failed else 0


def _FormatSize(size):
    if size < 1024:
        return "%d B" % size
    if size < 1024 * 1024:
        return "%.1f KB" % (size / 1024.0)
    if size < 1024 * 1024 * 1024:
        return "%.1f MB" % (size / (1024.0 * 1024.0))
    return "%.2f GB" % (size / (1024.0 * 1024.0 * 1024.0))


def _CollectLogFiles(root_dir, only_log_suffix=False):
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
                files.extend(_CollectLogFiles(os.path.join(target.path, "log"), False))

        if scope in ("runlog", "all"):
            # runlog/ 下有 pid 文件, 只删除 .log
            for target in targets:
                files.extend(_CollectLogFiles(os.path.join(target.path, "runlog"), True))
            webui_runlog = WebuiRunlogDir(targets)
            if webui_runlog:
                files.extend(_CollectLogFiles(webui_runlog, True))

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
            "将删除 %d 个日志文件, 共 %s" % (len(files), _FormatSize(total_size))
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


class LogsRunner(ModuleRunner):
    """在当前进程内跟随日志

    只在没有独立窗口可用时使用: 非 Windows 命令行, 或日志窗口自己的子进程.
    """

    def Run(self):
        service = self.m_options["service"]
        names = ParseInstanceNames(self.m_options.get("instances"))
        target = ResolveLogTarget(
            self.m_settings, names[0] if names else "", service
        )
        if len(names) > 1:
            self.m_console.Warn(
                "  当前环境只跟随第一个实例 %s, 其余请在有窗口的平台上查看"
                % target.name
            )

        log_dir = os.path.join(target.path, "log", service)
        runlog_dir = os.path.join(target.path, "runlog")
        # 首次启动的实例还没有 runlog 目录, 就绪标记必须写进这里
        os.makedirs(runlog_dir, exist_ok=True)
        self.m_console.Line("[tail] %s/%s" % (target.name, service))
        self.m_console.Line("[tail] 日志目录: %s" % log_dir)
        SetProcessTitle("%s %s" % (target.name, service))

        pattern = str(self.m_options["pattern"]).strip()
        if pattern:
            try:
                re.compile(pattern)
            except re.error as error:
                raise ModuleError("日志过滤正则不合法: %s (%s)" % (pattern, error)) from error

        follower = LogFollower(
            lambda: CurrentLogFile(log_dir),
            int(self.m_options["lines"]),
            False,
            self.m_console,
            pattern,
        )

        auto_close = bool(self.m_options["auto_close"])
        # 由启动流程打开的窗口会带这个标记: 服务器稍后才拉起, 先等进程出现
        wait_start = os.environ.get(LOG_WAIT_START_ENV) == "1"
        wait_deadline = time.time() + LOG_WINDOW_START_TIMEOUT if wait_start else 0
        seen_running = False
        try:
            # 先定位一次读取位置, 再告诉启动流程"窗口已就绪"
            follower.Poll()
            WritePidFile(runlog_dir, service + LOG_WINDOW_READY_SUFFIX, os.getpid())
            while True:
                follower.Poll()
                if auto_close:
                    pid = ReadPidFile(runlog_dir, service)
                    if pid is not None and IsPidAlive(pid):
                        seen_running = True
                    elif seen_running:
                        self.m_console.Line("[tail] 服务已停止, 关闭窗口")
                        time.sleep(LOG_WINDOW_CLOSE_DELAY)
                        return 0
                    elif wait_deadline and time.time() > wait_deadline:
                        self.m_console.Line("[tail] 服务未启动, 关闭窗口")
                        time.sleep(LOG_WINDOW_CLOSE_DELAY)
                        return 0
                time.sleep(POLL_INTERVAL)
        except KeyboardInterrupt:
            return 0
        finally:
            # 窗口退出后清理自己的 pid 与就绪记录, 下次不会去结束一个空 pid
            # 启动流程开的窗口用手动跟随用的后缀不同, 由环境变量区分
            suffix = os.environ.get(LOG_PID_SUFFIX_ENV) or LOG_WINDOW_PID_SUFFIX
            RemovePidFile(runlog_dir, service + suffix)
            RemovePidFile(runlog_dir, service + LOG_WINDOW_READY_SUFFIX)
