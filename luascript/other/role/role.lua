-- ====================================================================
--  Role模块
-- ====================================================================

local GLO = GLO
local M = {}
local Utils = GLO.Utils
local EventManager = GLO.EventManager
local ConfigManager = GLO.ConfigManager
local Protobuf = GLO.Protobuf
local MHT = GLO.MHT
local HeroModule = GLO.HeroModule

local Role = GLO.Class:Extend("Role")
M.Role = Role

-- 获取角色基础数据
function Role:GetRoleBaseData()
    return GLO.RoleData.GetBaseInfo(self.uid)
end

-- 获取可写的角色基础数据
function Role:MutableRoleBaseData()
    return GLO.RoleData.MutableBaseInfo(self.uid)
end

-- 角色是否处于归属服稳态(归属节点且不在迁移流程中) 归属域玩法据此判断能否处理
function Role:IsLocal()
    return cpp_RoleIsLocal(self.uid)
end

-- 本节点是否持有该角色的权威数据(归属节点或托管节点)
-- 只有这里返回true才能改角色数据
function Role:IsDataAuthority()
    return cpp_RoleIsDataAuthority(self.uid)
end

-- 本节点是否正在承载该角色(数据归属其他服)
function Role:IsHosting()
    return cpp_RoleIsHosting(self.uid)
end

-- 角色是否正在申请迁出(场景归属尚未确定)
function Role:IsApplying()
    return cpp_RoleIsApplying(self.uid)
end

-- 角色是否正在迁移(申请迁出或已迁出)
function Role:IsMigrating()
    return cpp_RoleIsMigrating(self.uid)
end

-- 计算等级所需经验
-- Role的经验曲线单独配置,独立于英雄
function M.CalculateRoleExpForLevel(level)
    -- Role等级经验使用固定曲线,后续可配置化
    return math.floor(100 * (1.5 ^ (level - 1)))
end

-- 获取等级奖励
function M.GetLevelReward(level)
    local configs = ConfigManager.herolevelconfig
    return configs[level]
end

-- ==================Role类==================

function Role:Ctor(uid)
    -- 保存uid(唯一标识)
    self.uid = uid
    self.name = "Unknown"
    self.level = 1
    self.in_battle_start_time = nil  -- 战斗开始时间戳(nil=不在战斗, 非nil=战斗中, 超时自动解除)
end

function Role:Init(uid)
    local base_info = self:GetRoleBaseData()

    if not base_info then
        LOG_ERROR("cannot get role data uid:" .. tostring(uid))
        return false
    end

    self.name = base_info.name
    self.level = base_info.level or 1

    -- 初始化背包
    GLO.Knapsack.Init(self)
    -- 初始化任务
    GLO.Task.InitTask(self)
    -- 初始化英雄模块
    HeroModule.Init(self)

    return true
end

-- ==================== Role经验/等级 ====================

-- 获取升级所需经验
function Role:GetExpToNextLevel()
    local base_info = self:GetRoleBaseData()
    if not base_info or not base_info.level then
        return 0
    end
    return M.CalculateRoleExpForLevel(base_info.level)
end

-- 添加经验
function Role:AddExp(amount)
    if not amount or amount <= 0 then
        return
    end

    local base_info = self:MutableRoleBaseData()
    if not base_info then
        LOG_ERROR("failed to get role data uid:" .. tostring(self.uid))
        return
    end

    base_info.exp = (base_info.exp or 0) + amount

    LOG_INFO("%s gained %d exp (role level)", base_info.name, amount)

    -- 检查升级
    local exp_to_next_level = self:GetExpToNextLevel()
    while base_info.exp >= exp_to_next_level do
        self:LevelUp()
        exp_to_next_level = self:GetExpToNextLevel()
    end

    -- 经验/等级变化后同步客户端
    self:SyncRoleBaseInfo()
end

-- 升级
function Role:LevelUp()
    local base_info = self:MutableRoleBaseData()
    if not base_info then
        LOG_ERROR("failed to get role data uid:" .. tostring(self.uid))
        return
    end

    local exp_to_next_level = self:GetExpToNextLevel()
    base_info.exp = (base_info.exp or 0) - exp_to_next_level
    base_info.level =(base_info.level or 0) + 1

    LOG_INFO("%s role level up to Lv.%d!",base_info.name, base_info.level)

    -- 检查等级奖励
    local reward_config = M.GetLevelReward(base_info.level)
    if reward_config then
        for _, item_data in ipairs(reward_config.level_rewards) do
            local item_id = item_data.item_id
            local num = item_data.num
            GLO.Knapsack.AddItem(self, item_id, num, GLO.Knapsack.ITEM_REASON.UNKNOWN, "RoleAddItem")
        end
    end

    -- 触发升级事件
    EventManager.TriggerEvent(EventManager.lua_OnRoleLevelUp, {
        role = self,
        new_level = base_info.level
    })
