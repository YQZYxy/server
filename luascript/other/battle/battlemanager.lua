local GLO = GLO
local M = {}
local L ={}
local Utils = GLO.Utils
local MsgManager = GLO.MsgManager
local MHT = GLO.MHT
local EventManager = GLO.EventManager
local Protobuf = GLO.Protobuf

-- 注册表: battle_type → 模块类
local s_module_class_map = {}

-- 实例缓存
local s_module_inst_map = {}

-- ==================== 注册与反注册 ====================

-- 注册战斗模块类
-- @param battle_type: 战斗类型
-- @param module_class: 继承自BattleModule的类
function M.RegisterBattleModule(battle_type, module_class)
    if not battle_type or not module_class then
        LOG_ERROR("register battle module failed, invalid parameter")
        return false
    end

    if s_module_class_map[battle_type] then
        LOG_WARN("battle type %d already registered", battle_type)
        return false
    end

    s_module_class_map[battle_type] = module_class

    -- LOG_INFO("注册战斗模块: battle_type=%d, module=%s",
    --     battle_type, module_class.__class_name or "unknown")
    return true
end

-- 注销战斗模块类
function M.UnregisterBattleModule(battle_type)
    if s_module_class_map[battle_type] then
        s_module_class_map[battle_type] = nil
        s_module_inst_map[battle_type] = nil
        LOG_INFO("unregister battle module: battle_type=%d", battle_type)
        return true
    end
    return false
end

-- ==================== 模块实例管理 ====================

-- 获取模块类
function M.GetModuleClass(battle_type)
    return s_module_class_map[battle_type]
end

-- 获取模块实例
function M.GetModuleInstance(battle_type)
    local module_inst = s_module_inst_map[battle_type]
    if not module_inst then
        local module_class = s_module_class_map[battle_type]
        if not module_class then
            LOG_ERROR("unregistered battle type: %d", battle_type)
            return nil
        end
        module_inst = module_class:New()
        s_module_inst_map[battle_type] = module_inst
    end
    return module_inst
end

-- 获取所有已注册的战斗类型列表
function M.GetRegisteredBattleTypes()
    local battle_types = {}
    for battle_type, cls in pairs(s_module_class_map) do
        table.insert(battle_types, {battle_type = battle_type, name = cls.__class_name or "unknown"})
    end
    return battle_types
end

-- ==================== 消息分发 ====================

L.REQ_TYPE_BATTLE = 0  -- 战斗
L.REQ_TYPE_REPLAY = 1  -- 战报

-- 处理战斗请求
MsgManager.RegisterMsg(MHT.MHT_GAS_BATTLE_CS, function(netid, role, msg_data)
    if not role then
        LOG_ERROR("handle battle request failed: no role")
        return
    end
    if not msg_data then
        LOG_ERROR("battle request data is empty")
        return
    end

    -- 战斗奖励写入角色数据 归属域协议只在归属服稳态(LOCAL)执行 跨服期间归属服是只读代理
    if not role:IsLocal() then
        cpp_SendError(role.uid, ErrorCode.ERROR_CODE_NOT_IN_HOME)
        return
    end

    if L.REQ_TYPE_BATTLE == msg_data.req_type then
        M.HandleBattleStart(role, msg_data)
        return
    end

    if L.REQ_TYPE_REPLAY == msg_data.req_type then
        M.HandleReplayQuery(role, msg_data)
        return
    end

end)

-- 查询历史战报
function M.HandleReplayQuery(role, msg_data)
    local report_key = msg_data.report_key or ""
    if report_key == "" then
        LOG_ERROR("history battle report query missing report_key")
        return
    end

    local encoded = Protobuf.Encode({ uid = role.uid, report_key = report_key }, "PB_BattleExecuteReq")
    if encoded then
        cpp_ExecuteBattle(role.uid, encoded)
    end
end

-- 回合战斗状态超时(秒): 超过该时长未收到战斗结果, 视为战斗丢失, 解除占用
L.BATTLE_TIMEOUT = 3

-- 战斗结果的收集/组装/下发由 C++ 侧统一完成(单场=1场系列), Lua 只负责业务结算
-- 见底部 cpp_OnBattleResult 监听

-- 开始战斗
function M.HandleBattleStart(role, msg_data)
    local battle_type = msg_data.battle_type or 0
    local module_inst = M.GetModuleInstance(battle_type)
    if not module_inst then
        LOG_ERROR("battle module instance not exists or not registered: battle_type=%d", battle_type)
        return
    end

    -- 检查角色是否已在战斗中
    local start_time = role.in_battle_start_time
    if start_time then
        local now = Utils.GetServerTime()
        if now - start_time < L.BATTLE_TIMEOUT then
            LOG_WARN("role already in battle, cannot start new battle: uid=%d, name=%s", role:GetUid(), role:GetName())
            return
        end
        -- 旧战斗超时未回结果 解除占用
        LOG_WARN("battle state timeout released: uid=%d, name=%s", role:GetUid(), role:GetName())
        role.in_battle_start_time = nil
    end

    LOG_INFO("battle request: uid=%s, name=%s, battle_type=%d, module=%s",
        role:GetUid(),role:GetName(), battle_type, module_inst.module_name or "unknown battle type")

    -- 标记进入战斗(同步执行: 战斗结果会在 OnBattleReq 内同步回调并清理此标记。
    -- 若在结果回调之后设置, 会残留一个永不清除的标记, 导致下次进入时误判超时)
    role.in_battle_start_time = Utils.GetServerTime()
    if not module_inst:OnBattleReq(role, msg_data) then
        LOG_WARN("battle request send failed, release lock: uid=%d", role:GetUid())
        role.in_battle_start_time = nil
    end
end


-- ==================== 战斗结果 ====================
EventManager.RegisterListener(EventManager.cpp_OnBattleResult, function(event)
    local uid = event.uid
    local battle_type = event.battle_type

    local role = GLO.RoleManager.GetRole(uid)
    if not role then
        LOG_WARN("role not online uid=%d", uid)
        return
    end

    local module_inst = M.GetModuleInstance(battle_type)
    if not module_inst then
        LOG_ERROR("module instance not exists or not registered type=%d", battle_type)
        return
    end

    -- 解除角色战斗状态
    role.in_battle_start_time = nil

    -- event: uid/battle_type/target_id/result_type(总结果)/win_matches/total_matches/report_key
    local total = event.total_matches or 1
    local win = event.win_matches or 0
    local series = {
        battle_type = battle_type,
        target_id = event.target_id or 0,
        total = total,
        win = win,
        lose = total - win,
        match_results = { [1] = event.result_type or 0 },
        report_keys = { [1] = event.report_key or "" },
    }

    LOG_INFO("battle result: uid=%s, name=%s, battle_type=%d, result=%d",
        role:GetUid(),role:GetName(), battle_type, event.result_type or 0)

    module_inst:OnBattleResult(role, series, event.result_type or 0)
end)

return M
