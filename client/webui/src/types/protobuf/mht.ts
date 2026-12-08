// ============================================================
//  此文件脚本自动生成 请勿手动修改
//  来源: generate_protobuf
// ============================================================

// ==================== MHT 协议号常量 ====================

export const MHT = {
  MHT_SERVER_CONNECT_RESULT: 1,  // 网关→前端: 服务器连接结果 / 断线通知
  MHT_HEARTBEAT: 100,  // 服务器心跳
  MHT_SERVER_GLOBAL_DATA_C: 101,  // 服务器基础数据请求
  MHT_SERVER_GLOBAL_DATA_S: 102,  // 服务器基础数据返回
  MHT_GLOBAL_DATA_DB_C: 103,  // lua全局数据请求
  MHT_GLOBAL_DATA_DB_S: 104,  // lua全局数据返回
  MHT_ARENA_DB_C: 105,  // 竞技场数据库请求
  MHT_ARENA_DB_S: 106,  // 竞技场数据库返回
  MHT_RANK_DB_C: 107,  // 排行榜数据库请求
  MHT_RANK_DB_S: 108,  // 排行榜数据库返回
  MHT_ACTIVITY_STATE_DB_C: 109,  // 活动状态请求
  MHT_ACTIVITY_STATE_DB_S: 110,  // 活动状态返回
  MHT_SAVE_ROLE_DATA_C: 1000,  // 保存角色信息请求
  MHT_SAVE_ROLE_DATA_S: 1001,  // 保存角色信息返回
  MHT_INIT_ROLE_DATA_C: 1002,  // 初始化角色信息请求
  MHT_INIT_ROLE_DATA_S: 1003,  // 初始化角色信息返回
  MHT_SAVE_MULTIPLE_ROLE_DATA_C: 1004,  // 保存角色信息请求 PE_SaveRoleData_C
  MHT_SAVE_MULTIPLE_ROLE_DATA_S: 1005,  // 保存角色信息返回 PE_SaveRoleData_C
  MHT_INIT_MULTIPLE_ROLE_DATA_C: 1006,  // 初始化角色信息请求 PE_InitRoleData_C
  MHT_INIT_MULTIPLE_ROLE_DATA_S: 1007,  // 初始化角色信息返回 PE_InitRoleData_C
  MHT_CHAT_DB_C: 1008,  // 聊天数据库请求
  MHT_CHAT_DB_S: 1009,  // 聊天数据库返回
  MHT_SESSION_BIND_S: 1010,  // 逻辑服 -> 网关: 绑定会话角色
  MHT_SESSION_MIGRATE_S: 1011,  // 逻辑服 -> 网关: 迁移会话到目标节点
  MHT_SESSION_AUTH_CS: 1012,  // 网关 -> 逻辑服: 迁移会话认证
  MHT_SESSION_AUTH_SC: 1013,  // 逻辑服 -> 网关: 迁移会话认证结果
  MHT_SESSION_MIGRATE_FAIL_S: 1014,  // 网关 -> 逻辑服: 会话迁移失败 当前后端需按快照收回角色
  MHT_UE_SERVER_REGISTER: 10001,  // UE服注册
  MHT_UE_SERVER_HEARTBEAT: 10002,  // UE服心跳
  MHT_UE_SERVER_COMMAND: 10003,  // UE服cmd
  MHT_UE_SERVER_STATUS: 10004,  // UE服状态
  MHT_UE_SERVER_REGISTER_TOKEN_AND_ROLE_DATA: 10005,  // 向战UE服注册角色信息
  MHT_UE_SAVE_ROLE_DATA: 10006,  // UE服保存角色信息
  MHT_UE_KICK_OUT_ROLE: 10007,  // UE服踢出玩家
  MHT_LOGIN_CS: 20000,  // 角色登录请求
  MHT_LOGIN_SC: 20001,  // 角色登录返回
  MHT_USER_HEARTBEAT: 20005,  // 角色心跳
  MHT_CHAT_CS: 20006,  // 聊天请求
  MHT_CHAT_SC: 20007,  // 聊天返回
  MHT_RANK_CS: 20008,  // 通用排行榜请求
  MHT_RANK_SC: 20009,  // 通用排行榜返回
  MHT_ARENA_CS: 20010,  // 竞技场请求
  MHT_ARENA_SC: 20011,  // 竞技场返回
  MHT_ARENA_BATTLE_LOG_SC: 20012,  // 竞技场战斗日志返回
  MHT_UE_SERVER_CS: 20013,  // ue请求
  MHT_UE_SERVER_SC: 20014,  // ue返回
  MHT_GAS_BATTLE_CS: 20015,  // gas战斗cmd请求
  MHT_GAS_BATTLE_SC: 20016,  // gas战斗cmd返回
  MHT_MMO_ENTER_SCENE_CS: 30000,  // 进入场景请求
  MHT_MMO_LEAVE_SCENE_CS: 30001,  // 离开场景请求
  MHT_MMO_MOVE_CS: 30002,  // 移动请求
  MHT_MMO_STOP_MOVE_CS: 30003,  // 停止移动请求
  MHT_MMO_SYNC_ENTITY_SC: 30004,  // 实体进入视野同步
  MHT_MMO_SYNC_LEAVE_ENTITY_SC: 30005,  // 实体离开视野同步
  MHT_MMO_SYNC_MOVE_SC: 30006,  // 实体移动同步
  MHT_MMO_ATTACK_CS: 30007,  // 普通攻击请求
  MHT_MMO_SKILL_CS: 30008,  // 释放技能请求
  MHT_MMO_DAMAGE_SC: 30009,  // 伤害同步
  MHT_MMO_ROLE_STATE_SC: 30010,  // 角色状态同步
  MHT_SCENE_ENTER_CS: 30011,  // 客户端 -> 当前节点: 申请进入场景
  MHT_SCENE_ENTER_SC: 30012,  // 当前节点 -> 客户端: 场景切换结果
  MHT_SCENE_LEAVE_CS: 30013,  // 客户端 -> 当前节点: 申请退出当前跨服场景, 结算完成后回包
  MHT_SCENE_LEAVE_SC: 30014,  // 当前节点 -> 客户端: 退出场景结果
  MHT_SCENE_KICK_SC: 30015,  // 当前节点 -> 客户端: 承载场景失效 玩家被送回归属服场景 跨服节点崩溃或会话迁移失败时下发 客户端按 scene_id 重新进入归属服场景
  MHT_SYNC_ROLE_INFO_REQ_CS: 30016,  // 角色数据请求
  MHT_SYNC_ROLE_INFO_RET_SC: 30017,  // 角色数据返回
  MHT_SYNC_KNAPSACK_DATA_SC: 30018,  // 背包数据同步
  MHT_SYNC_ROLE_EXTRA_DATA_SC: 30019,  // 角色额外数据同步
  MHT_SYNC_TASK_DATA_SC: 30020,  // 任务数据同步
  MHT_SYNC_HERO_DATA_SC: 30021,  // 英雄数据同步
  MHT_SYNC_LINEUP_DATA_SC: 30022,  // 阵容数据同步
  MHT_SYNC_LINEUP_UPDATE_CS: 30023,  // 阵容变更请求
  MHT_USE_ITEM_CS: 30024,  // 使用道具请求
  MHT_USE_ITEM_SC: 30025,  // 使用道具结果
  MHT_GM_CS: 30026,  // GM指令请求
  MHT_GM_SC: 30027,  // GM指令返回
  MHT_ERROR_SC: 30028,  // 通用错误提示 服务器统一错误出口下发 客户端按 err_msg 直接展示 不需要自己映射错误码 错误码定义见 share/errorcode.hpp
  MHT_KICK_OUT_SC: 30029,  // 服务端踢出客户端(顶号等) 客户端收到后必须停止自动重连 只有玩家主动操作才能重新连接
} as const

