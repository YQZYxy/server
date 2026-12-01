// ====================================================================
//  英雄/技能配置查询
// ====================================================================

import { getAbilityConfig, getHeroConfig } from '@/types'
import { Job, JOB_ICONS } from '@/types'

/** 获取英雄配置, 缺失即抛错 */
export function GetHeroConfig(heroId: number)
{
  const configs = getHeroConfig()!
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
  const configs = getAbilityConfig()!
  const ability = configs.find(c => c.ability_id === abilityId)
  if (!ability)
  {
    throw new Error(`技能配置缺失: ${abilityId}`)
  }
  return ability.name!
}
