#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""实例生成的节点类型常量."""

from ....core.platform_utils import EXE_SUFFIX

# 可执行文件后缀
EXE_EXT = EXE_SUFFIX

# 节点类型, 与 CLUSTER_NODE_TYPE 保持一致
NODE_TYPE_GATEWAY = 1
NODE_TYPE_LOGIC = 2
NODE_TYPE_GLOBAL = 3
NODE_TYPE_DB = 4

SERVICE_NODE_TYPE = {
    "gatewayserver": NODE_TYPE_GATEWAY,
    "logicserver": NODE_TYPE_LOGIC,
    "globalserver": NODE_TYPE_GLOBAL,
    "dbserver": NODE_TYPE_DB,
}

# 不参与 RPC 通道的进程, 避免同一实例目录多进程抢占同一个 RPC 端口
RPC_DISABLED_SERVICES = ("gatewayserver", "dbserver")
