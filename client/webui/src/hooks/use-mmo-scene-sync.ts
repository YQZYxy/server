// ====================================================================
//  MMO 场景同步
//  负责进入场景、注册同步协议、维护远端实体与自身状态
// ====================================================================

import { useEffect, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import type { GameSocket } from '@/services/network/connection'
import { gameSocket } from '@/services/network/connection'
import { RequiredNumber, RequiredString } from '@/shared/utils/protocol'
import { MHT } from '@/types/protobuf/mht'
import type { DamageFloat, RemoteRole } from '@/types/mmo'
import {
  DEFAULT_MAX_HP,
  SCENE_ENTER_MAX_RETRY,
  SCENE_ENTER_RETRY_DELAY_MS,
} from '@/types/mmo'

/** 场景同步参数 */
export interface MmoSceneSyncOptions
{
  /** 当前使用的连接 */
  socket: GameSocket
  /** 当前场景id */
  sceneId: number
  /** 自身角色uid */
  myUid: number
  /** 单格像素大小, 来自地图配置 */
  tileSize: number
  /** 地图配置就绪后才发起进场 */
  enabled: boolean
}

/** 场景同步结果 */
export interface MmoSceneSyncResult
{
  /** 远端玩家 */
  remotes: Record<number, RemoteRole>
  /** 自身血量 */
  selfHp: number
  /** 自身最大血量 */
  selfMaxHp: number
  /** 服务端下发的落点(格子坐标), 未下发时为 null, 非 null 即代表服务端已确认进场 */
  selfEnterPos: { x: number; y: number } | null
  /** 自身实体id */
  selfObjIdRef: MutableRefObject<number>
  /** 伤害飘字 */
  floatsRef: MutableRefObject<DamageFloat[]>
}

export function useMmoSceneSync({
  socket,
  sceneId,
  myUid,
  tileSize,
  enabled,
}: MmoSceneSyncOptions): MmoSceneSyncResult
{
  const [remotes, setRemotes] = useState<Record<number, RemoteRole>>({})
  const [selfHp, setSelfHp] = useState(DEFAULT_MAX_HP)
  const [selfMaxHp, setSelfMaxHp] = useState(DEFAULT_MAX_HP)
  const [selfEnterPos, setSelfEnterPos] = useState<{ x: number; y: number } | null>(null)

  const selfObjIdRef = useRef(0)
  const floatsRef = useRef<DamageFloat[]>([])
  // myUid 可能晚于协议注册才就绪, 用 ref 保证事件里拿到最新值
  const myUidRef = useRef(myUid)
  myUidRef.current = myUid

  useEffect(() =>
  {
    // 地图配置未就绪时先不进场景
    if (!enabled) return

    // 重新进入时清掉上一轮(含断线重连)遗留的实体与落点
    const clearRemotes = () =>
    {
      selfObjIdRef.current = 0
      floatsRef.current = []
      setRemotes({})
      setSelfEnterPos(null)
    }

    clearRemotes()

    let enterRetry = 0
    let enterTimer: number | null = null

    const sendEnterScene = () =>
    {
      // 只上报要进的场景, 落点一律由服务端决定
      socket.send(MHT.MHT_MMO_ENTER_SCENE_CS, {
        place: {
          scene_id: sceneId,
        },
      })

      // 服务端成功进入会回自己的 ROLE_STATE, 拿不到就说明上行丢了, 补发几次
      if (enterTimer) window.clearTimeout(enterTimer)
      if (enterRetry >= SCENE_ENTER_MAX_RETRY) return
      enterTimer = window.setTimeout(() =>
      {
        enterRetry += 1
        if (selfObjIdRef.current === 0) sendEnterScene()
      }, SCENE_ENTER_RETRY_DELAY_MS)
    }

    // 断线重连后服务端已重建实体, 必须重新进入场景才拿得到视野列表
    const onSocketConnected = () =>
    {
      clearRemotes()
      sendEnterScene()
    }
    const onSocketDisconnected = () =>
    {
      clearRemotes()
    }

    // 已连接时立刻进入, 未连接时会被 send 丢弃, 等 connected 事件再补
    sendEnterScene()
    const offConnected = socket.onEvent('connected', onSocketConnected)
    const offDisconnected = socket.onEvent('disconnected', onSocketDisconnected)

    const offSyncEntity = socket.onMessage<any>(MHT.MHT_MMO_SYNC_ENTITY_SC, (body) =>
    {
      const objId = RequiredNumber(body.obj_id, 'SYNC_ENTITY.obj_id')
      if (!objId) throw new Error('SYNC_ENTITY.obj_id 不能为 0')
      const ownerUid = RequiredNumber(body.owner_uid, 'SYNC_ENTITY.owner_uid')
      // 自己的实体不放进远端表, 本地已经有一份
      if (ownerUid !== 0 && ownerUid === myUidRef.current) return

      const worldX = RequiredNumber(body.pos?.x, 'SYNC_ENTITY.pos.x')
      const worldY = RequiredNumber(body.pos?.y, 'SYNC_ENTITY.pos.y')
      setRemotes((prev) =>
      {
        const exist = prev[objId]
        return {
          ...prev,
          [objId]: {
            objId,
            ownerUid,
            name: RequiredString(body.role_name, 'SYNC_ENTITY.role_name'),
            level: RequiredNumber(body.level, 'SYNC_ENTITY.level'),
            hp: RequiredNumber(body.hp, 'SYNC_ENTITY.hp'),
            maxHp: RequiredNumber(body.max_hp, 'SYNC_ENTITY.max_hp'),
            dead: Boolean(body.dead),
            tx: worldX,
            ty: worldY,
            // 首次出现直接落到目标点, 避免从(0,0)滑过来
            rx: exist ? exist.rx : worldX,
            ry: exist ? exist.ry : worldY,
          },
        }
      })
    })

    const offLeaveEntity = socket.onMessage<any>(MHT.MHT_MMO_SYNC_LEAVE_ENTITY_SC, (body) =>
    {
      const objId = RequiredNumber(body.obj_id, 'SYNC_LEAVE_ENTITY.obj_id')
      if (!objId) throw new Error('SYNC_LEAVE_ENTITY.obj_id 不能为 0')
      setRemotes((prev) =>
      {
        if (!prev[objId]) return prev
        const next = { ...prev }
        delete next[objId]
        return next
      })
    })

    const offSyncMove = socket.onMessage<any>(MHT.MHT_MMO_SYNC_MOVE_SC, (body) =>
    {
      const objId = RequiredNumber(body.obj_id, 'SYNC_MOVE.obj_id')
      if (!objId) throw new Error('SYNC_MOVE.obj_id 不能为 0')
      const worldX = RequiredNumber(body.pos?.x, 'SYNC_MOVE.pos.x')
      const worldY = RequiredNumber(body.pos?.y, 'SYNC_MOVE.pos.y')
      setRemotes((prev) =>
      {
        const role = prev[objId]
        if (!role) return prev
        return { ...prev, [objId]: { ...role, tx: worldX, ty: worldY } }
      })
    })

    // 受击: 更新血量并弹飘字
    const offDamage = socket.onMessage<any>(MHT.MHT_MMO_DAMAGE_SC, (body) =>
    {
      const objId = RequiredNumber(body.obj_id, 'DAMAGE.obj_id')
      if (!objId) throw new Error('DAMAGE.obj_id 不能为 0')
      const damage = RequiredNumber(body.damage, 'DAMAGE.damage')
      const hp = RequiredNumber(body.hp, 'DAMAGE.hp')
      const dead = Boolean(body.dead)

      if (damage > 0)
      {
        floatsRef.current.push({ objId, damage, born: performance.now() })
      }

      if (objId === selfObjIdRef.current)
      {
        setSelfHp(hp)
        return
      }
      setRemotes((prev) =>
      {
        const role = prev[objId]
        if (!role) return prev
        return { ...prev, [objId]: { ...role, hp, dead } }
      })
    })

    const offRoleState = socket.onMessage<any>(MHT.MHT_MMO_ROLE_STATE_SC, (body) =>
    {
      const objId = RequiredNumber(body.obj_id, 'ROLE_STATE.obj_id')
      const ownerUid = RequiredNumber(body.owner_uid, 'ROLE_STATE.owner_uid')
      const hp = RequiredNumber(body.hp, 'ROLE_STATE.hp')
      const maxHp = RequiredNumber(body.max_hp, 'ROLE_STATE.max_hp')
      const dead = Boolean(body.dead)

      // 用归属uid判定是不是自己, 只比 obj_id 会在收到别人状态时误判
      if (ownerUid !== 0 && ownerUid === myUidRef.current)
      {
        if (objId !== 0) selfObjIdRef.current = objId
        setSelfMaxHp(maxHp)
        setSelfHp(hp)
        // 进场回包带服务端权威落点
        if (tileSize > 0 && body.pos)
        {
          const worldX = Number(body.pos.x ?? 0)
          const worldY = Number(body.pos.y ?? 0)
          setSelfEnterPos({ x: worldX / tileSize, y: worldY / tileSize })
        }
        return
      }
      setRemotes((prev) =>
      {
        const role = prev[objId]
        if (!role) return prev
        return {
          ...prev,
          [objId]: {
            ...role,
            hp,
            maxHp,
            dead,
          },
        }
      })
    })

    return () =>
    {
      offSyncEntity()
      offLeaveEntity()
      offSyncMove()
      offDamage()
      offRoleState()
      offConnected()
      offDisconnected()
      if (enterTimer) window.clearTimeout(enterTimer)
      // 切换场景连接时不通知服务端离场
      if (socket === gameSocket)
      {
        socket.send(MHT.MHT_MMO_LEAVE_SCENE_CS, { scene_id: sceneId })
      }
    }
    // 仅连接/场景/地图就绪状态变化时重建
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, sceneId, enabled])

  return { remotes, selfHp, selfMaxHp, selfEnterPos, selfObjIdRef, floatsRef }
}
