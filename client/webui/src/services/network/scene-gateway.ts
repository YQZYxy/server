// ====================================================================
//  场景切换
//  当前场景状态在这里统一维护
// ====================================================================

import type { GameSocket } from './connection'
import { gameSocket } from './connection'
import { MHT } from '@/types/protobuf/mht'
import { DEFAULT_REQUEST_TIMEOUT_MS } from '@/shared/constants/network'
import { RequiredString } from '@/shared/utils/protocol'
import type { SceneEnterResult } from '@/types/scene'

/** 跨服迁回等待服务端通知的最长时间(ms) */
const CROSS_LEAVE_TIMEOUT_MS = 8000
/** 进场等待服务端确认场景的最长时间(ms) */
const SCENE_ENTER_TIMEOUT_MS = 10000

/** 场景状态快照 */
export interface SceneState
{
  sceneId: number
  lineId: number
  /** 是否由跨服节点承载 */
  remoteScene: boolean
}

/** 场景状态变化回调 */
type SceneChangeListener = (state: SceneState) => void

/** 场景是否由跨服节点承载 */
let remoteScene = false

/** 当前所在场景与分线 页面来回切换时用于恢复 */
let currentSceneId = 0
let currentLineId = 0

const sceneListeners = new Set<SceneChangeListener>()

/** 统一更新场景状态, 真正变化时才通知订阅方 */
export function applySceneState(scene_id: number, line_id: number, remote: boolean): void
{
  const next_scene_id = scene_id > 0 ? scene_id : currentSceneId
  const next_line_id = scene_id > 0 ? line_id : currentLineId
  if (next_scene_id === currentSceneId
    && next_line_id === currentLineId
    && remote === remoteScene)
  {
    return
  }
  currentSceneId = next_scene_id
  currentLineId = next_line_id
  remoteScene = remote
  const snapshot: SceneState = {
    sceneId: currentSceneId,
    lineId: currentLineId,
    remoteScene,
  }
  for (const listener of sceneListeners)
  {
    listener(snapshot)
  }
}

/** 订阅场景状态变化, 返回取消订阅函数 */
export function onSceneChanged(listener: SceneChangeListener): () => void
{
  sceneListeners.add(listener)
  return () => { sceneListeners.delete(listener) }
}

// 服务端在登录/重连/迁回完成后会主动下发当前场景, 常驻监听保证任何页面都能记住
gameSocket.onMessage<any>(MHT.MHT_SCENE_ENTER_SC, (body) =>
{
  applySceneState(
    Number(body.scene_id ?? 0),
    Number(body.line_id ?? 0),
    Boolean(body.remote_scene),
  )
})

/** 当前场景id 未进入过场景时为 0 */
export function getCurrentSceneId(): number
{
  return currentSceneId
}

/** 当前分线号 */
export function getCurrentLineId(): number
{
  return currentLineId
}

/** 等待场景状态满足条件 */
function WaitForSceneState(predicate: (state: SceneState) => boolean,
  timeout_ms: number): Promise<SceneState>
{
  return new Promise((resolve, reject) =>
  {
    let settled = false
    let off: (() => void) | null = null
    const finish = (state: SceneState | null) =>
    {
      if (settled)
      {
        return
      }
      settled = true
      window.clearTimeout(timer)
      if (off)
      {
        off()
      }
      if (state)
      {
        resolve(state)
      }
      else
      {
        reject(new Error('等待场景切换超时'))
      }
    }
    const timer = window.setTimeout(() => finish(null), timeout_ms)
    off = onSceneChanged((state) =>
    {
      if (predicate(state))
      {
        finish(state)
      }
    })
  })
}

/**
 * 申请进入场景
 * 跨服进场会让网关迁移连接, 请求回包有可能丢在迁移过程中
 * 所以以服务端下发的场景状态为准, 回包只用来识别明确的失败
 */
export async function enterScene(sceneId: number, activityId = 0): Promise<SceneEnterResult>
{
  if (sceneId <= 0)
  {
    throw new Error('目标场景无效')
  }

  const previous_scene_id = currentSceneId
  const settled = WaitForSceneState(
    (state) => state.sceneId === sceneId || state.sceneId !== previous_scene_id,
    SCENE_ENTER_TIMEOUT_MS,
  )
  // 明确的失败回包会比等待场景状态更早到 用它快速失败
  const failure_listener: { off: (() => void) | null } = { off: null }
  const failed = new Promise<never>((_resolve, reject) =>
  {
    failure_listener.off = gameSocket.onMessage<any>(MHT.MHT_SCENE_ENTER_SC, (body) =>
    {
      if (body?.success === false)
      {
        reject(new Error(RequiredString(body.error, 'SCENE_ENTER_SC.error')))
      }
    })
  })

  gameSocket.send(MHT.MHT_SCENE_ENTER_CS, { scene_id: sceneId, activity_id: activityId })

  try
  {
    const state = await Promise.race([settled, failed])
    return {
      sceneId: state.sceneId,
      lineId: state.lineId,
      remoteScene: state.remoteScene,
    }
  }
  finally
  {
    // 无论成功失败都要摘掉一次性监听 否则每切一次场景就多挂一个
    if (failure_listener.off)
    {
      failure_listener.off()
    }
  }
}

