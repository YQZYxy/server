import type { AgentConfig } from '@/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/constants/storage'

const DEFAULT_CONFIG: AgentConfig = {
  apiUrl: 'https://api.deepseek.com/v1',
  apiKey: '',
  model: 'deepseek-v4-flash',
  agentHost: '127.0.0.1',
  agentPort: 9527,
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
  const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.AGENT_CONFIG)
  const saved: Partial<AgentConfig> = raw ? JSON.parse(raw) : {}
  cachedConfig = { ...DEFAULT_CONFIG, ...saved }
  return { ...cachedConfig }
}

export function saveConfig(config: AgentConfig): void {
  cachedConfig = { ...config }
  localStorage.setItem(LOCAL_STORAGE_KEYS.AGENT_CONFIG, JSON.stringify(config))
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

export function getUrlHistory(): string[] { return getHistory(LOCAL_STORAGE_KEYS.AGENT_URL_HISTORY) }
export function saveUrlToHistory(url: string): void { saveToHistory(LOCAL_STORAGE_KEYS.AGENT_URL_HISTORY, url) }

export function getApiKeyHistory(): string[] { return getHistory(LOCAL_STORAGE_KEYS.AGENT_KEY_HISTORY) }
export function saveApiKeyToHistory(key: string): void { saveToHistory(LOCAL_STORAGE_KEYS.AGENT_KEY_HISTORY, key) }

export function getModelHistory(): string[] { return getHistory(LOCAL_STORAGE_KEYS.AGENT_MODEL_HISTORY) }
export function saveModelToHistory(model: string): void { saveToHistory(LOCAL_STORAGE_KEYS.AGENT_MODEL_HISTORY, model) }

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
