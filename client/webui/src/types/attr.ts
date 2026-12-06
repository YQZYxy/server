// ============================================================
//  属性枚举
//  属性id 从 0 连续编号, 与 share/proto/battledata.proto 的 PE_Attr 保持一致
//  是否百分比由属性配置的 is_per 标记, 这里不分区
// ============================================================

import { getCachedConfig } from '@/services/config/configmanager'

// 属性配置 (attrconfig.json)
export interface AttrConfig {
  attr_id: number
  name: string
  base: number
  is_per: number
}

/** 获取属性配置(同步) */
export function getAttrConfig(): AttrConfig[] | undefined {
  return getCachedConfig<AttrConfig[]>('attrconfig')
}

/** 属性名按服务端配置取, 读不到直接报错 */
export function GetAttrName(attr_id: number): string {
  const configs = getAttrConfig()
  if (!configs) {
    throw new Error('属性配置未加载')
  }
  const cfg = configs.find(c => c.attr_id === attr_id)
  if (!cfg) {
    throw new Error(`属性配置缺失: ${attr_id}`)
  }
  return cfg.name
}

export enum Attr {
  HEALTH = 0,
  MAX_HEALTH = 1,
  MANA = 2,
  MAX_MANA = 3,

  STRENGTH = 4,
  AGILITY = 5,
  INTELLIGENCE = 6,
  VITALITY = 7,
  LUCK = 8,
  ARMOR = 9,

  CRIT_CHANCE = 10,
  CRIT_DAMAGE = 11,
  ATTACK_SPEED = 12,
  DODGE_CHANCE = 13,
  BLOCK_CHANCE = 14,
  DAMAGE_MULTIPLIER = 15,
}

/** 属性总数 */
export const ATTR_MAX = 16
