// ====================================================================
//  游戏网络连接
//  负责 WebSocket 生命周期 / 心跳 / 重连 / 协议收发
//  协议编解码由 @/protocol 负责, 这里只做调度
// ====================================================================

import { gameStore } from '@/store/game-store'
import { MHT } from '@/types/protobuf/mht'
import { ClearProtoTypeCache, DecodePacket, EncodePacket } from '@/protocol/codec'
import {
  DEFAULT_REQUEST_TIMEOUT_MS,
  HEARTBEAT_INTERVAL_MS,
  HEARTBEAT_THROTTLE_TICK_FACTOR,
  HEARTBEAT_WATCHDOG_TIMEOUT_MS,
  MAX_RECONNECT_ATTEMPTS,
  RECONNECT_BASE_DELAY_MS,
  RECONNECT_MAX_DELAY_MS,
} from '@/shared/constants/network'
import { SESSION_STORAGE_KEYS } from '@/shared/constants/storage'
import { getSelectedServer, serverBaseUrl } from './server-list'

/** 不打印日志的协议 */
const SILENT_MSG_TYPES = new Set<number>([
  MHT.MHT_USER_HEARTBEAT,
  MHT.MHT_MMO_MOVE_CS,
  MHT.MHT_MMO_SYNC_MOVE_SC,
])

/** 通用事件回调 */
export type EventCallback = (data?: any) => void
/** 协议消息回调 */
export type MessageHandler<T = any> = (body: T) => void
/** 取消订阅函数 */
export type Unsubscribe = () => void

/** 连接状态 */
export enum ConnectionState
{
  Disconnected = 0,
  Connecting,
  Connected,
  GameConnecting,
  GameConnected,
}

export class GameSocket
{
  private m_ws: WebSocket | null = null
  private m_state: ConnectionState = ConnectionState.Disconnected

  /** 指定连接地址, 为空时使用当前页面地址 */
  private m_baseUrl = ''
  /** 指定上行令牌, 为空时使用登录令牌 */
  private m_token = ''

  private m_listeners = new Map<string, Set<EventCallback>>()
  private m_msgHandlers = new Map<number, Set<MessageHandler>>()

  private m_heartbeatTimer: ReturnType<typeof setInterval> | null = null
  private m_reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private m_reconnectAttempts = 0
  private m_intentionalDisconnect = false
  /** 最近一次收到任意下行数据的时间, 心跳自检用 */
  private m_lastRecvTime = 0
  /** 上一次心跳定时回调时间, 用于识别后台节流导致的跨周期跳变 */
  private m_lastHeartbeatTick = 0
  /** 页面可见性回调(随心跳生命周期注册/注销) */
  private m_visibilityHandler: (() => void) | null = null

  constructor(baseUrl = '', token = '')
  {
    this.m_baseUrl = baseUrl
    this.m_token = token
    // 主连接没指定地址时按选服结果连回对应网关
    if (!baseUrl && !token)
    {
      const selected = getSelectedServer()
      if (selected)
      {
        this.m_baseUrl = serverBaseUrl(selected)
      }
    }
  }

  /** 当前连接状态 */
  get connectionState(): ConnectionState { return this.m_state }

  /** WebSocket 是否已连接 */
  get connected(): boolean
  {
    return this.m_state >= ConnectionState.Connected
  }

  /** 游戏 TCP 是否已连接 */
  get gameConnected(): boolean
  {
    return this.m_state >= ConnectionState.GameConnected
  }

  /** 切换登录服地址, 传空表示走当前页面地址 */
  setBaseUrl(baseUrl: string): void
  {
    this.m_baseUrl = baseUrl
  }

