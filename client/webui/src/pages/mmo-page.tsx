// ====================================================================
//  MMO 场景页
//  页面只做输入与组合, 场景同步/地图/渲染分别由独立模块负责
// ====================================================================

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import {
  applySceneState,
  getCurrentLineId,
  getCurrentSceneId,
  getSceneSocket,
  isInScene,
  onSceneChanged,
  requestSceneLeave,
  switchScene,
} from '@/services/network/scene-gateway'
import { BuildGrid, DrawSceneFrame, FindPath, IsBlocked, ResolveCameraPixels } from '@/services/mmo'
import { useMmoSceneSync } from '@/hooks/use-mmo-scene-sync'
import { useCanvasViewport } from '@/hooks/use-canvas-viewport'
import MinimapPanel from '@/components/mmo/minimap-panel'
import SceneMapModal from '@/components/mmo/scene-map-modal'
import { MHT } from '@/types/protobuf/mht'
import type { Cell, MapConfigItem } from '@/types/mmo'
import {
  ATTACK_ANIMATION_MS,
  DEFAULT_SHOW_GRID,
  HP_RATIO_NONE,
  MAX_FRAME_DELTA_SEC,
  MOVE_REPORT_INTERVAL_MS,
  MOVE_TILES_PER_SEC,
  POSITION_REPORT_EPSILON,
  SCENE_ENTER_TIMEOUT_MS,
  LoadMapConfig,
  LoadMapConfigTable,
} from '@/types/mmo'

/** 血条满值百分比 */
const HP_FULL_PERCENT = 100

