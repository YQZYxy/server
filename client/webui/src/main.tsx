import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app'
// 基础
import './styles/base.css'
import './styles/layout.css'
import './styles/overlay.css'
// 页面
import './styles/login.css'
import './styles/server-select.css'
import './styles/hall.css'
import './styles/chat.css'
import './styles/battle.css'
import './styles/gm.css'
import './styles/info.css'
import './styles/mmo.css'
// 面板
import './styles/panel.css'
import './styles/role-panel.css'
import './styles/knapsack-panel.css'
import './styles/task-panel.css'
import './styles/hero-panel.css'
import './styles/lineup-panel.css'
// 排行榜
import './styles/rank.css'
// 竞技场
import './styles/arena.css'
// 断线重连
import './services/network/reconnect'
// 服务器统一错误提示
import './services/network/error-toast'
// 预加载配置
import { preloadAllConfigs } from './services/config/configmanager'

/** 配置预加载超时(ms), 超时视为失败, 不进入游戏 */
const CONFIG_LOAD_TIMEOUT_MS = 15000

/** 配置加载失败时直接在根节点提示, 不渲染任何游戏界面 */
function RenderStartupError(message: string): void
{
  const root_el = document.getElementById('root')
  if (!root_el) return
  root_el.replaceChildren()

  const box = document.createElement('div')
  box.className = 'startup-error'

  const text = document.createElement('p')
  text.className = 'startup-error-text'
  text.textContent = `配置加载失败: ${message}`
  box.appendChild(text)

  const button = document.createElement('button')
  button.className = 'startup-error-btn'
  button.textContent = '重新加载'
  button.onclick = () => window.location.reload()
  box.appendChild(button)

  root_el.appendChild(box)
}

const root = document.getElementById('root')
if (!root)
{
  throw new Error('页面缺少 #root 节点')
}

const timeout = new Promise<never>((_resolve, reject) =>
{
  window.setTimeout(() => reject(new Error('配置加载超时')), CONFIG_LOAD_TIMEOUT_MS)
})

Promise.race([preloadAllConfigs(), timeout])
  .then(() =>
  {
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
  .catch((e: any) =>
  {
    RenderStartupError(String(e?.message ?? '未知错误'))
  })
