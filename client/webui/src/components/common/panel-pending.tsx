// ====================================================================
//  面板数据占位
//  服务端数据没到时统一显示这一块, 既不抛错也不渲染默认值
// ====================================================================

import PanelShell from './panel-shell'

export interface PanelPendingProps
{
  title: string
  className?: string
  /** 提示文案, 默认按"正在同步"展示 */
  text?: string
  /** 失败原因, 非空时按错误样式展示 */
  error?: string
}

export default function PanelPending({ title, className, text, error }: PanelPendingProps)
{
  return (
    <PanelShell title={title} className={className}>
      <div className={`panel-pending${error ? ' is-error' : ''}`}>
        {error ? `数据加载失败: ${error}` : (text ?? '正在同步服务器数据...')}
      </div>
    </PanelShell>
  )
}
