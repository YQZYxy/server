// ====================================================================
//  通用气泡菜单
// ====================================================================

/** 气泡菜单项 */
export interface BubbleMenuItem
{
  key: string
  icon: string
  label: string
  onClick: () => void
}

/** 气泡菜单属性 */
export interface BubbleMenuProps
{
  open: boolean
  items: BubbleMenuItem[]
  onClose: () => void
}

export default function BubbleMenu({ open, items, onClose }: BubbleMenuProps)
{
  if (!open) return null

  return (
    <>
      <div className="bubble-backdrop" onClick={onClose} />
      <div className="bubble-menu">
        {items.map((item) => (
          <div
            key={item.key}
            className="bubble-item"
            onClick={() =>
            {
              onClose()
              item.onClick()
            }}
          >
            <span className="bubble-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </>
  )
}
