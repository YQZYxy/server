// ====================================================================
//  GM面板全局覆盖层 - 所有页面通过 Ctrl+G 快捷键打开
// ====================================================================

import { useEffect } from 'react'
import { gameStore } from '@/store/game-store'
import GMPanel from './gm-panel'

// GM面板注册表id
const GM_PANEL_ID = 'gm'
// 打开GM面板的快捷键
const GM_SHORTCUT_KEY = 'g'

export default function GMOverlay()
{
  const activePanel = gameStore((s) => s.activePanel)
  const setActivePanel = gameStore((s) => s.setActivePanel)

  // 全局监听 Ctrl+G 切换GM面板
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // 仅响应 Ctrl+G (无Alt/Shift修饰)
      if (!e.ctrlKey || e.altKey || e.shiftKey) return
      if (e.key.toLowerCase() !== GM_SHORTCUT_KEY) return
      e.preventDefault()
      setActivePanel(gameStore.getState().activePanel === GM_PANEL_ID ? 'none' : GM_PANEL_ID)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [setActivePanel])

  // 仅在无其他面板打开时渲染, 避免与各页面自身的覆盖层重复
  if (activePanel !== GM_PANEL_ID) return null
  return <GMPanel />
}