// ==================== 消息类型映射 ====================

/** msg_type → 消息体类型名 */
export const PROTO_BODY_TYPE: Record<number, string> = {
  1: 'P_ServerConnectResult',
  100: 'P_DBHeartbeat',
  101: 'P_ServerlDataDb_C',
  102: 'P_ServerlDataDb_S',
  103: 'P_GlobalDataDb_C',
  104: 'P_GlobalDataDb_S',
  105: 'P_ArenaDb_C',
  106: 'P_ArenaDb_S',
  107: 'P_RankDb_C',
  108: 'P_RankDb_S',
  109: 'P_ActivityStateDb_C',
  110: 'P_ActivityStateDb_S',
  1000: 'P_SaveRoleData_C',
  1001: 'P_SaveRoleData_S',
  1002: 'P_InitRoleData_C',
  1003: 'P_InitRoleData_S',
  1004: 'P_SaveMultipleRoleData_C',
  1005: 'P_SaveMultipleRoleData_S',
  1006: 'P_InitMultipleRoleData_C',
  1007: 'P_InitMultipleRoleData_S',
  1008: 'P_ChatDb_C',
  1009: 'P_ChatDb_S',
  1010: 'P_SessionBind_S',
  1011: 'P_SessionMigrate_S',
  1012: 'P_SessionAuth_CS',
  1013: 'P_SessionAuth_SC',
  1014: 'P_SessionMigrateFail_S',
  10001: 'P_UeServerRegister',
  10002: 'P_UeServerHeartbeat',
  10003: 'P_UeServerCommand',
  10004: 'P_UeServerStatus',
  10005: 'P_UeServerRegisterTokenAndRoleData',
  10006: 'P_UeServerSaveRoleData',
  10007: 'P_UeServerKickOutRole',
  20000: 'P_LoginReq_CS',
  20001: 'P_LoginReq_SC',
  20005: 'P_UserHeartbeat',
  20006: 'P_Chat_CS',
  20007: 'P_Chat_SC',
  20008: 'P_Rank_CS',
  20009: 'P_Rank_SC',
  20010: 'P_Arena_CS',
  20011: 'P_Arena_SC',
  20012: 'P_ArenaBattleLog_SC',
  20013: 'P_UeServer_CS',
  20014: 'P_UeServer_SC',
  20015: 'P_GasBattle_CS',
  20016: 'P_GasBattle_SC',
  30000: 'P_MmoEnterScene_CS',
  30001: 'P_MmoLeaveScene_CS',
  30002: 'P_MmoMove_CS',
  30003: 'P_MmoStopMove_CS',
  30004: 'P_MmoSyncEntity_SC',
  30005: 'P_MmoSyncLeaveEntity_SC',
  30006: 'P_MmoSyncMove_SC',
  30007: 'P_MmoAttack_CS',
  30008: 'P_MmoSkill_CS',
  30009: 'P_MmoDamage_SC',
  30010: 'P_MmoRoleState_SC',
  30011: 'P_SceneEnter_CS',
  30012: 'P_SceneEnter_SC',
  30013: 'P_SceneLeave_CS',
  30014: 'P_SceneLeave_SC',
  30015: 'P_SceneKick_SC',
  30016: 'P_SyncRoleInfoReq_CS',
  30017: 'P_SyncRoleInfoRet_SC',
  30018: 'P_SyncKnapsackData_SC',
  30019: 'P_SyncRoleExtraData_SC',
  30020: 'P_SyncTaskData_SC',
  30021: 'P_SyncHeroData_SC',
  30022: 'P_SyncLineupData_SC',
  30023: 'P_SyncLineupUpdate_CS',
  30024: 'P_UseItem_CS',
  30025: 'P_UseItem_SC',
  30026: 'P_GM_CS',
  30027: 'P_GM_SC',
  30028: 'P_Error_SC',
  30029: 'P_KickOut_SC',
}

