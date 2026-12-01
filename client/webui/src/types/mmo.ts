// ====================================================================
//  MMO 场景结构与常量
//  格子地图 / 摄像机 / 移动同步相关定义集中在此, 逻辑文件只引用
// ====================================================================

/** 格子类型: 0障碍 1可走 2安全区 3NPC 4水 */
export enum Tile
{
  Block = 0,
  Walk = 1,
  Safe = 2,
  Npc = 3,
  Water = 4,
}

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

/** 本服小地图场景id */
export const SCENE_ID_LOCAL = 2
/** 场景网关大地图场景id */
export const SCENE_ID_REMOTE = 1

/** 申请进入场景网关时的路由标记 */
export const SCENE_GATEWAY_KIND = 1

/** 进入场景协议无响应时的最大补发次数 */
export const SCENE_ENTER_MAX_RETRY = 3
/** 进入场景补发间隔(ms) */
export const SCENE_ENTER_RETRY_DELAY_MS = 3000

/** 本服场景地图尺寸(格) */
export const SCENE_MAP_SIZE_LOCAL = 30
/** 场景网关地图尺寸(格) */
export const SCENE_MAP_SIZE_REMOTE = 100

/** 单个格子像素 */
export const TILE_SIZE = 32
/** 视口宽度(像素), 摄像机跟随玩家 */
export const VIEW_WIDTH = 900
/** 视口高度(像素), 摄像机跟随玩家 */
export const VIEW_HEIGHT = 600

/** 移动速度(格/秒) */
export const MOVE_TILES_PER_SEC = 5
/** 移动上报间隔(ms), 20Hz 足够跟手 */
export const MOVE_REPORT_INTERVAL_MS = 50
/** 远端玩家位置收敛速度(单位/秒), 与服务端推进速度一致 */
export const REMOTE_LERP_SPEED = MOVE_TILES_PER_SEC * TILE_SIZE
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

/** 默认血量 */
export const DEFAULT_MAX_HP = 1000
/** 默认等级 */
export const DEFAULT_LEVEL = 1

/** 地图程序化生成哈希参数 */
export const GRID_HASH_X = 73856093
export const GRID_HASH_Y = 19349663
export const GRID_HASH_MOD = 100
/** 地图地块分布阈值 */
export const GRID_WATER_THRESHOLD = 8
export const GRID_BLOCK_THRESHOLD = 14
export const GRID_SAFE_THRESHOLD = 20
export const GRID_NPC_THRESHOLD = 21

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
