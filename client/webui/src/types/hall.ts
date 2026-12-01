// ============================================================
//  大厅面板类型
// ============================================================

/** 面板按钮位置 */
export type PanelSlot = 'left' | 'right' | 'top' | 'up' | 'down'

/** 大厅"更多"气泡入口 */
export interface HallMenuCard
{
  /** 目标路由 */
  path: string
  /** 图标 */
  icon: string
  /** 文字 */
  label: string
}
