// ====================================================================
//  MMO 场景页
//  页面只做输入与组合, 场景同步/地图/渲染分别由独立模块负责
// ====================================================================

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import { gameSocket } from '@/services/network/connection'
import { enterScene as enterSceneGateway, getSceneSocket, leaveScene } from '@/services/network/scene-gateway'
import { BuildGrid, DrawSceneFrame, FindPath, IsBlocked } from '@/services/mmo'
import { useMmoSceneSync } from '@/hooks/use-mmo-scene-sync'
import { MHT } from '@/types/protobuf/mht'
import type { Cell } from '@/types/mmo'
import {
  ACTOR_COLOR_SELF,
  ATTACK_ANIMATION_MS,
  MAX_FRAME_DELTA_SEC,
  MOVE_REPORT_INTERVAL_MS,
  MOVE_TILES_PER_SEC,
  POSITION_REPORT_EPSILON,
  SCENE_GATEWAY_KIND,
  SCENE_ID_LOCAL,
  SCENE_ID_REMOTE,
  SCENE_MAP_SIZE_LOCAL,
  SCENE_MAP_SIZE_REMOTE,
  TILE_SIZE,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from '@/types/mmo'

export default function MmoPage()
{
  const navigate = useNavigate()
  const username = gameStore((s) => s.username)
  const roleInfo = gameStore((s) => s.roleInfo)
  const myUid = Number((roleInfo as any).role_base_info.uid)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  // MMO 使用的连接, 进入场景网关后切换为场景连接
  const [socket, setSocket] = useState(() => getSceneSocket())
  const [sceneBusy, setSceneBusy] = useState(false)
  const [attacking, setAttacking] = useState(false)
  const [hoverCell, setHoverCell] = useState<Cell | null>(null)

  // 场景网关连接使用大地图, 归属服连接使用小地图
  const onSceneGateway = socket !== gameSocket
  const sceneId = onSceneGateway ? SCENE_ID_REMOTE : SCENE_ID_LOCAL
  const mapSize = onSceneGateway ? SCENE_MAP_SIZE_REMOTE : SCENE_MAP_SIZE_LOCAL
  const grid = useMemo(() => BuildGrid(mapSize, mapSize), [mapSize])
  const spawn = useMemo<Cell>(
    () => ({ x: Math.floor(mapSize / 2), y: Math.floor(mapSize / 2) }),
    [mapSize],
  )

  const { remotes, selfHp, selfMaxHp, inScene, selfObjIdRef, floatsRef } = useMmoSceneSync({
    socket,
    sceneId,
    myUid,
    spawnPos: spawn,
  })

  // 渲染实时状态放 ref, 避免每帧 setState
  const posRef = useRef<{ x: number; y: number }>({ x: spawn.x + 0.5, y: spawn.y + 0.5 })
  const pathRef = useRef<Cell[]>([])
  const hoverRef = useRef<Cell | null>(null)
  const remotesRef = useRef(remotes)
  const attackingRef = useRef(attacking)
  const selfHpRef = useRef(selfHp)
  const selfMaxHpRef = useRef(selfMaxHp)
  const lastReportRef = useRef(0)
  const lastReportedPosRef = useRef<{ x: number; y: number }>({ x: -1, y: -1 })

  // 渲染循环里读最新 state, 避免 rAF 闭包拿到旧值
  remotesRef.current = remotes
  attackingRef.current = attacking
  selfHpRef.current = selfHp
  selfMaxHpRef.current = selfMaxHp

  /** 发送上行协议 */
  const sendMmoMessage = useCallback((msgType: number, body: Record<string, any>) =>
  {
    socket.send(msgType, body)
  }, [socket])

  /** 视口坐标转世界坐标 */
  const ScreenToWorld = useCallback((event: ReactMouseEvent<HTMLCanvasElement>) =>
  {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const camX = posRef.current.x * TILE_SIZE
    const camY = posRef.current.y * TILE_SIZE
    return {
      worldX: (event.clientX - rect.left) * scaleX + camX - VIEW_WIDTH / 2,
      worldY: (event.clientY - rect.top) * scaleY + camY - VIEW_HEIGHT / 2,
    }
  }, [])

  const HandleClick = useCallback(
    (event: ReactMouseEvent<HTMLCanvasElement>) =>
    {
      const world = ScreenToWorld(event)
      if (!world) return
      const target: Cell = {
        x: Math.floor(world.worldX / TILE_SIZE),
        y: Math.floor(world.worldY / TILE_SIZE),
      }
      if (target.x < 0 || target.y < 0 || target.x >= mapSize || target.y >= mapSize) return
      if (IsBlocked(grid[target.y][target.x])) return

      const from: Cell = { x: Math.floor(posRef.current.x), y: Math.floor(posRef.current.y) }
      pathRef.current = FindPath(grid, from, target)
    },
    [ScreenToWorld, grid, mapSize],
  )

  const HandleMouseMove = useCallback(
    (event: ReactMouseEvent<HTMLCanvasElement>) =>
    {
      const world = ScreenToWorld(event)
      if (!world) return
      const cell: Cell = {
        x: Math.floor(world.worldX / TILE_SIZE),
        y: Math.floor(world.worldY / TILE_SIZE),
      }
      if (cell.x < 0 || cell.y < 0 || cell.x >= mapSize || cell.y >= mapSize)
      {
        hoverRef.current = null
        setHoverCell(null)
        return
      }
      hoverRef.current = cell
      setHoverCell(cell)
    },
    [ScreenToWorld, mapSize],
  )

  /** 攻击最近的同步玩家 */
  const HandleAttack = useCallback(() =>
  {
    let nearestObjId = 0
    let nearestDistance = Number.MAX_VALUE
    for (const role of Object.values(remotesRef.current))
    {
      if (role.dead) continue
      const distance = Math.hypot(
        role.tx - posRef.current.x * TILE_SIZE,
        role.ty - posRef.current.y * TILE_SIZE,
      )
      if (distance < nearestDistance)
      {
        nearestDistance = distance
        nearestObjId = role.objId
      }
    }

    setAttacking(true)
    window.setTimeout(() => setAttacking(false), ATTACK_ANIMATION_MS)
    if (nearestObjId > 0)
    {
      sendMmoMessage(MHT.MHT_MMO_ATTACK_CS, { target_obj_id: nearestObjId })
    }
  }, [sendMmoMessage])

  /** 主循环: 移动插值 + 位置上报 + 渲染 */
  useEffect(() =>
  {
    let raf = 0
    let lastTime = performance.now()

    const loop = (now: number) =>
    {
      const delta = Math.min(MAX_FRAME_DELTA_SEC, (now - lastTime) / 1000)
      lastTime = now

      // 沿路径移动
      const path = pathRef.current
      if (path.length > 0)
      {
        const target = path[0]
        const pos = posRef.current
        const centerX = target.x + 0.5
        const centerY = target.y + 0.5
        const dx = centerX - pos.x
        const dy = centerY - pos.y
        const distance = Math.hypot(dx, dy)
        const step = MOVE_TILES_PER_SEC * delta

        if (distance <= step)
        {
          posRef.current = { x: centerX, y: centerY }
          path.shift()
        }
        else
        {
          posRef.current = { x: pos.x + (dx / distance) * step, y: pos.y + (dy / distance) * step }
        }
      }

      // 位置上报: 按固定频率报真实坐标, 到达终点时补发一次
      const selfPos = posRef.current
      const drifted = Math.abs(selfPos.x - lastReportedPosRef.current.x) > POSITION_REPORT_EPSILON ||
        Math.abs(selfPos.y - lastReportedPosRef.current.y) > POSITION_REPORT_EPSILON
      if (drifted && (pathRef.current.length === 0 || now - lastReportRef.current >= MOVE_REPORT_INTERVAL_MS))
      {
        lastReportRef.current = now
        lastReportedPosRef.current = { x: selfPos.x, y: selfPos.y }
        sendMmoMessage(MHT.MHT_MMO_MOVE_CS, {
          pos: {
            x: selfPos.x * TILE_SIZE,
            y: selfPos.y * TILE_SIZE,
            z: 0,
          },
          speed: MOVE_TILES_PER_SEC * TILE_SIZE,
        })
      }

      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (canvas && ctx)
      {
        DrawSceneFrame(ctx, canvas.width, canvas.height, {
          grid,
          mapSize,
          cameraX: posRef.current.x,
          cameraY: posRef.current.y,
          now,
          delta,
          hover: hoverRef.current,
          path: pathRef.current,
          selfX: posRef.current.x,
          selfY: posRef.current.y,
          selfObjId: selfObjIdRef.current,
          selfLabel: username,
          selfAttacking: attackingRef.current,
          selfHpRatio: selfMaxHpRef.current > 0 ? selfHpRef.current / selfMaxHpRef.current : 1,
          remotes: remotesRef.current,
          floats: floatsRef.current,
        })
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [grid, sendMmoMessage, username, mapSize, floatsRef, selfObjIdRef])

  /** 进入场景网关, 成功后 MMO 改用场景连接 */
  const HandleEnterScene = useCallback(async () =>
  {
    if (sceneBusy) return
    setSceneBusy(true)
    try
    {
      const scene_socket = await enterSceneGateway(SCENE_GATEWAY_KIND)
      setSocket(scene_socket)
      gameStore.getState().showToast('已进入场景', 'success')
    }
    catch (e: any)
    {
      gameStore.getState().showToast(e.message, 'error')
    }
    finally
    {
      setSceneBusy(false)
    }
  }, [sceneBusy])

  /** 退出场景, 连接切回归属服 */
  const HandleLeaveScene = useCallback(() =>
  {
    leaveScene()
    setSocket(getSceneSocket())
  }, [])

  return (
    <div className="mmo-page" style={{ padding: 12, height: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn-top" onClick={() => navigate('/hall')}>返回大厅</button>
        <button className="btn-top" onClick={HandleEnterScene} disabled={sceneBusy}>
          {sceneBusy ? '进入中...' : '进入场景'}
        </button>
        {socket !== gameSocket && (
          <button className="btn-top" onClick={HandleLeaveScene}>退出场景</button>
        )}
        <strong>新手村</strong>
        <span style={{ opacity: 0.7 }}>
          格子 ({Math.floor(posRef.current.x)}, {Math.floor(posRef.current.y)}) / 地图 {mapSize}×{mapSize}
        </span>
        <span style={{ color: ACTOR_COLOR_SELF }}>HP {selfHp}/{selfMaxHp}</span>
        <span style={{ opacity: 0.7 }}>在线玩家 {Object.keys(remotes).length + 1}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
        <canvas
          ref={canvasRef}
          width={VIEW_WIDTH}
          height={VIEW_HEIGHT}
          onClick={HandleClick}
          onMouseMove={HandleMouseMove}
          style={{
            display: 'block',
            cursor: 'crosshair',
            borderRadius: 8,
            maxWidth: '100%',
            // 未收到服务端场景状态前不显示场景
            visibility: inScene ? 'visible' : 'hidden',
          }}
        />
        {!inScene && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#12131a',
              color: '#c8c8d0',
              borderRadius: 8,
              fontSize: 18,
            }}
          >
            正在进入场景...
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          className="btn-top"
          onClick={HandleAttack}
          style={{ background: attacking ? '#c0552f' : undefined }}
        >
          攻击最近玩家
        </button>
        <span style={{ opacity: 0.65 }}>
          点击格子移动(灰色障碍/蓝色水不可走), 摄像机跟随玩家居中
        </span>
        {hoverCell && (
          <span style={{ opacity: 0.5 }}>
            悬停 ({hoverCell.x}, {hoverCell.y}) 类型 {grid[hoverCell.y][hoverCell.x]}
          </span>
        )}
      </div>
    </div>
  )
}