export default function MmoPage()
{
  const navigate = useNavigate()
  const roleInfo = gameStore((s) => s.roleInfo)
  // 没同步到就不进场也不显示 HUD
  const roleBaseInfo = roleInfo?.role_base_info ?? null
  const myUid = Number(roleBaseInfo?.uid ?? 0)
  const selfName = roleBaseInfo?.name ?? ''

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  // 画布铺满容器, 尺寸变化交给 viewport hook 处理
  const stageRef = useRef<HTMLDivElement | null>(null)
  const viewSizeRef = useCanvasViewport(canvasRef, stageRef)
  // 由服务器迁移会话
  const socket = getSceneSocket()
  const [remoteScene, setRemoteScene] = useState(() => isInScene())
  const [lineId, setLineId] = useState(() => getCurrentLineId())
  const [sceneBusy, setSceneBusy] = useState(false)
  // 进场失败原因, 非空时保持加载态提示玩家刷新
  const [sceneEnterError, setSceneEnterError] = useState('')
  const [attacking, setAttacking] = useState(false)
  const [hoverCell, setHoverCell] = useState<Cell | null>(null)
  // 世界地图(场景选择)弹窗
  const [mapModalOpen, setMapModalOpen] = useState(false)
  // 格子描边开关
  const [showGrid, setShowGrid] = useState(DEFAULT_SHOW_GRID)

  // 场景列表与当前场景都来自服务端配置
  const [sceneList, setSceneList] = useState<MapConfigItem[]>([])
  // 页面来回切换时用上次的场景 首次进入才用配置默认值
  const [sceneId, setSceneId] = useState(() => getCurrentSceneId())
  // 服务端要求退回归属服场景时自增 用来强制重新进场
  const [kickSeq, setKickSeq] = useState(0)

  // 地图来自服务端配置
  const [mapConfig, setMapConfig] = useState<MapConfigItem | null>(null)
  const [mapError, setMapError] = useState('')

  // 先取场景表, 当前场景id只能由服务端决定
  useEffect(() =>
  {
    let cancelled = false
    LoadMapConfigTable()
      .then((config) =>
      {
        if (cancelled) return
        setSceneList(config.maps)
      })
      .catch((e: any) =>
      {
        if (!cancelled) setMapError(e.message)
      })
    return () => { cancelled = true }
  }, [])

  // 服务端始终没告知当前场景时按加载超时处理
  useEffect(() =>
  {
    if (sceneId > 0) return
    const timer = window.setTimeout(
      () => setSceneEnterError('未获取到当前场景'),
      SCENE_ENTER_TIMEOUT_MS,
    )
    return () => window.clearTimeout(timer)
  }, [sceneId])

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

  // 场景状态由 scene-gateway 统一维护(含服务端主动下发的场景通知), 这里只做 UI 同步
  useEffect(() =>
  {
    const off = onSceneChanged((state) =>
    {
      if (state.sceneId > 0)
      {
        setSceneId(state.sceneId)
      }
      setLineId(state.lineId)
      setRemoteScene(state.remoteScene)
    })
    return off
  }, [])

  // 承载场景失效: 服务端把玩家送回归属服场景 本地状态跟着切换并重新进场
  useEffect(() =>
  {
    const off = socket.onMessage<any>(MHT.MHT_SCENE_KICK_SC, (body) =>
    {
      const target_scene_id = Number(body.scene_id ?? 0)
      const reason = String(body.reason ?? '')
      const current_scene_id = getCurrentSceneId()
      // 状态统一由 scene-gateway 广播; 目标场景没变时用重进序号强制重新进场
      if (target_scene_id > 0 && target_scene_id !== current_scene_id)
      {
        applySceneState(target_scene_id, 0, false)
      }
      else
      {
        applySceneState(current_scene_id, 0, false)
        setKickSeq((seq) => seq + 1)
      }
      gameStore.getState().showToast(reason ? `${reason}, 已退回归属服场景` : '已退回归属服场景', 'error')
    })
    return off
  }, [socket])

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

  const { remotes, selfHp, selfMaxHp, selfEnterPos, enterError, selfObjIdRef, floatsRef } = useMmoSceneSync({
    socket,
    sceneId,
    myUid,
    tileSize,
    // 角色 uid 还没拿到时不发进场请求, 否则服务端会拒绝并反复重试
    enabled: mapConfig !== null && myUid > 0,
    reenterSeq: kickSeq,
  })

  // 服务端下发落点后场景才算就绪, 坐标一律以服务端为准
  const sceneReady = selfEnterPos !== null
  // 刷新后角色数据可能还没回来, 与"正在加载地图"区分开提示
  const waitingRoleData = myUid <= 0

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
    // 画布按 DPR 放大, 但绘制用的是 CSS 像素坐标系, 这里也统一用 CSS 像素
    const view = viewSizeRef.current
    // 摄像机有边界钳制, 必须和渲染用同一份计算结果 否则点击位置会偏移
    const camera = ResolveCameraPixels(posRef.current.x, posRef.current.y, tileSize,
      mapWidth, mapHeight, view.width, view.height)
    return {
      worldX: (event.clientX - rect.left) + camera.x - view.width / 2,
      worldY: (event.clientY - rect.top) + camera.y - view.height / 2,
    }
  }, [tileSize, mapWidth, mapHeight, viewSizeRef])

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
      const view = viewSizeRef.current
      if (canvas && ctx && tileSize > 0)
      {
        // 画布像素按 DPR 放大, 绘制统一在 CSS 像素坐标系里进行
        ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0)
        DrawSceneFrame(ctx, view.width, view.height, {
          grid,
          tileSize,
          dpr: view.dpr,
          cameraX: posRef.current.x,
          cameraY: posRef.current.y,
          now,
          delta,
          hover: hoverRef.current,
          path: pathRef.current,
          selfX: posRef.current.x,
          selfY: posRef.current.y,
          selfObjId: selfObjIdRef.current,
          selfLabel: selfName,
          selfAttacking: attackingRef.current,
          selfHpRatio: selfMaxHpRef.current !== null && selfMaxHpRef.current > 0 && selfHpRef.current !== null
            ? selfHpRef.current / selfMaxHpRef.current
            : HP_RATIO_NONE,
          remotes: remotesRef.current,
          floats: floatsRef.current,
          showGrid,
        })
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [grid, sendMmoMessage, selfName, tileSize, floatsRef, selfObjIdRef, sceneReady, showGrid, viewSizeRef])

  /** 切换场景 (由世界地图面板触发), 跨服中会静默迁回再前往 */
  const HandleEnterScene = useCallback(async (targetSceneId: number) =>
  {
    if (sceneBusy || targetSceneId <= 0) return
    setSceneBusy(true)
    setSceneEnterError('')
    // 立刻收起面板, 让玩家看到全屏的"正在进入场景", 一切以服务端确认为准
    setMapModalOpen(false)
    try
    {
      // 场景状态由 scene-gateway 统一广播, 这里只负责提示
      const result = await switchScene(targetSceneId)
      gameStore.getState().showToast(result.remoteScene ? '已进入跨服场景' : '已进入场景', 'success')
    }
    catch (e: any)
    {
      // 服务端没有回应时不回退到旧场景, 继续显示加载中, 由玩家决定是否刷新
      const message = String(e?.message ?? '进入场景失败')
      setSceneEnterError(message)
      gameStore.getState().showToast(message, 'error')
    }
    finally
    {
      setSceneBusy(false)
    }
  }, [sceneBusy])

  /** 返回大厅: 在跨服里要先结算迁回, 否则角色会留在托管节点 */
  const HandleBackToHall = useCallback(async () =>
  {
    if (remoteScene)
    {
      try
      {
        // requestSceneLeave 成功后会把场景状态广播成归属服场景
        await requestSceneLeave(sceneId)
      }
      catch (e: any)
      {
        gameStore.getState().showToast(e.message, 'error')
        return
      }
    }
    navigate('/hall')
  }, [remoteScene, navigate, sceneId])

  // 血量只在服务端下发后才显示, 没拿到不画血条也不显示数字
  const hasHp = selfHp !== null && selfMaxHp !== null && selfMaxHp > 0
  const hpPercent = hasHp
    ? Math.max(0, Math.min(HP_FULL_PERCENT, (selfHp / selfMaxHp) * HP_FULL_PERCENT))
    : 0
  const onlineCount = Object.keys(remotes).length + 1

  // 场景内容与 HUD 都只在服务端确认进场后才出现, 其余时间只显示加载态
  const showStageMask = !sceneReady || sceneBusy || sceneEnterError !== ''
  const stageMaskText = sceneEnterError !== ''
    ? `进入场景失败: ${sceneEnterError}, 请刷新页面重试`
    : enterError !== ''
      ? `进入场景失败: ${enterError}, 请刷新页面重试`
      : mapError
        ? `地图加载失败: ${mapError}`
        : sceneBusy
          ? '正在进入场景...'
          : waitingRoleData
            ? '正在恢复角色数据...'
            : mapConfig ? '正在等待服务器确认进场...' : '正在加载地图...'

  return (
    <div className="mmo-page">
      <div className="mmo-stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          className="mmo-canvas"
          onClick={HandleClick}
          onMouseMove={HandleMouseMove}
          // 地图就绪 + 服务端确认进场 + 服务端落点到达后才显示场景
          style={{ visibility: sceneReady ? 'visible' : 'hidden' }}
        />
        {showStageMask && (
          <div className={`mmo-stage-mask${sceneEnterError !== '' ? ' is-error' : ''}`}>
            {stageMaskText}
          </div>
        )}

        <div className="mmo-hud mmo-hud-top-left">
          <button className="mmo-hud-btn" onClick={HandleBackToHall}>返回大厅</button>
          {sceneReady && (
            <>
              <span className="mmo-hud-divider" />
              <div className="mmo-hud-scene">
                <span className="mmo-hud-scene-name">{sceneName}</span>
                {lineId > 0 && <span className="mmo-hud-scene-line">{lineId} 线</span>}
                {remoteScene && <span className="mmo-hud-cross-tag">跨服</span>}
              </div>
              <span className="mmo-hud-divider" />
              <span className="mmo-hud-muted">{mapWidth}×{mapHeight}</span>
            </>
          )}
        </div>

        {sceneReady && (
          <>
            <div className="mmo-hud mmo-hud-top-right">
              <MinimapPanel
                grid={grid}
                tileSize={tileSize}
                posRef={posRef}
                remotesRef={remotesRef}
                viewSizeRef={viewSizeRef}
                sceneName={sceneName}
                remoteScene={remoteScene}
                onExpand={() => setMapModalOpen(true)}
              />
            </div>

            <div className="mmo-hud mmo-hud-bottom-left">
              {hasHp && (
                <>
                  <div className="mmo-hp">
                    <span className="mmo-hp-text">HP</span>
                    <div className="mmo-hp-bar">
                      <div className="mmo-hp-fill" style={{ width: `${hpPercent}%` }} />
                    </div>
                    <span className="mmo-hp-text">{selfHp}/{selfMaxHp}</span>
                  </div>
                  <span className="mmo-hud-divider" />
                </>
              )}
              <span className="mmo-hud-muted">在线 {onlineCount}</span>
            </div>

            <div className="mmo-hud mmo-hud-bottom-center">
              <div className="mmo-hint">
                <span className="mmo-hint-text">点击格子移动, 灰色障碍与蓝色水面不可走</span>
                <label className="mmo-hint-toggle">
                  <input
                    type="checkbox"
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                  />
                  网格
                </label>
                {hoverCell && hoverTile !== null && (
                  <span className="mmo-hud-muted">({hoverCell.x}, {hoverCell.y})</span>
                )}
              </div>
            </div>

            <div className="mmo-hud mmo-hud-bottom-right">
              <button
                className={`mmo-attack-btn${attacking ? ' is-attacking' : ''}`}
                onClick={HandleAttack}
              >
                攻击
              </button>
            </div>
          </>
        )}
      </div>

      {mapModalOpen && (
        <SceneMapModal
          grid={grid}
          tileSize={tileSize}
          posRef={posRef}
          remotesRef={remotesRef}
          viewSizeRef={viewSizeRef}
          scenes={sceneList}
          currentSceneId={sceneId}
          busy={sceneBusy}
          onEnter={HandleEnterScene}
          onClose={() => setMapModalOpen(false)}
        />
      )}
    </div>
  )
}
