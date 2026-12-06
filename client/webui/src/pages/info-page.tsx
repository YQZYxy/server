// ====================================================================
//  其他页面
// ====================================================================

import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import gameSocket from '@/services/network/connection'
import { resetSceneState } from '@/services/network/scene-gateway'

export default function InfoPage() {
  const navigate = useNavigate()
  const connected = gameStore((s) => s.connected)
  const username = gameStore((s) => s.username)

  return (
    <div className="info-page">
      <h2>我的</h2>
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">游戏连接</span>
          <span className="info-value" style={{ color: connected ? 'var(--success)' : 'var(--danger)' }}>
            {connected ? '已连接' : '未连接'}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">用户名</span>
          <span className="info-value">{username}</span>
        </div>
      </div>
      <button className="info-logout-btn" onClick={() => {
        resetSceneState()
        gameSocket.disconnect()
        navigate('/login')
      }}>
        🚪 退出登录
      </button>
    </div>
  )
}
