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
  REMOTE_LERP_CATCHUP_FACTOR,
  REMOTE_LERP_SNAP_DISTANCE,
  REMOTE_LERP_SPEED,
  TILE_SIZE,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from '@/types/mmo'

/** 血条颜色阈值 */
const HP_RATIO_HIGH = 0.5
const HP_RATIO_LOW = 0.25
/** 伤害飘字上浮距离(px) */
const DAMAGE_FLOAT_RISE_PX = 26
/** 伤害飘字初始高度(px) */
const DAMAGE_FLOAT_START_PX = 18

/** 格子绘制, 不同类型不同纹理 */
export function DrawTile(
  ctx: CanvasRenderingContext2D,
  tile: number,
  sx: number,
  sy: number,
  size: number,
): void
{
  const tileColor = TILE_COLORS[tile]
  if (!tileColor)
  {
    throw new Error(`未知格子类型: ${tile}`)
  }
  ctx.fillStyle = tileColor
  ctx.fillRect(sx, sy, size, size)

  if (tile === Tile.Block)
  {
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(sx, sy + size / 2)
    ctx.lineTo(sx + size, sy + size / 2)
    ctx.moveTo(sx + size / 2, sy)
    ctx.lineTo(sx + size / 2, sy + size / 2)
    ctx.moveTo(sx + size / 4, sy + size / 2)
    ctx.lineTo(sx + size / 4, sy + size)
    ctx.stroke()
  }
  else if (tile === Tile.Water)
  {
    ctx.strokeStyle = 'rgba(180,220,255,0.35)'
    ctx.lineWidth = 1
    for (let i = 1; i <= 2; i += 1)
    {
      const wy = sy + (size * i) / 3
      ctx.beginPath()
      ctx.moveTo(sx + 2, wy)
      ctx.quadraticCurveTo(sx + size / 2, wy - 3, sx + size - 2, wy)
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
    ctx.strokeRect(sx + 1, sy + 1, size - 2, size - 2)
  }
  else if (tile === Tile.Npc)
  {
    ctx.fillStyle = 'rgba(255,220,140,0.9)'
    ctx.beginPath()
    ctx.arc(sx + size / 2, sy + size / 2 - 2, size * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(sx + size * 0.35, sy + size * 0.55, size * 0.3, size * 0.25)
  }

  ctx.strokeStyle = 'rgba(0,0,0,0.1)'
  ctx.lineWidth = 1
  ctx.strokeRect(sx, sy, size, size)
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
  mapSize: number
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
}

/** 绘制一帧场景 */
export function DrawSceneFrame(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  state: SceneFrameState,
): void
{
  const camX = state.cameraX * TILE_SIZE
  const camY = state.cameraY * TILE_SIZE
  const startX = Math.max(0, Math.floor((camX - VIEW_WIDTH / 2) / TILE_SIZE))
  const endX = Math.min(state.mapSize - 1, Math.ceil((camX + VIEW_WIDTH / 2) / TILE_SIZE))
  const startY = Math.max(0, Math.floor((camY - VIEW_HEIGHT / 2) / TILE_SIZE))
  const endY = Math.min(state.mapSize - 1, Math.ceil((camY + VIEW_HEIGHT / 2) / TILE_SIZE))

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)

  for (let y = startY; y <= endY; y += 1)
  {
    for (let x = startX; x <= endX; x += 1)
    {
      const sx = x * TILE_SIZE - camX + VIEW_WIDTH / 2
      const sy = y * TILE_SIZE - camY + VIEW_HEIGHT / 2
      DrawTile(ctx, state.grid[y][x], sx, sy, TILE_SIZE)
    }
  }

  // 悬停高亮
  if (state.hover)
  {
    const sx = state.hover.x * TILE_SIZE - camX + VIEW_WIDTH / 2
    const sy = state.hover.y * TILE_SIZE - camY + VIEW_HEIGHT / 2
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 2
    ctx.strokeRect(sx + 1, sy + 1, TILE_SIZE - 2, TILE_SIZE - 2)
  }

  // 路径预览
  if (state.path.length > 0)
  {
    ctx.strokeStyle = 'rgba(255,235,120,0.65)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(state.selfX * TILE_SIZE - camX + VIEW_WIDTH / 2,
      state.selfY * TILE_SIZE - camY + VIEW_HEIGHT / 2)
    for (const step of state.path)
    {
      ctx.lineTo((step.x + 0.5) * TILE_SIZE - camX + VIEW_WIDTH / 2,
        (step.y + 0.5) * TILE_SIZE - camY + VIEW_HEIGHT / 2)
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
      const lerpSpeed = Math.max(REMOTE_LERP_SPEED, lerpDist * REMOTE_LERP_CATCHUP_FACTOR)
      const lerpStep = Math.min(lerpDist, lerpSpeed * state.delta)
      role.rx += (lerpDx / lerpDist) * lerpStep
      role.ry += (lerpDy / lerpDist) * lerpStep
    }
    else
    {
      role.rx = role.tx
      role.ry = role.ty
    }

    const px = role.rx - camX + VIEW_WIDTH / 2
    const py = role.ry - camY + VIEW_HEIGHT / 2
    if (px < -TILE_SIZE || py < -TILE_SIZE || px > VIEW_WIDTH + TILE_SIZE || py > VIEW_HEIGHT + TILE_SIZE)
    {
      continue
    }

    const label = role.name
    const hpRatio = role.maxHp > 0 ? role.hp / role.maxHp : 1
    DrawActor(ctx, px, py, TILE_SIZE, label, '#c96a5a', false, hpRatio, role.dead)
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
      worldX = state.selfX * TILE_SIZE
      worldY = state.selfY * TILE_SIZE
    }
    else
    {
      const role = state.remotes[item.objId]
      if (!role) continue
      worldX = role.rx
      worldY = role.ry
    }
    const px = worldX - camX + VIEW_WIDTH / 2
    const py = worldY - camY + VIEW_HEIGHT / 2
    DrawFloats(ctx, px, py, item.damage, (state.now - item.born) / DAMAGE_FLOAT_MS)
  }

  // 自己
  DrawActor(
    ctx,
    state.selfX * TILE_SIZE - camX + VIEW_WIDTH / 2,
    state.selfY * TILE_SIZE - camY + VIEW_HEIGHT / 2,
    TILE_SIZE,
    state.selfLabel,
    state.selfAttacking ? ACTOR_COLOR_SELF_ATTACK : ACTOR_COLOR_SELF,
    state.selfAttacking,
    state.selfHpRatio,
    state.selfHpRatio <= 0,
  )
}
