// ====================================================================
//  战斗模块
// ====================================================================

import { logParsedReport } from './replay-parser'
import gameSocket from '@/services/network/connection'
import { MHT } from '@/types'
import { gameStore } from '@/store/game-store'
import type { P_GasBattle_SC, PB_BattleMatchResult } from '@/types'

function bytesToString(val: unknown): string {
  if (!val) return ''
  if (typeof val === 'string') return val
  const u8 = val instanceof Uint8Array ? val : new Uint8Array(val as number[])
  return new TextDecoder('utf-8').decode(u8)
}

// 外部模块回调: 按战斗类型分组, 避免各模块收到无关类型的战报
const _battleCallbacks = new Map<number, Set<(body: P_GasBattle_SC) => void>>()

/** 注册指定战斗类型的战报回调(收到战报协议后调用) */
export function onBattleResult(
  battleType: number,
  cb: (body: P_GasBattle_SC) => void,
): () => void {
  let callbacks = _battleCallbacks.get(battleType)
  if (!callbacks) {
    callbacks = new Set()
    _battleCallbacks.set(battleType, callbacks)
  }
  callbacks.add(cb)
  return () => offBattleResult(battleType, cb)
}

/** 移除指定战斗类型的战报回调 */
export function offBattleResult(battleType: number, cb: (body: P_GasBattle_SC) => void): void {
  const callbacks = _battleCallbacks.get(battleType)
  if (!callbacks) return
  callbacks.delete(cb)
  if (callbacks.size === 0) _battleCallbacks.delete(battleType)
}

/** 按战斗类型分发战报, 只回调对应类型的监听者 */
function dispatchBattleResult(body: P_GasBattle_SC): void {
  const callbacks = _battleCallbacks.get(body.battle_type ?? 0)
  if (!callbacks) return
  callbacks.forEach(cb => cb(body))
}

// 路由跳转(收到战报后自动跳到 /battle-field)
let _navigate: ((path: string, options?: { state?: any }) => void) | null = null

// 注册导航函数(在 App 挂载时调用)
export function setBattleNavigate(fn: (path: string, options?: { state?: any }) => void) {
  _navigate = fn
}

// 最近一次战斗请求发送时刻, 计算响应耗时
let _battleSendTime = 0
// 战斗响应超时计时器
let _battleTimer: number | null = null

/** 战斗请求等待响应的超时(ms) */
const BATTLE_RESPONSE_TIMEOUT_MS = 15000

function ClearBattleTimer(): void
{
  if (_battleTimer !== null)
  {
    window.clearTimeout(_battleTimer)
    _battleTimer = null
  }
}

// 系列战斗聚合结果
export interface BattleSeriesResult {
  sc: P_GasBattle_SC       // 合并下发的 SC
  total: number            // 总场次
  win: number              // 已获胜场数
  seriesResult: number     // 总结果: PE_BattleResultType(1=胜 2=负 4=平)
}

// 将 SC.matches[] 中各场战报字节串转字符串
function stringifyMatches(sc: P_GasBattle_SC): P_GasBattle_SC {
  const matches = (sc as any).matches.map((m: any) => {
    logParsedReport(bytesToString(m.replay_text), '战报解析')
    return {
      ...m,
      replay_text: bytesToString(m.replay_text),
      report_key: bytesToString(m.report_key),
    }
  })
  return { ...sc, matches } as P_GasBattle_SC
}

// 向服务器发送战斗请求,统一入口
// targetId: 主线=关卡ID, 竞技场=对手UID
export function sendBattle(battleType: number, targetId: number, reportKey = '') {
  const isReplay = reportKey !== ''
  _battleSendTime = performance.now()
  console.log(`[Battle] 发送战斗请求: battle_type=${battleType}, target_id=${targetId}, t=${_battleSendTime.toFixed(2)}ms`)
  gameSocket.send(MHT.MHT_GAS_BATTLE_CS, {
    req_type: isReplay ? 1 : 0,
    battle_type: isReplay ? 0 : battleType,
    target_id: targetId,
    ...(isReplay ? { report_key: reportKey } : {}),
  })

  // 服务端不回应时不能让玩家一直停在加载态
  ClearBattleTimer()
  _battleTimer = window.setTimeout(() =>
  {
    _battleTimer = null
    gameStore.getState().setLoading(false)
    gameStore.getState().showToast('战斗请求超时, 请重试', 'error')
  }, BATTLE_RESPONSE_TIMEOUT_MS)
}

// 模块加载时直接注册,确保任何战斗响应都能被收到
gameSocket.onMessage(MHT.MHT_GAS_BATTLE_SC, (body: P_GasBattle_SC) => {
  const recvTime = performance.now()
  const costMs = _battleSendTime > 0 ? (recvTime - _battleSendTime).toFixed(2) : '?'
  console.log(`[Battle] 收到战报响应: t=${recvTime.toFixed(2)}ms, 距发送=${costMs}ms`)

  ClearBattleTimer()
  gameStore.getState().setLoading(false)

  const matches_raw = (body as any).matches
  if (!Array.isArray(matches_raw) || matches_raw.length === 0)
  {
    gameStore.getState().showToast('战报数据异常, 缺少对局记录', 'error')
    return
  }

  // 1 战报回放不回调外部 0是战斗
  if (body.ret_type == 0) dispatchBattleResult(body)

  // 战报统一从 matches 数组取(单场1个, 系列N个, 战报查询1个), 战报字节转字符串
  const sc = stringifyMatches(body)
  const matches = (sc as any).matches as PB_BattleMatchResult[]
  const total = sc.total_matches ?? matches.length

  // ---- 战报回放 / 单场: 只有 1 场----
  if (sc.ret_type == 1 || matches.length <= 1) {
    _navigate?.('/battle-field', { state: { battleResult: matches[0] } })
    return
  }

  // ---- 系列战斗总结果 ----
  const series: BattleSeriesResult = {
    sc,
    total,
    win: sc.win_matches ?? 0,
    seriesResult: sc.series_result ?? 0,
  }
  console.log(`[Battle] 系列战斗结果: total=${series.total}, win=${series.win}, result=${series.seriesResult}`)
  _navigate?.('/battle-field', { state: { battleSeries: series } })
})
