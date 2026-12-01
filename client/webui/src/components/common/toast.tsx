import { useEffect } from 'react'
import { gameStore } from '@/store/game-store'
import { TOAST_DURATION_MS } from '@/shared/constants/ui'

export default function Toast() {
  const toast = gameStore((s) => s.toast)
  const hideToast = gameStore((s) => s.hideToast)

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(hideToast, TOAST_DURATION_MS)
      return () => clearTimeout(timer)
    }
  }, [toast, hideToast])

  if (!toast) return null

  return (
    <div className={`toast ${toast.type} show`}>
      {toast.message}
    </div>
  )
}
