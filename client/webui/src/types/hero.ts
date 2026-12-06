// ============================================================
//  英雄/阵容类型
// ============================================================

import { getCachedConfig } from '@/services/config/configmanager'
import { getAbilityConfig } from '@/types'

// 角色配置 (heroconfig.json)
export interface HeroConfig {
  hero_id: number
  name: string
  description: string
  job: number
  max_level: number
  base_exp: number
  exp_multiplier: number
  starting_abilities: number[]
  equip_types: number[]
  /** [attr_id, value][] */
  base_attr: [number, number][]
  /** [attr_id, value][] */
  attr_growth: [number, number][]
}

// 角色等级配置 (herolevelconfig.json)
export interface HeroLevelConfig {
  level: number
  level_rewards: any[]
  [key: string]: any
}

//  职业
export enum Job {
  NONE = 0,
  WARRIOR = 1,
  MAGE = 2,
  ROGUE = 3,
  PRIEST = 4,
}

/** 职业图标映射 */
export const JOB_ICONS: Partial<Record<Job, string>> = {
  [Job.NONE]: '🧙',
  [Job.WARRIOR]: '🗡️',
  [Job.MAGE]: '🔮',
  [Job.ROGUE]: '🔪',
  [Job.PRIEST]: '✨',
}

/** 阵容最大槽位数(单个阵容英雄数上限) */
export const MAX_LINEUP_SLOTS = 5

/** 每个战斗类型的最大阵容数量*/
export const MAX_LINEUP_SLOT_COUNT = 3

/** 获取角色配置(同步,需已缓存) */
export function getHeroConfig(): HeroConfig[] | undefined {
  return getCachedConfig<HeroConfig[]>('heroconfig')
}

/** 获取角色等级配置(同步) */
export function getHeroLevelConfig(): HeroLevelConfig[] | undefined {
  return getCachedConfig<HeroLevelConfig[]>('herolevelconfig')
}


/** 获取英雄配置, 缺失即抛错 */
export function GetHeroConfig(heroId: number)
{
  const configs = getHeroConfig()
  if (!configs)
  {
    throw new Error('英雄配置未加载')
  }
  const hero = configs.find(c => c.hero_id === heroId)
  if (!hero)
  {
    throw new Error(`英雄配置缺失: ${heroId}`)
  }
  return hero
}

/** 获取英雄图标 */
export function GetHeroIcon(heroId: number): string
{
  const hero = GetHeroConfig(heroId)
  const icon = JOB_ICONS[hero.job! as Job]
  if (!icon)
  {
    throw new Error(`职业图标配置缺失: ${hero.job}`)
  }
  return icon
}

/** 获取英雄名 */
export function GetHeroName(heroId: number): string
{
  return GetHeroConfig(heroId).name!
}

/** 获取技能名 */
export function GetAbilityName(abilityId: number): string
{
  const configs = getAbilityConfig()
  if (!configs)
  {
    throw new Error('能力配置未加载')
  }
  const ability = configs.find(c => c.ability_id === abilityId)
  if (!ability)
  {
    throw new Error(`技能配置缺失: ${abilityId}`)
  }
  return ability.name!
}
