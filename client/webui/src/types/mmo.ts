// ====================================================================
//  MMO 场景结构与常量
//  格子地图 / 摄像机 / 移动同步相关定义集中在此, 逻辑文件只引用
// ====================================================================

import { loadConfig } from '@/services/config'
import { PE_MAP_TILE_TYPE, PE_SCENE_TYPE } from './protobuf'

/** 格子类型, 与服务端 PE_MAP_TILE_TYPE 共用一份定义 */
export const Tile = {
  Block: PE_MAP_TILE_TYPE.MAP_TILE_BLOCK,
  Walk: PE_MAP_TILE_TYPE.MAP_TILE_WALK,
  Safe: PE_MAP_TILE_TYPE.MAP_TILE_SAFE,
  Npc: PE_MAP_TILE_TYPE.MAP_TILE_NPC,
  Water: PE_MAP_TILE_TYPE.MAP_TILE_WATER,
} as const
export type Tile = typeof Tile[keyof typeof Tile]

/** 场景承载类型, 与服务端 PE_SCENE_TYPE 共用一份定义 */
export const SceneType = {
  Local: PE_SCENE_TYPE.SCENE_TYPE_LOCAL,
  Cross: PE_SCENE_TYPE.SCENE_TYPE_CROSS,
} as const
export type SceneType = typeof SceneType[keyof typeof SceneType]

/** 格子坐标 */
export interface Cell
{
  x: number
  y: number
}

/** 服务端同步过来的其他玩家 */
export interface RemoteRole
{
  objId: number
  ownerUid: number
  /** 服务端下发的角色名 */
  name: string
  level: number
  hp: number
  maxHp: number
  dead: boolean
  /** 服务端下发的目标位置(世界坐标) */
  tx: number
  ty: number
  /** 客户端插值后的渲染位置(世界坐标) */
  rx: number
  ry: number
}

/** 伤害飘字 */
export interface DamageFloat
{
  objId: number
  damage: number
  born: number
}

/** 进入场景协议无响应时的最大补发次数 */
export const SCENE_ENTER_MAX_RETRY = 3
/** 进入场景补发间隔(ms) */
export const SCENE_ENTER_RETRY_DELAY_MS = 3000
/** 进场总超时(ms), 超时仍未拿到服务端落点视为失败, 不展示场景 */
export const SCENE_ENTER_TIMEOUT_MS = 12000

/** 移动速度(格/秒) */
export const MOVE_TILES_PER_SEC = 5
/** 移动上报间隔(ms), 20Hz 足够跟手 */
export const MOVE_REPORT_INTERVAL_MS = 50
/** 远端位置差小于该值时直接吸附 */
export const REMOTE_LERP_SNAP_DISTANCE = 0.5
/** 远端位置差较大时的收敛加速系数 */
export const REMOTE_LERP_CATCHUP_FACTOR = 6

/** 伤害飘字存活时长(ms) */
export const DAMAGE_FLOAT_MS = 900
/** 攻击动作表现时长(ms) */
export const ATTACK_ANIMATION_MS = 180

/** 帧间隔上限(秒), 防止切后台回来一次跳太远 */
export const MAX_FRAME_DELTA_SEC = 0.1
/** 位置变化判定阈值 */
export const POSITION_REPORT_EPSILON = 0.001

/** 血量比例未下发时的哨兵值, 渲染层据此不画血条 */
export const HP_RATIO_NONE = -1

/** 格子描边默认开关 */
export const DEFAULT_SHOW_GRID = false

/** 格子颜色 */
export const TILE_COLORS: Record<number, string> = {
  [Tile.Block]: '#2b2b35',
  [Tile.Walk]: '#3f7d3a',
  [Tile.Safe]: '#3d6fa8',
  [Tile.Npc]: '#8a6d3b',
  [Tile.Water]: '#2f5f8f',
}

/** 角色渲染颜色 */
export const ACTOR_COLOR_SELF = '#f0c060'
export const ACTOR_COLOR_SELF_ATTACK = '#ff9a5a'
export const ACTOR_COLOR_REMOTE = '#c96a5a'


/** 单张场景配置, 与服务端 mapconfig.json 一致 */
export interface MapConfigItem
{
  /** 场景id, 与 map_id 相同 */
  map_id: number
  /** 场景名字 */
  name: string
  /** 场景承载类型, 取值见 SceneType */
  scene_type: SceneType
  /** 单格像素大小 */
  tile_size: number
  /** 每行一个字符串, 每个字符一个格子 */
  rows: string[]
}

/** 场景配置表 */
export interface MapConfig
{
  /** 默认场景id */
  default_scene_id: number
  maps: MapConfigItem[]
}

/** 读取整张场景配置表 */
export async function LoadMapConfigTable(): Promise<MapConfig>
{
  const config = await loadConfig<MapConfig>('mapconfig')
  if (!config.maps || config.maps.length === 0)
  {
    throw new Error('场景配置为空')
  }
  return config
}

/** 按场景id读取场景配置, 配置缺失视为错误 */
export async function LoadMapConfig(scene_id: number): Promise<MapConfigItem>
{
  const config = await LoadMapConfigTable()
  const map = config.maps.find((item) => item.map_id === scene_id)
  if (!map)
  {
    throw new Error(`场景配置不存在: ${scene_id}`)
  }
  return map
}
