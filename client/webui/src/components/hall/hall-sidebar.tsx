// ====================================================================
//  大厅侧边按钮组
// ====================================================================

import { gameStore } from '@/store/game-store'
import { getPanelsBySlot } from '@/components/registry'
import SideButton from '@/components/common/side-button'
import type { PanelSlot } from '@/types'

/** 大厅侧边按钮组属性 */
export interface HallSidebarProps
{
  /** 按钮所在位置 */
  slot: PanelSlot
  /** 容器样式类 */
  className: string
}

export default function HallSidebar({ slot, className }: HallSidebarProps)
{
  const activePanel = gameStore((s) => s.activePanel)
  const setActivePanel = gameStore((s) => s.setActivePanel)
  const buttons = getPanelsBySlot('hall', slot)

  return (
    <div className={className}>
      {buttons.map((btn) => (
        <SideButton
          key={btn.panel}
          icon={btn.icon}
          label={btn.label}
          active={activePanel === btn.panel}
          onClick={() => setActivePanel(activePanel === btn.panel ? 'none' : btn.panel)}
        />
      ))}
    </div>
  )
}
