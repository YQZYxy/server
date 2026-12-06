// ====================================================================
//  角色数据门禁
//  游戏页面必须等服务端同步完角色数据才渲染, 没拿到只显示加载态
//  超时后提示刷新
// ====================================================================

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import { SESSION_STORAGE_KEYS } from '@/shared/constants/storage'

/** 角色数据同步超时(ms) */
const ROLE_DATA_TIMEOUT_MS = 12000

export interface RoleDataGateProps
{
  children: ReactNode
}

export default function RoleDataGate({ children }: RoleDataGateProps)
{
  const navigate = useNavigate()
  const roleInfo = gameStore((s) => s.roleInfo)
  const [timedOut, setTimedOut] = useState(false)

  // 没有重连凭证说明本页面从没登录过, 直接回登录页
  const hasCredentials = typeof sessionStorage !== 'undefined'
    && Boolean(sessionStorage.getItem(SESSION_STORAGE_KEYS.RECONNECT_USERNAME))

  useEffect(() =>
  {
    if (!hasCredentials)
    {
      navigate('/login', { replace: true })
    }
  }, [hasCredentials, navigate])

  useEffect(() =>
  {
    if (roleInfo) return
    const timer = window.setTimeout(() => setTimedOut(true), ROLE_DATA_TIMEOUT_MS)
    return () => window.clearTimeout(timer)
  }, [roleInfo])

  if (roleInfo)
  {
    return <>{children}</>
  }

  return (
    <div className="role-data-gate">
      <div className="role-data-gate-box">
        <p className="role-data-gate-text">
          {timedOut ? '角色数据同步超时, 请刷新页面重试' : '正在同步角色数据...'}
        </p>
        {timedOut && (
          <button className="role-data-gate-btn" onClick={() => window.location.reload()}>
            刷新页面
          </button>
        )}
      </div>
    </div>
  )
}