/** 申请退出当前场景 返回目标场景id */
export async function requestSceneLeave(sceneId: number): Promise<number>
{
  const body = await gameSocket.request<any>(
    MHT.MHT_SCENE_LEAVE_CS,
    MHT.MHT_SCENE_LEAVE_SC,
    { scene_id: sceneId },
    DEFAULT_REQUEST_TIMEOUT_MS,
  )

  if (!body?.success)
  {
    throw new Error(RequiredString(body.error, 'SCENE_LEAVE_SC.error'))
  }

  // 这里只是"已发起结算"的回包, 网关还没切完连接
  // 真正的场景状态由服务端在会话认证完成后主动下发 P_SceneEnter_SC 来更新
  return Number(body.scene_id ?? 0)
}

/**
 * 跨服离开守卫
 * 玩法需要确认(例如战斗结算未完成)时注册, 返回 false 中止切换并给玩家提示
 * 未注册时默认静默离开跨服
 */
export type CrossLeaveGuard = () => boolean | Promise<boolean>

let crossLeaveGuard: CrossLeaveGuard | null = null

/** 注册跨服离开守卫, 传 null 清除 */
export function setCrossLeaveGuard(guard: CrossLeaveGuard | null): void
{
  crossLeaveGuard = guard
}

/** 等待服务端通知"已迁回归属服" 收到即说明网关已经把连接切回归属服 */
function WaitForHomeScene(timeout_ms: number): Promise<SceneState>
{
  return new Promise((resolve, reject) =>
  {
    let settled = false
    let off: (() => void) | null = null
    const finish = (state: SceneState | null, error?: Error) =>
    {
      if (settled)
      {
        return
      }
      settled = true
      window.clearTimeout(timer)
      if (off)
      {
        off()
      }
      if (state)
      {
        resolve(state)
      }
      else
      {
        reject(error ?? new Error('跨服迁回超时'))
      }
    }
    const timer = window.setTimeout(() => finish(null), timeout_ms)
    off = onSceneChanged((state) =>
    {
      if (state.remoteScene)
      {
        return
      }
      finish(state)
    })
  })
}

/** 服务端拒绝切换时提示要先退出跨服, 说明客户端场景状态与实际承载不一致 */
function IsCrossLeaveRequired(error: unknown): boolean
{
  const message = error instanceof Error ? error.message : String(error ?? '')
  return message.includes('跨服')
}

/**
 * 切换场景
 * 在跨服场景中会先静默迁回归属服再进入目标场景, 不需要玩家手动点退出
 */
export async function switchScene(targetSceneId: number, activityId = 0): Promise<SceneEnterResult>
{
  if (targetSceneId <= 0)
  {
    throw new Error('目标场景无效')
  }
  if (!remoteScene)
  {
    try
    {
      return await enterScene(targetSceneId, activityId)
    }
    catch (error)
    {
      // 客户端记录与实际承载不一致(例如跨服中刷新过)时 服务端会要求先退出跨服
      if (!IsCrossLeaveRequired(error))
      {
        throw error
      }
      remoteScene = true
    }
  }

  if (crossLeaveGuard && !(await crossLeaveGuard()))
  {
    throw new Error('当前状态无法离开跨服场景')
  }

  // 托管节点先结算再让网关把连接切回归属服, 切完由服务端主动下发归属服场景
  const home_promise = WaitForHomeScene(CROSS_LEAVE_TIMEOUT_MS)
  await requestSceneLeave(currentSceneId)
  const home = await home_promise

  // 迁回场景就是目标场景时已经到位, 不需要再发一次进场
  if (home.sceneId === targetSceneId)
  {
    return { sceneId: home.sceneId, lineId: home.lineId, remoteScene: false }
  }
  return enterScene(targetSceneId, activityId)
}

/** 场景使用的连接 单连接模型下始终是登录连接 */
export function getSceneSocket(): GameSocket
{
  return gameSocket
}

/** 是否处于跨服场景中 */
export function isInScene(): boolean
{
  return remoteScene
}

/** 清空记录的当前场景 退出登录时使用 */
export function resetSceneState(): void
{
  remoteScene = false
  currentSceneId = 0
  currentLineId = 0
}
