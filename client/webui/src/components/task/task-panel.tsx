// ====================================================================
//  任务面板
// ====================================================================

import { useState } from 'react'
import { gameStore } from '@/store/game-store'
import gameSocket from '@/services/network/connection'
import { MHT } from '@/types'
import { getTaskConfig, getTaskObjConfig, TaskStatus, TASK_STATUS } from '@/types'
import type { PB_TaskSaveData, TaskConfig, TaskObjConfig } from '@/types'
import PanelShell from '@/components/common/panel-shell'
import PanelPending from '@/components/common/panel-pending'

// 注册任务数据协议
gameSocket.onMessage(MHT.MHT_SYNC_TASK_DATA_SC, (body) => gameStore.setState({ task: body }))

/** 任务配置查找表, 缺失返回 undefined 由调用方报错 */
function FindTaskConfig(configs: TaskConfig[], id: number): TaskConfig | undefined {
  return configs.find(c => c.task_id === id)
}

/** 任务目标配置: 按任务配置里的 objectives 顺序取 */
function ResolveObjectives(task: TaskConfig, obj_configs: TaskObjConfig[]): TaskObjConfig[] {
  return task.objectives
    .map(obj_id => obj_configs.find(o => o.task_obj_id === obj_id))
    .filter((o): o is TaskObjConfig => o !== undefined)
}

export default function TaskPanel() {
  const task = gameStore((s) => s.task)
  const [tab, setTab] = useState<'active' | 'completed'>('active')

  const taskData = task?.task_data
  const task_configs = getTaskConfig()
  const obj_configs = getTaskObjConfig()

  // 服务端数据或配置缺失时都不渲染
  if (!taskData) {
    return <PanelPending title="任务" className="task-panel" />
  }
  if (!task_configs || !obj_configs) {
    return <PanelPending title="任务" className="task-panel" error="任务配置未加载" />
  }

  const activeTasks = taskData.active_tasks ?? {}
  const completedIds = taskData.completed_tasks ?? []

  // 进行中任务列表
  const activeList = Object.entries(activeTasks)
    .filter(([_, data]) => data?.status === TaskStatus.IN_PROGRESS)
    .map(([id, data]) => ({ id: Number(id), data: data as PB_TaskSaveData }))

  // 已完成+已提交任务列表
  const completedList = completedIds.map((id) => ({ id }))

  /** 取任务名与描述报错 */
  const requireTaskConfig = (id: number): TaskConfig => {
    const cfg = FindTaskConfig(task_configs, id)
    if (!cfg) throw new Error(`任务配置缺失: ${id}`)
    return cfg
  }

  return (
    <PanelShell title="任务" className="task-panel">
      {/* 任务统计 */}
      <div className="task-stats">
        <div className="task-stat">
          <span className="task-stat-value">{activeList.length}</span>
          <span className="task-stat-label">进行中</span>
        </div>
        <div className="task-stat">
          <span className="task-stat-value">{completedList.length}</span>
          <span className="task-stat-label">已完成</span>
        </div>
        <div className="task-stat">
          <span className="task-stat-value">{taskData.max_active}</span>
          <span className="task-stat-label">上限</span>
        </div>
      </div>

      {/* 标签切换 */}
      <div className="task-tabs">
        <button
          className={`task-tab ${tab === 'active' ? 'active' : ''}`}
          onClick={() => setTab('active')}
        >
          进行中 ({activeList.length})
        </button>
        <button
          className={`task-tab ${tab === 'completed' ? 'active' : ''}`}
          onClick={() => setTab('completed')}
        >
          已完成 ({completedList.length})
        </button>
      </div>

      {/* 任务列表 */}
      <div className="panel-scroll">
        {tab === 'active' ? (
          activeList.length === 0 ? (
            <div className="empty-hint">暂无进行中的任务</div>
          ) : (
            <div className="task-list">
              {activeList.map(({ id, data }) => {
                const task_cfg = requireTaskConfig(id)
                const objList = data.objectives ?? []
                const obj_cfgs = ResolveObjectives(task_cfg, obj_configs)
                const total = obj_cfgs.reduce((sum, o) => sum + (o.required_count || 0), 0)
                const done = objList.reduce((sum, o) => sum + (o.current_count ?? 0), 0)
                const pct = total > 0 ? Math.min(100, (done / total) * 100) : 0
                return (
                  <div key={id} className="task-card">
                    <div className="task-card-header">
                      <span className="task-name">{task_cfg.name}</span>
                      <span className="task-badge" style={{ color: TASK_STATUS[data.status as TaskStatus].color }}>
                        {TASK_STATUS[data.status as TaskStatus].label}
                      </span>
                    </div>
                    <div className="task-desc">{task_cfg.description}</div>

                    {/* 进度条 */}
                    <div className="task-progress-bar">
                      <div className="task-progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="task-progress-text">进度 {done}/{total}</div>

                    {/* 子目标列表 */}
                    {objList.length > 0 && (
                      <div className="task-obj-list">
                        {objList.map((obj, i) => {
                          const obj_cfg = obj_cfgs[i]
                          return (
                            <div key={i} className={`task-obj ${obj.completed ? 'done' : ''}`}>
                              <span className="task-obj-icon">{obj.completed ? '✅' : '⬜'}</span>
                              <span className="task-obj-text">
                                {obj_cfg?.description ?? `目标 ${i + 1}`}: {obj.current_count ?? 0}/{obj_cfg?.required_count ?? 0}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )
        ) : (
          completedList.length === 0 ? (
            <div className="empty-hint">暂无已完成的任务</div>
          ) : (
            <div className="task-list">
              {completedList.map(({ id }) => {
                const task_cfg = requireTaskConfig(id)
                return (
                  <div key={id} className="task-card completed">
                    <div className="task-card-header">
                      <span className="task-name">{task_cfg.name}</span>
                      <span className="task-badge" style={{ color: '#4CAF50' }}>✅ 已完成</span>
                    </div>
                    <div className="task-desc">{task_cfg.description}</div>
                  </div>
                )
              })}
            </div>
          )
        )}
      </div>
    </PanelShell>
  )
}
