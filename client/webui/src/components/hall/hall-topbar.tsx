// ====================================================================
//  大厅顶部栏
// ====================================================================

import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import { getPanelsBySlot } from '@/components/registry'
import BubbleMenu from '@/components/common/bubble-menu'
import SideButton from '@/components/common/side-button'
import type { BubbleMenuItem } from '@/components/common/bubble-menu'
import type { HallMenuCard } from '@/types'

/** 更多菜单入口 */
const HALL_MORE_MENU: HallMenuCard[] = [
  { path: '/chat', icon: '💬', label: '聊天' },
  { path: '/mmo', icon: '🗺️', label: 'MMO' },
  { path: '/agent', icon: '🐟', label: '小鱼' },
  { path: '/battle', icon: '⚔️', label: '战斗' },
  { path: '/info', icon: 'ℹ️', label: '我的' },
]

export default function HallTopbar()
{
  const navigate = useNavigate()
  const username = gameStore((s) => s.username)
  const activePanel = gameStore((s) => s.activePanel)
  const showMoreBubble = gameStore((s) => s.showMoreBubble)
  const setActivePanel = gameStore((s) => s.setActivePanel)
  const setShowMoreBubble = gameStore((s) => s.setShowMoreBubble)

  const topButtons = getPanelsBySlot('hall', 'top')
  const menuItems: BubbleMenuItem[] = HALL_MORE_MENU.map((card) => ({
    key: card.path,
    icon: card.icon,
    label: card.label,
    onClick: () => navigate(card.path),
  }))

  return (
    <div className="hall-topbar">
      <div className="hall-topbar-left">
        <h2>{username}</h2>
      </div>
      <div className="hall-topbar-right">
        <div className="hall-top-crosswise">
          {topButtons.map((btn) => (
            <SideButton
              key={btn.panel}
              label={btn.label}
              active={activePanel === btn.panel}
              className="btn-top"
              onClick={() => setActivePanel(activePanel === btn.panel ? 'none' : btn.panel)}
            />
          ))}
        </div>
        <button
          className="btn-more"
          onClick={() => setShowMoreBubble(!showMoreBubble)}
        >
          更多
        </button>
        <BubbleMenu
          open={showMoreBubble}
          items={menuItems}
          onClose={() => setShowMoreBubble(false)}
        />
      </div>
    </div>
  )
}
