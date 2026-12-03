// ====================================================================
//  场景网关连接
//  客户端只做两件事: 请求进入场景 -> 服务器给地址就直连该场景网关, 没给就沿用当前连接.
// ====================================================================

import type { GameSocket, Unsubscribe } from './connection'
import { createGameSocket, gameSocket } from './connection'
import { resolveReachableHost } from './server-list'
import { MHT } from '@/types/protobuf/mht'
import {
  DEFAULT_REQUEST_TIMEOUT_MS,
  SCENE_GATEWAY_TIMEOUT_MS,
  SCENE_LEAVE_TIMEOUT_MS,
} from '@/shared/constants/network'
import { RequiredString } from '@/shared/utils/protocol'
import type { SceneGatewayInfo } from '@/types/scene'

/** 当前场景网关连接, 为空表示仍在登录时的连接 */
let sceneSocket: GameSocket | null = null

/**
 * 请求进入场景, 等待服务器的场景网关信息
 * 返回 null 表示场景由当前连接承载, 不需要切换
 */
export async function requestSceneGateway(scene_id: number): Promise<SceneGatewayInfo | null>
{
  const body = await gameSocket.request<any>(
    MHT.MHT_SCENE_ENTER_CS,
    MHT.MHT_SCENE_ENTER_SC,
    { scene_id },
    DEFAULT_REQUEST_TIMEOUT_MS,
  )

  if (!body?.success)
  {
    throw new Error(RequiredString(body.error, 'SCENE_ENTER_SC.error'))
  }
  // 服务器没下发网关说明场景在当前连接上直接进场
  if (!body.scene_ip || !body.scene_port || !body.token)
  {
    return null
  }

  return {
    host: resolveReachableHost(body.scene_ip),
    port: Number(body.scene_port),
    token: body.token,
  }
}

/** 申请退出当前场景, 等完成后返回目标场景id */
export async function requestSceneLeave(scene_id: number): Promise<number>
{
  const body = await gameSocket.request<any>(
    MHT.MHT_SCENE_LEAVE_CS,
    MHT.MHT_SCENE_LEAVE_SC,
    { scene_id },
    SCENE_LEAVE_TIMEOUT_MS,
  )

  if (!body?.success)
  {
    throw new Error(RequiredString(body.error, 'SCENE_LEAVE_SC.error'))
  }
  return Number(body.scene_id ?? 0)
}

/** 连接场景网关并完成会话认证 */
export function connectSceneGateway(info: SceneGatewayInfo, roleUid = 0): Promise<GameSocket>
{
  return new Promise<GameSocket>((resolve, reject) =>
  {
    const socket = createGameSocket(`ws://${info.host}:${info.port}`, info.token)
    const unsubscribes: Unsubscribe[] = []
    let settled = false

    const cleanup = (): void =>
    {
      window.clearTimeout(timer)
      unsubscribes.forEach((unsubscribe) => unsubscribe())
    }
    const succeed = (): void =>
    {
      if (settled) return
      settled = true
      cleanup()
      sceneSocket = socket
      resolve(socket)
    }
    const fail = (message: string): void =>
    {
      if (settled) return
      settled = true
      cleanup()
      socket.disconnect()
      reject(new Error(message))
    }

    const timer = window.setTimeout(() => fail('场景网关认证超时'), SCENE_GATEWAY_TIMEOUT_MS)

    unsubscribes.push(socket.onMessage<any>(MHT.MHT_SCENE_AUTH_SC, (body) =>
    {
      if (body?.success)
      {
        succeed()
        return
      }
      fail(RequiredString(body.error, 'SCENE_AUTH_SC.error'))
    }))

    // 网关到场景服的 TCP 建立失败时立即报错, 不必等到超时
    unsubscribes.push(socket.onMessage<any>(MHT.MHT_SERVER_CONNECT_RESULT, (body) =>
    {
      if (!body?.success)
      {
        fail(RequiredString(body.error, 'SERVER_CONNECT_RESULT.error'))
      }
    }))

    // 网关会在 TCP 就绪前缓存上行数据, WS 连上后发一次认证包即可
    unsubscribes.push(socket.onEvent('connected', () =>
    {
      socket.send(MHT.MHT_SCENE_AUTH_CS, { role_uid: roleUid, token: info.token })
    }))

    socket.connect()
  })
}

/** MMO 等场景使用的连接: 有场景网关连接时优先使用, 否则用登录时的连接 */
export function getSceneSocket(): GameSocket
{
  return sceneSocket ?? gameSocket
}

/** 是否处于场景网关连接中 */
export function isInScene(): boolean
{
  return sceneSocket !== null
}

/** 退出场景, 释放场景网关连接 */
export function leaveScene(): void
{
  if (!sceneSocket) return
  sceneSocket.disconnect()
  sceneSocket = null
}

/**
 * 进入场景
 * 服务器下发场景网关就连过去, 没下发说明场景在当前连接上, 直接复用
 */
export async function enterScene(sceneId: number, roleUid = 0): Promise<GameSocket>
{
  const info = await requestSceneGateway(sceneId)
  leaveScene()
  if (!info)
  {
    // 场景在当前连接上, 释放可能存在的场景网关连接后直接复用
    return gameSocket
  }
  return connectSceneGateway(info, roleUid)
}
