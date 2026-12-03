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
  MHT_GLOBAL_DATA_DB_C: 103,  // ============================lua全局数据数据库======================================= lua全局数据请求
  MHT_GLOBAL_DATA_DB_S: 104,  // lua全局数据返回
  MHT_ARENA_DB_C: 105,  // ============================竞技场数据库======================================= 竞技场数据库请求
  MHT_ARENA_DB_S: 106,  // 竞技场数据库返回
  MHT_RANK_DB_C: 107,  // ============================排行榜数据库======================================= 排行榜数据库请求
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
  MHT_CHAT_DB_C: 1008,  // ============================聊天数据库======================================= 聊天数据库请求
  MHT_CHAT_DB_S: 1009,  // 聊天数据库返回
  MHT_UE_SERVER_REGISTER: 10001,  // UE服注册
  MHT_UE_SERVER_HEARTBEAT: 10002,  // UE服心跳
  MHT_UE_SERVER_COMMAND: 10003,  // UE服cmd
  MHT_UE_SERVER_STATUS: 10004,  // UE服状态
  MHT_UE_SERVER_REGISTER_TOKEN_AND_ROLE_DATA: 10005,  // 向战UE服注册角色信息
  MHT_UE_SAVE_ROLE_DATA: 10006,  // UE服保存角色信息
  MHT_UE_KICK_OUT_ROLE: 10007,  // UE服踢出玩家
  MHT_MMO_ENTER_SCENE_CS: 20001,  // =============================场景与AOI协议======================================== 进入场景请求
  MHT_MMO_LEAVE_SCENE_CS: 20002,  // 离开场景请求
  MHT_MMO_MOVE_CS: 20003,  // 移动请求
  MHT_MMO_STOP_MOVE_CS: 20004,  // 停止移动请求
  MHT_MMO_SYNC_ENTITY_SC: 20005,  // 实体进入视野同步
  MHT_MMO_SYNC_LEAVE_ENTITY_SC: 20006,  // 实体离开视野同步
  MHT_MMO_SYNC_MOVE_SC: 20007,  // 实体移动同步
  MHT_MMO_ATTACK_CS: 20008,  // 普通攻击请求
  MHT_MMO_SKILL_CS: 20009,  // 释放技能请求
  MHT_MMO_DAMAGE_SC: 20010,  // 伤害同步
  MHT_MMO_ROLE_STATE_SC: 20011,  // 角色状态同步
  MHT_SCENE_ENTER_CS: 20012,  // 客户端 -> 归属服: 申请进入场景
  MHT_SCENE_ENTER_SC: 20013,  // 归属服 -> 客户端: 场景网关地址与令牌
  MHT_SCENE_AUTH_CS: 20014,  // 客户端 -> 场景网关: 会话认证
  MHT_SCENE_AUTH_SC: 20015,  // 场景网关 -> 客户端: 会话认证结果
  MHT_LOGIN_CS: 30001,  // ============================登录======================================= 角色登录请求
  MHT_LOGIN_SC: 30002,  // 角色登录返回
  MHT_GM_CS: 30003,  // ============================GM======================================= GM指令请求
  MHT_GM_SC: 30004,  // GM指令返回
  MHT_UE_SERVER_CS: 30005,  // ============================UE场景======================================= ue请求
  MHT_UE_SERVER_SC: 30006,  // ue返回
  MHT_USER_HEARTBEAT: 30007,  // ============================角色======================================= 角色心跳
  MHT_SYNC_ROLE_INFO_REQ_CS: 30008,  // 角色数据请求
  MHT_SYNC_ROLE_INFO_RET_SC: 30009,  // 角色登录返回
  MHT_CHAT_CS: 30010,  // ============================聊天======================================= 聊天请求
  MHT_CHAT_SC: 30011,  // 聊天返回
  MHT_GAS_BATTLE_CS: 30012,  // ============================战斗======================================= gas战斗cmd请求
  MHT_GAS_BATTLE_SC: 30013,  // gas战斗cmd返回
  MHT_SYNC_KNAPSACK_DATA_SC: 30014,  // 背包数据同步
  MHT_SYNC_ROLE_EXTRA_DATA_SC: 30015,  // 角色额外数据同步
  MHT_SYNC_TASK_DATA_SC: 30016,  // ============================任务======================================= 任务数据同步
  MHT_SYNC_HERO_DATA_SC: 30017,  // ============================英雄信息======================================= 英雄数据同步
  MHT_SYNC_LINEUP_DATA_SC: 30018,  // ============================阵容======================================= 阵容数据同步
  MHT_SYNC_LINEUP_UPDATE_CS: 30019,  // 阵容变更请求
  MHT_RANK_CS: 30020,  // ============================通用排行榜协议======================================= 通用排行榜请求
  MHT_RANK_SC: 30021,  // 通用排行榜返回
  MHT_ARENA_CS: 30022,  // ============================竞技场协议========================================== 竞技场请求
  MHT_ARENA_SC: 30023,  // 竞技场返回
  MHT_ARENA_BATTLE_LOG_SC: 30024,  // ============================竞技场战斗日志协议=================================== 竞技场战斗日志返回
  MHT_ARENA_RANK_SC: 30025,  // ============================竞技场排行榜协议===================================== 竞技场排行榜返回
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
  10001: 'P_UeServerRegister',
  10002: 'P_UeServerHeartbeat',
  10003: 'P_UeServerCommand',
  10004: 'P_UeServerStatus',
  10005: 'P_UeServerRegisterTokenAndRoleData',
  10006: 'P_UeServerSaveRoleData',
  10007: 'P_UeServerKickOutRole',
  20001: 'P_MmoEnterScene_CS',
  20002: 'P_MmoLeaveScene_CS',
  20003: 'P_MmoMove_CS',
  20004: 'P_MmoStopMove_CS',
  20005: 'P_MmoSyncEntity_SC',
  20006: 'P_MmoSyncLeaveEntity_SC',
  20007: 'P_MmoSyncMove_SC',
  20008: 'P_MmoAttack_CS',
  20009: 'P_MmoSkill_CS',
  20010: 'P_MmoDamage_SC',
  20011: 'P_MmoRoleState_SC',
  20012: 'P_SceneEnter_CS',
  20013: 'P_SceneEnter_SC',
  20014: 'P_SceneAuth_CS',
  20015: 'P_SceneAuth_SC',
  30001: 'P_LoginReq_CS',
  30002: 'P_LoginReq_SC',
  30003: 'P_GM_CS',
  30004: 'P_GM_SC',
  30005: 'P_UeServer_CS',
  30006: 'P_UeServer_SC',
  30007: 'P_UserHeartbeat',
  30008: 'P_SyncRoleInfoReq_CS',
  30009: 'P_SyncRoleInfoRet_SC',
  30010: 'P_Chat_CS',
  30011: 'P_Chat_SC',
  30012: 'P_GasBattle_CS',
  30013: 'P_GasBattle_SC',
  30014: 'P_SyncKnapsackData_SC',
  30015: 'P_SyncRoleExtraData_SC',
  30016: 'P_SyncTaskData_SC',
  30017: 'P_SyncHeroData_SC',
  30018: 'P_SyncLineupData_SC',
  30019: 'P_SyncLineupUpdate_CS',
  30020: 'P_Rank_CS',
  30021: 'P_Rank_SC',
  30022: 'P_Arena_CS',
  30023: 'P_Arena_SC',
  30024: 'P_ArenaBattleLog_SC',
  30025: 'P_ArenaRank_SC',
}

