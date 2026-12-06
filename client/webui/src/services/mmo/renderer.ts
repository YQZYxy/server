// ====================================================================
//  MMO 地图渲染
//  只依赖 canvas, 与页面逻辑解耦, 后续换 2D/3D 模型只改这里
// ====================================================================

import { TILE_COLORS, Tile } from '@/types/mmo'
import type { Cell, DamageFloat, RemoteRole } from '@/types/mmo'
import {
  ACTOR_COLOR_SELF,
  ACTOR_COLOR_SELF_ATTACK,
  DAMAGE_FLOAT_MS,
  HP_RATIO_NONE,
  MOVE_TILES_PER_SEC,
  REMOTE_LERP_CATCHUP_FACTOR,
  REMOTE_LERP_SNAP_DISTANCE,
} from '@/types/mmo'

/** 血条颜色阈值 */
const HP_RATIO_HIGH = 0.5
const HP_RATIO_LOW = 0.25
/** 伤害飘字上浮距离(px) */
const DAMAGE_FLOAT_RISE_PX = 26
/** 伤害飘字初始高度(px) */
const DAMAGE_FLOAT_START_PX = 18
/** 地图范围外的底色, 避免未覆盖的区域露出页面背景 */
const MAP_VOID_COLOR = '#12131a'

/** 格子绘制, 不同类型不同纹理; 宽高分开传入以保证相邻格子边界能紧密对齐 */
export function DrawTile(
  ctx: CanvasRenderingContext2D,
  tile: number,
  sx: number,
  sy: number,
  tile_w: number,
  tile_h: number,
  show_grid: boolean,
): void
{
  const tileColor = TILE_COLORS[tile]
  if (!tileColor)
  {
    throw new Error(`未知格子类型: ${tile}`)
  }
  ctx.fillStyle = tileColor
  ctx.fillRect(sx, sy, tile_w, tile_h)

  if (tile === Tile.Block)
  {
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(sx, sy + tile_h / 2)
    ctx.lineTo(sx + tile_w, sy + tile_h / 2)
    ctx.moveTo(sx + tile_w / 2, sy)
    ctx.lineTo(sx + tile_w / 2, sy + tile_h / 2)
    ctx.moveTo(sx + tile_w / 4, sy + tile_h / 2)
    ctx.lineTo(sx + tile_w / 4, sy + tile_h)
    ctx.stroke()
  }
  else if (tile === Tile.Water)
  {
    ctx.strokeStyle = 'rgba(180,220,255,0.35)'
    ctx.lineWidth = 1
    for (let i = 1; i <= 2; i += 1)
    {
      const wy = sy + (tile_h * i) / 3
      ctx.beginPath()
      ctx.moveTo(sx + 2, wy)
      ctx.quadraticCurveTo(sx + tile_w / 2, wy - 3, sx + tile_w - 2, wy)
      ctx.stroke()
    }
  }
  else if (tile === Tile.Walk)
  {
    ctx.fillStyle = 'rgba(255,255,255,0.07)'
    const seed = (sx * 73856093) ^ (sy * 19349663)
    for (let i = 0; i < 3; i += 1)
    {
      const dx = ((seed >> (i * 3)) & 7) + 3
      const dy = ((seed >> (i * 3 + 2)) & 7) + 3
      ctx.fillRect(sx + dx, sy + dy, 2, 2)
    }
  }
  else if (tile === Tile.Safe)
  {
    ctx.strokeStyle = 'rgba(140,200,255,0.5)'
    ctx.lineWidth = 2
    ctx.strokeRect(sx + 1, sy + 1, tile_w - 2, tile_h - 2)
  }
  else if (tile === Tile.Npc)
  {
    ctx.fillStyle = 'rgba(255,220,140,0.9)'
    ctx.beginPath()
    ctx.arc(sx + tile_w / 2, sy + tile_h / 2 - 2, tile_w * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(sx + tile_w * 0.35, sy + tile_h * 0.55, tile_w * 0.3, tile_h * 0.25)
  }

  // 描边可按需关闭 省掉每格一次strokeRect
  if (show_grid)
  {
    ctx.strokeStyle = 'rgba(0,0,0,0.1)'
    ctx.lineWidth = 1
    ctx.strokeRect(sx, sy, tile_w, tile_h)
  }
}

/** 角色绘制 */
export function DrawActor(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  tileSize: number,
  label: string,
  color: string,
  attacking: boolean,
  hpRatio: number,
  dead: boolean,
): void
{
  const radius = tileSize * 0.34
  ctx.save()
  ctx.translate(px, py)
  if (attacking) ctx.rotate(0.25)
  ctx.globalAlpha = dead ? 0.45 : 1
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.lineWidth = Math.max(1, tileSize * 0.06)
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'
  ctx.stroke()
  ctx.fillStyle = '#fff'
  ctx.font = `${Math.max(10, tileSize * 0.4)}px sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label.slice(0, 1), 0, 0)
  ctx.restore()

  // 名字
  ctx.fillStyle = dead ? 'rgba(200,200,200,0.7)' : 'rgba(255,255,255,0.92)'
  ctx.font = `${Math.max(9, tileSize * 0.34)}px sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(label, px, py - tileSize * 0.55)

  // 血条, hpRatio < 0 表示不画
  if (hpRatio >= 0)
  {
    const barWidth = tileSize * 1.1
    const barHeight = Math.max(3, tileSize * 0.11)
    const barX = px - barWidth / 2
    const barY = py - tileSize * 0.5
    ctx.fillStyle = 'rgba(0,0,0,0.55)'
    ctx.fillRect(barX, barY, barWidth, barHeight)
    ctx.fillStyle = hpRatio > HP_RATIO_HIGH ? '#54c46a' : hpRatio > HP_RATIO_LOW ? '#e0b040' : '#d05050'
    ctx.fillRect(barX, barY, barWidth * Math.max(0, Math.min(1, hpRatio)), barHeight)
  }
}

/** 伤害飘字绘制 */
export function DrawFloats(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  damage: number,
  progress: number,
): void
{
  ctx.save()
  ctx.globalAlpha = 1 - progress
  ctx.fillStyle = '#ff6b5a'
  ctx.font = 'bold 16px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(`-${damage}`, px, py - DAMAGE_FLOAT_START_PX - progress * DAMAGE_FLOAT_RISE_PX)
  ctx.restore()
}

/** 单帧渲染所需状态 */
export interface SceneFrameState
{
  grid: number[][]
  /** 单格像素大小, 来自地图配置 */
  tileSize: number
  /** 设备像素比, 格子边界按它对齐避免出现发丝缝 */
  dpr: number
  /** 摄像机所在格子中心坐标 */
  cameraX: number
  cameraY: number
  now: number
  delta: number
  hover: Cell | null
  path: Cell[]
  /** 自身世界坐标(格) */
  selfX: number
  selfY: number
  selfObjId: number
  selfLabel: string
  selfAttacking: boolean
  selfHpRatio: number
  remotes: Record<number, RemoteRole>
  floats: DamageFloat[]
  /** 是否绘制格子描边 */
  showGrid: boolean
}

/** 摄像机像素坐标: 角色居中, 靠近地图边界时镜头与边界对齐不再居中 */
export function ResolveCameraPixels(
  camera_x: number,
  camera_y: number,
  tile_size: number,
  map_width: number,
  map_height: number,
  view_width: number,
  view_height: number,
): { x: number; y: number }
{
  const map_pixel_width = map_width * tile_size
  const map_pixel_height = map_height * tile_size
  const half_view_width = view_width / 2
  const half_view_height = view_height / 2

  // 地图比视口还小时整体居中; 否则把镜头夹在 [半视口, 地图尺寸-半视口] 之间
  // 夹住之后角色不再处于视口正中, 地图边缘贴住视口边缘
  const pixel_x = map_pixel_width <= view_width
    ? map_pixel_width / 2
    : Math.min(Math.max(camera_x * tile_size, half_view_width), map_pixel_width - half_view_width)
  const pixel_y = map_pixel_height <= view_height
    ? map_pixel_height / 2
    : Math.min(Math.max(camera_y * tile_size, half_view_height), map_pixel_height - half_view_height)

  return { x: pixel_x, y: pixel_y }
}

/** 绘制一帧场景 */
export function DrawSceneFrame(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  state: SceneFrameState,
): void
{
  const tileSize = state.tileSize
  const mapWidth = state.grid.length > 0 ? state.grid[0].length : 0
  const mapHeight = state.grid.length
  const camera = ResolveCameraPixels(state.cameraX, state.cameraY, tileSize,
    mapWidth, mapHeight, canvasWidth, canvasHeight)
  const camX = camera.x
  const camY = camera.y
  const dpr = state.dpr > 0 ? state.dpr : 1
  // 把 CSS 像素坐标对齐到设备像素: 非整数 DPR 下直接取整会让格子边界落在半像素上
  const toDevice = (value: number) => Math.round(value * dpr)
  // 格子以外的对象(角色/飘字/路径)用 CSS 像素取整, 保持移动平滑
  const offsetX = Math.round(canvasWidth / 2 - camX)
  const offsetY = Math.round(canvasHeight / 2 - camY)
  const startX = Math.max(0, Math.floor((camX - canvasWidth / 2) / tileSize))
  const endX = Math.min(mapWidth - 1, Math.ceil((camX + canvasWidth / 2) / tileSize))
  const startY = Math.max(0, Math.floor((camY - canvasHeight / 2) / tileSize))
  const endY = Math.min(mapHeight - 1, Math.ceil((camY + canvasHeight / 2) / tileSize))

  // 先铺满底色再画格子, 地图边界外与格子间隙都不会露出页面背景
  ctx.fillStyle = MAP_VOID_COLOR
  ctx.fillRect(0, 0, canvasWidth, canvasHeight)

  for (let y = startY; y <= endY; y += 1)
  {
    // 行的上下边界各自对齐设备像素, 相邻行共用同一条边界就不会漏缝
    const deviceY = toDevice(y * tileSize + offsetY)
    const deviceY2 = toDevice((y + 1) * tileSize + offsetY)
    const sy = deviceY / dpr
    const tileHeight = (deviceY2 - deviceY) / dpr
    for (let x = startX; x <= endX; x += 1)
    {
      const deviceX = toDevice(x * tileSize + offsetX)
      const deviceX2 = toDevice((x + 1) * tileSize + offsetX)
      const sx = deviceX / dpr
      const tileWidth = (deviceX2 - deviceX) / dpr
      DrawTile(ctx, state.grid[y][x], sx, sy, tileWidth, tileHeight, state.showGrid)
    }
  }

  // 悬停高亮
  if (state.hover)
  {
    const sx = state.hover.x * tileSize + offsetX
    const sy = state.hover.y * tileSize + offsetY
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 2
    ctx.strokeRect(sx + 1, sy + 1, tileSize - 2, tileSize - 2)
  }

  // 路径预览
  if (state.path.length > 0)
  {
    ctx.strokeStyle = 'rgba(255,235,120,0.65)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(state.selfX * tileSize + offsetX, state.selfY * tileSize + offsetY)
    for (const step of state.path)
    {
      ctx.lineTo((step.x + 0.5) * tileSize + offsetX, (step.y + 0.5) * tileSize + offsetY)
    }
    ctx.stroke()
  }

  // 其他玩家: 先向服务端位置插值, 再绘制
  for (const role of Object.values(state.remotes))
  {
    const lerpDx = role.tx - role.rx
    const lerpDy = role.ty - role.ry
    const lerpDist = Math.hypot(lerpDx, lerpDy)
    if (lerpDist > REMOTE_LERP_SNAP_DISTANCE)
    {
      // 距离大时加速收敛, 丢包补帧后不会出现慢慢爬的情况
      const baseLerpSpeed = MOVE_TILES_PER_SEC * tileSize
      const lerpSpeed = Math.max(baseLerpSpeed, lerpDist * REMOTE_LERP_CATCHUP_FACTOR)
      const lerpStep = Math.min(lerpDist, lerpSpeed * state.delta)
      role.rx += (lerpDx / lerpDist) * lerpStep
      role.ry += (lerpDy / lerpDist) * lerpStep
    }
    else
    {
      role.rx = role.tx
      role.ry = role.ty
    }

    const px = role.rx + offsetX
    const py = role.ry + offsetY
    if (px < -tileSize || py < -tileSize || px > canvasWidth + tileSize || py > canvasHeight + tileSize)
    {
      continue
    }

    const label = role.name
    // maxHp 没同步到时传负值表示不画血条, 不用满血假装
    const hpRatio = role.maxHp > 0 ? role.hp / role.maxHp : HP_RATIO_NONE
    DrawActor(ctx, px, py, tileSize, label, '#c96a5a', false, hpRatio, role.dead)
  }

  // 伤害飘字: 过滤过期项后原地更新, 保持数组引用
  const alive = state.floats.filter((item) => state.now - item.born < DAMAGE_FLOAT_MS)
  state.floats.length = 0
  state.floats.push(...alive)
  for (const item of state.floats)
  {
    let worldX = 0
    let worldY = 0
    if (item.objId === state.selfObjId)
    {
      worldX = state.selfX * tileSize
      worldY = state.selfY * tileSize
    }
    else
    {
      const role = state.remotes[item.objId]
      if (!role) continue
      worldX = role.rx
      worldY = role.ry
    }
    const px = worldX + offsetX
    const py = worldY + offsetY
    DrawFloats(ctx, px, py, item.damage, (state.now - item.born) / DAMAGE_FLOAT_MS)
  }

  // 自己
  DrawActor(
    ctx,
    state.selfX * tileSize + offsetX,
    state.selfY * tileSize + offsetY,
    tileSize,
    state.selfLabel,
    state.selfAttacking ? ACTOR_COLOR_SELF_ATTACK : ACTOR_COLOR_SELF,
    state.selfAttacking,
    state.selfHpRatio,
    // hpRatio 为负表示服务端还没下发血量, 这种情况不算死亡
    state.selfHpRatio === 0,
  )
}
