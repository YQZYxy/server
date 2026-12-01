// ====================================================================
//  Agent 流式对话
//  把 SSE 流式解析与消息状态维护从页面中抽离
// ====================================================================

import { useCallback, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { SseParser } from '@/services/agent/sse'
import * as agentApi from '@/services/agent/agent'
import { ResolveAgentConfig } from '@/services/agent/agent-filter'
import type { AgentConfig, AssistantMsgState, MessageData } from '@/types'

/** 流式对话参数 */
export interface UseAgentStreamOptions
{
  config: AgentConfig
  allSkillTags: string[]
  allToolTags: string[]
}

/** 流式对话结果 */
export interface UseAgentStreamResult
{
  messages: MessageData[]
  setMessages: Dispatch<SetStateAction<MessageData[]>>
  isStreaming: boolean
  sendMessage: (text: string) => Promise<void>
  stopStreaming: () => void
}

export function useAgentStream({
  config,
  allSkillTags,
  allToolTags,
}: UseAgentStreamOptions): UseAgentStreamResult
{
  const [messages, setMessages] = useState<MessageData[]>([])
  const [isStreaming, setIsStreaming] = useState(false)

  const parserRef = useRef<SseParser | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  // 当前正在构建的 assistant 消息 (blocks 保持 思考→工具→思考→工具→... 的顺序)
  const currentAssistantRef = useRef<AssistantMsgState | null>(null)

  // 刷新 assistant 消息到 state
  const flushAssistantMsg = useCallback(() =>
  {
    const msg = currentAssistantRef.current
    if (!msg) return
    setMessages((prev) =>
    {
      const next = [...prev]
      if (next.length > 0)
      {
        next[next.length - 1] = { // 更新最后一条占位消息
          role: 'assistant',
          content: msg.content,
          isStreaming: msg.streaming,
          blocks: [...msg.blocks],
        }
      }
      return next
    })
  }, [])

  const stopStreaming = useCallback(() =>
  {
    if (currentAssistantRef.current)
    {
      const msg = currentAssistantRef.current
      setMessages((prev) =>
      {
        const next = [...prev]
        if (next.length > 0)
        {
          next[next.length - 1] = {
            role: 'assistant',
            content: msg.content,
            isStreaming: false,
            blocks: [...msg.blocks],
          }
        }
        return next
      })
    }

    setIsStreaming(false)
    parserRef.current?.abort()
    agentApi.cancelReq()
    abortRef.current?.abort()
    parserRef.current = null
    abortRef.current = null
    currentAssistantRef.current = null
  }, [])

  const sendMessage = useCallback(async (text: string) =>
  {
    const content = text.trim()
    if (!content || isStreaming) return

    // 添加用户消息
    setMessages((prev) => [...prev, { role: 'user', content }])

    // 创建 assistant 占位
    let reasoningIdCounter = 0
    const assistantMsg: AssistantMsgState = {
      content: '',
      blocks: [],
      streaming: true,
    }
    currentAssistantRef.current = assistantMsg
    setMessages((prev) => [
      ...prev,
      { role: 'assistant', content: '', isStreaming: true },
    ])

    setIsStreaming(true)
    abortRef.current = new AbortController()

    try
    {
      const cfg = config
      const resolved = ResolveAgentConfig(cfg, allSkillTags, allToolTags)
      const response = await agentApi.sendChatMessage(content, {
        toolTags: resolved.toolTags,
        toolNames: resolved.toolNames,
        customInstructions: cfg.customInstructions,
        temperature: cfg.temperature,
        maxTokens: cfg.maxTokens,
        model: cfg.model,
        skillNames: resolved.skillNames,
        skillTags: resolved.skillTags,
        signal: abortRef.current.signal,
      })

      if (!response.ok)
      {
        const err = await response.json()
        throw new Error(err.error || `HTTP ${response.status}`)
      }

      const parser = new SseParser({
        onReasoningContent: (data) =>
        {
          const msg = currentAssistantRef.current
          if (!msg) return
          // 如果最后一个 block 不是 reasoning, 新增一个
          const lastBlock = msg.blocks[msg.blocks.length - 1]
          if (!lastBlock || lastBlock.type !== 'reasoning')
          {
            reasoningIdCounter++
            msg.blocks.push({
              type: 'reasoning' as const,
              id: reasoningIdCounter,
              label: '正在思考...',
              content: data.content,
            })
          }
          else
          {
            lastBlock.content += data.content
          }
          flushAssistantMsg()
        },
        onReasoningDone: (data) =>
        {
          const msg = currentAssistantRef.current
          if (!msg) return
          // 找到最后一个 reasoning block 并标记完成
          for (let i = msg.blocks.length - 1; i >= 0; i--)
          {
            const block = msg.blocks[i]
            if (block.type === 'reasoning')
            {
              block.label = '思考完成'
              if (data.full_reasoning)
              {
                block.content = data.full_reasoning
              }
              break
            }
          }
          flushAssistantMsg()
        },
        onContent: (chunk) =>
        {
          const msg = currentAssistantRef.current
          if (!msg) return
          msg.content += chunk
          flushAssistantMsg()
        },
        onToolStart: (data) =>
        {
          const msg = currentAssistantRef.current
          if (!msg) return
          msg.blocks.push({
            type: 'tool_call' as const,
            tool: {
              name: data.tool,
              status: 'running',
              input: data.input,
            },
          })
          flushAssistantMsg()
        },
        onToolEnd: (data) =>
        {
          const msg = currentAssistantRef.current
          if (!msg) return
          // 从后往前找最后一个同名 running 的 tool block
          for (let i = msg.blocks.length - 1; i >= 0; i--)
          {
            const block = msg.blocks[i]
            if (block.type === 'tool_call' && block.tool.name === data.tool && block.tool.status === 'running')
            {
              block.tool.status = data.type === 'error' ? 'error' : 'done'
              block.tool.output = data.output
              break
            }
          }
          flushAssistantMsg()
        },
        onDone: (data) =>
        {
          const msg = currentAssistantRef.current
          if (msg && data.content && data.content.length > msg.content.length)
          {
            msg.content = data.content
          }
          if (msg) msg.streaming = false
          flushAssistantMsg()
          setIsStreaming(false)
          currentAssistantRef.current = null
        },
        onError: (errorMsg) =>
        {
          const msg = currentAssistantRef.current
          if (msg)
          {
            msg.content = `❌ ${errorMsg}`
            msg.streaming = false
            flushAssistantMsg()
          }
          setIsStreaming(false)
          currentAssistantRef.current = null
        },
      })

      parserRef.current = parser
      await parser.parse(response.body!, abortRef.current.signal)

      // 空响应
      const msg = currentAssistantRef.current
      if (msg && !msg.content)
      {
        msg.content = '(无响应)'
        msg.streaming = false
        flushAssistantMsg()
        setIsStreaming(false)
        currentAssistantRef.current = null
      }
    }
    catch (error: any)
    {
      if (error.name === 'AbortError')
      {
        // 已由 stopStreaming 处理
      }
      else
      {
        const msg = currentAssistantRef.current
        if (msg)
        {
          msg.content = `❌ ${error.message}`
          msg.streaming = false
          flushAssistantMsg()
        }
        setIsStreaming(false)
        currentAssistantRef.current = null
      }
    }
    finally
    {
      setIsStreaming(false)
      abortRef.current = null
      parserRef.current = null
    }
  }, [config, isStreaming, allSkillTags, allToolTags, flushAssistantMsg])

  return { messages, setMessages, isStreaming, sendMessage, stopStreaming }
}
