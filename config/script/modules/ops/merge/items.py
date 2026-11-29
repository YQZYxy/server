#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""合服的下拉候选."""

from ....core.db_targets import DbInstanceItems


def SourceItems(context):
    """源服下拉: 带数据服且不是目标服的实例"""
    return DbInstanceItems(context)
