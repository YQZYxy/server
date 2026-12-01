// ====================================================================
//  场景网关协议
// ====================================================================

import { MHT } from '@/types/protobuf/mht'

export const SCENE_MESSAGE = {
  /** 客户端 -> 归属服: 申请进入场景 */
  ENTER_CS: MHT.MHT_SCENE_ENTER_CS,
  /** 归属服 -> 客户端: 场景网关地址与令牌 */
  ENTER_SC: MHT.MHT_SCENE_ENTER_SC,
  /** 客户端 -> 场景网关: 会话认证 */
  AUTH_CS: MHT.MHT_SCENE_AUTH_CS,
  /** 场景网关 -> 客户端: 会话认证结果 */
  AUTH_SC: MHT.MHT_SCENE_AUTH_SC,
} as const
