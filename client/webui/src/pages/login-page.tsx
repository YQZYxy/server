// ====================================================================
//  登录页面
// ====================================================================

import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import gameSocket from '@/services/network/connection'
import { getSelectedServer } from '@/services/network/server-list'
import { SERVER_CONNECT_TIMEOUT_MS } from '@/shared/constants/network'
import { LOCAL_STORAGE_KEYS } from '@/shared/constants/storage'
import { RequiredString } from '@/shared/utils/protocol'
import { MHT } from '@/types'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)
  const navigate = useNavigate()
  const store = gameStore()
  const isLoggingInRef = useRef(false)
  // 进入登录页时的目标服, 未选服时跳回选服列表
  const [selectedServer] = useState(() => getSelectedServer())

  // 恢复上次登录的用户名
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.LOGIN_USERNAME)
    if (saved) setUsername(saved)
  }, [])

  // 没选服不允许登录
  useEffect(() => {
    if (!selectedServer) navigate('/servers', { replace: true })
  }, [selectedServer, navigate])

  // 网关在 WS 连接后自动创建 TCP, 等待连接结果后发登录
  const doLogin = useCallback(() => {
    if (isLoggingInRef.current) return

    if (!username.trim()) {
      store.showToast('请输入用户名', 'error')
      return
    }

    setLoggingIn(true)
    isLoggingInRef.current = true
    store.setLoading(true)
    store.setUsername(username)

    const doSendLogin = () =>
    {
      setStatus('已连接, 正在登录...')
      gameSocket.send(MHT.MHT_LOGIN_CS, { login_user_name: username })
      setStatus('登录已发起, 等待服务器响应...')
    }

    // TCP 已连, 直接发登录
    if (gameSocket.gameConnected)
    {
      doSendLogin()
      return
    }

    if (!gameSocket.connected)
    {
      setStatus('正在连接服务器...')
      gameSocket.connect()
    }

    // 网关在 WS 连接后自动创建 TCP, 等待连接结果后发登录
    gameSocket.onceMessage<any>(MHT.MHT_SERVER_CONNECT_RESULT, SERVER_CONNECT_TIMEOUT_MS)
      .then((body) =>
      {
        if (!body?.success)
        {
          throw new Error(RequiredString(body.error, 'SERVER_CONNECT_RESULT.error'))
        }
        doSendLogin()
      })
      .catch((err: Error) =>
      {
        setLoggingIn(false)
        isLoggingInRef.current = false
        store.setLoading(false)
        setStatus(err.message)
        store.showToast('连接失败: ' + err.message, 'error')
      })
  }, [username, store])

  // 登录结果
  useEffect(() => {
    const handler = (body: any) => {
      store.setLoading(false)
      const err = body?.error_message
      const token = body?.token
      if (token) {
        navigate('/hall')
      } else if (err) {
        setStatus('登录失败: ' + err)
        store.showToast('登录失败: ' + err, 'error')
      }
    }
    return gameSocket.onMessage(MHT.MHT_LOGIN_SC, handler)
  }, [navigate, store])


  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') doLogin()
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>我的小鱼</h1>
        <div className="login-server">
          <span className="login-server-label">当前服务器</span>
          <span className="login-server-name">{selectedServer!.name}</span>
          <button className="login-server-switch" onClick={() => navigate('/servers')}>
            切换
          </button>
        </div>
        <input
          id="login-username"
          type="text"
          placeholder="用户名"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <input
          id="login-password"
          type="password"
          placeholder="密码 (暂未启用鉴权)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={doLogin} disabled={loggingIn}>
          {loggingIn ? '登录中...' : '登录'}
        </button>
        <p id="login-status" className="login-status">{status}</p>
        <div className="login-divider" />
        <button
          className="btn-agent"
          onClick={() => navigate('/agent')}
        >
          🐟 小鱼(免登录)
        </button>
      </div>
    </div>
  )
}