  /** 连接到网关 WebSocket */
  connect(): void
  {
    if (this.m_ws?.readyState === WebSocket.OPEN) return

    // 玩家主动连接 清掉上一次的踢出状态
    gameStore.getState().setKickOutReason('')

    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
    // 指定了地址时直连该网关, 否则走当前页面地址的代理
    const url = this.m_baseUrl
      ? `${this.m_baseUrl.replace(/^http/, 'ws')}/ws`
      : `${protocol}//${location.host}/ws`
    console.log('[WS] 连接:', url)

    this.m_state = ConnectionState.Connecting
    // 新连接不受上一次主动断开影响
    this.m_intentionalDisconnect = false
    this.m_ws = new WebSocket(url)
    this.m_ws.binaryType = 'arraybuffer'

    this.m_ws.onopen = () =>
    {
      console.log('[WS] 已连接')
      this.m_state = ConnectionState.Connected
      this.m_lastRecvTime = Date.now()
      this.emitEvent('connected')
    }

    this.m_ws.onclose = () =>
    {
      console.log('[WS] 断开')
      this.m_state = ConnectionState.Disconnected
      gameStore.getState().setWsConnected(false)
      this.stopHeartbeat()
      this.emitEvent('disconnected')

      // 主动断开时不触发重连
      if (this.m_intentionalDisconnect)
      {
        this.m_intentionalDisconnect = false
        return
      }
      this.scheduleReconnect()
    }

    this.m_ws.onerror = () =>
    {
      this.emitEvent('connect_error')
    }

    this.m_ws.onmessage = (event) =>
    {
      this.handleMessage(event)
    }
  }

  /** 主动断开所有连接 (退出登录时使用) */
  disconnect(): void
  {
    this.stopHeartbeat()
    this.cancelReconnect()

    const state = gameStore.getState()
    state.setConnected(false)
    state.setReconnecting(false)
    state.setReconnectFailed(false)
    sessionStorage.removeItem(SESSION_STORAGE_KEYS.RECONNECT_USERNAME)

    this.m_intentionalDisconnect = true
    this.m_state = ConnectionState.Disconnected
    this.m_reconnectAttempts = 0

    if (this.m_ws)
    {
      this.m_ws.close()
      this.m_ws = null
    }
  }

  /** 断开 WS 并允许自动重连 (TCP 失败时触发网关重新创建 TCP) */
  closeAndReconnect(): void
  {
    this.stopHeartbeat()
    this.m_state = ConnectionState.Disconnected
    if (this.m_ws)
    {
      this.m_ws.close()   // onclose 会触发 scheduleReconnect
      this.m_ws = null
    }
  }

  /** 发送协议消息 */
  send(msgType: number, bodyObj: Record<string, any> = {}): void
  {
    if (!SILENT_MSG_TYPES.has(msgType))
    {
      console.log('[C]', msgType, bodyObj)
    }
    if (!this.m_ws || this.m_ws.readyState !== WebSocket.OPEN) return

    try
    {
      const token = this.m_token || gameStore.getState().token
      this.m_ws.send(EncodePacket(msgType, bodyObj, token))
    }
    catch (e: any)
    {
      console.error(`[C] 协议 ${msgType} 编码失败:`, e.message)
    }
  }

  /** 注册协议消息回调, 返回取消订阅函数 */
  onMessage<T = any>(msgType: number, handler: MessageHandler<T>): Unsubscribe
  {
    let handlers = this.m_msgHandlers.get(msgType)
    if (!handlers)
    {
      handlers = new Set()
      this.m_msgHandlers.set(msgType, handlers)
    }
    handlers.add(handler)
    return () => { this.m_msgHandlers.get(msgType)?.delete(handler) }
  }

  /** 注册一次性协议消息回调, 可选超时 */
  onceMessage<T = any>(msgType: number, timeoutMs?: number): Promise<T>
  {
    return new Promise<T>((resolve, reject) =>
    {
      let timer: number | null = null
      const off = this.onMessage<T>(msgType, (body) =>
      {
        if (timer !== null) window.clearTimeout(timer)
        off()
        resolve(body)
      })

      if (timeoutMs)
      {
        timer = window.setTimeout(() =>
        {
          off()
          reject(new Error(`等待协议 ${msgType} 响应超时`))
        }, timeoutMs)
      }
    })
  }

