// ====================================================================
//  MMO 小地图面板
//  右上角常驻缩略图, 点击展开场景选择界面
//  自身/其他人的位置从 ref 直接读, 避免主画布每帧 setState
// ====================================================================

import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { DrawMinimap } from '@/services/mmo'
import type { RemoteRole } from '@/types/mmo'

/** 小地图重绘间隔(ms), 缩略图不需要跟满帧率 */
const MINIMAP_REFRESH_MS = 120
/** 小地图画布边长(CSS 像素) */
const MINIMAP_SIZE = 156

export interface MinimapPanelProps
{
  grid: number[][]
  tileSize: number
  /** 自身世界坐标(格) */
  posRef: RefObject<{ x: number; y: number }>
  remotesRef: RefObject<Record<number, RemoteRole>>
  /** 主视口尺寸(CSS 像素), 用于绘制镜头覆盖范围 */
  viewSizeRef: RefObject<{ width: number; height: number }>
  sceneName: string
  /** 是否跨服承载, 决定标签颜色 */
  remoteScene: boolean
  /** 展开场景选择 */
  onExpand: () => void
}

export default function MinimapPanel(props: MinimapPanelProps)
{
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  // 挂载时角色已由服务端确认落点, 直接用真实坐标初始化
  const [coordText, setCoordText] = useState(
    () => `${Math.floor(props.posRef.current.x)}, ${Math.floor(props.posRef.current.y)}`,
  )

  const { grid, tileSize, posRef, remotesRef, viewSizeRef } = props

  useEffect(() =>
  {
    const timer = window.setInterval(() =>
    {
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (!canvas || !ctx)
      {
        return
      }
      const pos = posRef.current
      const view = viewSizeRef.current
      DrawMinimap(ctx, canvas.width, canvas.height, {
        grid,
        selfX: pos.x,
        selfY: pos.y,
        remotes: remotesRef.current,
        tileSize,
        viewWidth: view.width,
        viewHeight: view.height,
      })
      const text = `${Math.floor(pos.x)}, ${Math.floor(pos.y)}`
      // 只在实际变化时写 state, 避免每 120ms 触发一次渲染
      setCoordText((prev) => (prev === text ? prev : text))
    }, MINIMAP_REFRESH_MS)
    return () => window.clearInterval(timer)
  }, [grid, tileSize, posRef, remotesRef, viewSizeRef])

  return (
    <div className="mmo-minimap" onClick={props.onExpand} title="点击展开地图与场景选择">
      <div className="mmo-minimap-canvas-wrap">
        <canvas ref={canvasRef} width={MINIMAP_SIZE} height={MINIMAP_SIZE} />
        <span className="mmo-minimap-expand-hint">展开</span>
      </div>
      <div className="mmo-minimap-info">
        <span className={`mmo-minimap-scene${props.remoteScene ? ' is-cross' : ''}`}>
          {props.sceneName}
          {props.remoteScene ? ' · 跨服' : ''}
        </span>
        <span className="mmo-minimap-coord">{coordText}</span>
      </div>
    </div>
  )
}
