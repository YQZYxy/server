// ============================================================
//  敌人/怪物类型
// ============================================================

import { getCachedConfig } from '@/services/config/configmanager'

// 怪物配置 (monsterconfig.json)
export interface MonsterConfig {
  monster_id: number
  name: string
  level: number
  monster_type: number
  base_attr: [number, number][]
  attr_growth: [number, number][]
  abilities: number[]
  ability_weights: Record<number, number>
  ai_behavior: Record<string, number>
  loot_table: any[]
  phase_triggers: any[]
}

/** 获取怪物配置(同步,需已缓存) */
export function getMonsterConfig(): MonsterConfig[] | undefined {
  return getCachedConfig<MonsterConfig[]>('monsterconfig')
}

/**
 * 敌人图标映射(monster_id → icon)
 */
export const ENEMY_ICONS: Record<number, string> = {
  1001: '👹',
  1002: '🐉',
  1003: '👾',
  1004: '🦴',
  1005: '🕷️',
  1006: '👻',
}
