// ====================================================================
//  阵容面板
// ====================================================================

import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import { gameStore } from '@/store/game-store'
import gameSocket from '@/services/network/connection'
import { MHT, BattleType, BATTLE_TYPE_CONFIGS, MAX_LINEUP_SLOTS, MAX_LINEUP_SLOT_COUNT } from '@/types'
import { GetHeroIcon, GetHeroName } from '@/types'
import PanelShell from '@/components/common/panel-shell'
import PanelPending from '@/components/common/panel-pending'
import { useDraggable } from '@/hooks/use-drag-system'
import LineupSlotPanel from './lineup-slot-panel'

// 阵容类型选择列表
const BATTLE_TYPES = BATTLE_TYPE_CONFIGS
/** 保存阵容等待服务端确认的超时(ms) */
const LINEUP_SAVE_TIMEOUT_MS = 5000

// ---- 可拖拽英雄卡片子组件 ----
function HeroCard({
  heroId,
  level,
  linedUpIds,
  inOtherLineup,
  selectedSlot,
  onClick,
}: {
  heroId: number
  level: number
  linedUpIds: Set<number>
  inOtherLineup: boolean
  selectedSlot: number
  onClick: (heroId: number) => void
}) {
  const inLineup = linedUpIds.has(heroId)
  const { ref } = useDraggable(`hero-${heroId}`, heroId)

  return (
    <div
      ref={ref}
      className={`lineup-hero-card ${inLineup ? 'in-lineup' : ''} ${inOtherLineup ? 'in-other-lineup' : ''} ${selectedSlot >= 0 && !inLineup ? 'selectable' : ''}`}
      onClick={() => onClick(heroId)}
    >
      <span className="lineup-hero-icon">{GetHeroIcon(heroId)}</span>
      <span className="lineup-hero-name">{GetHeroName(heroId)}</span>
      <span className="lineup-hero-level">Lv.{level}</span>
      {inLineup && <span className="lineup-hero-badge">已上阵</span>}
      {inOtherLineup && <span className="lineup-hero-badge other">他队</span>}
    </div>
  )
}

