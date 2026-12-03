// ============================================================
//  效果类型
// ============================================================

import { getCachedConfig } from '@/services/config/configmanager'

// 效果配置 (effectconfig.json)
export interface EffectConfig {
  effect_id: number
  name: string
  description: string
  effect_type: number
  duration: number
  periodic_policy: number
  max_stack_count: number
  modifiers: [number, number][]
  [key: string]: any
}

/** 获取效果配置(同步) */
export function getEffectConfig(): EffectConfig[] | undefined {
  return getCachedConfig<EffectConfig[]>('effectconfig')
}
