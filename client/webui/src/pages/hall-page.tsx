// ====================================================================
//  大厅页面 - 角色主界面
// ====================================================================

import { gameStore } from '@/store/game-store'
import { registerActivePanel } from '@/components/registry'
import HallTopbar from '@/components/hall/hall-topbar'
import HallSidebar from '@/components/hall/hall-sidebar'

/** 大厅立绘占位图尺寸(px) */
const STANDEE_IMAGE_SIZE = 80

export default function HallPage()
{
  const activePanel = gameStore((s) => s.activePanel)
  const setActivePanel = gameStore((s) => s.setActivePanel)

  return (
    <div className="hall-page">

      {/* ---- 注册面板覆盖层 ---- */}
      {registerActivePanel(activePanel, setActivePanel, {})}

      <HallTopbar />

      {/* ---- 主体区域 ---- */}
      <div className="hall-body">
        <HallSidebar slot="up" className="hall-sidebar-crosswise" />

        <div className="hall-body-row">
          <HallSidebar slot="left" className="hall-sidebar-lengthways" />

          <div className="hall-center">
            <div className="hall-standee">
              <div className="standee-placeholder">
                <span className="standee-icon">
                  <img
                    src="/vite.svg"
                    alt="小鱼"
                    style={{ width: STANDEE_IMAGE_SIZE, height: STANDEE_IMAGE_SIZE }}
                  />
                </span>
                <span className="standee-hint"></span>
              </div>
            </div>
          </div>

          <HallSidebar slot="right" className="hall-sidebar-lengthways" />
        </div>

        <HallSidebar slot="down" className="hall-sidebar-crosswise" />
      </div>
    </div>
  )
}
