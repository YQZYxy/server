// ====================================================================
//  MMO 场景页
//  页面只做输入与组合, 场景同步/地图/渲染分别由独立模块负责
// ====================================================================

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import { gameSocket } from '@/services/network/connection'
import {
  enterScene as enterSceneGateway,
  getSceneSocket,
  leaveScene,
  requestSceneLeave,
} from '@/services/network/scene-gateway'
import { BuildGrid, DrawSceneFrame, FindPath, IsBlocked } from '@/services/mmo'
import { useMmoSceneSync } from '@/hooks/use-mmo-scene-sync'
import { MHT } from '@/types/protobuf/mht'
import type { Cell, MapConfigItem } from '@/types/mmo'
import {
  ACTOR_COLOR_SELF,
  ATTACK_ANIMATION_MS,
  DEFAULT_SHOW_GRID,
  MAX_FRAME_DELTA_SEC,
  MOVE_REPORT_INTERVAL_MS,
  MOVE_TILES_PER_SEC,
  POSITION_REPORT_EPSILON,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  LoadMapConfig,
  LoadMapConfigTable,
} from '@/types/mmo'

export default function MmoPage()
{
  const navigate = useNavigate()
  const username = gameStore((s) => s.username)
  const roleInfo = gameStore((s) => s.roleInfo)
  const myUid = Number((roleInfo as any).role_base_info.uid)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  // MMO 使用的连接, 场景由服务端决定走当前连接还是场景网关
  const [socket, setSocket] = useState(() => getSceneSocket())
  const [sceneBusy, setSceneBusy] = useState(false)
  const [attacking, setAttacking] = useState(false)
  const [hoverCell, setHoverCell] = useState<Cell | null>(null)
  // 格子描边开关
  const [showGrid, setShowGrid] = useState(DEFAULT_SHOW_GRID)

  const onSceneGateway = socket !== gameSocket
  // 场景列表与当前场景都来自服务端配置
  const [sceneList, setSceneList] = useState<MapConfigItem[]>([])
  const [sceneId, setSceneId] = useState(0)
  const [enterSceneId, setEnterSceneId] = useState(0)

  // 地图来自服务端配置
  const [mapConfig, setMapConfig] = useState<MapConfigItem | null>(null)
  const [mapError, setMapError] = useState('')

  // 先取场景表, 拿到默认场景后再按场景id加载地图
  useEffect(() =>
  {
    let cancelled = false
    LoadMapConfigTable()
      .then((config) =>
      {
        if (cancelled) return
        setSceneList(config.maps)
        const default_id = config.default_scene_id > 0
          ? config.default_scene_id
          : config.maps[0].map_id
        setSceneId(default_id)
        setEnterSceneId(default_id)
      })
      .catch((e: any) =>
      {
        if (!cancelled) setMapError(e.message)
      })
    return () => { cancelled = true }
  }, [])

  useEffect(() =>
  {
    if (sceneId <= 0) return
    let cancelled = false
    setMapConfig(null)
    setMapError('')
    LoadMapConfig(sceneId)
      .then((config) =>
      {
        if (!cancelled) setMapConfig(config)
      })
      .catch((e: any) =>
      {
        if (!cancelled) setMapError(e.message)
      })
    return () => { cancelled = true }
  }, [sceneId])

  /** 当前场景名 */
  const sceneName = useMemo(
    () => sceneList.find((item) => item.map_id === sceneId)?.name ?? '',
    [sceneList, sceneId],
  )

  const grid = useMemo(() => (mapConfig ? BuildGrid(mapConfig) : []), [mapConfig])
  const mapWidth = grid.length > 0 ? grid[0].length : 0
  const mapHeight = grid.length
  const tileSize = mapConfig?.tile_size ?? 0
  // 切图瞬间 hoverCell 可能还是上一张图的坐标, 渲染前按当前地图裁剪
  const hoverTile = hoverCell && hoverCell.x >= 0 && hoverCell.y >= 0
    && hoverCell.x < mapWidth && hoverCell.y < mapHeight
    ? grid[hoverCell.y][hoverCell.x]
    : null

  const { remotes, selfHp, selfMaxHp, selfEnterPos, selfObjIdRef, floatsRef } = useMmoSceneSync({
    socket,
    sceneId,
    myUid,
    tileSize,
    enabled: mapConfig !== null,
  })

  // 服务端下发落点后场景才算就绪, 坐标一律以服务端为准
  const sceneReady = selfEnterPos !== null

  // 渲染实时状态放 ref, 避免每帧 setState
  const posRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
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

  // 切换地图后清掉上一张图遗留的寻路与上报状态
  useEffect(() =>
  {
    if (!mapConfig) return
    pathRef.current = []
    hoverRef.current = null
    setHoverCell(null)
    lastReportedPosRef.current = { x: -1, y: -1 }
    lastReportRef.current = 0
  }, [mapConfig])

  // 落点以服务端为准
  useEffect(() =>
  {
    if (!selfEnterPos) return
    posRef.current = { x: selfEnterPos.x, y: selfEnterPos.y }
    pathRef.current = []
    // 落点变了要重新上报一次, 让服务端和本地保持一致
    lastReportedPosRef.current = { x: -1, y: -1 }
  }, [selfEnterPos])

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
    const camX = posRef.current.x * tileSize
    const camY = posRef.current.y * tileSize
    return {
      worldX: (event.clientX - rect.left) * scaleX + camX - VIEW_WIDTH / 2,
      worldY: (event.clientY - rect.top) * scaleY + camY - VIEW_HEIGHT / 2,
    }
  }, [tileSize])

  const HandleClick = useCallback(
    (event: ReactMouseEvent<HTMLCanvasElement>) =>
    {
      if (!sceneReady) return
      const world = ScreenToWorld(event)
      if (!world) return
      const target: Cell = {
        x: Math.floor(world.worldX / tileSize),
        y: Math.floor(world.worldY / tileSize),
      }
      if (target.x < 0 || target.y < 0 || target.x >= mapWidth || target.y >= mapHeight) return
      if (IsBlocked(grid[target.y][target.x])) return

      const from: Cell = { x: Math.floor(posRef.current.x), y: Math.floor(posRef.current.y) }
      pathRef.current = FindPath(grid, from, target)
    },
    [ScreenToWorld, grid, mapWidth, mapHeight, tileSize, sceneReady],
  )

  const HandleMouseMove = useCallback(
    (event: ReactMouseEvent<HTMLCanvasElement>) =>
    {
      const world = ScreenToWorld(event)
      if (!world) return
      const cell: Cell = {
        x: Math.floor(world.worldX / tileSize),
        y: Math.floor(world.worldY / tileSize),
      }
      if (cell.x < 0 || cell.y < 0 || cell.x >= mapWidth || cell.y >= mapHeight)
      {
        hoverRef.current = null
        setHoverCell(null)
        return
      }
      hoverRef.current = cell
      setHoverCell(cell)
    },
    [ScreenToWorld, mapWidth, mapHeight, tileSize],
  )

  /** 攻击最近的同步玩家 */
  const HandleAttack = useCallback(() =>
  {
    if (!sceneReady) return
    let nearestObjId = 0
    let nearestDistance = Number.MAX_VALUE
    for (const role of Object.values(remotesRef.current))
    {
      if (role.dead) continue
      const distance = Math.hypot(
        role.tx - posRef.current.x * tileSize,
        role.ty - posRef.current.y * tileSize,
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
  }, [sendMmoMessage, tileSize, sceneReady])

  /** 主循环: 移动插值 + 位置上报 + 渲染 */
  useEffect(() =>
  {
    let raf = 0
    let lastTime = performance.now()

    const loop = (now: number) =>
    {
      const delta = Math.min(MAX_FRAME_DELTA_SEC, (now - lastTime) / 1000)
      lastTime = now

      // 落点没到之前不动也不上报
      if (!sceneReady)
      {
        raf = requestAnimationFrame(loop)
        return
      }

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
      if (tileSize > 0 && drifted
        && (pathRef.current.length === 0 || now - lastReportRef.current >= MOVE_REPORT_INTERVAL_MS))
      {
        lastReportRef.current = now
        lastReportedPosRef.current = { x: selfPos.x, y: selfPos.y }
        sendMmoMessage(MHT.MHT_MMO_MOVE_CS, {
          pos: {
            x: selfPos.x * tileSize,
            y: selfPos.y * tileSize,
            z: 0,
          },
          speed: MOVE_TILES_PER_SEC * tileSize,
        })
      }

      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (canvas && ctx && tileSize > 0)
      {
        DrawSceneFrame(ctx, canvas.width, canvas.height, {
          grid,
          tileSize,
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
          showGrid,
        })
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [grid, sendMmoMessage, username, tileSize, floatsRef, selfObjIdRef, sceneReady, showGrid])

  /** 进入选中的场景 */
  const HandleEnterScene = useCallback(async () =>
  {
    if (sceneBusy || enterSceneId <= 0) return
    setSceneBusy(true)
    try
    {
      const target_scene_id = enterSceneId
      const scene_socket = await enterSceneGateway(target_scene_id)
      setSceneId(target_scene_id)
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
  }, [sceneBusy, enterSceneId])

  /** 退出当前场景, 回到服务端下发的返回场景 */
  const HandleLeaveScene = useCallback(async () =>
  {
    if (sceneBusy) return
    setSceneBusy(true)
    try
    {
      const target_scene_id = await requestSceneLeave(sceneId)
      leaveScene()
      if (target_scene_id > 0)
      {
        setSceneId(target_scene_id)
        setEnterSceneId(target_scene_id)
      }
      setSocket(getSceneSocket())
      gameStore.getState().showToast('已退出场景', 'success')
    }
    catch (e: any)
    {
      gameStore.getState().showToast(e.message, 'error')
    }
    finally
    {
      setSceneBusy(false)
    }
  }, [sceneBusy, sceneId])

  /** 返回大厅: 在场景里先退出场景 */
  const HandleBackToHall = useCallback(async () =>
  {
    if (socket !== gameSocket)
    {
      try
      {
        await requestSceneLeave(sceneId)
      }
      catch (e: any)
      {
        gameStore.getState().showToast(e.message, 'error')
        return
      }
      leaveScene()
    }
    navigate('/hall')
  }, [socket, navigate, sceneId])

  return (
    <div className="mmo-page" style={{ padding: 12, height: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn-top" onClick={HandleBackToHall}>返回大厅</button>
        <select
          className="scene-select"
          value={enterSceneId}
          onChange={(e) => setEnterSceneId(Number(e.target.value))}
          disabled={sceneBusy}
        >
          {sceneList.map((item) => (
            <option key={item.map_id} value={item.map_id}>{item.name}</option>
          ))}
        </select>
        <button className="btn-top" onClick={HandleEnterScene} disabled={sceneBusy}>
          {sceneBusy ? '进入中...' : '进入场景'}
        </button>
        {onSceneGateway && (
          <button className="btn-top" onClick={HandleLeaveScene} disabled={sceneBusy}>退出场景</button>
        )}
        <strong>{sceneName}</strong>
        <span style={{ opacity: 0.7 }}>
          {sceneReady
            ? `格子 (${Math.floor(posRef.current.x)}, ${Math.floor(posRef.current.y)}) / 地图 ${mapWidth}×${mapHeight}`
            : '正在同步坐标...'}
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
            // 地图就绪 + 服务端确认进场 + 服务端落点到达后才显示场景
            visibility: sceneReady ? 'visible' : 'hidden',
          }}
        />
        {!sceneReady && (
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
            {mapError ? `地图加载失败: ${mapError}` : mapConfig ? '正在进入场景...' : '正在加载地图...'}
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
        <label style={{ display: 'flex', alignItems: 'center', gap: 4, opacity: 0.75 }}>
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => setShowGrid(e.target.checked)}
          />
          网格描边
        </label>
        {hoverCell && hoverTile !== null && (
          <span style={{ opacity: 0.5 }}>
            悬停 ({hoverCell.x}, {hoverCell.y}) 类型 {hoverTile}
          </span>
        )}
      </div>
    </div>
  )
}
