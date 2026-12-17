// ====================================================================
//  网络相关常量
//  心跳 / 自检 / 重连 / 请求超时
// ====================================================================

/** 心跳发送间隔 (ms) */
export const HEARTBEAT_INTERVAL_MS = 10000

// 自检超时 (ms): 超过该时间没有收到任何下行消息, 判定链路已死并主动重连
// 必须大于心跳间隔, 否则空闲时会被误判
export const HEARTBEAT_WATCHDOG_TIMEOUT_MS = 25000

// tick 跨节流判定倍数: 单次定时回调间隔超过心跳间隔的该倍数 视为浏览器节流/页面冻结后恢复
// 此时定时器跳变不代表链路断开 只重置自检基线并立即探活
export const HEARTBEAT_THROTTLE_TICK_FACTOR = 2

// 重连窗口必须小于服务端的重连宽限期30s
// 总退避 = 2+4+5+5+5 = 21s 留 9s 给建连和网络往返 超时后再重连服务端已清掉角色
/** 最大重连次数 */
export const MAX_RECONNECT_ATTEMPTS = 5

/** 重连基础间隔 (ms) */
export const RECONNECT_BASE_DELAY_MS = 2000

/** 重连最大间隔 (ms) */
export const RECONNECT_MAX_DELAY_MS = 5000

/** 请求-响应协议的默认超时 (ms) */
export const DEFAULT_REQUEST_TIMEOUT_MS = 5000

/** 场景网关连接与认证超时 (ms) */
export const SCENE_GATEWAY_TIMEOUT_MS = 8000

/** 退出场景等待结算回包超时 (ms) */
export const SCENE_LEAVE_TIMEOUT_MS = 10000

/** 等待网关 TCP 连接结果的超时 (ms) */
export const SERVER_CONNECT_TIMEOUT_MS = 10000