  /** 请求-响应: 发送 csType, 等待 scType 回包 */
  request<T = any>(
    csType: number,
    scType: number,
    body: Record<string, any> = {},
    timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
  ): Promise<T>
  {
    return new Promise<T>((resolve, reject) =>
    {
      let off: Unsubscribe = () => {}
      const timer = window.setTimeout(() =>
      {
        off()
        reject(new Error(`协议 ${csType} -> ${scType} 响应超时`))
      }, timeoutMs)

      off = this.onMessage<T>(scType, (res) =>
      {
        window.clearTimeout(timer)
        off()
        resolve(res)
      })

      this.send(csType, body)
    })
  }

  /** 注册通用事件回调, 返回取消订阅函数 */
  onEvent(event: string, callback: EventCallback): Unsubscribe
  {
    let callbacks = this.m_listeners.get(event)
    if (!callbacks)
    {
      callbacks = new Set()
      this.m_listeners.set(event, callbacks)
    }
    callbacks.add(callback)
    return () => { this.m_listeners.get(event)?.delete(callback) }
  }

  /** 移除通用事件回调 */
  offEvent(event: string, callback?: EventCallback): void
  {
    if (!callback)
    {
      this.m_listeners.delete(event)
      return
    }
    this.m_listeners.get(event)?.delete(callback)
  }

  /** 注册一次性通用事件回调, 可选超时 */
  onceEvent<T = any>(event: string, timeoutMs?: number): Promise<T>
  {
    return new Promise<T>((resolve, reject) =>
    {
      let timer: number | null = null
      const off = this.onEvent(event, (data) =>
      {
        if (timer !== null) window.clearTimeout(timer)
        off()
        resolve(data as T)
      })

      if (timeoutMs)
      {
        timer = window.setTimeout(() =>
        {
          off()
          reject(new Error(`等待事件 ${event} 超时`))
        }, timeoutMs)
      }
    })
  }

  // 心跳 + 自检
  // 心跳包用于换取服务端回包, 真正的存活判定用"有没有收到下行数据",
  // 这样半开连接(实际已断但对端没发 FIN)也能被发现
  private startHeartbeat(): void
  {
    this.stopHeartbeat()
    this.m_lastRecvTime = Date.now()
    this.m_lastHeartbeatTick = this.m_lastRecvTime

    // 页面可见性变化时 暂停/恢复链路自检
    if (typeof document !== 'undefined')
    {
      this.m_visibilityHandler = () => this.handleVisibilityChange()
      document.addEventListener('visibilitychange', this.m_visibilityHandler)
    }

    this.m_heartbeatTimer = setInterval(() => this.onHeartbeatTick(), HEARTBEAT_INTERVAL_MS)
    this.sendHeartbeat()
  }

  // 页面可见性变化: 后台定时器会被节流/冻结 回到前台时重置基线并立刻探活
  private handleVisibilityChange(): void
  {
    if (document.visibilityState !== 'visible') return
    const now = Date.now()
    this.m_lastRecvTime = now
    this.m_lastHeartbeatTick = now
    this.sendHeartbeat()
  }

  // 心跳定时回调: 后台以及跨节流跳变时不做链路判死
  // 后台存活由服务端 WS Ping 与浏览器协议层自动 Pong 保证(不依赖页面 JS 定时器)
  // 否则节流后的长间隔会被误判为链路超时 引发反复重连
  private onHeartbeatTick(): void
  {
    const now = Date.now()
    const tick_gap = now - this.m_lastHeartbeatTick
    this.m_lastHeartbeatTick = now

    const is_hidden = typeof document !== 'undefined' && document.visibilityState !== 'visible'
    const is_throttled_resume = tick_gap > HEARTBEAT_INTERVAL_MS * HEARTBEAT_THROTTLE_TICK_FACTOR
    if (is_hidden || is_throttled_resume)
    {
      this.m_lastRecvTime = now
      this.sendHeartbeat()
      return
    }

    if (now - this.m_lastRecvTime > HEARTBEAT_WATCHDOG_TIMEOUT_MS)
    {
      console.warn('[WS] 心跳自检超时, 主动重连')
      this.closeAndReconnect()
      return
    }
    this.sendHeartbeat()
  }

