// ====================================================================
//  通用侧边按钮
// ====================================================================

/** 侧边按钮属性 */
export interface SideButtonProps
{
  /** 图标, 为空时只显示文字 */
  icon?: string
  /** 按钮文字 */
  label: string
  /** 是否选中 */
  active?: boolean
  /** 按钮基础样式类 */
  className?: string
  /** 是否禁用 */
  disabled?: boolean
  onClick?: () => void
}

export default function SideButton({
  icon,
  label,
  active = false,
  className = 'side-btn',
  disabled = false,
  onClick,
}: SideButtonProps)
{
  const classes = [className, active ? 'active' : ''].filter(Boolean).join(' ')

  return (
    <button className={classes} disabled={disabled} onClick={onClick}>
      {icon ? <span className="side-btn-icon">{icon}</span> : null}
      <span className="side-btn-label">{label}</span>
    </button>
  )
}
