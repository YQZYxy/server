// ====================================================================
//  断线重连模块
// ====================================================================

import gameSocket from './connection'
import { MHT } from '@/types/protobuf/mht'
import { gameStore } from '@/store/game-store'
import { LOCAL_STORAGE_KEYS, SESSION_STORAGE_KEYS } from '@/shared/constants/storage'

// ---- 注册全局重连事件监听 (模块加载时执行) ----

// WS 连接后: 检测是否需要重连, 网关会自动创建 TCP, 等待连接结果即可
gameSocket.onEvent('connected', () =>
{
  const state = gameStore.getState()
  const needReconnect = state.reconnecting
    ? state.username
    : sessionStorage.getItem(SESSION_STORAGE_KEYS.RECONNECT_USERNAME)

  if (!needReconnect) return
  if (state.connected && !state.reconnecting)
  {
    console.log('[Reconnect] 已登录, 忽略 WS 重连事件')
    return
  }

  if (!state.reconnecting)
  {
    state.setReconnecting(true)
    state.setUsername(needReconnect)
    state.setConnected(true)
  }
  console.log('[Reconnect] WS已恢复, 等待网关自动创建 TCP 连接...')
})

// WS 断开: 标记重连状态
gameSocket.onEvent('disconnected', () =>
{
  if (gameStore.getState().connected)
  {
    gameStore.getState().setReconnecting(true)
  }
})

// 游戏 TCP 连接结果 / 断线通知
gameSocket.onMessage<any>(MHT.MHT_SERVER_CONNECT_RESULT, (body) =>
{
  const state = gameStore.getState()

  // TCP 断线: 标记重连, 等 WS 重连后网关自动重建
  if (body?.disconnect)
  {
    if (state.connected)
    {
      console.log('[Reconnect] 游戏TCP断线, 等待 WS 重连后自动恢复')
      state.setReconnecting(true)
    }
    return
  }

  // 重连模式下的 TCP 连接结果
  if (!state.reconnecting) return

  if (body?.success)
  {
    const uname = state.username
    // 携带上次登录成功下发的 token
    const token = state.token || sessionStorage.getItem(SESSION_STORAGE_KEYS.RECONNECT_TOKEN)
    if (uname)
    {
      console.log('[Reconnect] TCP已恢复, 自动发送登录(携带重连凭证)')
      gameSocket.send(MHT.MHT_LOGIN_CS, { login_user_name: uname, token })
    }
    return
  }

  // TCP 连接失败时, WS 仍连, 需断 WS 触发自动重连来重建 TCP
  console.log('[Reconnect] TCP连接失败, 断开 WS 触发重连')
  gameSocket.closeAndReconnect()
  state.setConnected(false)
})

// 登录成功: 恢复连接状态 (自动登录和首次登录都走这里)
gameSocket.onMessage<any>(MHT.MHT_LOGIN_SC, (body) =>
{
  const token = body?.token
  if (!token) return

  const state = gameStore.getState()
  state.setToken(token)
  state.setConnected(true)
  state.setReconnecting(false)
  state.setReconnectFailed(false)
  // 真正完成登录才算恢复 重置重连计数
  gameSocket.resetReconnectAttempts()
  localStorage.setItem(LOCAL_STORAGE_KEYS.LOGIN_USERNAME, state.username)
  if (state.username) sessionStorage.setItem(SESSION_STORAGE_KEYS.RECONNECT_USERNAME, state.username)
  // 保存重连凭证, 页面刷新后仍可恢复会话
  sessionStorage.setItem(SESSION_STORAGE_KEYS.RECONNECT_TOKEN, token)
})

// 被服务端踢出(顶号等): 停止自动重连 只有玩家主动操作才能重新连接
gameSocket.onMessage<any>(MHT.MHT_KICK_OUT_SC, (body) =>
{
  const reason = body?.reason || '账号已在其他地方登录'
  console.log('[Kick] 被服务端踢出:', reason)
  // disconnect 会清掉重连凭证与重连计时 之后不会再自动重连
  gameSocket.disconnect()
  gameStore.getState().setKickOutReason(reason)
})

console.log('[Reconnect] 重连模块已初始化')

// F5 刷新后自动连接 WS
if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SESSION_STORAGE_KEYS.RECONNECT_USERNAME))
{
  gameSocket.connect()
}
