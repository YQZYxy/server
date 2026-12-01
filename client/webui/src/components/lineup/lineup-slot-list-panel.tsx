//  通用阵容英雄展示组件
//  纯展示用,不影响 lineup-panel 的上下阵功能

import { GetHeroIcon, GetHeroName } from '@/services/hero'
import type { PB_HeroData } from '@/types'

interface LineupSlotListPanelProps {
  /** 英雄列表 */
  heroes?: PB_HeroData[]
  /** 点击英雄回调(可选,不传则不可点击) */
  onHeroClick?: (hero: PB_HeroData) => void
  /** 自定义空状态提示 */
  emptyText?: string
}

export function LineupSlotListPanel({ heroes, onHeroClick, emptyText }: LineupSlotListPanelProps) {
  const validHeroes = heroes!.filter(h => h.hero_id)

  if (validHeroes.length === 0) {
    return <div className="arena-empty-hint">{emptyText}</div>
  }

  return (
    <div className="lineup-hero-grid" style={{ justifyContent: 'center' }}>
      {validHeroes.map((hero, idx) => (
        <div
          key={idx}
          className="lineup-hero-card"
          onClick={() => onHeroClick?.(hero)}
          style={onHeroClick ? { cursor: 'pointer' } : undefined}
        >
          <span className="lineup-hero-icon">{GetHeroIcon(hero.hero_id!)}</span>
          <span className="lineup-hero-name">{GetHeroName(hero.hero_id!)}</span>
          <span className="lineup-hero-level">Lv.{hero.level}</span>
        </div>
      ))}
    </div>
  )
}
