// ====================================================================
//  场景网关连接
//  客户端只负责: 申请进入场景 -> 使用服务器下发的地址直连网关 -> 完成认证.
// ====================================================================

import type { GameSocket, Unsubscribe } from './connection'
import { createGameSocket, gameSocket } from './connection'
import { resolveReachableHost } from './server-list'
import { SCENE_MESSAGE } from '@/protocol/scene-message'
import { MHT } from '@/types/protobuf/mht'
import { DEFAULT_REQUEST_TIMEOUT_MS, SCENE_GATEWAY_TIMEOUT_MS } from '@/shared/constants/network'
import { RequiredString } from '@/shared/utils/protocol'
import type { SceneEnterRequest, SceneGatewayInfo } from '@/types/scene'

/** 当前场景网关连接, 为空表示仍在归属服 */
let sceneSocket: GameSocket | null = null

/** 向服务器申请进入场景, 等待下发的场景网关信息 */
export async function requestSceneGateway(req: SceneEnterRequest): Promise<SceneGatewayInfo>
{
  const body = await gameSocket.request<any>(
    SCENE_MESSAGE.ENTER_CS,
    SCENE_MESSAGE.ENTER_SC,
    {
      scene_id: req.scene_id,
      activity_id: req.activity_id,
    },
    DEFAULT_REQUEST_TIMEOUT_MS,
  )

  if (!body?.success)
  {
    throw new Error(RequiredString(body.error, 'ENTER_SC.error'))
  }
  if (!body.scene_ip || !body.scene_port || !body.token)
  {
    throw new Error('场景网关信息不完整')
  }

  return {
    host: resolveReachableHost(body.scene_ip),
    port: Number(body.scene_port),
    token: body.token,
  }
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

    unsubscribes.push(socket.onMessage<any>(SCENE_MESSAGE.AUTH_SC, (body) =>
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
      socket.send(SCENE_MESSAGE.AUTH_CS, { role_uid: roleUid, token: info.token })
    }))

    socket.connect()
  })
}

/** MMO 等场景使用的连接: 有场景网关连接时优先使用, 否则用归属服连接 */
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

/** 一键进入场景: 申请网关 + 连接认证 */
export async function enterScene(sceneId: number, activityId = 0, roleUid = 0): Promise<GameSocket>
{
  const info = await requestSceneGateway({ scene_id: sceneId, activity_id: activityId })
  leaveScene()
  return connectSceneGateway(info, roleUid)
}
