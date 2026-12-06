// ====================================================================
//  竞技场页面
// ====================================================================

import { useCallback, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameStore } from '@/store/game-store'
import { arenaStore } from '@/store/arena/arena-store'
import gameSocket from '@/services/network/connection'
import { MHT, BattleType } from '@/types'
import type { P_Arena_SC } from '@/types'
import OpponentCardPanel from '@/components/arena/opponent-card-panel'
import OpponentDetailPanel from '@/components/arena/opponent-detail-panel'
import ArenaRankPanel from '@/components/arena/arena-rank-panel'
import BattleLogPanel from '@/components/arena/battle-log-panel'
import { onBattleResult, sendBattle } from '@/services/battle'

/** 对手卡片固定展示行数 */
const OPPONENT_CARD_ROWS = 5

export default function ArenaPage() {
  const navigate = useNavigate()
  const synced = arenaStore(s => s.synced)
  const score = arenaStore(s => s.score)
  const remainChallenge = arenaStore(s => s.remainChallenge)
  const remainFreeRefresh = arenaStore(s => s.remainFreeRefresh)
  const opponents = arenaStore(s => s.opponents)
  const showRank = arenaStore(s => s.showRank)
  const showOpponentDetail = arenaStore(s => s.showOpponentDetail)

  const setArenaInfo = arenaStore(s => s.setArenaInfo)
  const setOpponents = arenaStore(s => s.setOpponents)
  const setShowArena = arenaStore(s => s.setShowArena)
  const setShowRank = arenaStore(s => s.setShowRank)

  const showBattleLog = arenaStore(s => s.showBattleLog)
  const setShowBattleLog = arenaStore(s => s.setShowBattleLog)
  const enterDoneRef = useRef(false)

  // 注册协议处理器 + 进入竞技场
  useEffect(() => {
    const arenaHandler = (body: P_Arena_SC) => {
      if (body.ret !== 1) return
      if (body.req_type === 1 || body.req_type === 3) {
        // 服务端主动同步(进入/战后)整体覆盖
        setArenaInfo(body)
      } else if (body.req_type === 2) {
        setOpponents(body.opponents ?? [])
        arenaStore.setState({
          remainFreeRefresh: body.remain_daily_free_refresh ?? 0,
        })
      }
    }

    const offArena = gameSocket.onMessage(MHT.MHT_ARENA_SC, arenaHandler)

    // 注册竞技场战报回调: 积分与次数都由服务端随后推送, 这里不做本地推算
    const unsub = onBattleResult(BattleType.ARENA, () => {
      arenaStore.setState({ showOpponentDetail: false })
    })

    // 首次挂载进入竞技场
    if (!enterDoneRef.current) {
      enterDoneRef.current = true
      gameSocket.send(MHT.MHT_ARENA_CS, { req_type: 1 })
    }

    return () => {
      offArena()
      unsub()
    }
  }, [setArenaInfo, setOpponents])

  // 剩余次数
  const remainingChallenges = remainChallenge ?? 0
  const remainingRefresh = remainFreeRefresh ?? 0

  // 刷新对手
  const handleRefresh = useCallback(() => {
    if (remainingRefresh <= 0) {
      gameStore.getState().showToast('免费刷新次数已用完', 'error')
      return
    }
    gameSocket.send(MHT.MHT_ARENA_CS, { req_type: 2 })
  }, [remainingRefresh])

  // 挑战对手
  const handleChallenge = useCallback((targetUid: number) => {
    if (remainingChallenges <= 0) {
      gameStore.getState().showToast('今日挑战次数已用完', 'error')
      return
    }
    sendBattle(BattleType.ARENA, targetUid)
  }, [remainingChallenges])

  // 返回战斗页面
  const handleBack = useCallback(() => {
    setShowArena(false)
    navigate('/battle')
  }, [navigate, setShowArena])

  return (
    <div className="arena-page">
      {/* ---- 顶部栏 ---- */}
      <div className="arena-topbar">
        <div className="arena-topbar-left">
          <button className="arena-back-btn" onClick={handleBack}>
            ← 返回
          </button>
        </div>
        <div className="arena-topbar-center">
          <h2>⚔️ 竞技场</h2>
        </div>
        <div className="arena-topbar-right">
          <div className="arena-score-display">
            <span className="arena-score-icon">🏆</span>
            <span className="arena-score-value">{synced ? score : '--'}</span>
          </div>
        </div>
      </div>

      {/* ---- 主体区域 ---- */}
      <div className="arena-body">
        {!synced ? (
          <div className="arena-center-area">
            <div className="arena-opponents-title">正在同步竞技场数据...</div>
          </div>
        ) : (
          <>
        {/* 左侧按钮区 */}
        <div className="arena-side left">
          <button
            className="arena-side-btn"
            onClick={() => setShowRank(true)}
          >
            <span className="arena-side-btn-icon">🏆</span>
            <span className="arena-side-btn-label">排行榜</span>
          </button>
          <button
            className="arena-side-btn"
            onClick={() => setShowBattleLog(true)}
          >
            <span className="arena-side-btn-icon">📜</span>
            <span className="arena-side-btn-label">记录</span>
          </button>
        </div>

        {/* 中间-对手列表 */}
        <div className="arena-center-area">
          <div className="arena-opponents-title">可挑战对手</div>
          <div className="arena-opponents-list">
            {Array.from({ length: OPPONENT_CARD_ROWS }, (_, i) => {
              const opp = opponents[i]
              return opp ? (
                <OpponentCardPanel
                  key={opp.uid}
                  opponent={opp}
                  onClick={(o) => arenaStore.getState().setShowOpponentDetail(o)}
                />
              ) : (
                <div key={`empty-${i}`} className="arena-opponent-card arena-opponent-empty">
                  <div className="arena-opponent-avatar">
                    <span className="arena-opponent-hero-icon">❓</span>
                  </div>
                  <div className="arena-opponent-info">
                    <div className="arena-opponent-name">无</div>
                    <div className="arena-opponent-detail">
                      <span>---</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* 刷新按钮(固定在底部) */}
          <div className="arena-refresh-area">
            <div className="arena-refresh-count">剩余免费刷新: {remainingRefresh}次</div>
            <button
              className="arena-refresh-btn"
              onClick={handleRefresh}
              disabled={remainingRefresh <= 0}
            >
              🔄 刷新对手
            </button>
          </div>
        </div>

        {/* 右侧按钮区 */}
        <div className="arena-side right">
          <div className="arena-info-display">
            <div className="arena-info-item">
              <span>剩余挑战</span>
              <span className="arena-info-value">{remainingChallenges}</span>
            </div>
          </div>
        </div>
          </>
        )}
      </div>

      {/* ---- 弹窗 ---- */}
      {showRank && <ArenaRankPanel onClose={() => setShowRank(false)} />}
      {showOpponentDetail && <OpponentDetailPanel onChallenge={handleChallenge} />}
      {showBattleLog && <BattleLogPanel onClose={() => setShowBattleLog(false)} />}
    </div>
  )
}
