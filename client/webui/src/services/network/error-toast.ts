// ====================================================================
//  服务器统一错误提示
//  服务端下发错误码 + 已本地化文本 客户端直接展示 不需要自己映射错误码
// ====================================================================

import gameSocket from './connection'
import { MHT } from '@/types/protobuf/mht'
import { gameStore } from '@/store/game-store'

gameSocket.onMessage<any>(MHT.MHT_ERROR_SC, (body) =>
{
  const errMsg = body?.err_msg
  if (!errMsg) return
  // 收到明确错误说明当前等待中的业务请求已结束 先退出等待态再提示 否则遮罩会一直挡住
  gameStore.getState().setLoading(false)
  gameStore.getState().showToast(errMsg, 'error')
})
