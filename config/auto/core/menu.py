#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""模块注册与交互菜单.

扩展新模块只需要:
    1. 在 modules 下新建模块类, 继承 Module
    2. 在 modules/__init__.py 的 create_modules() 里追加实例
    3. 入口菜单会自动出现对应编号, GUI 也会自动出现对应列表项

需要自定义界面的模块覆盖 Module.CreatePanel 返回统一的面板类.
模块设置 HIDDEN_IN_MENU = True (或构造时 hidden_in_menu=True) 只在 GUI
左侧列表隐藏, 顶部菜单快捷入口与命令行编号不受影响.
"""

import traceback

from .errors import ConfigError, ModuleError, ScriptError
from .platform_utils import PlatformName


# 列表参数的分隔符, 命令行可用分号或换行一次录入多条
LIST_SEPARATOR = ";"


def SplitListText(text):
    """把分号或换行分隔的文本拆成列表"""
    items = []
    value = str(text or "").replace("\r", "").replace("\n", LIST_SEPARATOR)
    for chunk in value.split(LIST_SEPARATOR):
        item = chunk.strip()
        if item:
            items.append(item)
    return items


class ChoiceGroup(object):
    """多选列表分组节点: 标题, 直属条目与子分组"""

    def __init__(self, title, items=None, children=None):
        self.m_title = str(title or "")
        self.m_items = list(items or [])
        self.m_children = list(children or [])

    @property
    def title(self):
        return self.m_title

    @property
    def items(self):
        return self.m_items

    @property
    def children(self):
        return self.m_children

    def AllItems(self):
        """整棵分组树的条目, 顺序为直属条目在前再展开子分组"""
        result = list(self.m_items)
        for child in self.m_children:
            result.extend(child.AllItems())
        return result


class Option(object):
    """模块参数定义, 同时服务于命令行提示与 GUI 表单"""

    def __init__(self, name, title, kind, default_from=None, default=None,
                 items=None, help_text="", required=False, persist=True,
                 item_tips=None, groups=None, layout="auto", secret=False,
                 editable=False, dir_from=None, dir_config_key="",
                 path_mode="dir"):
        self.m_name = name
        self.m_title = title
        self.m_kind = kind
        self.m_default_from = default_from
        self.m_default = default
        self.m_items = items or []
        self.m_help_text = help_text
        self.m_required = required
        self.m_persist = persist
        self.m_item_tips = item_tips
        self.m_groups = groups
        self.m_layout = layout
        self.m_secret = secret
        self.m_editable = editable
        self.m_dir_from = dir_from
        self.m_dir_config_key = dir_config_key
        self.m_path_mode = path_mode

    @property
    def name(self):
        return self.m_name

    @property
    def title(self):
        return self.m_title

    @property
    def kind(self):
        return self.m_kind

    @property
    def items(self):
        if callable(self.m_items):
            return []
        return list(self.m_items)

    def ResolveItems(self, context):
        """解析选项列表, items 可以是列表或 context -> 列表 的函数"""
        if self.m_groups is not None:
            items = []
            for group in self.ResolveGroups(context):
                items.extend(group.AllItems())
            return items
        return self.ResolveRawItems(context)

    def ResolveRawItems(self, context):
        items = self.m_items
        if callable(items):
            items = items(context)
        return list(items)

    def ResolveGroups(self, context):
        """解析选项分组, 未配置分组时返回一个无标题根分组"""
        groups = self.m_groups
        if groups is None:
            return [ChoiceGroup("", self.ResolveRawItems(context))]
        if callable(groups):
            groups = groups(context)
        return list(groups)

    def ResolveTips(self, context):
        """解析选项提示, item_tips 可以是字典或 context -> 字典 的函数"""
        tips = self.m_item_tips
        if callable(tips):
            tips = tips(context)
        if not isinstance(tips, dict):
            return {}
        return {str(key): str(value) for key, value in tips.items()}

    @property
    def help_text(self):
        return self.m_help_text

    @property
    def layout(self):
        """GUI 参数区布局: auto 自动判断 / row 固定参数行 / list 独立列表区 / file 带查找的文件列表"""
        return self.m_layout

    @property
    def dir_from(self):
        """文件列表类参数的可选目录来源, 供双击打开与打开目录使用"""
        return self.m_dir_from

    @property
    def dir_config_key(self):
        """文件列表参数的目录对应的配置键, 界面上可直接切换目录"""
        return self.m_dir_config_key

    def ResolveDir(self, context):
        """解析文件列表参数对应的目录, 未配置时返回空串"""
        if self.m_dir_from is None:
            return ""
        source = self.m_dir_from
        if callable(source):
            source = source(context)
        return str(source or "")

    @property
    def has_groups(self):
        """是否配置了分组, 服务器清单类的多选按分组渲染"""
        return self.m_groups is not None

    @property
    def secret(self):
        """密码类参数, GUI 输入框用掩码显示"""
        return self.m_secret

    @property
    def required(self):
        return self.m_required

    @property
    def default_from(self):
        return self.m_default_from

    @property
    def persist(self):
        return self.m_persist

    @property
    def editable(self):
        """下拉框可编辑: 既能从候选里选, 也能直接输入候选外的值"""
        return self.m_editable

    @property
    def path_mode(self):
        """路径类参数的浏览方式: dir 选目录, file 选文件"""
        return self.m_path_mode

    def Default(self, context):
        """读取默认值, 配置字段缺失时直接报错"""
        if self.m_default_from:
            value = context.settings.Require(self.m_default_from)
        else:
            value = self.m_default

        if self.m_kind == "choice" and value is not None:
            value = str(value)
            values = [item[1] for item in self.ResolveItems(context)]
            # 允许空值表示未选择, 可编辑下拉或回调候选则允许候选外的值
            if value and values and not self.m_editable and value not in values:
                raise ModuleError(
                    "配置默认值不在可选范围内: %s = %s" % (self.m_default_from or self.m_name, value)
                )
        return self.Coerce(value)

    def Coerce(self, raw_value):
        """把字符串/JSON 值转换成模块需要的类型"""
        if raw_value is None:
            return None

        if self.m_kind == "bool":
            if isinstance(raw_value, bool):
                return raw_value
            text = str(raw_value).strip().lower()
            if text in ("1", "true", "yes", "y", "on"):
                return True
            if text in ("0", "false", "no", "n", "off", ""):
                return False
            raise ModuleError("参数 %s 需要布尔值: %s" % (self.m_name, raw_value))

        if self.m_kind == "int":
            if isinstance(raw_value, int) and not isinstance(raw_value, bool):
                return raw_value
            try:
                return int(str(raw_value).strip())
            except ValueError as error:
                raise ModuleError("参数 %s 需要整数: %s" % (self.m_name, raw_value)) from error

        if self.m_kind == "float":
            if isinstance(raw_value, (int, float)) and not isinstance(raw_value, bool):
                return float(raw_value)
            try:
                return float(str(raw_value).strip())
            except ValueError as error:
                raise ModuleError("参数 %s 需要数字: %s" % (self.m_name, raw_value)) from error

        if self.m_kind == "choice":
            text = str(raw_value)
            values = [item[1] for item in self.items]
            # items 是 context 回调或允许自定义时这里没有候选, 交给运行时校验
            if values and not self.m_editable and text not in values:
                raise ModuleError(
                    "参数 %s 不在可选范围内: %s (可选: %s)"
                    % (self.m_name, text, ", ".join(values))
                )
            return text

        if self.m_kind == "multi_choice":
            if isinstance(raw_value, (list, tuple)):
                return [str(item) for item in raw_value if str(item) != ""]
            text = str(raw_value).strip()
            if text == "":
                return []
            return [item.strip() for item in text.split(",") if item.strip()]

        if self.m_kind == "list":
            if isinstance(raw_value, (list, tuple)):
                return [str(item).strip() for item in raw_value if str(item).strip()]
            return SplitListText(raw_value)

        return str(raw_value)

    def PromptCli(self, context):
        """命令行逐项询问参数"""
        default = self.Default(context)
        console = context.console
        items = self.ResolveItems(context)
        if self.m_help_text:
            console.Line("  %s" % self.m_help_text)

        if self.m_kind == "choice":
            if self.m_editable:
                return self.PromptEditableChoice(context, items, default)
            return console.Choose(self.m_title, items, default)

        if self.m_kind == "multi_choice":
            selected = set(default or [])
            groups = self.ResolveGroups(context)
            items = [item for group in groups for item in group.AllItems()]
            self.PrintChoiceGroups(console, groups, selected, 0, 1)
            default_text = ",".join(
                str(index) for index, (_label, value) in enumerate(items, start=1)
                if value in selected
            )
            raw = console.Ask("%s (逗号分隔编号, 空=全不选)" % self.m_title, default_text)
            return self.ParseMultiChoice(raw, items)

        if self.m_kind == "bool":
            return console.Confirm(self.m_title, bool(default))

        if self.m_kind == "list":
            return self.PromptListCli(context, default)

        if self.m_kind == "int":
            raw = console.Ask(self.m_title, str(default if default is not None else 0))
            return self.Coerce(raw)

        if self.m_kind == "float":
            raw = console.Ask(self.m_title, str(default if default is not None else 0))
            return self.Coerce(raw)

        raw = console.Ask(self.m_title, "" if default is None else str(default))
        return self.Coerce(raw)

    def PrintChoiceGroups(self, console, groups, selected, indent, start_index):
        """命令行按层级缩进展示分组树, 返回下一个可用的条目编号"""
        index = start_index
        for group in groups:
            level = indent
            if group.title:
                console.Line("%s[%s]" % ("  " * (indent + 1), group.title))
                level = indent + 1
            for label, value in group.items:
                mark = "*" if value in selected else " "
                console.Line(
                    "%s%s %d. %s" % ("  " * (level + 1), mark, index, label)
                )
                index += 1
            index = self.PrintChoiceGroups(
                console, group.children, selected, level, index
            )
        return index

    def PromptEditableChoice(self, context, items, default):
        """可编辑下拉: 输入编号选择, 也可直接输入候选外的值"""
        console = context.console
        for index, (label, value) in enumerate(items, start=1):
            mark = "*" if value == default else " "
            console.Line("  %s %d. %s" % (mark, index, label))
        raw = console.Ask(
            "%s (编号或直接输入)" % self.m_title,
            "" if default is None else str(default),
        )
        text = str(raw).strip()
        if text.isdigit():
            index = int(text)
            if 1 <= index <= len(items):
                return items[index - 1][1]
        return text

    def PromptListCli(self, context, default):
        """列表参数逐条编辑: 添加 / 删除 / 修改, 直接回车结束

        """
        console = context.console
        values = list(default or [])
        while True:
            if values:
                for index, item in enumerate(values, start=1):
                    console.Line("  %2d. %s" % (index, item))
            else:
                console.Line("  (空列表)")

            raw = console.Ask(
                "%s: a=添加 d=删除 m=修改, 回车结束" % self.m_title, ""
            ).strip()
            if not raw:
                return values

            tokens = raw.replace(",", " ").split()
            action = tokens[0].lower()
            index = None
            if len(tokens) > 1 and tokens[1].isdigit():
                index = int(tokens[1])

            if action in ("a", "add", "添加", "新增"):
                value = console.Ask("新增内容", "").strip()
                if value:
                    values.append(value)
                continue

            if action in ("d", "del", "delete", "删除"):
                if index is None or not 1 <= index <= len(values):
                    console.Warn("  请输入要删除的编号: d 编号")
                    continue
                removed = values.pop(index - 1)
                console.Line("  已删除: %s" % removed)
                continue

            if action in ("m", "mod", "modify", "修改"):
                if index is None or not 1 <= index <= len(values):
                    console.Warn("  请输入要修改的编号: m 编号")
                    continue
                value = console.Ask("修改为", values[index - 1]).strip()
                if value:
                    values[index - 1] = value
                continue

            console.Warn("  未知操作: %s" % raw)

    def ParseMultiChoice(self, raw_value, items):
        """命令行多选输入: 支持编号或原始值, 逗号分隔"""
        if isinstance(raw_value, (list, tuple)):
            return self.Coerce(raw_value)
        text = str(raw_value).strip()
        if text == "":
            return []
        index_map = {
            str(index): value
            for index, (_label, value) in enumerate(items, start=1)
        }
        allowed = {value for _label, value in items}
        result = []
        for item in text.split(","):
            token = item.strip()
            if not token:
                continue
            if token in index_map:
                result.append(index_map[token])
            elif token in allowed:
                result.append(token)
            else:
                raise ModuleError("参数 %s 包含未知选项: %s" % (self.m_name, token))
        return result


def _MatchConfigType(value, current):
    """按配置里已有值的类型转换参数, 避免把 int 写成 string"""
    if isinstance(current, bool):
        return bool(value)
    if isinstance(current, int):
        return int(value)
    if isinstance(current, float):
        return float(value)
    if isinstance(current, str):
        return str(value)
    if isinstance(current, list):
        values = value if isinstance(value, (list, tuple)) else [value]
        if current and all(isinstance(item, int) and not isinstance(item, bool) for item in current):
            return [int(item) for item in values]
        return [str(item) for item in values]
    return value


def PersistOptionValues(context, module, options, quiet=False):
    """把用户改过的模块参数写回脚本配置.

    只处理同时满足以下条件的选项:
        1. Option 声明了 default_from
        2. Option.persist 为 True
        3. 本次值与配置当前值不同
    所有参数统一写回工作目录里的配置副本.
    这样 force/dry_run/server_id 之类的临时开关不会被保存.
    """
    settings = context.settings
    changed = []
    for option in module.OPTIONS:
        if not option.persist or not option.default_from:
            continue
        if option.name not in options:
            continue
        current = settings.Require(option.default_from)
        value = _MatchConfigType(options[option.name], current)
        if value == current:
            continue
        settings.SetValue(option.default_from, value)
        changed.append(option.default_from)

    if not changed:
        return []

    try:
        settings.Save()
    except ConfigError as error:
        raise ModuleError(
            "写回模块参数失败 (%s): %s" % (settings.config_file, error)
        ) from error

    if not quiet:
        context.console.Line("[config] 已保存模块参数: %s" % ", ".join(changed))
    return changed


class Module(object):
    """脚本模块基类"""

    ID = ""
    TITLE = ""
    DESCRIPTION = ""

    # GUI 左侧模块列表是否隐藏, 隐藏后仍可由顶部菜单与命令行进入
    HIDDEN_IN_MENU = False

    OPTIONS = ()

    def __init__(self, hidden_in_menu=None):
        # 允许在 create_modules() 里按实例覆盖类上的隐藏标记
        if hidden_in_menu is None:
            self.m_hidden_in_menu = bool(self.HIDDEN_IN_MENU)
        else:
            self.m_hidden_in_menu = bool(hidden_in_menu)

    @property
    def hidden_in_menu(self):
        """GUI 左侧列表是否隐藏该模块"""
        return self.m_hidden_in_menu

    def CreatePanel(self, parent, context, theme, console):
        """创建 GUI 右侧面板并返回面板实例.

        返回 None 表示使用通用的 Option 参数表单; 需要自定义界面的模块
        覆盖本方法并延迟导入面板类, 保证命令行模式不会加载 tkinter.
        """
        return None

    def Run(self, context, options):
        """执行模块, 子类必须实现"""
        raise NotImplementedError

    def Summary(self, context):
        """菜单里的简短描述, 子类可覆盖为动态内容"""
        return self.DESCRIPTION


class MenuRunner(object):
    """统一处理命令行菜单与单次模块执行"""

    def __init__(self, context, modules):
        self.m_context = context
        self.m_modules = modules

    def Find(self, selector):
        """按编号或模块 ID 查找模块"""
        text = str(selector).strip()
        if text.isdigit():
            index = int(text)
            if 1 <= index <= len(self.m_modules):
                return self.m_modules[index - 1]
        for module in self.m_modules:
            if module.ID == text:
                return module
        raise ModuleError("找不到模块: %s" % selector)

    def PrintMenu(self):
        context = self.m_context
        console = context.console
        console.Title("服务器脚本工具  (%s)" % PlatformName())
        console.Line("  项目根目录: %s" % context.project_root)
        console.Line("  工作目录: %s" % (context.settings.work_dir or "未设置"))
        console.Line("  配置文件: %s" % context.settings.config_file)
        console.Line()
        for index, module in enumerate(self.m_modules, start=1):
            console.Line("  %2d. %-24s %s" % (index, module.TITLE, module.Summary(context)))
        console.Line("   0. 退出")

    def RunInteractive(self):
        """交互菜单, 直到用户选择退出"""
        while True:
            self.PrintMenu()
            raw = self.AskSelection()
            if raw in ("0", "q", "quit", "exit"):
                return 0
            try:
                module = self.Find(raw)
                options = self.PromptOptions(module)
                if options is None:
                    continue
                self.Execute(module, options)
            except KeyboardInterrupt:
                self.m_context.console.Line()
                continue
            except ScriptError as error:
                self.m_context.console.Error("[错误] %s" % error)
            except Exception:
                self.m_context.console.Error("[错误] 模块执行异常:")
                self.m_context.console.Line(traceback.format_exc())
            self.m_context.console.Pause()

    def AskSelection(self):
        """读取主菜单选择

        直接回车只是换行, 不会选中默认项; 只有显式输入 0 才退出.
        Ctrl+C / EOF 按退出处理, 避免管道输入结束后死循环.
        """
        console = self.m_context.console
        while True:
            try:
                raw = console.ReadLine("请选择 (0=退出): ").strip()
            except (EOFError, KeyboardInterrupt, RuntimeError):
                console.Line()
                return "0"
            if raw:
                return raw
            console.Line()

    def PromptOptions(self, module):
        """逐项询问模块参数.

        有默认值的模块先问一次是否直接使用默认参数, 避免每次都要回车确认一长串配置.
        """
        if not module.OPTIONS:
            return {}

        if self.m_context.console.Confirm("使用配置默认参数直接执行", True):
            return {option.name: option.Default(self.m_context) for option in module.OPTIONS}

        options = {}
        for option in module.OPTIONS:
            options[option.name] = option.PromptCli(self.m_context)
        return options

    def RunOneShot(self, module_id, raw_options):
        """单次执行, 不进入菜单.

        raw_options 来自 --option key=value.
        未传的选项使用配置默认值, 必填项缺失直接报错.
        """
        module = self.Find(module_id)
        known = {option.name for option in module.OPTIONS}
        unknown = sorted(set(raw_options) - known)
        if unknown:
            raise ModuleError(
                "模块 %s 不支持参数: %s (可用: %s)"
                % (module.ID, ", ".join(unknown), ", ".join(sorted(known)) or "无")
            )

        options = {}
        for option in module.OPTIONS:
            if option.name in raw_options:
                options[option.name] = option.Coerce(raw_options[option.name])
                continue
            default = option.Default(self.m_context)
            if option.required and default in (None, ""):
                raise ModuleError("缺少必填参数: %s" % option.name)
            options[option.name] = default
        return self.Execute(module, options)

    def Execute(self, module, options):
        """执行模块, 统一打印开始与结束"""
        console = self.m_context.console
        console.Step("执行模块: %s (%s)" % (module.TITLE, module.ID))
        PersistOptionValues(self.m_context, module, options)
        result = module.Run(self.m_context, options)
        console.Line()
        if isinstance(result, int) and result != 0:
            console.Error("[失败] %s (返回码: %d)" % (module.TITLE, result))
            return result
        console.Success("[完成] %s" % module.TITLE)
        return result if isinstance(result, int) else 0
