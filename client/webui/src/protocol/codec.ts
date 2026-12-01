// ====================================================================
//  协议包编解码
//  包结构: [2B 消息头长度(LE)][消息头 PB_MessageHead][消息体]
//  该文件只负责二进制转换, 不关心连接与业务
// ====================================================================

import * as protobufTypes from '@/types/protobuf'
import { PB_MessageHead } from '@/types/protobuf'
import { PROTO_BODY_TYPE } from '@/types/protobuf/mht'

/** 消息头长度字段占用的字节数 */
const HEADER_LENGTH_FIELD_BYTES = 2

/** 空消息体 */
const EMPTY_BODY = new Uint8Array(0)

/** 消息体解码选项, 数值统一按 number 返回 */
const BODY_DECODE_OPTIONS = {
  longs: Number,
  enums: Number,
  defaults: true,
  arrays: true,
  objects: true,
} as const

/** msgType -> protobuf 消息体类 */
let bodyTypeCache: Record<number, any> = {}

/** 获取消息体类, 协议号或类型缺失时直接抛错 */
function requireBodyType(msgType: number): any
{
  const cached = bodyTypeCache[msgType]
  if (cached) return cached

  const typeName = PROTO_BODY_TYPE[msgType]
  if (!typeName)
  {
    throw new Error(`未知协议号: ${msgType}`)
  }

  const bodyType = (protobufTypes as any)[typeName]
  if (!bodyType)
  {
    throw new Error(`协议类型未生成: ${typeName} (msgType=${msgType})`)
  }

  bodyTypeCache[msgType] = bodyType
  return bodyType
}

/** 清理消息体类型缓存 (协议热更新时调用) */
export function ClearProtoTypeCache(): void
{
  bodyTypeCache = {}
}

/** 解包结果 */
export interface DecodedPacket
{
  /** 协议号 */
  msgType: number
  /** 消息头 */
  head: PB_MessageHead
  /** 解码后的消息体 */
  body: any
}

/** 编码一个完整数据包 */
export function EncodePacket(
  msgType: number,
  bodyObj: Record<string, any>,
  token: string,
): Uint8Array<ArrayBuffer>
{
  const headObj: any = { msg_type: msgType }
  if (token) headObj.token = token
  const headBytes = PB_MessageHead.encode(PB_MessageHead.create(headObj)).finish()

  let bodyBytes = EMPTY_BODY
  if (bodyObj)
  {
    const bodyType = requireBodyType(msgType)
    bodyBytes = new Uint8Array(bodyType.encode(bodyType.fromObject(bodyObj)).finish())
  }

  const packet = new Uint8Array(HEADER_LENGTH_FIELD_BYTES + headBytes.length + bodyBytes.length)
  const view = new DataView(packet.buffer, packet.byteOffset, packet.byteLength)
  view.setUint16(0, headBytes.length, true)
  packet.set(headBytes, HEADER_LENGTH_FIELD_BYTES)
  packet.set(bodyBytes, HEADER_LENGTH_FIELD_BYTES + headBytes.length)
  return packet
}

/** 解包一个完整数据包, 数据不完整时返回 null */
export function DecodePacket(data: ArrayBuffer): DecodedPacket | null
{
  const buf = new Uint8Array(data)
  if (buf.length < HEADER_LENGTH_FIELD_BYTES) return null

  const headLen = buf[0] | (buf[1] << 8)
  if (headLen <= 0 || HEADER_LENGTH_FIELD_BYTES + headLen > buf.length) return null

  const headBytes = buf.slice(HEADER_LENGTH_FIELD_BYTES, HEADER_LENGTH_FIELD_BYTES + headLen)
  const head = PB_MessageHead.decode(headBytes)
  const msgType = head.msg_type
  if (msgType === null || msgType === undefined)
  {
    throw new Error('消息头缺少 msg_type')
  }

  let body: any = {}
  const bodyStart = HEADER_LENGTH_FIELD_BYTES + headLen
  if (bodyStart < buf.length)
  {
    const bodyType = requireBodyType(msgType)
    const decoded = bodyType.decode(buf.slice(bodyStart))
    body = bodyType.toObject(decoded, BODY_DECODE_OPTIONS)
  }

  return { msgType, head, body }
}
