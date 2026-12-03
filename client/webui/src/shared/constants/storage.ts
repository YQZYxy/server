// ====================================================================
//  本地存储键统一管理
//  localStorage / sessionStorage 的所有 key 集中在此定义,
//  业务代码禁止散落硬编码键, 防止相同 key 相互覆盖
// ====================================================================

/** localStorage 持久存储键 */
export const LOCAL_STORAGE_KEYS = {
  /** 上次登录的用户名 */
  LOGIN_USERNAME: 'login_username_storage',
  /** GM 指令历史 */
  GM_HISTORY: 'gm_history',
  /** Agent 配置 */
  AGENT_CONFIG: 'xiaoyu_config',
  /** Agent URL 输入历史 */
  AGENT_URL_HISTORY: 'xiaoyu_url_history',
  /** Agent API Key 输入历史 */
  AGENT_KEY_HISTORY: 'xiaoyu_key_history',
  /** Agent 模型输入历史 */
  AGENT_MODEL_HISTORY: 'xiaoyu_model_history',
} as const

/** sessionStorage 会话存储键 */
export const SESSION_STORAGE_KEYS = {
  /** 已选服务器 */
  SELECTED_SERVER: 'selected_server_target',
  /** 重连用户名 */
  RECONNECT_USERNAME: 'reconnect_username',
  /** 重连令牌 */
  RECONNECT_TOKEN: 'reconnect_token',
} as const
