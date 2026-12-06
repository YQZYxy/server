// ====================================================================
//  英雄面板
// ====================================================================

import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import { gameStore } from '@/store/game-store'
import gameSocket from '@/services/network/connection'
import { MHT,GetHeroIcon, GetHeroName, GetHeroConfig  } from '@/types'
import PanelShell from '@/components/common/panel-shell'
import PanelPending from '@/components/common/panel-pending'
import HeroDetailPanel from './hero-detail-panel'

// 注册协议
gameSocket.onMessage(MHT.MHT_SYNC_HERO_DATA_SC, (body) => gameStore.setState({ heroData: body }))
gameSocket.onMessage(MHT.MHT_SYNC_LINEUP_DATA_SC, (body) => gameStore.setState({ lineupData: body }))

export default function HeroPanel() {
  const heroData = gameStore(s => s.heroData)
  const heroes = heroData?.hero_data?.heroes

  // 当前选中英雄索引
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showDetail, setShowDetail] = useState(false)

  // 当英雄列表变化时,确保currentIndex有效
  useEffect(() => {
    if (heroes && heroes.length > 0 && currentIndex >= heroes.length) {
      setCurrentIndex(0)
    }
  }, [heroes, currentIndex])

  // 经验进度百分比
  const expPercent = useMemo(() => {
    const hero = heroes?.[currentIndex]
    if (!hero) return 0
    const level = hero.level ?? 0
    const cfg = GetHeroConfig(hero.hero_id ?? 0)
    const exp_for_next = Math.floor(cfg.base_exp * Math.pow(cfg.exp_multiplier, level - 1))
    if (exp_for_next <= 0) return 0
    return Math.min(100, ((hero.exp ?? 0) / exp_for_next) * 100)
  }, [heroes, currentIndex])

  // 服务端没下发英雄数据时只显示加载态
  if (!heroes) {
    return <PanelPending title="英雄" className="hero-panel" />
  }

  const currentHero = heroes[currentIndex]

  // 触摸滑动
  const touchStartX = useRef(0)
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }, [])
  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(diff) > 50) {
      if (diff < 0 && currentIndex < heroes.length - 1) {
        setCurrentIndex(i => i + 1)
      } else if (diff > 0 && currentIndex > 0) {
        setCurrentIndex(i => i - 1)
      }
    }
  }, [currentIndex, heroes.length])

  // 切换英雄
  const switchHero = useCallback((idx: number) => {
    if (idx >= 0 && idx < heroes.length) setCurrentIndex(idx)
  }, [heroes.length])

  // 战斗力(以服务端下发的为准)
  const combatPower = currentHero?.combat_power ?? 0

  if (!currentHero) {
    return (
      <PanelShell title="英雄" className="hero-panel">
        <div className="empty-hint">暂无英雄</div>
      </PanelShell>
    )
  }

  return (
    <>
      <PanelShell title="英雄" className="hero-panel">
        <div
          className="hero-panel-content"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* 英雄展示区 */}
          <div className="hero-display-area">
            <div className="hero-main-avatar">
              <span className="hero-main-icon">{GetHeroIcon(currentHero.hero_id!)}</span>
            </div>
            <div className="hero-main-name">{GetHeroName(currentHero.hero_id!)}</div>
          </div>

          {/* 等级/经验 */}
          <div className="hero-level-area">
            <div className="hero-level-row">
              <span className="hero-level-text">Lv.{currentHero.level!}</span>
              <button className="hero-detail-btn" onClick={() => setShowDetail(true)}>
                📋 详细信息
              </button>
            </div>
            <div className="hero-exp-bar">
              <div className="exp-bar-track">
                <div className="exp-bar-fill" style={{ width: `${expPercent}%` }} />
              </div>
              <span className="hero-exp-text">{currentHero.exp!} / {Math.floor(100 * Math.pow(1.5, currentHero.level! - 1))}</span>
            </div>
          </div>

          {/* 战斗力 */}
          <div className="hero-power-area">
            <span className="cp-label">战斗力</span>
            <span className="cp-value">{combatPower.toLocaleString()}</span>
          </div>

          {/* 英雄列表(切换用) */}
          <div className="hero-list-bar">
            <div className="hero-list-label">英雄</div>
            <div className="hero-list-icons">
              {heroes.map((h, idx) => (
                <div
                  key={h.hero_id!}
                  className={`hero-list-icon ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => switchHero(idx)}
                >
                  <span className="hero-list-emoji">{GetHeroIcon(h.hero_id!)}</span>
                  <span className="hero-list-level">Lv.{h.level!}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PanelShell>

      {showDetail && currentHero && (
        <HeroDetailPanel hero={currentHero} onBack={() => setShowDetail(false)} />
      )}
    </>
  )
}
