//  竞技场排行榜面板

import { MHT, RankType } from '@/types'
import RankPanel from '@/components/rank/rank-panel'
import type { P_Rank_SC, PB_RankNode } from '@/types'

interface ArenaRankPanelProps {
  onClose: () => void
}

export default function ArenaRankPanel({ onClose }: ArenaRankPanelProps) {
  return (
    <RankPanel<PB_RankNode>
      title="竞技场排行榜"
      rankType={RankType.ARENA}
      responseMsgId={MHT.MHT_RANK_SC}
      transformResponse={(data: P_Rank_SC) => ({
        list: data.rank_list!,
        hasMore: data.has_more!,
        total: data.total!,
      })}
      renderItem={({ item }) => (
        <>
          <div className="rank-avatar">🎭</div>
          <div className="rank-info">
            <div className="rank-name">{item.name}</div>
            <div className="rank-uid">UID: {item.uid}</div>
          </div>
          <div className="rank-value">
            <span className="rank-value-num">{item.value}</span>
            <span className="rank-value-label">分</span>
          </div>
          <div className="arena-rank-power">
            战力: {(item.power ?? 0).toLocaleString()}
          </div>
        </>
      )}
      getHeroes={(item) => item.heroes!}
      onClose={onClose}
    />
  )
}
