// ====================================================================
//  MMO 格子地图生成与寻路
// ====================================================================

import type { Cell } from '@/types/mmo'
import {
  GRID_BLOCK_THRESHOLD,
  GRID_HASH_MOD,
  GRID_HASH_X,
  GRID_HASH_Y,
  GRID_NPC_THRESHOLD,
  GRID_SAFE_THRESHOLD,
  GRID_WATER_THRESHOLD,
  Tile,
} from '@/types/mmo'

/** 是否不可通行 */
export function IsBlocked(tile: number): boolean
{
  return tile === Tile.Block || tile === Tile.Water
}

/** 程序化生成地图, 与服务端 mapconfig 的生成规则一致 */
export function BuildGrid(width: number, height: number): number[][]
{
  const grid: number[][] = []
  for (let y = 0; y < height; y += 1)
  {
    const row: number[] = []
    for (let x = 0; x < width; x += 1)
    {
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1)
      {
        row.push(Tile.Block)
        continue
      }
      const v = Math.abs(((x * GRID_HASH_X) ^ (y * GRID_HASH_Y)) % GRID_HASH_MOD)
      if (v < GRID_WATER_THRESHOLD) row.push(Tile.Water)
      else if (v < GRID_BLOCK_THRESHOLD) row.push(Tile.Block)
      else if (v < GRID_SAFE_THRESHOLD) row.push(Tile.Safe)
      else if (v < GRID_NPC_THRESHOLD) row.push(Tile.Npc)
      else row.push(Tile.Walk)
    }
    grid.push(row)
  }
  return grid
}

/** 四方向邻居偏移 */
const NEIGHBOR_DIRS: ReadonlyArray<readonly [number, number]> = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
]

/** BFS 寻路, 返回不含起点的路径 */
export function FindPath(grid: number[][], from: Cell, to: Cell): Cell[]
{
  if (from.x === to.x && from.y === to.y) return []
  const height = grid.length
  const width = grid[0].length
  if (to.x < 0 || to.y < 0 || to.x >= width || to.y >= height) return []
  if (IsBlocked(grid[to.y][to.x])) return []

  const startKey = from.y * width + from.x
  const endKey = to.y * width + to.x
  const visited = new Set<number>([startKey])
  const prev = new Map<number, number>()
  const queue: number[] = [startKey]

  while (queue.length > 0)
  {
    const current = queue.shift() as number
    if (current === endKey) break
    const cx = current % width
    const cy = Math.floor(current / width)
    for (const [dx, dy] of NEIGHBOR_DIRS)
    {
      const nx = cx + dx
      const ny = cy + dy
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue
      if (IsBlocked(grid[ny][nx])) continue
      const nextKey = ny * width + nx
      if (visited.has(nextKey)) continue
      visited.add(nextKey)
      prev.set(nextKey, current)
      queue.push(nextKey)
    }
  }

  if (!prev.has(endKey)) return []
  const path: Cell[] = []
  let cursor = endKey
  while (cursor !== startKey)
  {
    path.push({ x: cursor % width, y: Math.floor(cursor / width) })
    const parent = prev.get(cursor)
    if (parent === undefined) return []
    cursor = parent
  }
  return path.reverse()
}
