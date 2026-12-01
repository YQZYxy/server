// ====================================================================
//  场景进入结构
// ====================================================================

/** 申请进入场景的请求 */
export interface SceneEnterRequest
{
  /** 场景路由标记, 服务器据此决定目标场景网关 */
  scene_id: number
  /** 关联活动id, 0 表示默认场景 */
  activity_id: number
}

/** 服务器下发的场景网关信息 */
export interface SceneGatewayInfo
{
  /** 场景网关主机 */
  host: string
  /** 场景网关端口 */
  port: number
  /** 进入场景网关的认证令牌 */
  token: string
}
