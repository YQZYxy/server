// ====================================================================
//  协议字段读取工具
//  字段缺失或非法时直接抛错, 不返回默认值掩盖服务端问题
// ====================================================================

/** 读取必填数值字段 */
export function RequiredNumber(value: unknown, field: string): number
{
  if (value === undefined || value === null)
  {
    throw new Error(`协议字段缺失: ${field}`)
  }
  const num = Number(value)
  if (Number.isNaN(num))
  {
    throw new Error(`协议字段非法: ${field}=${String(value)}`)
  }
  return num
}

/** 读取必填字符串字段 */
export function RequiredString(value: unknown, field: string): string
{
  if (value === undefined || value === null)
  {
    throw new Error(`协议字段缺失: ${field}`)
  }
  return String(value)
}