  private sendHeartbeat(): void
  {
    this.send(MHT.MHT_USER_HEARTBEAT, {
      time: Math.floor(Date.now() / 1000),
    })
  }

  private stopHeartbeat(): void
  {
    if (this.m_heartbeatTimer)
    {
      clearInterval(this.m_heartbeatTimer)
      this.m_heartbeatTimer = null
    }
    if (this.m_visibilityHandler)
    {
      document.removeEventListener('visibilitychange', this.m_visibilityHandler)
      this.m_visibilityHandler = null
    }
  }

  /** 登录成功: 重置重连计数 只有真正完成登录才算恢复 避免 WS 连上但登录失败时无限重试 */
  resetReconnectAttempts(): void
  {
    this.m_reconnectAttempts = 0
  }

  private scheduleReconnect(): void
  {
    if (this.m_reconnectAttempts >= MAX_RECONNECT_ATTEMPTS)
    {
      // 重试窗口已用尽 服务端重连宽限期也已过期 只能让玩家刷新页面重新登录
      console.warn('[WS] 重连次数用尽')
      gameStore.getState().setReconnecting(false)
      gameStore.getState().setReconnectFailed(true)
      return
    }
    this.m_reconnectAttempts++
    const delay = Math.min(
      RECONNECT_BASE_DELAY_MS * this.m_reconnectAttempts,
      RECONNECT_MAX_DELAY_MS,
    )
    console.log(`[WS] ${delay}ms 后重连 (第${this.m_reconnectAttempts}次)`)
    this.m_reconnectTimer = setTimeout(() => this.connect(), delay)
  }

  private cancelReconnect(): void
  {
    if (this.m_reconnectTimer)
    {
      clearTimeout(this.m_reconnectTimer)
      this.m_reconnectTimer = null
    }
  }

  private handleMessage(event: MessageEvent): void
  {
    // 任何下行数据都证明链路存活(心跳自检依据)
    this.m_lastRecvTime = Date.now()
    if (typeof event.data === 'string') return
    this.handleBinaryMessage(event.data)
  }

  private handleBinaryMessage(data: ArrayBuffer): void
  {
    let packet
    try
    {
      packet = DecodePacket(data)
    }
    catch (e: any)
    {
      console.error('[S] 协议解包失败:', e.message)
      return
    }
    if (!packet) return

    const { msgType, body } = packet
    if (!SILENT_MSG_TYPES.has(msgType))
    {
      console.log('[S]', msgType, body)
    }

    this.dispatchMessage(msgType, body)
    this.updateStateFromMessage(msgType, body)
  }

  // 分发到注册的回调
  private dispatchMessage(msgType: number, body: any): void
  {
    const handlers = this.m_msgHandlers.get(msgType)
    if (!handlers) return
    handlers.forEach((handler) => handler(body))
  }

  // 连接状态管理
  private updateStateFromMessage(msgType: number, body: any): void
  {
    if (msgType !== MHT.MHT_SERVER_CONNECT_RESULT) return

    if (body.success)
    {
      console.log('[WS] 游戏 TCP 连接成功')
      this.m_state = ConnectionState.GameConnected
      gameStore.getState().setWsConnected(true)
      this.startHeartbeat()
    }
    else if (body.disconnect)
    {
      console.log('[WS] 游戏 TCP 断开')
      this.m_state = ConnectionState.Connected
      gameStore.getState().setWsConnected(false)
      this.stopHeartbeat()
    }
  }

  // 触发通用事件 (内部)
  private emitEvent(event: string, data?: any): void
  {
    this.m_listeners.get(event)?.forEach((callback) => callback(data))
  }
}

export const gameSocket = new GameSocket()

export default gameSocket
