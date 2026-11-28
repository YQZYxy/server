#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Luban 配置表领域逻辑.

只做"读表定义 / 找文件 / 调 Luban 导出"这些与界面无关的事,

Luban 会先清空输出目录再写入, 而输出目录里还有 mapconfig 这类非 Luban 产物,
所以这里先导到暂存目录, 再把生成出来的文件复制进正式目录, 不动其它文件.
"""

import glob
import json
import os
import shutil
import subprocess
import xml.etree.ElementTree as ET
import zipfile

from .errors import ModuleError
from .platform_utils import HIDDEN_PROCESS_FLAGS, ResolveTool

# 表定义文件, 只描述 schema, 不是游戏数据表
TABLE_SCHEMA_FILE = "__tables__.xlsx"

# 以 __ 开头的都是 schema 文件, 不参与表选择
SCHEMA_FILE_PREFIX = "__"

# 暂存目录与清单目录, 都放在构建根目录下
STAGING_DIR_NAME = "_config_table"
MANIFEST_DIR_NAME = "manifests"

# 自动生成的 lua 加载器文件名
LOADER_FILE_NAME = "configmanager.lua"

# xlsx 内部的命名空间
_XLSX_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"

# 表定义里各列的位置 (按实际 xlsx 列: B=表名, C=记录类型, E=数据文件, K=输出名)
_COLUMN_TABLE_NAME = 1
_COLUMN_FULL_NAME = 2
_COLUMN_INPUT = 4
_COLUMN_OUTPUT = 10

# Luban 输出里值得展示的关键字, 其余都是进度日志
LOG_KEYWORDS = ("error", "warn", "fatal", "exception", "failed")

# 版本横幅里的固定文案
BANNER_MARKS = ("luban is developed by",)

# 生成失败时回显的原始日志行数
FAILURE_TAIL_LINES = 12


def IsLubanNoise(line):
    """版本横幅与纯分隔线没有任何信息量, 直接丢掉"""
    text = str(line or "")
    lowered = text.lower()
    if any(mark in lowered for mark in BANNER_MARKS):
        return True
    # 形如 2026/11/28 04:28:36.308|INFO| ==========  的分隔行
    body = text.split("|", 2)[-1].strip() if "|" in text else text.strip()
    return not body or set(body) <= {"="}


def FilterLubanOutput(text):
    """只保留 Luban 输出里的警告与错误行

    Luban 会打印版本横幅、load schema / load datas / validation 等进度,
    这些对使用者没有意义, 成功时只看告警与错误即可.
    """
    kept = []
    for line in str(text or "").splitlines():
        stripped = line.strip()
        if not stripped or IsLubanNoise(stripped):
            continue
        lowered = stripped.lower()
        if any(word in lowered for word in LOG_KEYWORDS):
            kept.append(stripped)
    return kept


def TailLines(text, limit=FAILURE_TAIL_LINES):
    """取去掉横幅后的最后若干行, 失败时用于定位"""
    lines = [
        line.strip() for line in str(text or "").splitlines()
        if line.strip() and not IsLubanNoise(line)
    ]
    return lines[-limit:]


def ReadXlsxRows(path):
    """读取 xlsx 第一个工作表的文本内容

    只依赖标准库: xlsx 就是 zip + XML, 这里按单元格类型还原文本.
    xlsx 会省略空单元格, 所以按 A1 形式的列号归位, 保证列不错位.
    """
    try:
        with zipfile.ZipFile(path) as archive:
            names = archive.namelist()
            shared = []
            if "xl/sharedStrings.xml" in names:
                root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
                for item in root.findall(_XLSX_NS + "si"):
                    shared.append(
                        "".join(node.text or "" for node in item.iter(_XLSX_NS + "t"))
                    )
            sheet_name = "xl/worksheets/sheet1.xml"
            if sheet_name not in names:
                return []
            sheet = ET.fromstring(archive.read(sheet_name))
    except (OSError, KeyError, zipfile.BadZipFile, ET.ParseError) as error:
        raise ModuleError("读取 Excel 失败: %s (%s)" % (path, error)) from error

    def CellText(cell):
        value = cell.find(_XLSX_NS + "v")
        if value is None:
            inline = cell.find(_XLSX_NS + "is")
            if inline is None:
                return ""
            return "".join(node.text or "" for node in inline.iter(_XLSX_NS + "t"))
        text = value.text or ""
        if cell.get("t") == "s" and text.strip().isdigit():
            index = int(text)
            if 0 <= index < len(shared):
                return shared[index]
        return text

    def ColumnIndex(ref):
        """A1 -> 0, B1 -> 1, AA1 -> 26"""
        index = 0
        for char in str(ref or ""):
            if not char.isalpha():
                break
            index = index * 26 + (ord(char.upper()) - ord("A") + 1)
        return index - 1

    rows = []
    for row in sheet.iter(_XLSX_NS + "row"):
        values = {}
        for cell in row.findall(_XLSX_NS + "c"):
            column = ColumnIndex(cell.get("r"))
            if column < 0:
                continue
            values[column] = CellText(cell)
        if not values:
            rows.append([])
            continue
        width = max(values) + 1
        rows.append([values.get(index, "") for index in range(width)])
    return rows


def ParseTableSchema(schema_path):
    """解析 __tables__.xlsx, 返回表定义列表

    每项包含 name(Luban -o 用的表名), full_name(记录类型名),
    sources(该表的数据文件), output(输出文件名, 表定义里没写时为空).
    """
    rows = ReadXlsxRows(schema_path)
    if not rows:
        raise ModuleError("表定义为空: %s" % schema_path)

    tables = []
    for row in rows[1:]:
        if len(row) <= _COLUMN_INPUT:
            continue
        # 说明行的首列是 ##, 数据行首列为空
        if str(row[0]).strip().startswith("#"):
            continue
        name = str(row[_COLUMN_TABLE_NAME]).strip()
        if not name or name.startswith("#"):
            continue

        files = []
        for item in str(row[_COLUMN_INPUT]).split(","):
            piece = item.strip()
            if not piece:
                continue
            # 格式为 工作表@文件.xlsx, 也可能直接是文件.xlsx
            files.append(os.path.basename(piece.split("@")[-1]).strip())

        output = ""
        if len(row) > _COLUMN_OUTPUT:
            output = str(row[_COLUMN_OUTPUT]).strip()

        tables.append({
            "name": name,
            "full_name": str(row[_COLUMN_FULL_NAME]).strip(),
            "sources": files,
            "output": output,
        })
    return tables


def DataDir(settings):
    """配置表目录, 相对项目根解析"""
    return settings.Path("config_table.data_dir", must_exist=True)


def SchemaPath(settings):
    return os.path.join(DataDir(settings), TABLE_SCHEMA_FILE)


def LoadSchema(settings):
    """读取并校验表定义"""
    tables = ParseTableSchema(SchemaPath(settings))
    if not tables:
        raise ModuleError("表定义里没有任何表: %s" % SchemaPath(settings))
    return tables


def ListTableFiles(settings):
    """列出配置表目录下的数据表 xlsx, 按名称排序"""
    folder = DataDir(settings)
    names = [
        name for name in os.listdir(folder)
        if name.lower().endswith(".xlsx")
        and not name.startswith(SCHEMA_FILE_PREFIX)
        and not name.startswith("~$")
    ]
    return sorted(names)


def TablesByFile(settings):
    """配置表文件 -> 该文件包含的表定义列表"""
    mapping = {}
    for table in LoadSchema(settings):
        for source in table["sources"]:
            mapping.setdefault(source, []).append(table)
    return mapping


def TablesOfFiles(settings, file_names):
    """把勾选的 xlsx 映射成 Luban 表名, 未勾选时返回全部"""
    tables = LoadSchema(settings)
    wanted = {str(name).strip() for name in (file_names or []) if str(name).strip()}
    if not wanted:
        return [table["name"] for table in tables]
    return [
        table["name"] for table in tables if wanted.intersection(table["sources"])
    ]


def OutputDir(settings, cfg):
    """一个输出目标的正式目录"""
    return os.path.normpath(os.path.join(settings.project_root, cfg["path"]))


def BuildDir(settings):
    """暂存与清单所在的构建目录"""
    build_root = str(settings.Get("build.build_root", str) or "build")
    folder = os.path.join(settings.project_root, build_root, STAGING_DIR_NAME)
    os.makedirs(folder, exist_ok=True)
    return folder


def StagingDir(settings, cfg):
    """每个输出目标独立的暂存目录, 每次生成前清空"""
    folder = os.path.join(BuildDir(settings), cfg["target"])
    if os.path.isdir(folder):
        shutil.rmtree(folder)
    os.makedirs(folder, exist_ok=True)
    return folder


def ManifestPath(settings, cfg):
    folder = os.path.join(BuildDir(settings), MANIFEST_DIR_NAME)
    os.makedirs(folder, exist_ok=True)
    safe = cfg["path"].replace("/", "_").replace("\\", "_").replace(":", "_")
    return os.path.join(folder, "%s_%s.json" % (cfg["target"], safe))


def ReadManifest(settings, cfg):
    path = ManifestPath(settings, cfg)
    if not os.path.isfile(path):
        return []
    try:
        with open(path, "r", encoding="utf-8") as handle:
            data = json.load(handle)
    except (OSError, ValueError):
        return []
    files = data.get("files")
    return [str(name) for name in files] if isinstance(files, list) else []


def SaveManifest(settings, cfg, produced):
    try:
        with open(ManifestPath(settings, cfg), "w", encoding="utf-8") as handle:
            json.dump({"files": produced}, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
    except OSError:
        pass


def CleanStaleFiles(settings, cfg, produced):
    """删除上次生成过、这次没有生成的文件, 不动用户自己的文件"""
    output_dir = OutputDir(settings, cfg)
    current = set(produced)
    removed = []
    for name in ReadManifest(settings, cfg):
        if name in current:
            continue
        path = os.path.join(output_dir, name)
        if not os.path.isfile(path):
            continue
        try:
            os.remove(path)
            removed.append(name)
        except OSError:
            continue
    return removed


def WriteLoader(output_dir):
    """按目录里的实际文件重建 lua 加载器, 返回收录数量"""
    loader_stem = os.path.splitext(LOADER_FILE_NAME)[0]
    entries = []
    for path in sorted(glob.glob(os.path.join(output_dir, "*.lua"))):
        name = os.path.splitext(os.path.basename(path))[0]
        if name == loader_stem:
            continue
        entries.append(name)

    lines = [
        "-- ============================================================================",
        "-- 自动生成的配置加载器",
        "-- 请勿手动编辑此文件",
        "-- ============================================================================",
        "",
        "local M = {}",
        "",
    ]
    for name in entries:
        lines.append('M.%s = require("config.%s")' % (name, name))
    lines.extend(["", "return M", ""])

    with open(os.path.join(output_dir, LOADER_FILE_NAME), "w", encoding="utf-8") as handle:
        handle.write("\n".join(lines))
    return len(entries)


def RunLuban(settings, cfg, staging, table_names, schema_count, console=None):
    """调用一次 Luban, 输出到暂存目录

    table_names 少于全部表时用 -o 逐个指定, 否则让 Luban 自己遍历.
    """
    env = os.environ.copy()
    env["DOTNET_ROLL_FORWARD"] = "LatestMajor"

    dotnet = ResolveTool(settings, str(settings.Require("config_table.dotnet")))
    luban_dll = settings.Path("config_table.luban_dll", must_exist=True)
    conf_file = settings.Path("config_table.conf_file", must_exist=True)
    target_flag = "-d" if cfg["type"] == "data" else "-c"

    command = [
        dotnet, luban_dll,
        "-t", "all",
        target_flag, cfg["target"],
        "--conf", conf_file,
        "-x", "%s=%s" % (cfg["output_key"], staging),
    ]
    if len(table_names) < schema_count:
        for name in table_names:
            command.extend(["-o", name])

    result = subprocess.run(
        command, cwd=os.path.dirname(conf_file), env=env,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
        text=True, encoding="utf-8", errors="replace", check=False,
        # 隐藏子进程控制台, GUI 下不会闪黑框
        creationflags=HIDDEN_PROCESS_FLAGS,
    )

    output = result.stdout or ""
    if console is not None:
        if result.returncode == 0:
            # 成功时只留告警与错误, 进度日志全部丢弃
            for line in FilterLubanOutput(output):
                console.Line("    " + line)
        else:
            console.Line("    Luban 输出末尾:")
            for line in TailLines(output):
                console.Line("    " + line)
    return result.returncode == 0
