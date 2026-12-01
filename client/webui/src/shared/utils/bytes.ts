// ====================================================================
//  字节工具
// ====================================================================

/** 将 protobuf bytes 字段统一转成字符串 */
export function BytesToString(val: unknown): string
{
  if (!val) return ''
  if (typeof val === 'string') return val
  const u8 = val instanceof Uint8Array ? val : new Uint8Array(val as number[])
  return new TextDecoder('utf-8').decode(u8)
}
