// ====================================================================
//  Canvas 视口自适应
//  画布像素尺寸跟容器走, 逻辑尺寸统一用 CSS 像素, 高分屏按 DPR 放大
//  渲染方读取 viewSizeRef 即可, 不需要自己关心 resize 与 devicePixelRatio
// ====================================================================

import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

export interface CanvasViewport
{
  /** 逻辑宽度(CSS 像素) */
  width: number
  /** 逻辑高度(CSS 像素) */
  height: number
  /** 设备像素比, 绘制前用它做 setTransform */
  dpr: number
}

/** 画布尺寸跟随容器, 返回逻辑视口信息(不会触发组件重渲染) */
export function useCanvasViewport(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  containerRef: RefObject<HTMLElement | null>,
): RefObject<CanvasViewport>
{
  const viewSizeRef = useRef<CanvasViewport>({ width: 1, height: 1, dpr: 1 })

  useEffect(() =>
  {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas)
    {
      return
    }

    const applySize = () =>
    {
      const rect = container.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      // 容器可能被 flex 压成 0, 兜一个最小值避免除零与空画布
      const width = Math.max(1, Math.floor(rect.width))
      const height = Math.max(1, Math.floor(rect.height))
      if (viewSizeRef.current.width === width
        && viewSizeRef.current.height === height
        && viewSizeRef.current.dpr === dpr)
      {
        return
      }
      viewSizeRef.current = { width, height, dpr }
      // 像素尺寸按 DPR 放大, 显示尺寸交给 CSS 的 100% 控制
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }

    applySize()
    const observer = new ResizeObserver(applySize)
    observer.observe(container)
    window.addEventListener('resize', applySize)
    return () =>
    {
      observer.disconnect()
      window.removeEventListener('resize', applySize)
    }
  }, [canvasRef, containerRef])

  return viewSizeRef
}
