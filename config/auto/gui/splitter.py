#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""统一的可拖动分栏组件.

所有需要拖动边框调整尺寸的界面都使用这里的 DraggableSplit:
    统一主题边框色, 分隔条宽度, 光标与实时拖动行为;
    统一按栏最小尺寸夹紧位置;
    统一把用户拖动后的比例保存到工作目录 ui_state.json.
"""

import copy
import tkinter as tk

from ..core.errors import ConfigError
from ..core.file_utils import LoadJson, WriteJson

# 未配置 layout 时使用的分隔条宽度
DEFAULT_SASH_WIDTH = 6
# 分栏状态文件名, 存放在工作目录下
UI_STATE_FILE_NAME = "ui_state.json"
# 松手后延迟写盘的毫秒数
SASH_SAVE_DELAY_MS = 120
# 保存比例时保留的小数位数
SASH_RATIO_DIGITS = 6
# 布局稳定多久后恢复分栏位置, 避免在首次布局过程中按错误尺寸计算
RESTORE_SETTLE_MS = 50


class SplitStateStore(object):
    """按 key 保存分栏比例, 持久化到 ui_state.json"""

    def __init__(self, path=""):
        self.m_path = path
        self.m_state = {}
        self.Reload()

    def Reload(self):
        """从磁盘读取全部界面状态"""
        if not self.m_path:
            self.m_state = {}
            return
        self.m_state = self.ReadDisk()

    def ReadDisk(self):
        """读取磁盘上的状态字典, 文件缺失或损坏时返回空字典"""
        try:
            data = LoadJson(self.m_path, ConfigError, "界面状态")
        except ConfigError:
            return {}
        if not isinstance(data, dict):
            return {}
        return data

    def Get(self, key, default=None):
        """读取某个分栏的保存比例"""
        value = self.m_state.get(key, default)
        if isinstance(value, list):
            return list(value)
        return value

    def Set(self, key, value):
        """更新某个分栏的比例, 先合并磁盘最新内容避免多实例互相覆盖"""
        state = self.ReadDisk()
        if not state:
            state = copy.deepcopy(self.m_state)
        state[key] = copy.deepcopy(value)
        self.m_state = state
        self.Save()

    def Save(self):
        """把状态写回磁盘, 写入失败不影响界面使用"""
        if not self.m_path:
            return
        try:
            WriteJson(self.m_path, self.m_state, indent=2)
        except OSError:
            pass


def CreateSplitStateStore(settings):
    """按工作目录创建分栏状态存储, 未选择工作目录时退化为内存存储"""
    if settings is None:
        return SplitStateStore("")
    try:
        path = settings.WorkPath(UI_STATE_FILE_NAME)
    except ConfigError:
        return SplitStateStore("")
    return SplitStateStore(path)


class DraggableSplit(tk.PanedWindow):
    """带主题样式, 最小尺寸约束与位置记忆的分栏容器"""

    def __init__(self, parent, orient="horizontal", theme=None, layout=None,
                 state_store=None, state_key="", **kwargs):
        self.m_orient = orient
        self.m_theme = theme or {}
        self.m_layout = dict(layout or self.m_theme.get("layout") or {})
        self.m_sash_width = int(
            self.m_layout.get("splitter_width", DEFAULT_SASH_WIDTH)
        )
        self.m_state_store = state_store
        self.m_state_key = str(state_key or "")
        self.m_pane_records = []
        self.m_default_ratios = []
        self.m_desired_ratios = []
        self.m_restore_job = None
        self.m_save_job = None
        self.m_restored = False
        self.m_dragging = False
        self.m_applying = False
        self.m_state_dirty = False

        options = {
            "orient": self.m_orient,
            "sashwidth": self.m_sash_width,
            "sashrelief": "flat",
            "sashcursor": (
                "sb_h_double_arrow"
                if self.m_orient == "horizontal"
                else "sb_v_double_arrow"
            ),
            "opaqueresize": True,
            "bd": 0,
        }
        if "border" in self.m_theme:
            options["background"] = self.m_theme["border"]
        options.update(kwargs)
        super().__init__(parent, **options)

        self.bind("<ButtonPress-1>", self.OnSashPressed, add="+")
        self.bind("<ButtonRelease-1>", self.OnSashReleased, add="+")
        self.bind("<Configure>", self.OnConfigure, add="+")
        self.bind("<Destroy>", self.OnDestroy, add="+")

    def AddPane(self, widget, minsize=0, stretch=True):
        """添加一栏并记录最小尺寸, stretch 控制窗口缩放时是否跟随拉伸"""
        minsize = int(minsize)
        self.add(
            widget,
            minsize=minsize,
            stretch="always" if stretch else "never",
        )
        self.m_pane_records.append({
            "widget": widget,
            "minsize": minsize,
            "stretch": bool(stretch),
        })
        return widget

    def SetPaneMinSize(self, widget, minsize):
        """更新某一栏的最小尺寸, 同时同步到记录供位置夹紧使用"""
        minsize = int(minsize)
        for record in self.m_pane_records:
            if record["widget"] is widget:
                record["minsize"] = minsize
                break
        try:
            self.paneconfigure(widget, minsize=minsize)
        except tk.TclError:
            pass

    def SetDefaultRatios(self, ratios):
        """设置没有保存状态时使用的默认分隔条比例"""
        self.m_default_ratios = list(ratios or [])
        if not self.m_restored:
            self.m_desired_ratios = list(self.m_default_ratios)
            self.ScheduleRestore()

    def ApplyTheme(self, theme):
        """主题切换后刷新分隔条背景色, 并同步新的布局尺寸"""
        self.m_theme = theme or {}
        try:
            if "border" in self.m_theme:
                self.configure(background=self.m_theme["border"])
        except tk.TclError:
            return
        layout = self.m_theme.get("layout")
        if isinstance(layout, dict):
            self.ApplyLayout(layout)

    def ApplyLayout(self, layout):
        """配置重载后刷新分隔条宽度与各栏最小尺寸, 不重置用户当前位置"""
        if not isinstance(layout, dict):
            return
        self.m_layout = layout
        width = layout.get("splitter_width")
        if width is not None:
            self.m_sash_width = int(width)
            try:
                self.configure(sashwidth=self.m_sash_width)
            except tk.TclError:
                return
        for record in self.m_pane_records:
            widget = record["widget"]
            try:
                if widget.winfo_exists():
                    self.paneconfigure(widget, minsize=record["minsize"])
            except tk.TclError:
                continue

    def SashWidth(self):
        """当前分隔条宽度"""
        return self.m_sash_width

    def TrackLength(self):
        """分栏方向上的总长度: 横向取宽度, 纵向取高度"""
        if self.m_orient == "horizontal":
            return self.winfo_width()
        return self.winfo_height()

    def SashPosition(self, index):
        """读取某道分隔条在分栏方向上的位置"""
        sash_x, sash_y = self.sash_coord(index)
        if self.m_orient == "horizontal":
            return sash_x
        return sash_y

    def ClampSashPosition(self, index, position):
        """按两侧栏的最小尺寸与分隔条宽度夹紧位置"""
        sash_count = len(self.m_pane_records) - 1
        if index < 0 or index >= sash_count:
            return int(position)
        track = self.TrackLength()
        if track <= 1:
            return max(0, int(position))
        before = self.m_pane_records[:index + 1]
        after = self.m_pane_records[index + 1:]
        min_position = (
            sum(record["minsize"] for record in before)
            + index * self.m_sash_width
        )
        min_after = (
            sum(record["minsize"] for record in after)
            + (sash_count - index) * self.m_sash_width
        )
        max_position = track - min_after
        if max_position < min_position:
            return min_position
        return max(min_position, min(int(position), max_position))

    def PlaceSash(self, index, position):
        """把某道分隔条放到指定位置, 内部按最小尺寸夹紧"""
        position = self.ClampSashPosition(index, position)
        try:
            if self.m_orient == "horizontal":
                self.sash_place(index, position, 0)
            else:
                self.sash_place(index, 0, position)
        except tk.TclError:
            return
        if not self.m_applying:
            self.SyncDesiredRatios()

    def MoveSash(self, index, delta):
        """在当前位置基础上移动某道分隔条"""
        try:
            position = self.SashPosition(index)
        except tk.TclError:
            return
        self.PlaceSash(index, position + int(delta))

    def SyncDesiredRatios(self):
        """代码调整位置后同步目标比例, 避免后续布局变化把位置拉回旧比例"""
        ratios = self.CaptureRatios()
        if not ratios:
            return
        self.m_desired_ratios = ratios
        self.m_restored = True

    def OnConfigure(self, event):
        """布局尺寸变化后恢复或按比例贴合分隔条位置"""
        if event.widget is not self or self.m_applying or self.m_dragging:
            return
        self.CancelRestoreJob()
        self.ScheduleRestore()

    def CancelRestoreJob(self):
        """取消等待执行的恢复任务"""
        if self.m_restore_job is None:
            return
        try:
            self.after_cancel(self.m_restore_job)
        except tk.TclError:
            pass
        self.m_restore_job = None

    def ScheduleRestore(self):
        """等待布局稳定后恢复分栏位置"""
        if self.m_restore_job is not None:
            return
        callback = self.RestoreState if not self.m_restored else self.ApplyDesiredRatios
        try:
            self.m_restore_job = self.after(RESTORE_SETTLE_MS, callback)
        except tk.TclError:
            self.m_restore_job = None

    def RestoreState(self):
        """首次布局稳定后按保存比例恢复分隔条, 没有保存值时使用默认比例"""
        self.m_restore_job = None
        try:
            if not self.winfo_exists():
                return
            track = self.TrackLength()
        except tk.TclError:
            return
        sash_count = len(self.m_pane_records) - 1
        if sash_count <= 0:
            self.m_restored = True
            return
        if track <= 1:
            # 控件尚未完成布局, 等下一次 Configure 再恢复
            return
        ratios = self.LoadRatios(sash_count)
        if not ratios:
            self.m_restored = True
            return
        self.m_desired_ratios = list(ratios)
        self.m_restored = True
        self.ApplyDesiredRatios()

    def ApplyDesiredRatios(self):
        """按当前目标比例重新贴合分隔条, 避免布局变化按控件请求尺寸把栏挤到最小"""
        self.m_restore_job = None
        try:
            if not self.winfo_exists():
                return
            track = self.TrackLength()
        except tk.TclError:
            return
        sash_count = len(self.m_pane_records) - 1
        if sash_count <= 0 or track <= 1:
            return
        ratios = self.m_desired_ratios
        if not self.ValidRatios(ratios, sash_count):
            ratios = self.LoadRatios(sash_count)
        if not ratios:
            return
        self.m_desired_ratios = list(ratios)
        self.m_applying = True
        try:
            for index, ratio in enumerate(ratios):
                self.PlaceSash(index, int(track * ratio))
        finally:
            self.m_applying = False

    def HasSavedState(self):
        """是否已有可用的已保存分栏比例"""
        sash_count = len(self.m_pane_records) - 1
        if sash_count <= 0 or self.m_state_store is None or not self.m_state_key:
            return False
        return self.ValidRatios(
            self.m_state_store.Get(self.m_state_key), sash_count
        )

    def LoadRatios(self, sash_count):
        """优先读取保存比例, 不可用时退回默认比例"""
        ratios = None
        if self.m_state_store is not None and self.m_state_key:
            ratios = self.m_state_store.Get(self.m_state_key)
        if not self.ValidRatios(ratios, sash_count):
            ratios = self.m_default_ratios
        if not self.ValidRatios(ratios, sash_count):
            return []
        return [float(ratio) for ratio in ratios]

    @staticmethod
    def ValidRatios(ratios, sash_count):
        """检查比例数组是否完整且全部为数字"""
        if not isinstance(ratios, (list, tuple)):
            return False
        if len(ratios) != sash_count:
            return False
        for ratio in ratios:
            if isinstance(ratio, bool) or not isinstance(ratio, (int, float)):
                return False
        return True

    def OnSashPressed(self, _event=None):
        """开始拖动前取消尚未执行的恢复任务, 避免中途被覆盖"""
        self.m_dragging = True
        self.CancelRestoreJob()

    def OnSashReleased(self, _event=None):
        """松开鼠标后记录目标比例并延迟保存"""
        if not self.m_pane_records:
            return
        self.m_dragging = False
        self.m_restored = True
        ratios = self.CaptureRatios()
        if ratios:
            self.m_desired_ratios = ratios
            self.m_state_dirty = True
        if self.m_save_job is not None:
            try:
                self.after_cancel(self.m_save_job)
            except tk.TclError:
                pass
            self.m_save_job = None
        try:
            self.m_save_job = self.after(SASH_SAVE_DELAY_MS, self.SaveState)
        except tk.TclError:
            self.m_save_job = None

    def CaptureRatios(self):
        """把当前各道分隔条位置换算成比例"""
        sash_count = len(self.m_pane_records) - 1
        if sash_count <= 0:
            return []
        try:
            if not self.winfo_exists():
                return []
            track = self.TrackLength()
        except tk.TclError:
            return []
        if track <= 1:
            return []
        ratios = []
        try:
            for index in range(sash_count):
                position = self.SashPosition(index)
                ratios.append(round(position / float(track), SASH_RATIO_DIGITS))
        except tk.TclError:
            return []
        return ratios

    def SaveState(self):
        """把当前各道分隔条位置换算成比例写回状态存储"""
        self.m_save_job = None
        if self.m_state_store is None or not self.m_state_key:
            return
        ratios = self.CaptureRatios()
        if not ratios:
            return
        self.m_state_store.Set(self.m_state_key, ratios)
        self.m_state_dirty = False

    def OnDestroy(self, event):
        """销毁时补写未落盘的拖动结果并取消待执行任务"""
        if event.widget is not self:
            return
        sash_count = len(self.m_pane_records) - 1
        if (
            self.m_state_dirty
            and self.m_state_store is not None
            and self.m_state_key
            and self.ValidRatios(self.m_desired_ratios, sash_count)
        ):
            self.m_state_store.Set(self.m_state_key, self.m_desired_ratios)
            self.m_state_dirty = False
        for name in ("m_restore_job", "m_save_job"):
            job = getattr(self, name)
            if job is None:
                continue
            try:
                self.after_cancel(job)
            except tk.TclError:
                pass
            setattr(self, name, None)
        self.m_applying = False
        self.m_dragging = False
