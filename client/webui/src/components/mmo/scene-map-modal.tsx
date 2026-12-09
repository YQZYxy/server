// ====================================================================
//  MMO 世界地图 / 场景选择
//  点击右上角小地图展开: 左侧当前场景放大图, 右侧可前往的场景列表
// ====================================================================

import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { DrawMinimap } from '@/services/mmo'
import type { MapConfigItem, RemoteRole } from '@/types/mmo'
import { SceneType } from '@/types/mmo'

/** 放大图重绘间隔(ms) */
const MAP_REFRESH_MS = 150
/** 放大图画布边长(CSS 像素) */
const MAP_CANVAS_SIZE = 420

export interface SceneMapModalProps
{
  grid: number[][]
  tileSize: number
  posRef: RefObject<{ x: number; y: number }>
  remotesRef: RefObject<Record<number, RemoteRole>>
  viewSizeRef: RefObject<{ width: number; height: number }>
  scenes: MapConfigItem[]
  /** 当前所在场景id */
  currentSceneId: number
  /** 进场/切换进行中, 期间禁用所有操作 */
  busy: boolean
  onEnter: (scene_id: number) => void
  onClose: () => void
}

/** 场景尺寸(格), 取地形字符串的行数与列数 */
function SceneSize(scene: MapConfigItem): { width: number; height: number }
{
  if (!scene.rows || scene.rows.length === 0)
  {
    return { width: 0, height: 0 }
  }
  return { width: scene.rows[0].length, height: scene.rows.length }
}

export default function SceneMapModal(props: SceneMapModalProps)
{
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  // 打开时就用当前服务端落点, 不留空占位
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
      setCoordText((prev) => (prev === text ? prev : text))
    }, MAP_REFRESH_MS)
    return () => window.clearInterval(timer)
  }, [grid, tileSize, posRef, remotesRef, viewSizeRef])

  return (
    <div className="mmo-map-mask" onClick={props.onClose}>
      <div className="mmo-map-modal" onClick={(event) => event.stopPropagation()}>
        <header className="mmo-map-modal-head">
          <div>
            <h3>世界地图</h3>
            <p>选择场景前往, 跨服场景会自动迁移会话</p>
          </div>
          <button className="mmo-map-close" onClick={props.onClose} aria-label="关闭">×</button>
        </header>

        <div className="mmo-map-modal-body">
          <section className="mmo-map-preview">
            <canvas ref={canvasRef} width={MAP_CANVAS_SIZE} height={MAP_CANVAS_SIZE} />
            <div className="mmo-map-preview-meta">
              <span className="mmo-map-preview-coord">坐标 {coordText}</span>
            </div>
          </section>

          <section className="mmo-map-scenes">
            {props.scenes.map((scene) =>
            {
              const size = SceneSize(scene)
              const is_cross = scene.scene_type === SceneType.Cross
              const is_current = scene.map_id === props.currentSceneId
              const disabled = props.busy || is_current
              let action_text = '前往'
              if (is_current)
              {
                action_text = '当前所在'
              }
              else if (props.busy)
              {
                action_text = '处理中...'
              }
              return (
                <button
                  key={scene.map_id}
                  className={`mmo-scene-card${is_current ? ' is-current' : ''}`}
                  onClick={() => props.onEnter(scene.map_id)}
                  disabled={disabled}
                >
                  <span className="mmo-scene-card-name">{scene.name}</span>
                  <span className="mmo-scene-card-meta">
                    {size.width}×{size.height}
                    <em className={is_cross ? 'is-cross' : 'is-local'}>
                      {is_cross ? '跨服' : '归属服'}
                    </em>
                  </span>
                  <span className="mmo-scene-card-action">{action_text}</span>
                </button>
              )
            })}
            {props.scenes.length === 0 && (
              <p className="mmo-map-empty">场景表为空</p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
