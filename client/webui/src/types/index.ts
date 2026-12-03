// ============================================================
//  类型索引 - 统一导出所有类型
// ============================================================

// 协议
export * from './protobuf'

// 背包
export {
  ItemType,
  ITEM_TYPES,
  ITEM_TYPE_TABS,  getItemConfig,
  getItemGlobalConfig,
} from './knapsack'
export type { ItemConfig, ItemGlobalConfig } from './knapsack'

// 属性
export { Attr, ATTR_NAMES_FALLBACK, getAttrConfig } from './attr'
export type { AttrConfig } from './attr'


// 英雄/阵容
export {
  Job,
  JOB_ICONS,
  MAX_LINEUP_SLOTS,
  MAX_LINEUP_SLOT_COUNT,
  getHeroConfig,
  getHeroLevelConfig,
} from './hero'
export type { HeroConfig, HeroLevelConfig } from './hero'


// 敌人
export {
  ENEMY_ICONS,
  getMonsterConfig,
} from './enemy'
export type { MonsterConfig } from './enemy'

// 任务
export {
  TaskStatus,
  TASK_STATUS,
  getTaskConfig,
  getTaskGlobalConfig,
  getTaskObjConfig,
} from './task'
export type { TaskConfig, TaskGlobalConfig, TaskObjConfig } from './task'

// 战斗
export {
  BattleType,
  ANIMATION_SPEED,
  BATTLE_TYPE_CONFIGS,
  getBattleTypeConfig,
  BATTLE_MODES,
  buildBattleModes,
  BattleResult,
  RESULT_LABELS,  getBattlestageConfig,
  getBattlemonstergroupConfig,
} from './battle'
export type {
  BattleModeType,
  BattleLevel,
  BattleModeConfig,
  BattleTypeConfig,
  BattlestageConfig,
  BattlemonstergroupConfig,
  MonsterGroupEntry,
} from './battle'

// 排行榜
export { RANK_PAGE_SIZE, RankType } from './rank'

// 竞技场
export { ARENA_MAX_DAILY_CHALLENGE, ARENA_MAX_DAILY_REFRESH } from './arena'

// 能力
export { getAbilityConfig } from './ability'
export type { AbilityConfig } from './ability'

// 效果
export { getEffectConfig } from './effect'
export type { EffectConfig } from './effect'

// 大厅面板
export type { PanelSlot, HallMenuCard } from './hall'

// 场景进入
export type { SceneEnterRequest, SceneGatewayInfo } from './scene'

// MMO 场景结构与常量
export {
  Tile,
  SCENE_ID_LOCAL,
  SCENE_ID_REMOTE,
  SCENE_GATEWAY_KIND,
  SCENE_MAP_SIZE_LOCAL,
  SCENE_MAP_SIZE_REMOTE,
  TILE_SIZE,
  VIEW_WIDTH,
  VIEW_HEIGHT,
  MOVE_TILES_PER_SEC,
  MOVE_REPORT_INTERVAL_MS,
  REMOTE_LERP_SPEED,
  REMOTE_LERP_SNAP_DISTANCE,
  REMOTE_LERP_CATCHUP_FACTOR,
  DAMAGE_FLOAT_MS,
  ATTACK_ANIMATION_MS,
  MAX_FRAME_DELTA_SEC,
  POSITION_REPORT_EPSILON,
  DEFAULT_MAX_HP,
  DEFAULT_LEVEL,
  SCENE_ENTER_MAX_RETRY,
  SCENE_ENTER_RETRY_DELAY_MS,
  TILE_COLORS,
  ACTOR_COLOR_SELF,
  ACTOR_COLOR_SELF_ATTACK,
  ACTOR_COLOR_REMOTE,
} from './mmo'
export type { Cell, RemoteRole, DamageFloat } from './mmo'

// 战报
export {
  EventType,
  SCHEMA_FIELDS,
  EVENT_NAMES,
} from './battle-replay'
export type {
  EventTypeValue,
  BattleEvent,
  BattleHeroState,
  AnimationFrame,
  NameMap,
} from './battle-replay'

// 聊天
export {
  ChatChannelType,
  CHAT_CHANNELS,
} from './chat'
export type {
  ChatChannelDef,
} from './chat'

// Agent
export type {
  AgentConfig,
  SessionInfo,
  AgentMessage,
  SkillInfo,
  ToolInfo,
  SSEData,
  SSEHandlers,
  ToolCallRecord,
  ReasoningContent,
  AssistantBlock,
  AssistantMsgState,
  MessageData,
} from './agent'

