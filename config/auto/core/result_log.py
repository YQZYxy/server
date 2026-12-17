#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成流程共用的结果日志收集器."""


class ResultLog(object):
    """收集生成过程消息, 最后统一打印"""

    def __init__(self):
        self.m_items = []

    def Append(self, message):
        """追加一条结果日志"""
        self.m_items.append(message)

    def Reset(self):
        """清空结果日志"""
        self.m_items.clear()

    def Lines(self):
        """返回当前日志列表副本"""
        return list(self.m_items)

    def __iter__(self):
        return iter(self.m_items)

    def __bool__(self):
        return bool(self.m_items)
