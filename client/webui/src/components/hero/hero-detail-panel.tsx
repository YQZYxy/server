// ====================================================================
//  英雄详情面板
// ====================================================================

import { useCallback, useMemo, useState } from 'react'
import { getAttrConfig } from '@/types'
import type { PB_HeroData, AttrConfig } from '@/types'
import { Attr } from '@/types'
import { GetAbilityName, GetHeroName } from '@/services/hero'

interface HeroDetailPanelProps {
  hero: PB_HeroData
  onBack: () => void
}

export default function HeroDetailPanel({ hero, onBack }: HeroDetailPanelProps) {
  // 属性配置由 preloadAllConfigs 统一预加载,直接同步构建映射
  const attrConfigs = useMemo(() => {
    const arr = getAttrConfig()!
    const map: Record<number, AttrConfig> = {}
    for (const c of arr) map[c.attr_id] = c
    return map
  }, [])

  // 获取属性名
  const getAttrName = useCallback((id: number): string => {
    const cfg = attrConfigs[id]
    if (!cfg) throw new Error(`属性配置缺失: ${id}`)
    return cfg.name
  }, [attrConfigs])

  // 英雄名和技能名配置查找
  const heroName = GetHeroName(hero.hero_id!)

  const getAbilityName = useCallback((id: number): string => GetAbilityName(id), [])

  const attrPairs = hero.attrs!.attrs!
  const abilityIds = hero.abilities!.ability_ids!
  const combatPower = hero.combat_power!

  // 属性分组(仅决定展示顺序与分组, 百分比与否由配置的 is_per 决定)
  const attrGroups = useMemo(() => {
    return [
      { label: '生命/法力', ids: [Attr.HEALTH, Attr.MANA] },
      { label: '主属性', ids: [Attr.STRENGTH, Attr.AGILITY, Attr.INTELLIGENCE, Attr.VITALITY, Attr.LUCK] },
      { label: '战斗属性', ids: [Attr.CRIT_CHANCE, Attr.CRIT_DAMAGE, Attr.ATTACK_SPEED, Attr.DODGE_CHANCE, Attr.BLOCK_CHANCE, Attr.DAMAGE_MULTIPLIER] },
      { label: '护甲', ids: [Attr.ARMOR] },
    ]
  }, [])

  // 百分比属性按百分比展示, 其余按整数
  const formatAttrValue = useCallback((id: number, v: number): string => {
    const cfg = attrConfigs[id]
    if (!cfg) throw new Error(`属性配置缺失: ${id}`)
    return cfg.is_per === 1 ? `${(v * 100).toFixed(1)}%` : v.toFixed(0)
  }, [attrConfigs])

  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onBack()
  }, [onBack])

  return (
    <div className="panel-overlay hero-detail-overlay" onClick={handleOverlayClick}>
      <div className="panel-container hero-detail-container" onClick={e => e.stopPropagation()}>
        <div className="panel-header">
          <button className="panel-back" onClick={onBack}>← 返回</button>
        </div>

        <div className="panel-scroll">
          {/* 英雄图标 + 战斗力 */}
          <div className="hero-detail-avatar">
            <span className="hero-detail-icon">🧙</span>
          </div>
          <div style={{ textAlign: 'center', marginBottom: 12 }}>
            <h2 className="panel-title-center">{heroName}</h2>
            <span className="cp-label">战斗力 </span>
            <span className="cp-value">{combatPower.toLocaleString()}</span>
          </div>

          {/* 基本信息 */}
          <div className="hero-detail-section">
            <div className="hero-detail-section-title">基础信息</div>
            <div className="hero-detail-grid">
              <div className="hero-detail-item">
                <span className="detail-label">英雄ID</span>
                <span className="detail-value">{hero.hero_id}</span>
              </div>
              <div className="hero-detail-item">
                <span className="detail-label">等级</span>
                <span className="detail-value">Lv.{hero.level!}</span>
              </div>
              <div className="hero-detail-item">
                <span className="detail-label">经验</span>
                <span className="detail-value">{hero.exp!}</span>
              </div>
            </div>
          </div>

          {/* 属性 */}
          {attrGroups.map(group => {
            const items = group.ids
              .map(id => ({ id, name: getAttrName(id), val: attrPairs.find(a => a.attr_id === id)!.value! }))
            if (items.length === 0) return null
            return (
              <div key={group.label} className="hero-detail-section">
                <div className="hero-detail-section-title">{group.label}</div>
                <div className="hero-detail-grid">
                  {items.map(a => (
                    <div key={a.id} className="hero-detail-item">
                      <span className="detail-label">{a.name}</span>
                      <span className="detail-value">{formatAttrValue(a.id, a.val)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          {/* 技能 */}
          <div className="hero-detail-section">
            <div className="hero-detail-section-title">已学习技能</div>
            {abilityIds.length > 0 ? (
              <div className="ability-list">
                {abilityIds.map((id, i) => (
                  <div key={i} className="ability-chip">
                    <span className="ability-icon">⚡</span>
                    <span>{getAbilityName(id)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-hint">暂无已学习技能</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
