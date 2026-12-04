// ====================================================================
//  Agent 配置筛选
//  把技能/工具筛选规则从页面逻辑中抽离
// ====================================================================

import type { AgentConfig } from '@/types'

/** 提取条目上出现过的标签并去重排序 */
export function ExtractTags(items: Array<{ tags: string[] }>): string[]
{
  const set = new Set<string>()
  items.forEach((item) => item.tags.forEach((tag) => set.add(tag)))
  return Array.from(set).sort()
}

/** 解析实际要发送给服务端的技能/工具配置 */
export function ResolveAgentConfig(
  cfg: AgentConfig,
  allSkillTags: string[],
  allToolTags: string[],
): {
  skillTags: string[] | null
  skillNames: string[] | null
  toolTags: string[] | null
  toolNames: string[] | null
}
{
  if (cfg.agentMode !== 'agent')
  {
    return { skillTags: null, skillNames: null, toolTags: null, toolNames: null }
  }

  let skillTags: string[] | null = null
  let skillNames: string[] | null = null
  const skillMode = cfg.skillFilterMode
  if (skillMode === 'tag')
  {
    skillTags = (cfg.skillTags && cfg.skillTags.length > 0) ? cfg.skillTags : null
  }
  else if (skillMode === 'manual')
  {
    skillNames = (cfg.skillNames && cfg.skillNames.length > 0) ? cfg.skillNames : null
  }
  else if (skillMode === 'all')
  {
    // all 模式: 发送全部标签
    skillTags = (allSkillTags && allSkillTags.length > 0) ? allSkillTags : null
  }
  else
  {
    throw new Error(`未知技能筛选模式: ${skillMode}`)
  }

  let toolTags: string[] | null = null
  let toolNames: string[] | null = null
  const toolMode = cfg.toolFilterMode
  if (toolMode === 'tag')
  {
    toolTags = (cfg.toolTags && cfg.toolTags.length > 0) ? cfg.toolTags : null
  }
  else if (toolMode === 'manual')
  {
    toolNames = (cfg.toolNames && cfg.toolNames.length > 0) ? cfg.toolNames : null
  }
  else if (toolMode === 'all')
  {
    // all 模式: 发送全部标签
    toolTags = (allToolTags && allToolTags.length > 0) ? allToolTags : null
  }
  else
  {
    throw new Error(`未知工具筛选模式: ${toolMode}`)
  }

  return { skillTags, skillNames, toolTags, toolNames }
}
