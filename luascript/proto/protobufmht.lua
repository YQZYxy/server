-- ============================================================
--  此文件脚本自动生成 请勿手动修改
-- ============================================================

local M = {}

M.MHT_SERVER_CONNECT_RESULT = 1 -- P_ServerConnectResult 网关→前端: 服务器连接结果 / 断线通知
M.MHT_HEARTBEAT = 100 -- P_DBHeartbeat 服务器心跳
M.MHT_SERVER_GLOBAL_DATA_C = 101 -- P_ServerlDataDb_C 服务器基础数据请求
M.MHT_SERVER_GLOBAL_DATA_S = 102 -- P_ServerlDataDb_S 服务器基础数据返回
M.MHT_GLOBAL_DATA_DB_C = 103 -- P_GlobalDataDb_C ============================lua全局数据数据库======================================= lua全局数据请求
M.MHT_GLOBAL_DATA_DB_S = 104 -- P_GlobalDataDb_S lua全局数据返回
M.MHT_ARENA_DB_C = 105 -- P_ArenaDb_C ============================竞技场数据库======================================= 竞技场数据库请求
M.MHT_ARENA_DB_S = 106 -- P_ArenaDb_S 竞技场数据库返回
M.MHT_RANK_DB_C = 107 -- P_RankDb_C ============================排行榜数据库======================================= 排行榜数据库请求
M.MHT_RANK_DB_S = 108 -- P_RankDb_S 排行榜数据库返回
M.MHT_ACTIVITY_STATE_DB_C = 109 -- P_ActivityStateDb_C 活动状态请求
M.MHT_ACTIVITY_STATE_DB_S = 110 -- P_ActivityStateDb_S 活动状态返回
M.MHT_SAVE_ROLE_DATA_C = 1000 -- P_SaveRoleData_C 保存角色信息请求
M.MHT_SAVE_ROLE_DATA_S = 1001 -- P_SaveRoleData_S 保存角色信息返回
M.MHT_INIT_ROLE_DATA_C = 1002 -- P_InitRoleData_C 初始化角色信息请求
M.MHT_INIT_ROLE_DATA_S = 1003 -- P_InitRoleData_S 初始化角色信息返回
M.MHT_SAVE_MULTIPLE_ROLE_DATA_C = 1004 -- P_SaveMultipleRoleData_C 保存角色信息请求 PE_SaveRoleData_C
M.MHT_SAVE_MULTIPLE_ROLE_DATA_S = 1005 -- P_SaveMultipleRoleData_S 保存角色信息返回 PE_SaveRoleData_C
M.MHT_INIT_MULTIPLE_ROLE_DATA_C = 1006 -- P_InitMultipleRoleData_C 初始化角色信息请求 PE_InitRoleData_C
M.MHT_INIT_MULTIPLE_ROLE_DATA_S = 1007 -- P_InitMultipleRoleData_S 初始化角色信息返回 PE_InitRoleData_C
M.MHT_CHAT_DB_C = 1008 -- P_ChatDb_C ============================聊天数据库======================================= 聊天数据库请求
M.MHT_CHAT_DB_S = 1009 -- P_ChatDb_S 聊天数据库返回
M.MHT_UE_SERVER_REGISTER = 10001 -- P_UeServerRegister UE服注册
M.MHT_UE_SERVER_HEARTBEAT = 10002 -- P_UeServerHeartbeat UE服心跳
M.MHT_UE_SERVER_COMMAND = 10003 -- P_UeServerCommand UE服cmd
M.MHT_UE_SERVER_STATUS = 10004 -- P_UeServerStatus UE服状态
M.MHT_UE_SERVER_REGISTER_TOKEN_AND_ROLE_DATA = 10005 -- P_UeServerRegisterTokenAndRoleData 向战UE服注册角色信息
M.MHT_UE_SAVE_ROLE_DATA = 10006 -- P_UeServerSaveRoleData UE服保存角色信息
M.MHT_UE_KICK_OUT_ROLE = 10007 -- P_UeServerKickOutRole UE服踢出玩家
M.MHT_MMO_ENTER_SCENE_CS = 20001 -- P_MmoEnterScene_CS =============================场景与AOI协议======================================== 进入场景请求
M.MHT_MMO_LEAVE_SCENE_CS = 20002 -- P_MmoLeaveScene_CS 离开场景请求
M.MHT_MMO_MOVE_CS = 20003 -- P_MmoMove_CS 移动请求
M.MHT_MMO_STOP_MOVE_CS = 20004 -- P_MmoStopMove_CS 停止移动请求
M.MHT_MMO_SYNC_ENTITY_SC = 20005 -- P_MmoSyncEntity_SC 实体进入视野同步
M.MHT_MMO_SYNC_LEAVE_ENTITY_SC = 20006 -- P_MmoSyncLeaveEntity_SC 实体离开视野同步
M.MHT_MMO_SYNC_MOVE_SC = 20007 -- P_MmoSyncMove_SC 实体移动同步
M.MHT_MMO_ATTACK_CS = 20008 -- P_MmoAttack_CS 普通攻击请求
M.MHT_MMO_SKILL_CS = 20009 -- P_MmoSkill_CS 释放技能请求
M.MHT_MMO_DAMAGE_SC = 20010 -- P_MmoDamage_SC 伤害同步
M.MHT_MMO_ROLE_STATE_SC = 20011 -- P_MmoRoleState_SC 角色状态同步
M.MHT_SCENE_ENTER_CS = 20012 -- P_SceneEnter_CS 客户端 -> 归属服: 申请进入场景
M.MHT_SCENE_ENTER_SC = 20013 -- P_SceneEnter_SC 归属服 -> 客户端: 场景网关地址与令牌
M.MHT_SCENE_AUTH_CS = 20014 -- P_SceneAuth_CS 客户端 -> 场景网关: 会话认证
M.MHT_SCENE_AUTH_SC = 20015 -- P_SceneAuth_SC 场景网关 -> 客户端: 会话认证结果
M.MHT_LOGIN_CS = 30001 -- P_LoginReq_CS ============================登录======================================= 角色登录请求
M.MHT_LOGIN_SC = 30002 -- P_LoginReq_SC 角色登录返回
M.MHT_GM_CS = 30003 -- P_GM_CS ============================GM======================================= GM指令请求
M.MHT_GM_SC = 30004 -- P_GM_SC GM指令返回
M.MHT_UE_SERVER_CS = 30005 -- P_UeServer_CS ============================UE场景======================================= ue请求
M.MHT_UE_SERVER_SC = 30006 -- P_UeServer_SC ue返回
M.MHT_USER_HEARTBEAT = 30007 -- P_UserHeartbeat ============================角色======================================= 角色心跳
M.MHT_SYNC_ROLE_INFO_REQ_CS = 30008 -- P_SyncRoleInfoReq_CS 角色数据请求
M.MHT_SYNC_ROLE_INFO_RET_SC = 30009 -- P_SyncRoleInfoRet_SC 角色登录返回
M.MHT_CHAT_CS = 30010 -- P_Chat_CS ============================聊天======================================= 聊天请求
M.MHT_CHAT_SC = 30011 -- P_Chat_SC 聊天返回
M.MHT_GAS_BATTLE_CS = 30012 -- P_GasBattle_CS ============================战斗======================================= gas战斗cmd请求
M.MHT_GAS_BATTLE_SC = 30013 -- P_GasBattle_SC gas战斗cmd返回
M.MHT_SYNC_KNAPSACK_DATA_SC = 30014 -- P_SyncKnapsackData_SC 背包数据同步
M.MHT_SYNC_ROLE_EXTRA_DATA_SC = 30015 -- P_SyncRoleExtraData_SC 角色额外数据同步
M.MHT_SYNC_TASK_DATA_SC = 30016 -- P_SyncTaskData_SC ============================任务======================================= 任务数据同步
M.MHT_SYNC_HERO_DATA_SC = 30017 -- P_SyncHeroData_SC ============================英雄信息======================================= 英雄数据同步
M.MHT_SYNC_LINEUP_DATA_SC = 30018 -- P_SyncLineupData_SC ============================阵容======================================= 阵容数据同步
M.MHT_SYNC_LINEUP_UPDATE_CS = 30019 -- P_SyncLineupUpdate_CS 阵容变更请求
M.MHT_RANK_CS = 30020 -- P_Rank_CS ============================通用排行榜协议======================================= 通用排行榜请求
M.MHT_RANK_SC = 30021 -- P_Rank_SC 通用排行榜返回
M.MHT_ARENA_CS = 30022 -- P_Arena_CS ============================竞技场协议========================================== 竞技场请求
M.MHT_ARENA_SC = 30023 -- P_Arena_SC 竞技场返回
M.MHT_ARENA_BATTLE_LOG_SC = 30024 -- P_ArenaBattleLog_SC ============================竞技场战斗日志协议=================================== 竞技场战斗日志返回
M.MHT_ARENA_RANK_SC = 30025 -- P_ArenaRank_SC ============================竞技场排行榜协议===================================== 竞技场排行榜返回
M.MHT_UE_MSG_TYPE_BEGIN = 10000		-- UE协议类型起始
M.MHT_USER_MSG_TYPE_BEGIN = 20000		-- 玩家协议类型起始

return M
