// 端到端验证脚本: WS 连接网关 -> 登录 -> 心跳 -> 断开
// 用法: node verify_ws.mjs
import protobuf from 'protobufjs/minimal.js'
import protobufFull from 'protobufjs'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

protobuf.util.Long = null
protobuf.configure()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const protoPath = path.join(__dirname, '..', '..', 'share', 'proto', 'protocol.proto')
const root = await protobufFull.load(protoPath)

const MessageHead = root.lookupType('PB_MessageHead')
const LoginReqCS = root.lookupType('P_LoginReq_CS')
const LoginReqSC = root.lookupType('P_LoginReq_SC')
const ConnectResult = root.lookupType('P_ServerConnectResult')
const Heartbeat = root.lookupType('P_UserHeartbeat')

const MSG_CONNECT_RESULT = 1
const MSG_LOGIN_CS = 20000
const MSG_LOGIN_SC = 20001
const MSG_HEARTBEAT = 20005

function encode(msgType, bodyType, bodyObj)
{
  const headBytes = MessageHead.encode({ msg_type: msgType }).finish()
  const bodyBytes = bodyObj ? bodyType.encode(bodyObj).finish() : new Uint8Array(0)
  const packet = new Uint8Array(2 + headBytes.length + bodyBytes.length)
  const view = new DataView(packet.buffer)
  view.setUint16(0, headBytes.length, true)
  packet.set(headBytes, 2)
  packet.set(bodyBytes, 2 + headBytes.length)
  return packet
}

function decode(buf)
{
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  const headLen = view.getUint16(0, true)
  const head = MessageHead.decode(buf.slice(2, 2 + headLen))
  const bodyStart = 2 + headLen
  let body = {}
  if (bodyStart < buf.length)
  {
    const type = BODY_TYPE[head.msg_type]
    if (type) body = type.decode(buf.slice(bodyStart))
  }
  return { msgType: head.msg_type, body }
}

const BODY_TYPE = {
  [MSG_CONNECT_RESULT]: ConnectResult,
  [MSG_LOGIN_SC]: LoginReqSC,
}

const username = process.argv[2] || 'verify_user'
const wsUrl = process.argv[3] || 'ws://127.0.0.1:38001/ws'

const ws = new WebSocket(wsUrl)
ws.binaryType = 'arraybuffer'

const timeout = setTimeout(() =>
{
  console.error('FAIL: 验证超时')
  process.exit(1)
}, 15000)

let loggedIn = false

ws.onopen = () => console.log('WS 已连接:', wsUrl)

ws.onmessage = (event) =>
{
  const { msgType, body } = decode(new Uint8Array(event.data))
  if (msgType === MSG_CONNECT_RESULT)
  {
    console.log('收到连接结果:', JSON.stringify(body))
    if (!body.success)
    {
      console.error('FAIL: 网关到逻辑服 TCP 连接失败')
      process.exit(1)
    }
    // 发送登录
    ws.send(encode(MSG_LOGIN_CS, LoginReqCS, { login_user_name: username }))
    console.log('已发送登录请求, 用户名:', username)
  }
  else if (msgType === MSG_LOGIN_SC)
  {
    console.log('收到登录回包:', JSON.stringify(body, (k, v) => (typeof v === 'bigint' ? Number(v) : v)))
    if (body.error_message)
    {
      console.error('FAIL: 登录失败:', body.error_message)
      process.exit(1)
    }
    if (!body.token)
    {
      console.error('FAIL: 登录回包缺少 token')
      process.exit(1)
    }
    loggedIn = true
    // 发一次心跳确认链路
    ws.send(encode(MSG_HEARTBEAT, Heartbeat, { time: Math.floor(Date.now() / 1000) }))
    console.log('已发送心跳, 2 秒后正常退出')
    setTimeout(() =>
    {
      console.log(loggedIn ? 'PASS: 登录 + 心跳验证通过' : 'FAIL')
      ws.close()
      clearTimeout(timeout)
      process.exit(loggedIn ? 0 : 1)
    }, 2000)
  }
}

ws.onerror = (e) =>
{
  console.error('FAIL: WS 错误', e.message || e)
  process.exit(1)
}