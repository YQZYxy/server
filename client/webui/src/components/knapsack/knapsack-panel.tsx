// ====================================================================
//  背包面板
// ====================================================================

import { useState } from 'react'
import { gameStore } from '@/store/game-store'
import gameSocket from '@/services/network/connection'
import { MHT } from '@/types'
import { getItemConfig } from '@/types'
import { ItemType, ITEM_TYPES, ITEM_TYPE_TABS } from '@/types'
import PanelShell from '@/components/common/panel-shell'
import PanelPending from '@/components/common/panel-pending'

// 注册背包数据协议
gameSocket.onMessage(MHT.MHT_SYNC_KNAPSACK_DATA_SC, (body) => gameStore.setState({ knapsack: body }))

/** 根据物品类型返回图标 */
function getTypeIcon(type: ItemType): string {
  return ITEM_TYPES[type].icon
}

export default function KnapsackPanel() {
  const knapsack = gameStore((s) => s.knapsack)
  const roleInfo = gameStore((s) => s.roleInfo)
  const [activeTab, setActiveTab] = useState<ItemType>(ItemType.NONE)

  const slots = knapsack?.knapsack_data?.slots
  const maxSlots = roleInfo?.role_base_info?.knapsack_max_slots
  const item_configs = getItemConfig()

  if (!slots || maxSlots === undefined || maxSlots === null) {
    return <PanelPending title="背包" className="knapsack-panel" />
  }
  if (!item_configs) {
    return <PanelPending title="背包" className="knapsack-panel" error="物品配置未加载" />
  }

  const requireItemConfig = (item_id: number) => {
    const cfg = item_configs.find(c => c.item_id === item_id)
    if (!cfg) throw new Error(`物品配置缺失: ${item_id}`)
    return cfg
  }

  // 按物品类型过滤
  const filteredSlots = activeTab === ItemType.NONE
    ? slots
    : slots.filter((s) => requireItemConfig(s.item_id ?? 0).item_type === activeTab)

  return (
    <PanelShell title="背包" className="knapsack-panel">
      {/* 容量条 */}
      <div className="inv-capacity">
        <div className="inv-capacity-text">容量 {slots.length}/{maxSlots}</div>
        <div className="inv-capacity-bar">
          <div
            className="inv-capacity-fill"
            style={{ width: `${maxSlots > 0 ? (slots.length / maxSlots) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* 物品列表 */}
      <div className="panel-scroll">
        {filteredSlots.length === 0 ? (
          <div className="empty-hint inv-empty-hint">这个分类还是空的</div>
        ) : (
          <div className="inv-grid">
            {filteredSlots.map((slot) => {
              const cfg = requireItemConfig(slot.item_id ?? 0)
              return (
                <div key={slot.slot_index} className="inv-item">
                  <div className="inv-item-icon">
                    {getTypeIcon(cfg.item_type as ItemType)}
                  </div>
                  <div className="inv-item-name">{cfg.name}</div>
                  <div className="inv-item-num">x{slot.num}</div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* 分类标签 (固定在底部) */}
      <div className="inv-tabs">
        {ITEM_TYPE_TABS.map((type) => (
          <button
            key={type}
            className={`inv-tab ${activeTab === type ? 'active' : ''}`}
            onClick={() => setActiveTab(type)}
          >
            <span>{ITEM_TYPES[type].icon}</span>
            <span>{ITEM_TYPES[type].label}</span>
          </button>
        ))}
      </div>
    </PanelShell>
  )
}
