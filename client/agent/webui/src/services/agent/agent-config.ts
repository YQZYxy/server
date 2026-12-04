import type { AgentConfig } from '@/types'

// Agent 前端独立存储键, 与游戏 webui 不再共享
const STORAGE_KEYS = {
  CONFIG: 'xiaoyu_config',
  URL_HISTORY: 'xiaoyu_url_history',
  KEY_HISTORY: 'xiaoyu_key_history',
  MODEL_HISTORY: 'xiaoyu_model_history',
} as const

// 默认直接连当前页面所在主机的 Agent 服务, 开发环境由 Vite 代理到 9527
function DefaultAgentHost(): string
{
  if (typeof window === 'undefined' || !window.location.hostname)
  {
    return '127.0.0.1'
  }
  return window.location.hostname
}

function DefaultAgentPort(): number
{
  if (typeof window === 'undefined')
  {
    return 9527
  }
  const port = Number(window.location.port)
  return port > 0 ? port : 9527
}

const DEFAULT_CONFIG: AgentConfig = {
  apiUrl: 'https://api.deepseek.com/v1',
  apiKey: '',
  model: 'deepseek-v4-flash',
  agentHost: DefaultAgentHost(),
  agentPort: DefaultAgentPort(),
  temperature: 0.7,
  maxTokens: 4096,
  agentMode: 'chat',
  customInstructions: '',
  skillFilterMode: 'all',
  skillTags: null,
  skillNames: null,
  toolFilterMode: 'all',
  toolTags: null,
  toolNames: null,
}

let cachedConfig: AgentConfig | null = null

export function loadConfig(): AgentConfig {
  if (cachedConfig) return { ...cachedConfig }
  const raw = localStorage.getItem(STORAGE_KEYS.CONFIG)
  const saved: Partial<AgentConfig> = raw ? JSON.parse(raw) : {}
  cachedConfig = { ...DEFAULT_CONFIG, ...saved }
  return { ...cachedConfig }
}

export function saveConfig(config: AgentConfig): void {
  cachedConfig = { ...config }
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config))
}

export function getDefaultConfig(): AgentConfig {
  return { ...DEFAULT_CONFIG }
}

// Agent服务地址, 客户端可自行配置 agent 的 IP/端口进行直连
export function getAgentBaseUrl(): string {
  const cfg = loadConfig()
  return `http://${cfg.agentHost}:${cfg.agentPort}`
}

// 历史输入记录存储 (URL / Key / Model)
function getHistory(key: string): string[] {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) : []
}

function saveToHistory(storageKey: string, value: string): void {
  if (!value) return
  const history = getHistory(storageKey)
  const updated = [value, ...history.filter(v => v !== value)].slice(0, 10)
  localStorage.setItem(storageKey, JSON.stringify(updated))
}

export function getUrlHistory(): string[] { return getHistory(STORAGE_KEYS.URL_HISTORY) }
export function saveUrlToHistory(url: string): void { saveToHistory(STORAGE_KEYS.URL_HISTORY, url) }

export function getApiKeyHistory(): string[] { return getHistory(STORAGE_KEYS.KEY_HISTORY) }
export function saveApiKeyToHistory(key: string): void { saveToHistory(STORAGE_KEYS.KEY_HISTORY, key) }

export function getModelHistory(): string[] { return getHistory(STORAGE_KEYS.MODEL_HISTORY) }
export function saveModelToHistory(model: string): void { saveToHistory(STORAGE_KEYS.MODEL_HISTORY, model) }

export async function syncConfigToServer(
  apiUrl: string,
  apiKey: string
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch(getAgentBaseUrl() + '/agent/config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ api_url: apiUrl, api_key: apiKey }),
  })
  const data = await res.json()
  if (res.ok) return { ok: true }
  return { ok: false, error: data.error }
}
