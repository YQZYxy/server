// ====================================================================
//  ArenaStore - 竞技场状态管理
// ====================================================================

import { create } from 'zustand'
import type {
  P_Arena_SC,
  PB_ArenaOpponentInfo,
  PB_ArenaBattleLog,
  P_ArenaBattleLog_SC,
} from '@/types'

interface ArenaState {
  /** 是否已收到过服务端竞技场数据, false 时界面只显示加载态 */
  synced: boolean

  // 服务端下发的基础数据, 未同步前为 null
  score: number | null
  /** 今日剩余挑战次数 */
  remainChallenge: number | null
  /** 今日剩余免费刷新次数 */
  remainFreeRefresh: number | null

  // 对手列表
  opponents: PB_ArenaOpponentInfo[]

  // 战斗日志
  battleLogs: PB_ArenaBattleLog[]

  // 界面状态
  showArena: boolean
  showRank: boolean
  showOpponentDetail: boolean
  selectedOpponent: PB_ArenaOpponentInfo | null
  showBattleLog: boolean

  // 动作
  setArenaInfo: (data: P_Arena_SC) => void
  setOpponents: (opponents: PB_ArenaOpponentInfo[]) => void
  setBattleLogsData: (data: P_ArenaBattleLog_SC) => void
  setShowArena: (v: boolean) => void
  setShowRank: (v: boolean) => void
  setShowOpponentDetail: (opponent: PB_ArenaOpponentInfo | null) => void
  setShowBattleLog: (v: boolean) => void
  resetArena: () => void
}

export const arenaStore = create<ArenaState>((set) => ({
  synced: false,
  score: null,
  remainChallenge: null,
  remainFreeRefresh: null,
  opponents: [],
  battleLogs: [],
  showArena: false,
  showRank: false,
  showOpponentDetail: false,
  showBattleLog: false,
  selectedOpponent: null,

  setArenaInfo: (data) => set({
    synced: true,
    score: data.score ?? 0,
    remainChallenge: data.remain_daily_challenge ?? 0,
    remainFreeRefresh: data.remain_daily_free_refresh ?? 0,
    opponents: data.opponents ?? [],
  }),

  setOpponents: (opponents) => set({ opponents }),

  // 从P_ArenaBattleLog_SC设置战斗日志
  setBattleLogsData: (data) => set({
    battleLogs: data.battle_logs ?? [],
  }),

  setShowArena: (v) => set({ showArena: v }),
  setShowRank: (v) => set({ showRank: v }),
  setShowOpponentDetail: (opponent) => set({
    showOpponentDetail: opponent !== null,
    selectedOpponent: opponent,
  }),
  setShowBattleLog: (v) => set({ showBattleLog: v }),

  resetArena: () => set({
    synced: false,
    score: null,
    remainChallenge: null,
    remainFreeRefresh: null,
    opponents: [],
    battleLogs: [],
    showRank: false,
    showOpponentDetail: false,
    showBattleLog: false,
    selectedOpponent: null,
  }),
}))