export default function LineupPanel() {
  const heroData = gameStore(s => s.heroData)
  const lineupData = gameStore(s => s.lineupData)

  const heroes = heroData?.hero_data?.heroes
  const lineups = lineupData?.lineup_data?.lineups
  // hooks 内部统一用数组, 服务端数据未到时为空数组
  const lineup_list = lineups ?? []

  // 当前选中的战斗类型
  const [selectedBattleType, setSelectedBattleType] = useState<BattleType>(BattleType.MAIN_BATTLE)
  const [activeTab, setActiveTab] = useState<BattleType>(BattleType.MAIN_BATTLE)
  const battleTypeRef = useRef(selectedBattleType)
  battleTypeRef.current = selectedBattleType

  // 当前选中的阵容槽位(第几队, 0-based)
  const [selectedLineupSlot, setSelectedLineupSlot] = useState(0)
  const lineupSlotRef = useRef(selectedLineupSlot)
  lineupSlotRef.current = selectedLineupSlot

  // 将hero_id数组转为固定5格数组(0=空位)
  const toFixedSlots = (ids: number[]): number[] => {
    const slots: number[] = []
    for (let i = 0; i < MAX_LINEUP_SLOTS; i++) slots.push(ids[i] || 0)
    return slots
  }

  const [localSlots, setLocalSlots] = useState<number[]>(() => {
    const lineup = lineup_list.find(l => l.battle_type === selectedBattleType && l.slot! === 0)
    return toFixedSlots(lineup?.hero_ids ?? [])
  })

  const [isDirty, setIsDirty] = useState(false)
  // 保存请求已发出但服务端还没确认
  const [saving, setSaving] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState(-1)

  // 保存时提交的内容与超时计时器, 服务端回包后据此判定是否真的保存成功
  const submittedRef = useRef<number[] | null>(null)
  const saveTimerRef = useRef<number | null>(null)

  // 当前阵容已上阵英雄ID集合
  const linedUpIds = useMemo(() => new Set(localSlots.filter(id => id > 0)), [localSlots])

  // 其它阵容槽位已上阵英雄ID集合
  const otherLineupIds = useMemo(() => {
    const s = new Set<number>()
    for (const l of lineup_list) {
      if (l.battle_type === selectedBattleType && l.slot! !== selectedLineupSlot) {
        for (const id of l.hero_ids ?? []) if (id > 0) s.add(id)
      }
    }
    return s
  }, [lineup_list, selectedBattleType, selectedLineupSlot])

  // 加载指定 (battle_type, slot) 阵容到本地编辑
  const loadLineup = useCallback((bt: BattleType, slotIdx: number) => {
    const lineup = lineup_list.find(l => l.battle_type === bt && l.slot! === slotIdx)
    setLocalSlots(toFixedSlots(lineup?.hero_ids ?? []))
    setSelectedSlot(-1)
    setIsDirty(false)
  }, [lineup_list])

  // 首次拿到服务端阵容时载入一次, 之后由用户操作驱动
  const loadedRef = useRef(false)
  useEffect(() => {
    if (loadedRef.current || !lineups) return
    loadedRef.current = true
    loadLineup(selectedBattleType, selectedLineupSlot)
  }, [lineups, selectedBattleType, selectedLineupSlot, loadLineup])

  // 面板卸载时清掉超时计时器
  useEffect(() => () => {
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current)
  }, [])

  // 切换到指定战斗类型(重置为第1队)
  const switchBattleType = useCallback((bt: BattleType) => {
    setSelectedBattleType(bt)
    setActiveTab(bt)
    battleTypeRef.current = bt
    setSelectedLineupSlot(0)
    loadLineup(bt, 0)
  }, [loadLineup])

  // 切换阵容槽位(第几队)
  const switchLineupSlot = useCallback((slotIdx: number) => {
    setSelectedLineupSlot(slotIdx)
    loadLineup(selectedBattleType, slotIdx)
  }, [selectedBattleType, loadLineup])

  // 点击槽位
  const handleSlotClick = useCallback((slotIndex: number) => {
    if (localSlots[slotIndex] > 0) {
      // 有英雄 -> 下阵
      setLocalSlots(prev => {
        const next = [...prev]
        next[slotIndex] = 0
        return next
      })
      setIsDirty(true)
      setSelectedSlot(-1)
    } else {
      setSelectedSlot(prev => prev === slotIndex ? -1 : slotIndex)
    }
  }, [localSlots])

  // 拖拽英雄到槽位
  const handleDropHero = useCallback((slotIndex: number, heroId: number) => {
    // 该英雄已在其它阵容上阵, 拒绝
    if (otherLineupIds.has(heroId)) {
      gameStore.getState().showToast('该英雄已在其它阵容上阵', 'error')
      return
    }
    setLocalSlots(prev => {
      const next = [...prev]
      const fromIdx = next.indexOf(heroId)
      if (fromIdx >= 0 && fromIdx !== slotIndex) {
        const targetHero = next[slotIndex]
        if (targetHero > 0 && targetHero !== heroId) {
          next[fromIdx] = targetHero
          next[slotIndex] = heroId
        } else {
          next[fromIdx] = 0
          next[slotIndex] = heroId
        }
      } else if (fromIdx < 0) {
        next[slotIndex] = heroId
      }
      return next
    })
    setIsDirty(true)
    setSelectedSlot(-1)
  }, [otherLineupIds])

  // 点击英雄列表中的英雄
  const handleHeroClick = useCallback((heroId: number) => {
    // 该英雄已在其它阵容上阵
    if (otherLineupIds.has(heroId)) {
      gameStore.getState().showToast('该英雄已在其它阵容上阵', 'error')
      return
    }

    if (linedUpIds.has(heroId)) {
      // 已上阵 -> 下阵
      setLocalSlots(prev => {
        const next = [...prev]
        const idx = next.indexOf(heroId)
        if (idx >= 0) next[idx] = 0
        return next
      })
      setIsDirty(true)
      return
    }

    if (selectedSlot >= 0) {
      // 上阵到指定槽位
      setLocalSlots(prev => {
        const next = [...prev]
        const existingIdx = next.indexOf(heroId)
        if (existingIdx >= 0) next[existingIdx] = 0
        next[selectedSlot] = heroId
        return next
      })
      setIsDirty(true)
      setSelectedSlot(-1)
    } else {
      // 添加到第一个空位
      const emptyIdx = localSlots.indexOf(0)
      if (emptyIdx < 0) {
        gameStore.getState().showToast('阵容已满', 'error')
        return
      }
      setLocalSlots(prev => {
        const next = [...prev]
        next[emptyIdx] = heroId
        return next
      })
      setIsDirty(true)
    }
  }, [linedUpIds, otherLineupIds, selectedSlot, localSlots])

  // 保存: 只发请求, 以服务端回包为准, 本地不假设成功
  const handleSave = useCallback(() => {
    submittedRef.current = [...localSlots]
    setSaving(true)
    gameSocket.send(MHT.MHT_SYNC_LINEUP_UPDATE_CS, {
      battle_type: selectedBattleType,
      slot: selectedLineupSlot,
      hero_ids: localSlots,
    })
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(() => {
      submittedRef.current = null
      setSaving(false)
      gameStore.getState().showToast('阵容保存超时, 请重试', 'error')
    }, LINEUP_SAVE_TIMEOUT_MS)
  }, [selectedBattleType, selectedLineupSlot, localSlots])

  // 还原
  const handleReset = useCallback(() => {
    setLocalSlots(toFixedSlots([]))
    setIsDirty(true)
  }, [])

  // 监听阵容变更响应: 服务端是唯一权威, 回包内容覆盖本地编辑态
  useEffect(() => {
    const handler = (body: any) => {
      gameStore.setState({ lineupData: body })
      const bt = battleTypeRef.current
      const slotIdx = lineupSlotRef.current
      const lineups_in_body = body?.lineup_data?.lineups ?? []
      const lineup = lineups_in_body.find(
        (l: any) => l.battle_type === bt && l.slot! === slotIdx,
      )
      const server_ids = toFixedSlots(lineup?.hero_ids ?? [])

      // 有在途保存时判定服务端是否真的接受了这次提交
      const submitted = submittedRef.current
      if (submitted)
      {
        if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current)
        submittedRef.current = null
        setSaving(false)
        const saved = server_ids.every((id, i) => id === (submitted[i] ?? 0))
        gameStore.getState().showToast(
          saved ? `阵容已保存(第${slotIdx + 1}队)` : '阵容保存失败, 已恢复服务端数据',
          saved ? 'success' : 'error',
        )
      }

      setSelectedBattleType(bt)
      setSelectedLineupSlot(slotIdx)
      setLocalSlots(server_ids)
      setIsDirty(false)
    }
    return gameSocket.onMessage(MHT.MHT_SYNC_LINEUP_DATA_SC, handler)
  }, [])

  // 服务端数据未到时不渲染半成品界面
  if (!heroes || !lineups) {
    return <PanelPending title="阵容" className="lineup-panel" />
  }

  return (
    <PanelShell title="阵容" className="lineup-panel">
      {/* 顶部战斗类型选择 */}
      <div className="lineup-type-bar">
        {BATTLE_TYPES.map((bt) => (
          <div
            key={bt.id}
            className={`lineup-type-tab ${bt.id === activeTab ? 'active' : ''}`}
            onClick={() => switchBattleType(bt.id)}
          >
            <span className="lineup-type-icon">{bt.icon}</span>
            <span className="lineup-type-label">{bt.label}</span>
          </div>
        ))}
      </div>

      {/* 阵容槽位切换 */}
      <div className="lineup-slot-bar">
        {Array.from({ length: MAX_LINEUP_SLOT_COUNT }, (_, i) => (
          <button
            key={i}
            className={`lineup-slot-tab ${i === selectedLineupSlot ? 'active' : ''}`}
            onClick={() => switchLineupSlot(i)}
          >
            第{i + 1}队
          </button>
        ))}
      </div>

      {/* 站位格子 */}
      <div className="lineup-slots-area">
        <div className="lineup-slots-grid">
          {localSlots.map((heroId, idx) => (
            <LineupSlotPanel
              key={idx}
              slotIndex={idx}
              heroId={heroId > 0 ? heroId : null}
              onSlotClick={handleSlotClick}
              onDropHero={handleDropHero}
            />
          ))}
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="lineup-actions">
        <button
          className="lineup-action-btn primary"
          onClick={handleSave}
          disabled={!isDirty || saving}
        >
          {saving ? '保存中...' : '💾 保存'}
        </button>
        <button className="lineup-action-btn" onClick={handleReset} disabled={saving}>
          🔄 清空
        </button>
      </div>

      {/* 英雄选择列表 */}
      <div className="lineup-hero-list">
        <div className="lineup-hero-list-title">可选英雄</div>
        {heroes.length === 0 ? (
          <div className="empty-hint">暂无英雄</div>
        ) : (
          <div className="lineup-hero-grid">
            {heroes.map((h) => {
              const heroId = h.hero_id!
              return (
                <HeroCard
                  key={heroId}
                  heroId={heroId}
                  level={h.level!}
                  linedUpIds={linedUpIds}
                  inOtherLineup={otherLineupIds.has(heroId)}
                  selectedSlot={selectedSlot}
                  onClick={handleHeroClick}
                />
              )
            })}
          </div>
        )}
      </div>

    </PanelShell>
  )
}
