import { useState, useEffect, useRef, useCallback } from 'react'
import * as agentApi from '@/services/agent/agent'
import { loadConfig, saveConfig, getAgentBaseUrl, getDefaultConfig } from '@/services/agent/agent-config'
import { ExtractTags, ResolveAgentConfig } from '@/services/agent/agent-filter'
import { useAgentStream } from '@/hooks/use-agent-stream'
import type {
  AgentConfig,
  ToolCallRecord,
  SkillInfo,
  ToolInfo,
  SessionInfo,
  MessageData,
  AssistantBlock,
} from '@/types'
import SessionPanel from '@/components/agent/session-panel'
import SidebarPanel from '@/components/agent/sidebar-panel'
import MessageListPanel from '@/components/agent/message-list-panel'

export default function AgentPage() {
  // 会话状态
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [config, setConfig] = useState<AgentConfig>(getDefaultConfig())
  const [showSidebar, setShowSidebar] = useState(false)
  const [showSessionPanel, setShowSessionPanel] = useState(false)
  const [allSkillTags, setAllSkillTags] = useState<string[]>([])
  const [allToolTags, setAllToolTags] = useState<string[]>([])
  const [skills, setSkills] = useState<SkillInfo[]>([])
  const [tools, setTools] = useState<ToolInfo[]>([])
  const [serverReady, setServerReady] = useState(false)
  const [llmConnected, setLlmConnected] = useState(false)

  const { messages, setMessages, isStreaming, sendMessage, stopStreaming } = useAgentStream({
    config,
    allSkillTags,
    allToolTags,
  })

  const inputRef = useRef<HTMLTextAreaElement>(null)
  const messageListRef = useRef<HTMLDivElement>(null)

  // 加载配置
  useEffect(() => {
    setConfig(loadConfig())

    // 初次尝试加载技能和工具列表
    loadSkillsAndTools()
  }, [])

  // 加载技能和工具列表
  const loadSkillsAndTools = useCallback(async () => {
    const [skillList, toolList] = await Promise.all([
      agentApi.fetchSkills(),
      agentApi.fetchTools(),
    ])
    setSkills(skillList)
    setAllSkillTags(ExtractTags(skillList))
    setTools(toolList)
    setAllToolTags(ExtractTags(toolList))
  }, [])

  // 定期检查服务器连接状态
  const checkStatus = useCallback(async () => {
    try {
      const res = await fetch(getAgentBaseUrl() + '/agent/status')
      if (res.ok) {
        const data = await res.json()
        setLlmConnected(data.llm_connected)
        if (!serverReady) {
          setServerReady(true)
          loadSkillsAndTools()
          setConfig(loadConfig())
        }
      } else {
        setLlmConnected(false)
      }
    } catch (error) {
      console.error('[Agent] 状态检测失败:', error)
      setLlmConnected(false)
    }
  }, [serverReady, loadSkillsAndTools])

  useEffect(() => {
    checkStatus()
    const timer = setInterval(checkStatus, 30000)
    return () => clearInterval(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 初始化会话
  useEffect(() => {
    const init = async () => {
      const sessions = await agentApi.listSessions()
      if (sessions.length > 0) {
        switchToSession(sessions[0].session_id)
      } else {
        const id = agentApi.createSession()
        switchToSession(id, true)
      }
    }
    init()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 切换会话
  const switchToSession = useCallback(async (id: string, skipHistory = false) => {
    if (id === sessionId) return
    stopStreaming()

    setSessionId(id)
    agentApi.setSessionId(id)
    setMessages([])

    if (!skipHistory) {
      const history = await agentApi.getHistory(id)
      const rendered: MessageData[] = []

      // 遍历历史消息，将连续的 assistant 消息合并成一个组
      let assistantBuffer: any[] = []
      for (const msg of history) {
        if (msg.role === 'user') {
          if (assistantBuffer.length > 0) {
            rendered.push(renderAssistantGroup(assistantBuffer))
            assistantBuffer = []
          }
          rendered.push({ role: 'user', content: msg.content! })
        } else {
          assistantBuffer.push(msg)
        }
      }
      if (assistantBuffer.length > 0) {
        rendered.push(renderAssistantGroup(assistantBuffer))
      }

      setMessages(rendered)
    }

    syncConfig()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId])

  const renderAssistantGroup = (msgs: any[]): MessageData => {
    const blocks: AssistantBlock[] = []
    let finalContent = ''

    for (const m of msgs) {
      if (m.role === 'assistant' && m.reasoning_content) {
        // 思考过程 添加一个 reasoning block
        blocks.push({
          type: 'reasoning',
          id: blocks.length,
          label: '思考完成',
          content: m.reasoning_content,
        })
      } else if (m.role === 'tool') {
        // 工具调用 添加一个 tool_call block
        blocks.push({
          type: 'tool_call',
          tool: {
            name: m.name!,
            input: m.tool_input,
            output: m.content!,
            status: 'done',
          },
        })
      }
      // 保留最终回复
      if (m.role === 'assistant' && m.content) {
        finalContent = m.content
      }
    }

    return {
      role: 'assistant',
      content: finalContent,
      blocks,
    }
  }

  // 新建会话
  const newSession = useCallback(async () => {
    const id = agentApi.createSession()
    await switchToSession(id)
  }, [switchToSession])

  // 同步模式配置
  const syncConfig = useCallback(() => {
    const cfg = config
    if (!cfg.agentMode) return

    const resolved = ResolveAgentConfig(cfg, allSkillTags, allToolTags)

    if (cfg.agentMode === 'agent') {
      agentApi.updateSessionConfig({
        agent_mode: 'agent',
        tool_tags: resolved.toolTags,
        tool_names: resolved.toolNames,
        skill_tags: resolved.skillTags,
        skill_names: resolved.skillNames,
      })
    } else {
      agentApi.updateSessionConfig({
        agent_mode: 'chat',
        tool_tags: null,
        tool_names: null,
        skill_tags: null,
        skill_names: null,
      })
    }
  }, [config, allSkillTags, allToolTags])

  // 发送消息
  const handleSend = useCallback(() => {
    const input = inputRef.current
    if (!input) return
    const text = input.value.trim()
    if (!text || isStreaming) return
    input.value = ''
    input.style.height = 'auto'
    sendMessage(text)
  }, [isStreaming, sendMessage])

  // 处理 Enter 发送
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // 切换模式
  const toggleMode = (mode: 'chat' | 'agent') => {
    const next = { ...config, agentMode: mode }
    setConfig(next)
    saveConfig(next)
    syncConfig()
  }

  // 获取当前启用的技能列表
  const getActiveSkills = useCallback(() => {
    if (config.agentMode !== 'agent') return []
    const mode = config.skillFilterMode
    if (mode === 'all') return skills
    if (mode === 'tag') {
      const tags = config.skillTags!
      return skills.filter((s) => (s.tags).some((t) => tags.includes(t)))
    }
    const names = config.skillNames!
    return skills.filter((s) => names.includes(s.name))
  }, [config, skills])

  // 获取当前启用的工具列表
  const getActiveTools = useCallback(() => {
    if (config.agentMode !== 'agent') return []
    const mode = config.toolFilterMode
    if (mode === 'all') return tools
    if (mode === 'tag') {
      const tags = config.toolTags!
      return tools.filter((t) => (t.tags).some((g) => tags.includes(g)))
    }
    const names = config.toolNames!
    return tools.filter((t) => names.includes(t.name))
  }, [config, tools])

  const activeSkills = getActiveSkills()
  const activeTools = getActiveTools()

  // 清理聊天
  const clearChat = () => {
    stopStreaming()
    setMessages([])
  }

  return (
    <div className="agent-root">
      {/* 导航栏 */}
      <div className="agent-navbar">
        <div className="agent-status-indicator">
          <span className={`agent-status-dot${llmConnected ? '' : ' disconnected'}`} />
          <span>{llmConnected ? '已连接' : '未连接'}</span>
        </div>
        <div className="agent-mode-switch">
          <button
            className={`agent-mode-btn${config.agentMode === 'chat' ? ' active' : ''}`}
            onClick={() => toggleMode('chat')}
          >
            💬 Chat
          </button>
          <button
            className={`agent-mode-btn${config.agentMode === 'agent' ? ' active' : ''}`}
            onClick={() => toggleMode('agent')}
          >
            🧠 Agent
          </button>
        </div>
        <div className="agent-navbar-actions">
          <button
            className="agent-btn agent-btn-secondary agent-btn-sm"
            onClick={() => setShowSessionPanel(!showSessionPanel)}
            title="会话列表"
          >
            ☰ 会话
          </button>
          <button
            className="agent-btn agent-btn-secondary agent-btn-sm"
            onClick={() => setShowSidebar(!showSidebar)}
            title="设置"
          >
            ⚙️ 设置
          </button>
        </div>
      </div>

      {/* 主内容 */}
      <div className="agent-main-content">
        {/* 侧边栏 (设置) — 常驻 DOM, 通过 collapsed 控制显隐 */}
        <SidebarPanel
          config={config}
          collapsed={!showSidebar || !config.agentMode}
          onConfigChange={(c) => { setConfig(c); saveConfig(c) }}
          onClose={() => setShowSidebar(false)}
          onSyncSuccess={loadSkillsAndTools}
        />

        {/* 会话面板 — 常驻 DOM, 通过 collapsed 控制显隐 */}
        <SessionPanel
          currentSessionId={sessionId}
          collapsed={!showSessionPanel}
          onSwitchSession={(id) => switchToSession(id)}
          onNewSession={newSession}
        />

        {/* 聊天区域 */}
        <main className="agent-chat-area">
          <div className="agent-chat-header">
            <div className="agent-chat-header-info" id="chatHeaderInfo">
              {config.agentMode === 'agent' ? (
                <>
                  {activeTools.length > 0 && (
                    <div style={{ marginTop: 2 }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>工具: </span>
                      {activeTools.map((t) => (
                        <span
                          key={t.name} className="agent-chat-skill-badge"
                          style={{ background: 'var(--warning)', color: 'var(--bg-primary)' }}
                        >
                          {t.name}
                        </span>
                      ))}
                    </div>
                  )}
                  {activeSkills.length > 0 && (
                    <div style={{ marginTop: 2 }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>技能: </span>
                      {activeSkills.map((s) => (
                        <span key={s.name} className="agent-chat-skill-badge">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  )}
                  {activeTools.length === 0 && activeSkills.length === 0 && (
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}> 无工具</span>
                  )}
                </>
              ) : (
                '纯聊天'
              )}
            </div>
            <div className="agent-chat-header-actions">
              <button
                className="agent-btn agent-btn-danger agent-btn-sm"
                onClick={clearChat}
              >
                🗑️ 清空
              </button>
              <button
                className="agent-btn agent-btn-secondary agent-btn-sm"
                onClick={newSession}
              >
                ＋ 新建会话
              </button>
            </div>
          </div>

          {/* 消息列表 */}
          <MessageListPanel messages={messages} scrollRef={messageListRef} />

          {/* 输入区域 */}
          <div className="agent-input-area">
            <div className="agent-input-wrapper">
              <textarea
                ref={inputRef}
                id="messageInput"
                placeholder="输入消息... (Enter 发送, Shift+Enter 换行)"
                rows={1}
                onKeyDown={handleKeyDown}
                onInput={(e) => {
                  const el = e.currentTarget
                  el.style.height = 'auto'
                  el.style.height = Math.min(el.scrollHeight, 140) + 'px'
                }}
              />
            </div>
            <button
              className="agent-btn-send"
              onClick={handleSend}
              disabled={isStreaming}
            >
              {isStreaming ? (
                <span
                  className="agent-spinner"
                  style={{ width: 16, height: 16, borderWidth: 2, display: 'inline-block' }}
                />
              ) : '发送'}
            </button>
            <button
              className="agent-btn-send agent-btn-stop"
              style={{ display: isStreaming ? 'flex' : 'none' }}
              onClick={stopStreaming}
            >
              ⏹ 停止
            </button>
          </div>
        </main>
      </div>

      {/* 移动端遮罩 */}
      <div
        className={`agent-backdrop${showSidebar || showSessionPanel ? ' show' : ''}`}
        onClick={() => { setShowSidebar(false); setShowSessionPanel(false) }}
      />
    </div>
  )
}