end

-- 检查是否可以装备
function Role:CanEquip(item_config)
    if not item_config then
        return false
    end

    local base_info = self:GetRoleBaseData()
    if not base_info or not base_info.level then
        LOG_ERROR("failed to get role data uid:" .. tostring(self.uid))
        return false
    end

    -- 检查等级需求
    if item_config.level and item_config.level > base_info.level then
        return false, "等级不足"
    end

    return true
end

-- ==================== 信息显示 ====================

-- 打印角色状态
function Role:PrintStatus()
    local base_info = self:GetRoleBaseData()
    if not base_info then
        LOG_ERROR("failed to get role data uid:" .. tostring(self.uid))
        return
    end

    local exp_to_next_level = self:GetExpToNextLevel()

    LOG_INFO("=== %s (Lv.%d) ===", base_info.name, base_info.level)
    LOG_INFO("exp: %d/%d | gold: %d",
        base_info.exp, exp_to_next_level, self:GetGold())

    -- 显示英雄信息
    local hero_count = HeroModule.GetHeroCount(self)
    LOG_INFO("hero count: %d", hero_count)

    -- 显示阵容信息
    local lineup_types = HeroModule.GetAllLineupTypes(self)
    for _, bt in ipairs(lineup_types) do
        local hero_ids = HeroModule.GetLineupHeroIds(self, bt)
        if hero_ids then
            LOG_INFO("lineup[%s]: %s", bt, table.concat(hero_ids, ","))
        end
    end

    -- 显示背包信息
    local used, max_slots = GLO.Knapsack.GetCapacityInfo(self)
    LOG_INFO("knapsack: %d/%d", used, max_slots)

    -- 显示任务信息
    if GLO.Task then
        local active_count = #GLO.Task.GetActiveTasks(self)
        local task_data = GLO.RoleData.GetTask(self.uid)
        if not task_data then
            LOG_ERROR("task data missing uid:" .. tostring(self.uid))
            return
        end
        local completed_count = #(task_data.completed_tasks or {})
        LOG_INFO("tasks: %d/%d (completed: %d)",
            active_count,
            task_data.max_active,
            completed_count)
    end
end

-- 便捷访问器
function Role:GetUid()
    return self.uid
end

function Role:GetName()
    local base_info = self:GetRoleBaseData()
    return base_info and base_info.name or ""
end

function Role:GetUserName()
    local base_info = self:GetRoleBaseData()
    return base_info and base_info.user_name or ""
end

function Role:GetLevel()
    local base_info = self:GetRoleBaseData()
    return base_info.level
end

function Role:GetExp()
    local base_info = self:GetRoleBaseData()
    return base_info.exp
end

function Role:GetGold()
    return GLO.Knapsack.GetItemCount(self, 1) or 0  -- 金币ID=1
end

-- ==================== 协议下发 ====================

-- 同步角色基础数据到客户端
function Role:SyncRoleBaseInfo()
    local base_info = self:GetRoleBaseData()
    if not base_info then
        LOG_ERROR("failed to get role data uid:" .. tostring(self.uid))
        return
    end

    Protobuf.SendMsgToRole(self, MHT.MHT_SYNC_ROLE_INFO_RET_SC,
    {
        role_base_info = base_info;
        server_id = 1;
    })
end

function Role:SendRoleDataInfo()
    local base_info = self:MutableRoleBaseData()
    if not base_info then
        LOG_ERROR("failed to get role data uid:" .. tostring(self:GetUID()))
        return
    end

    -- 更新最后登录时间
    base_info.last_login_time = os.time()

    -- 发送登录返回(基础信息)
    self:SyncRoleBaseInfo()
end

-- ================= 注册事件监听器 ================

-- 角色登录事件(发送数据到客户端)
EventManager.RegisterListener(EventManager.cpp_OnRoleLogin, function(event_data)
    local uid = event_data.uid

    local role = GLO.RoleManager.GetRole(uid)
    if not role then
        return
    end

    role:SendRoleDataInfo()

end, EventManager.EVENT_PRIORITY_ROLE_LOGIN_BASE)

return M
