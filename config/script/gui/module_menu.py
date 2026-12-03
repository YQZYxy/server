#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""左侧模块菜单.

模块列表由 Module 定义生成, 这里只负责按钮的创建, 高亮与主题刷新.
方法依赖宿主窗口提供 m_root / m_modules / m_current / m_menu_buttons 等成员.
"""


from ..core.theme import THEMES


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

    def CurrentModule(self):
        selection = self.m_listbox.curselection()
        if not selection:
            return None
        index = int(selection[0])
        if 0 <= index < len(self.m_modules):
            return self.m_modules[index]
        return None

    def OnSelectModule(self, _event):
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
        for index, module in enumerate(self.m_modules):
            if module.ID != module_id:
                continue
            self.m_listbox.selection_clear(0, "end")
            self.m_listbox.selection_set(index)
            self.m_listbox.see(index)
            self.OnSelectModule(None)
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
