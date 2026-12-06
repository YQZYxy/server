// ====================================================================
//  MMO 小地图绘制
//  整张地图缩略图 + 自身/其他玩家标记, 与主画布共用格子配色
// ====================================================================

import { TILE_COLORS } from '@/types/mmo'
import type { RemoteRole } from '@/types/mmo'

/** 缩略图底色 */
const MINIMAP_BG = '#0b0c11'
/** 自身标记颜色 */
const MINIMAP_SELF_COLOR = '#ffd75e'
/** 自身标记描边, 让黄点在任何底色上都看得清 */
const MINIMAP_SELF_STROKE = '#1b1c24'
/** 其他玩家标记颜色 */
const MINIMAP_REMOTE_COLOR = '#e2685a'
/** 标记半径占格子边长的比例 */
const MINIMAP_DOT_RADIUS_RATIO = 0.45
/** 标记最小半径(像素), 缩略图很小时也要能看见 */
const MINIMAP_DOT_MIN_RADIUS = 2
/** 视野矩形边框颜色 */
const MINIMAP_VIEW_COLOR = 'rgba(255,255,255,0.6)'
/** 格子绘制多加的尺寸, 避免相邻格子之间漏缝 */
const MINIMAP_CELL_BLEED = 0.5

export interface MinimapState
{
  grid: number[][]
  /** 自身世界坐标(格, 可为小数) */
  selfX: number
  selfY: number
  remotes: Record<number, RemoteRole>
  /** 单格像素, 其他玩家的插值坐标按它换算成格子 */
  tileSize: number
  /** 主视口宽度(像素), 传入后绘制"当前镜头覆盖范围" */
  viewWidth?: number
  /** 主视口高度(像素) */
  viewHeight?: number
}

/** 绘制小地图, 调用方保证 canvas 像素尺寸与 width/height 一致 */
export function DrawMinimap(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: MinimapState,
): void
{
  ctx.fillStyle = MINIMAP_BG
  ctx.fillRect(0, 0, width, height)

  const mapHeight = state.grid.length
  const mapWidth = mapHeight > 0 ? state.grid[0].length : 0
  if (mapWidth <= 0 || mapHeight <= 0 || width <= 0 || height <= 0)
  {
    return
  }

  // 等比缩放取较小的格子边长, 比例不一致时居中留边
  const cell = Math.min(width / mapWidth, height / mapHeight)
  const originX = (width - cell * mapWidth) / 2
  const originY = (height - cell * mapHeight) / 2

  for (let y = 0; y < mapHeight; y += 1)
  {
    for (let x = 0; x < mapWidth; x += 1)
    {
      const color = TILE_COLORS[state.grid[y][x]]
      if (!color)
      {
        continue
      }
      ctx.fillStyle = color
      ctx.fillRect(originX + x * cell, originY + y * cell,
        cell + MINIMAP_CELL_BLEED, cell + MINIMAP_CELL_BLEED)
    }
  }

  // 当前镜头覆盖范围: 让玩家一眼看出主画布看的是哪一片
  if (state.viewWidth && state.viewHeight && state.tileSize > 0)
  {
    const viewSpanX = (state.viewWidth / state.tileSize) * cell
    const viewSpanY = (state.viewHeight / state.tileSize) * cell
    const minX = originX
    const minY = originY
    const maxX = originX + cell * mapWidth - viewSpanX
    const maxY = originY + cell * mapHeight - viewSpanY
    const viewX = Math.max(minX, Math.min(originX + state.selfX * cell - viewSpanX / 2, maxX))
    const viewY = Math.max(minY, Math.min(originY + state.selfY * cell - viewSpanY / 2, maxY))
    ctx.strokeStyle = MINIMAP_VIEW_COLOR
    ctx.lineWidth = 1
    ctx.strokeRect(viewX + 0.5, viewY + 0.5, Math.max(0, viewSpanX - 1), Math.max(0, viewSpanY - 1))
  }

  const dotRadius = Math.max(MINIMAP_DOT_MIN_RADIUS, cell * MINIMAP_DOT_RADIUS_RATIO)
  for (const role of Object.values(state.remotes))
  {
    if (role.dead || state.tileSize <= 0)
    {
      continue
    }
    ctx.beginPath()
    ctx.arc(originX + (role.rx / state.tileSize) * cell,
      originY + (role.ry / state.tileSize) * cell,
      dotRadius * 0.75, 0, Math.PI * 2)
    ctx.fillStyle = MINIMAP_REMOTE_COLOR
    ctx.fill()
  }

  // 自身放在最后绘制, 保证不被其他玩家盖住
  ctx.beginPath()
  ctx.arc(originX + state.selfX * cell, originY + state.selfY * cell,
    dotRadius, 0, Math.PI * 2)
  ctx.fillStyle = MINIMAP_SELF_COLOR
  ctx.fill()
  ctx.lineWidth = 1.5
  ctx.strokeStyle = MINIMAP_SELF_STROKE
  ctx.stroke()
}
