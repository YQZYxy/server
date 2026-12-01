// ====================================================================
//  网络相关常量
//  心跳 / 自检 / 重连 / 请求超时 / 本地存储键
// ====================================================================

/** 心跳发送间隔 (ms) */
export const HEARTBEAT_INTERVAL_MS = 10000

// 自检超时 (ms): 超过该时间没有收到任何下行消息, 判定链路已死并主动重连
// 必须大于心跳间隔, 否则空闲时会被误判
export const HEARTBEAT_WATCHDOG_TIMEOUT_MS = 25000

/** 最大重连次数 */
export const MAX_RECONNECT_ATTEMPTS = 10

/** 重连基础间隔 (ms) */
export const RECONNECT_BASE_DELAY_MS = 2000

/** 重连最大间隔 (ms) */
export const RECONNECT_MAX_DELAY_MS = 10000

/** 请求-响应协议的默认超时 (ms) */
export const DEFAULT_REQUEST_TIMEOUT_MS = 5000

/** 场景网关连接与认证超时 (ms) */
export const SCENE_GATEWAY_TIMEOUT_MS = 8000

/** 等待网关 TCP 连接结果的超时 (ms) */
export const SERVER_CONNECT_TIMEOUT_MS = 10000

/** 本地存储键 */
export const STORAGE_KEYS = {
  /** 已选服务器 (sessionStorage) */
  SELECTED_SERVER: 'selected_server_target',
  /** 重连用户名 (sessionStorage) */
  RECONNECT_USERNAME: 'reconnect_username',
  /** 重连令牌 (sessionStorage) */
  RECONNECT_TOKEN: 'reconnect_token',
  /** 上次登录的用户名 (localStorage) */
  LOGIN_USERNAME: 'login_username_storage',
} as const
