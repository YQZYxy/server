#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""左侧模块菜单.

模块列表由 Module 定义生成, 这里只负责按钮的创建, 高亮, 主题刷新与拖动排序.
方法依赖宿主窗口提供 m_root / m_modules / m_visible_modules / m_current /
m_menu_buttons 等成员.
"""


from ..core.errors import ScriptError
from ..core.theme import THEMES

# 长按多久后进入拖动排序, 单位毫秒
MODULE_DRAG_HOLD_MS = 400

# 长按判定前允许的指针抖动距离, 超出按普通点击处理
MODULE_DRAG_SLOP_PX = 5

# 配置里保存左侧模块顺序的键
MODULE_ORDER_KEY = "ui.module_order"


def OrderModules(settings, modules):
    """按配置保存的顺序整理模块

    配置里的顺序优先, 未记录的模块 (新增模块或旧配置) 保持注册顺序追加
    在末尾, 避免升级后模块从列表里消失.
    """
    saved = settings.GetOptional(MODULE_ORDER_KEY, [])
    if not isinstance(saved, list):
        return list(modules)
    rank = {}
    for index, module_id in enumerate(saved):
        key = str(module_id).strip()
        if key and key not in rank:
            rank[key] = index
    known = [module for module in modules if module.ID in rank]
    known.sort(key=lambda module: rank[module.ID])
    unknown = [module for module in modules if module.ID not in rank]
    return known + unknown


def VisibleModules(modules):
    """左侧列表显示的模块, 跳过标记为隐藏的模块"""
    return [module for module in modules if not module.hidden_in_menu]


def MergeModuleOrder(modules, visible_modules):
    """把拖动后的可见顺序合并回完整模块列表

    隐藏模块保持原来的位置, 可见模块按新顺序依次填回原来的可见位置.
    """
    pending = list(visible_modules)
    result = []
    for module in modules:
        if module.hidden_in_menu:
            result.append(module)
        elif pending:
            result.append(pending.pop(0))
    return result + pending


class ModuleMenuMixin(object):
    """左侧模块菜单的构建与切换"""

    def BuildMenu(self):
        """自绘菜单栏: Windows 原生菜单栏不跟随深色主题, 这里用 Tk 控件画"""
        self.m_menu_bar = self.m_tk.Frame(
            self.m_root,
            background=self.m_theme["menu_bg"],
            bd=0,
            highlightthickness=0,
        )
        self.m_menu_bar.pack(fill="x", side="top")

        config_menu = self.CreateMenu(self.m_menu_bar, tearoff=0)
        config_menu.add_command(
            label="编辑配置 (JSON)", command=lambda: self.SelectModule("settings")
        )
        config_menu.add_command(label="打开配置文件", command=self.OpenConfigFile)
        config_menu.add_command(label="重新加载配置", command=self.ReloadConfig)
        config_menu.add_separator()
        config_menu.add_command(
            label="部署配置 (公共配置 / 实例清单)",
            command=lambda: self.SelectModule("deploy_config"),
        )
        config_menu.add_separator()

        theme_menu = self.CreateMenu(config_menu, tearoff=0)
        self.m_theme_var = self.m_tk.StringVar(value=self.m_theme["name"])
        for name in sorted(THEMES):
            theme_menu.add_radiobutton(
                label=name,
                variable=self.m_theme_var,
                value=name,
                command=lambda theme_name=name: self.SwitchTheme(theme_name),
            )
        config_menu.add_cascade(label="主题", menu=theme_menu)
        config_menu.add_separator()
        config_menu.add_command(label="退出", command=self.OnClose)
        self.CreateMenuButton(self.m_menu_bar, "配置", config_menu)

        tools_menu = self.CreateMenu(self.m_menu_bar, tearoff=0)
        tools_menu.add_command(label="打开命令行模式", command=self.OpenCli)
        self.CreateMenuButton(self.m_menu_bar, "工具", tools_menu)

    def CreateMenu(self, parent, **kwargs):
        """菜单配色跟随主题, 主题切换时统一刷新"""
        menu = self.m_tk.Menu(
            parent,
            background=self.m_theme["menu_bg"],
            foreground=self.m_theme["menu_fg"],
            activebackground=self.m_theme["selection_bg"],
            activeforeground=self.m_theme["selection_fg"],
            bd=0,
            **kwargs
        )
        self.m_menus.append(menu)
        return menu

    def CreateMenuButton(self, parent, text, menu):
        """菜单栏按钮: 自己处理点击弹出, 避免 Menubutton 在部分环境下点不开"""
        button = self.m_tk.Label(
            parent,
            text=text,
            background=self.m_theme["menu_bg"],
            foreground=self.m_theme["menu_fg"],
            padx=12,
            pady=3,
            bd=0,
            cursor="hand2",
        )
        button.pack(side="left")
        button.bind(
            "<Button-1>",
            lambda _event, target=menu, widget=button: self.PostMenu(target, widget),
        )
        button.bind("<Enter>", lambda _event, widget=button: self.HighlightMenuButton(widget))
        button.bind("<Leave>", lambda _event, widget=button: self.ResetMenuButton(widget))
        self.m_menu_buttons.append(button)
        return button

    def PostMenu(self, menu, button):
        """在按钮下方弹出菜单"""
        self.HighlightMenuButton(button)
        try:
            menu.tk_popup(
                button.winfo_rootx(),
                button.winfo_rooty() + button.winfo_height(),
            )
        finally:
            menu.grab_release()
            self.ResetMenuButton(button)

    def HighlightMenuButton(self, button):
        if button in self.m_menu_buttons:
            button.configure(
                background=self.m_theme["selection_bg"],
                foreground=self.m_theme["selection_fg"],
            )

    def ResetMenuButton(self, button):
        if button in self.m_menu_buttons:
            button.configure(
                background=self.m_theme["menu_bg"],
                foreground=self.m_theme["menu_fg"],
            )

    def FillModuleList(self):
        """按当前可见顺序重建列表文本, 序号跟随显示顺序"""
        self.m_listbox.delete(0, "end")
        for index, module in enumerate(self.m_visible_modules, start=1):
            self.m_listbox.insert("end", "%2d. %s" % (index, module.TITLE))

    def BindModuleList(self):
        """左侧列表绑定长按拖动排序"""
        self.m_listbox.bind("<ButtonPress-1>", self.OnModulePress)
        self.m_listbox.bind("<B1-Motion>", self.OnModuleDrag)
        self.m_listbox.bind("<ButtonRelease-1>", self.OnModuleRelease)

    def ModuleIndexAt(self, y):
        """把纵坐标换算成列表下标, 超出范围时取边界"""
        count = len(self.m_visible_modules)
        if count <= 0:
            return None
        index = int(self.m_listbox.nearest(y))
        return max(0, min(index, count - 1))

    def ModuleIndexUnderPointer(self, event):
        """指针必须落在某个列表项上, 空白区域不触发拖动"""
        index = self.ModuleIndexAt(event.y)
        if index is None:
            return None
        bbox = self.m_listbox.bbox(index)
        if bbox is None:
            return None
        top = bbox[1]
        if event.y < top or event.y >= top + bbox[3]:
            return None
        return index

    def OnModulePress(self, event):
        """按下后开始计时, 按住不动到时间才进入拖动"""
        self.CancelModuleDrag()
        index = self.ModuleIndexUnderPointer(event)
        if index is None:
            return
        self.m_drag_index = index
        self.m_drag_press_y = event.y
        self.m_drag_job = self.m_root.after(MODULE_DRAG_HOLD_MS, self.StartModuleDrag)

    def StartModuleDrag(self):
        """长按到时进入拖动, 光标换成移动图标提示可以排序"""
        self.m_drag_job = None
        if self.m_drag_index is None:
            return
        self.m_drag_active = True
        self.m_drag_moved = False
        self.m_listbox.configure(cursor="fleur")

    def OnModuleDrag(self, event):
        if not self.m_drag_active:
            # 长按前指针离开原位置按普通点击处理, 交给列表自身选中
            if (
                self.m_drag_index is not None
                and abs(event.y - self.m_drag_press_y) > MODULE_DRAG_SLOP_PX
            ):
                self.CancelModuleDrag()
            return
        target = self.ModuleIndexAt(event.y)
        if target is None or target == self.m_drag_index:
            return
        text = self.m_listbox.get(self.m_drag_index)
        self.m_listbox.delete(self.m_drag_index)
        self.m_listbox.insert(target, text)
        module = self.m_visible_modules.pop(self.m_drag_index)
        self.m_visible_modules.insert(target, module)
        self.m_drag_index = target
        self.m_drag_moved = True
        self.m_listbox.selection_clear(0, "end")
        self.m_listbox.selection_set(target)
        self.m_listbox.see(target)

    def OnModuleRelease(self, _event):
        """松开后落位: 写回配置并重新编号, 停在拖放的模块上"""
        index = self.m_drag_index
        moved = self.m_drag_active and self.m_drag_moved
        self.CancelModuleDrag()
        if not moved:
            return
        self.m_modules = MergeModuleOrder(self.m_modules, self.m_visible_modules)
        self.SaveModuleOrder()
        self.FillModuleList()
        if index is None or index >= len(self.m_visible_modules):
            return
        self.m_listbox.selection_clear(0, "end")
        self.m_listbox.selection_set(index)
        self.m_listbox.see(index)
        self.OnSelectModule(None)

    def CancelModuleDrag(self):
        """取消未开始的计时并复位拖动状态"""
        if self.m_drag_job is not None:
            self.m_root.after_cancel(self.m_drag_job)
            self.m_drag_job = None
        dragging = self.m_drag_active
        self.m_drag_active = False
        self.m_drag_moved = False
        self.m_drag_index = None
        if not dragging:
            return
        try:
            self.m_listbox.configure(cursor="")
        except Exception:  # noqa: BLE001 窗口已关闭
            pass

    def SaveModuleOrder(self):
        """把左侧模块顺序写回配置, 旧配置副本缺少字段时补上"""
        order = [module.ID for module in self.m_modules]
        settings = self.m_context.settings
        try:
            settings.SetValue(MODULE_ORDER_KEY, order)
            settings.Save()
            return
        except ScriptError:
            pass
        # 旧工作目录副本没有 ui.module_order 字段, 补齐后整体写回
        data = settings.data
        ui = data.get("ui")
        if not isinstance(ui, dict):
            ui = {}
            data["ui"] = ui
        ui["module_order"] = order
        try:
            settings.SaveData(data)
        except ScriptError as error:
            self.m_console.Error("[界面] 保存模块顺序失败: %s" % error)

    def ReloadModuleOrder(self):
        """配置里的顺序或隐藏标记变化后重建左侧列表"""
        self.m_modules = OrderModules(self.m_context.settings, self.m_modules)
        self.m_visible_modules = VisibleModules(self.m_modules)
        self.FillModuleList()
        current = self.m_current
        if current is None or current not in self.m_visible_modules:
            current = self.m_visible_modules[0] if self.m_visible_modules else None
            self.m_current = current
        if current is None:
            return
        index = self.m_visible_modules.index(current)
        self.m_listbox.selection_set(index)
        self.m_listbox.see(index)

    def CurrentModule(self):
        selection = self.m_listbox.curselection()
        if not selection:
            return None
        index = int(selection[0])
        if 0 <= index < len(self.m_visible_modules):
            return self.m_visible_modules[index]
        return None

    def OnSelectModule(self, _event):
        if self.m_drag_active:
            return
        module = self.CurrentModule()
        if module is None:
            return
        if module is self.m_current:
            return
        # 切换模块前保留当前表单值, 避免回来时恢复默认
        self.CaptureCurrentOptions()
        self.ShowModule(module)

    def SelectModule(self, module_id):
        """按模块 ID 选中左侧列表项, 供菜单快捷入口使用"""
        for index, module in enumerate(self.m_visible_modules):
            if module.ID != module_id:
                continue
            self.m_listbox.selection_clear(0, "end")
            self.m_listbox.selection_set(index)
            self.m_listbox.see(index)
            self.OnSelectModule(None)
            return
        for module in self.m_modules:
            if module.ID == module_id and module.hidden_in_menu:
                # 侧栏隐藏的模块仍由顶部菜单打开, 只是列表里没有选中项
                self.m_listbox.selection_clear(0, "end")
                self.CaptureCurrentOptions()
                self.ShowModule(module)
                return
        self.m_console.Error("[界面] 找不到模块: %s" % module_id)

    def RefreshMenuTheme(self):
        """自绘菜单栏与弹出菜单跟随主题"""
        if getattr(self, "m_menu_bar", None) is not None:
            self.m_menu_bar.configure(background=self.m_theme["menu_bg"])
        for button in self.m_menu_buttons:
            button.configure(
                background=self.m_theme["menu_bg"],
                foreground=self.m_theme["menu_fg"],
            )
        for menu in self.m_menus:
            menu.configure(
                background=self.m_theme["menu_bg"],
                foreground=self.m_theme["menu_fg"],
                activebackground=self.m_theme["selection_bg"],
                activeforeground=self.m_theme["selection_fg"],
            )
