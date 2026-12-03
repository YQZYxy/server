// ============================================================
//  能力类型
// ============================================================

import { getCachedConfig } from '@/services/config/configmanager'

// 能力配置 (abilityconfig.json)
export interface AbilityConfig {
  ability_id: number
  name: string
  description: string
  ability_type: number
  level: number
  activation_policy: number
  net_execution_policy: number
  cooldown_duration: number
  cooldown_tags: string[]
  cost_attrs: [number, number][]
  targeting_type: number
  range: number
  can_crit: boolean
  base_value: number
  /** [attr_id, coefficient][] */
  attr_adds: [number, number][]
  effect_ids: number[]
  extra_params: number[]
  damage_tags: string[]
  ability_tags: string[]
  cancel_abilities_with_tags: string[]
  block_abilities_with_tags: string[]
  activation_owned_tags: string[]
  activation_required_tags: string[]
  activation_blocked_tags: string[]
  target_required_tags: string[]
  target_blocked_tags: string[]
  [key: string]: any
}

/** 获取能力配置(同步) */
export function getAbilityConfig(): AbilityConfig[] | undefined {
  return getCachedConfig<AbilityConfig[]>('abilityconfig')
}
