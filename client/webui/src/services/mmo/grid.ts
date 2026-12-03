// ====================================================================
//  MMO 格子地图解析与寻路
// ====================================================================

import type { Cell, MapConfigItem } from '@/types/mmo'
import { Tile } from '@/types/mmo'

/** 是否不可通行 */
export function IsBlocked(tile: number): boolean
{
  return tile === Tile.Block || tile === Tile.Water
}

/** 从地图配置的行数据构建格子表, 非法字符一致按可走处理 */
export function BuildGrid(map: MapConfigItem): number[][]
{
  const width = map.rows.length > 0 ? map.rows[0].length : 0
  return map.rows.map((row) =>
  {
    if (row.length !== width)
    {
      throw new Error(`地图 ${map.map_id} 行宽不一致`)
    }
    return Array.from(row, (ch) =>
    {
      const tile = ch.charCodeAt(0) - '0'.charCodeAt(0)
      return tile >= Tile.Block && tile <= Tile.Water ? tile : Tile.Walk
    })
  })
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
  if (grid.length === 0 || from.x === to.x && from.y === to.y) return []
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
