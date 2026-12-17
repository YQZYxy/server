-- ====================================================================
--  MMO 角色
--  角色进出场/移动/攻击/技能/跨服申请以及位置存档等
-- ====================================================================

local GLO = GLO
local M = {}

local EventManager = GLO.EventManager
local MsgManager = GLO.MsgManager
local Protobuf = GLO.Protobuf
local MHT = GLO.MHT
local MmoDef = GLO.MmoWorldDef
local MmoWorld = GLO.MmoWorld


-- 通过实体id找角色uid
local function GetOwnerUid(obj_id)
    return MmoWorld.GetOwnerUid(obj_id)
end

-- 组装出战英雄数据(含实时算好的属性), 供进场与跨服共用
local function BuildMmoHero(role)
    local base_info = GLO.RoleData.GetBaseInfo(role.uid)
    if not base_info then
        LOG_ERROR("MMO get role base data failed uid:" .. tostring(role.uid))
        return nil
    end

    local snapshot = GLO.RoleBattleSnapshot.SnapshotRef(role)
    if not snapshot then
        LOG_ERROR("MMO get role battle snapshot failed uid:" .. tostring(role.uid))
        return nil
    end

    local hero_id = base_info.hero_id
    if not hero_id or hero_id <= 0 then
        local hero_ids = GLO.RoleBattleSnapshot.GetLineupHeroIds(snapshot,
            GLO.BattleDef.BattleType.MAIN_BATTLE, 0)
        if not hero_ids or #hero_ids == 0 then
            LOG_ERROR("MMO bind battle hero failed, main battle lineup is empty uid:" .. tostring(role.uid))
            return nil
        end
        hero_id = hero_ids[1]
        -- 首次绑定要存库
        local writable_base_info = GLO.RoleData.MutableBaseInfo(role.uid)
        if writable_base_info then
            writable_base_info.hero_id = hero_id
        end
        LOG_INFO("role %d bind mmo battle hero for the first time hero_id:%d", role.uid, hero_id)
    end

    local hero_data = GLO.RoleBattleSnapshot.FindHero(snapshot, hero_id)
    if not hero_data then
        LOG_ERROR("MMO battle hero not in role data uid:" .. tostring(role.uid)
            .. " hero_id:" .. tostring(hero_id))
        return nil
    end
    if not hero_data.level or hero_data.level <= 0 then
        LOG_ERROR("MMO battle hero level invalid uid:" .. tostring(role.uid)
            .. " hero_id:" .. tostring(hero_id))
        return nil
    end

    local attrs = GLO.Hero.GetAttrsAndPower(snapshot, hero_id)
    local attr_pairs = {}
    for attr_id, value in pairs(attrs) do
        attr_pairs[#attr_pairs + 1] = { attr_id = attr_id, value = value }
    end
    if #attr_pairs == 0 then
        LOG_ERROR("MMO battle hero attributes are empty uid:" .. tostring(role.uid)
            .. " hero_id:" .. tostring(hero_id))
        return nil
    end

    local ability_ids = {}
    if hero_data.abilities and hero_data.abilities.ability_ids then
        for _, ability_id in ipairs(hero_data.abilities.ability_ids) do
            ability_ids[#ability_ids + 1] = ability_id
        end
    end

    return {
        hero_id = hero_id,
        level = hero_data.level,
        exp = hero_data.exp,
        attrs = attr_pairs,
        ability_ids = ability_ids,
    }
end

-- 角色场景存档(只读): { scenes = { { place = {场景id,坐标,分线}, last_time, extra }, ... } }
local function GetMmoArchive(role_uid)
    return GLO.RoleData.GetMmo(role_uid)
end

-- 角色场景存档(可写)
local function MutableMmoArchive(role_uid)
    return GLO.RoleData.MutableMmo(role_uid)
end

-- MMO场景存档跟随权威数据 归属节点与托管节点都能写
local function OwnsArchive(role_uid)
    if not role_uid or role_uid <= 0 then
        return false
    end
    return cpp_RoleIsDataAuthority(role_uid)
end

-- 取指定场景的存档项 不存在返回nil
local function FindSceneSave(mmo_data, scene_id)
    if not mmo_data or not mmo_data.scenes then
        return nil
    end
    for _, save in ipairs(mmo_data.scenes) do
        local place = save.place
        if place and place.scene_id == scene_id then
            return save
        end
    end
    return nil
end

-- 记录指定场景的坐标与时间 没有该场景的存档则新增
local function SaveScenePosition(role_uid, scene_id, x, y, z)
    if not OwnsArchive(role_uid) then
        return
    end
    if not scene_id or scene_id <= 0 then
        return
    end
    local mmo_data = MutableMmoArchive(role_uid)
    if not mmo_data then
        LOG_ERROR("MMO save scene failed, cannot get role mmo data uid:" .. tostring(role_uid))
        return
    end
    if not mmo_data.scenes then
        mmo_data.scenes = {}
    end

    local save = FindSceneSave(mmo_data, scene_id)
    if not save then
        save = { place = {} }
        mmo_data.scenes[#mmo_data.scenes + 1] = save
    end
    save.place = save.place or {}
    save.place.scene_id = scene_id
    save.place.pos = { x = x, y = y, z = z }
    save.last_time = cpp_GetServerTime()
end

-- 取指定场景的存档坐标 没有返回nil
local function GetScenePosition(role_uid, scene_id)
    local save = FindSceneSave(GetMmoArchive(role_uid), scene_id)
    local pos = save and save.place and save.place.pos
    if pos then
        return pos.x, pos.y, pos.z
    end
    return nil
end

-- 最近一次所在的场景id 没有存档返回0
local function GetLatestSceneId(role_uid)
    local mmo_data = GetMmoArchive(role_uid)
    if not mmo_data or not mmo_data.scenes then
        return 0
    end

    local latest_id = 0
    local latest_time = 0
    for _, save in ipairs(mmo_data.scenes) do
        local place = save.place
        local save_time = save.last_time or 0
        if place and place.scene_id and place.scene_id > 0 and save_time > latest_time then
            latest_id = place.scene_id
            latest_time = save_time
        end
    end
    return latest_id
end

-- 最近一次所在的非跨服场景id 跨服退出时回到这里 没有返回0
local function GetLatestHomeSceneId(role_uid)
    local mmo_data = GetMmoArchive(role_uid)
    if not mmo_data or not mmo_data.scenes then
        return 0
    end

    local latest_id = 0
    local latest_time = 0
    for _, save in ipairs(mmo_data.scenes) do
        local place = save.place
        local save_time = save.last_time or 0
        if place and place.scene_id and place.scene_id > 0 and save_time > latest_time then
            local scene_config = cpp_MmoGetSceneConfig(place.scene_id)
            if scene_config and not scene_config.is_cross then
                latest_id = place.scene_id
                latest_time = save_time
            end
        end
    end
    return latest_id
end

-- 坐标是否可用, 缺失或落在原点都视为没有坐标
local function IsValidPosition(x, y)
    return x ~= nil and y ~= nil and not (x == 0 and y == 0)
end

-- 归属服场景: 最近去过的归属服场景 没有则用默认场景
local function ResolveHomeScene(role_uid)
    local home_scene_id = GetLatestHomeSceneId(role_uid)
    if home_scene_id > 0 then
        return home_scene_id
    end
    return cpp_MmoGetDefaultSceneId()
end

-- 角色应当所在的场景: 托管角色取托管会话场景 归属角色取归属服场景
local function ResolveOwnScene(role_uid)
    if cpp_RoleIsHosting(role_uid) then
        local enter_info = cpp_CrossEnterInfo(role_uid)
        if enter_info and enter_info.scene_id and enter_info.scene_id > 0 then
            return enter_info.scene_id, enter_info.line_id or 0
        end
        return 0, 0
    end
    return ResolveHomeScene(role_uid), 0
end

-- 场景不可用时把客户端送回角色应当所在的场景
local function SendSceneKick(role_uid, reason)
    local scene_id, line_id = ResolveOwnScene(role_uid)
    LOG_WARN("notify client to switch scene uid:" .. tostring(role_uid)
        .. " scene:" .. tostring(scene_id) .. " reason:" .. tostring(reason))
    Protobuf.SendMsgToUid(role_uid, MHT.MHT_SCENE_KICK_SC, {
        scene_id = scene_id,
        line_id = line_id,
        reason = reason or "",
    })
end

-- 离开场景时把最后位置写进角色数据
local function SaveMmoPosition(event_data)
    local uid = event_data.role_uid
    if not uid or uid <= 0 then
        return
    end
    SaveScenePosition(uid, event_data.scene_id, event_data.x, event_data.y, event_data.z)
end

-- 离场存档位置与战斗结算加经验
local function OnRoleMmoEvent(event_data)
    local event_type = event_data.event_type

    if event_type == MmoDef.EVENT_LEAVE then
        -- 离场即存档位置, 下次进场原地恢复
        SaveMmoPosition(event_data)
    elseif event_type == MmoDef.EVENT_SETTLE then
        local role = GLO.RoleManager.GetRole(event_data.role_uid)
        if not role then
            LOG_ERROR("MMO settle failed, role not online uid:" .. tostring(event_data.role_uid))
            return
        end
        GLO.HeroModule.AddHeroExp(role, event_data.hero_id, event_data.value)
    end
end

local function OnEnterScene(netid, role, msg_data)
    if not role then
        LOG_WARN("MMO enter scene failed, role has no bound connection netid:" .. tostring(netid))
        return
    end

    -- 正在申请迁出: 场景归属还没确定 忽略客户端基于旧状态发起的进场
    -- 迁移完成后服务端会补场景同步 这里直接放行会把角色错误地拉回归属服场景
    if role:IsApplying() then
        LOG_WARN("MMO enter ignored, role is applying for migration out uid:" .. tostring(role.uid))
        return
    end

    -- 目标场景: 客户端请求的场景 > 最近去过的场景 > 配置的默认场景
    local scene_id = 0
    local line_id = 0
    local x, y, z
    -- 本节点为该角色准备了进场会话时 场景与落点以会话为准
    local enter_info = cpp_CrossEnterInfo(role.uid)
    if enter_info then
        if enter_info.scene_id <= 0 then
            LOG_ERROR("hosting role enter scene failed, hosting session scene invalid uid:" .. tostring(role.uid))
            return
        end
        scene_id = enter_info.scene_id
        line_id = enter_info.line_id or 0
        -- 优先用该场景的存档坐标 重连时就是上次离开的位置
        x, y, z = GetScenePosition(role.uid, scene_id)
        if not IsValidPosition(x, y) then
            -- 首次进入该场景用归属服下发的进场落点
            x, y, z = enter_info.x, enter_info.y, enter_info.z
        end
        if not IsValidPosition(x, y) then
            -- 都没有才落到地图的安全区
            local safe_pos = cpp_MmoGetSafePosition(scene_id)
            if not safe_pos then
                LOG_ERROR("hosting role enter scene failed, map safe area not exists uid:" .. tostring(role.uid)
                    .. " scene:" .. tostring(scene_id))
                return
            end
            x, y, z = safe_pos.x, safe_pos.y, safe_pos.z
        end
    else
        local requested = 0
        if msg_data.place then
            requested = msg_data.place.scene_id or 0
        end
        if requested <= 0 then
            requested = GetLatestSceneId(role.uid)
            if requested <= 0 then
                requested = cpp_MmoGetDefaultSceneId()
            end
        end
        scene_id = requested

        -- 跨服场景只能由托管节点承载 归属服场景只能由归属节点承载
        local scene_config = cpp_MmoGetSceneConfig(scene_id)
        local host_side = role:IsHosting()
        local need_cross_scene = (scene_config ~= nil and scene_config.is_cross == true)
        if not scene_config or need_cross_scene ~= host_side then
            -- 客户端场景状态与角色实际托管节点不一致 属可恢复的纠正路径
            LOG_WARN("MMO enter scene correction, scene does not belong to current node uid:" .. tostring(role.uid)
                .. " scene:" .. tostring(scene_id) .. " host:" .. tostring(host_side))
            SendSceneKick(role.uid, "场景归属已变更")
            return
        end

        local current = MmoWorld.GetRole(role.uid)
        if current and current.scene_id == scene_id then
            -- 已经在目标场景: 沿用实时坐标
            local live_pos = cpp_MmoGetRolePosition(role.uid)
            if live_pos then
                x, y, z = live_pos.x, live_pos.y, live_pos.z
            end
        end

        if not IsValidPosition(x, y) then
            -- 该场景有存档就用存档坐标
            x, y, z = GetScenePosition(role.uid, scene_id)
        end
        if not IsValidPosition(x, y) then
            -- 只有异常情况拿不到坐标时才落到地图配置的安全区
            local safe_pos = cpp_MmoGetSafePosition(scene_id)
            if not safe_pos then
                LOG_ERROR("MMO enter scene failed, map safe area not exists uid:" .. tostring(role.uid)
                    .. " scene:" .. tostring(scene_id))
                return
            end
            x, y, z = safe_pos.x, safe_pos.y, safe_pos.z
        end

        -- 归属服场景按负载自动选线 已有的同场景同线直接复用
        local current_scene = MmoWorld.GetRole(role.uid)
        if current_scene and current_scene.scene_id == scene_id then
            local role_scene = cpp_MmoGetRoleScene(role.uid)
            line_id = role_scene and role_scene.line_id or 0
        else
            line_id = cpp_MmoAllocLine(scene_id)
        end
    end
    if scene_id == 0 then
        LOG_ERROR("MMO enter scene failed, invalid scene id uid:" .. tostring(role.uid))
        return
    end
    LOG_INFO("MMO landing point uid:%d scene:%d line:%d pos:(%.2f,%.2f)",
        role.uid, scene_id, line_id, x, y)

    local hero = BuildMmoHero(role)
    if not hero then
        LOG_ERROR("MMO enter scene failed, battle hero data invalid uid:" .. tostring(role.uid))
        return
    end

    local ok = MmoWorld.Enter({
        role_uid = role.uid,
        role_name = role:GetName(),
        scene_id = scene_id,
        line_id = line_id,
        x = x,
        y = y,
        z = z,
        hero = hero,
    })

    if not ok then
        LOG_ERROR("enter scene failed uid:" .. tostring(role.uid))
        return
    end

    -- 回一份自己的真实状态
    local self_info = MmoWorld.GetRole(role.uid)
    if not self_info then
        LOG_ERROR("cannot get role state after MMO enter scene uid:" .. tostring(role.uid))
        return
    end
    -- 落点以场景内的实际坐标为准: 地图配置改动后 EnterWorld 会把不可走的落点重定位到可走格
    local live_pos = cpp_MmoGetRolePosition(role.uid)
    if not live_pos then
        LOG_ERROR("cannot get role coordinate after MMO enter scene uid:" .. tostring(role.uid))
        return
    end

    -- 进入场景后记录该场景的坐标(存档由归属服维护 必须存实际落点)
    SaveScenePosition(role.uid, scene_id, live_pos.x, live_pos.y, live_pos.z)

    Protobuf.SendMsgToUid(role.uid, MHT.MHT_MMO_ROLE_STATE_SC, {
        obj_id = MmoWorld.GetObjId(role.uid),
        owner_uid = role.uid,
        hp = self_info.hp,
        max_hp = self_info.max_hp,
        dead = false,
        value = 0,
        -- 服务端权威落点, 客户端据此摆放自己
        pos = { x = live_pos.x, y = live_pos.y, z = live_pos.z },
    })
end

-- 移动后记录场景坐标的节流间隔(秒)
-- 全局 RoleData Flush 每秒轮转一次 这里按秒节流避免每次上报都写缓存
local SCENE_SAVE_INTERVAL_SEC = 1
-- [uid] = 上次写入场景坐标的服务器时间
local m_last_scene_save_time = {}

local function OnLeaveScene(netid, role, msg_data)
    if not role then
        return
    end
    m_last_scene_save_time[role.uid] = nil
    MmoWorld.Leave(role.uid)
end

-- 记录角色当前所在场景坐标
-- 掉线与进程异常时内存里的最新坐标就是最后存档 不依赖正常退出
local function SavePositionOnMove(role_uid)
    if not OwnsArchive(role_uid) then
        return
    end
    local current = MmoWorld.GetRole(role_uid)
    if not current or not current.scene_id or current.scene_id <= 0 then
        return
    end

    local now_time = cpp_GetServerTime()
    local last_time = m_last_scene_save_time[role_uid]
    if last_time and now_time - last_time < SCENE_SAVE_INTERVAL_SEC then
        return
    end

    local live_pos = cpp_MmoGetRolePosition(role_uid)
    if not live_pos then
        return
    end
    SaveScenePosition(role_uid, current.scene_id, live_pos.x, live_pos.y, live_pos.z)
    -- 立即回写 C++ 内存 托管节点每秒快照据此推给归属服
    GLO.RoleData.Flush(role_uid, true)
    m_last_scene_save_time[role_uid] = now_time
end

local function OnMove(netid, role, msg_data)
    if not role then
        return
    end
    local pos = msg_data.pos
    if not pos or pos.x == nil or pos.y == nil or pos.z == nil then
        LOG_ERROR("MMO move failed, coordinate missing uid:" .. tostring(role.uid))
        return
    end
    if not msg_data.speed or msg_data.speed <= 0 then
        LOG_ERROR("MMO move failed, invalid speed uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.Move(role.uid, pos.x, pos.y, pos.z, msg_data.speed)
    SavePositionOnMove(role.uid)
end

local function OnStopMove(netid, role, msg_data)
    if not role then
        return
    end
    local pos = msg_data.pos
    if not pos or pos.x == nil or pos.y == nil or pos.z == nil then
        LOG_ERROR("MMO stop move failed, coordinate missing uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.Move(role.uid, pos.x, pos.y, pos.z, 0)
    -- 停步直接记一次 不受节流限制
    m_last_scene_save_time[role.uid] = nil
    SavePositionOnMove(role.uid)
end

local function OnAttack(netid, role, msg_data)
    if not role then
        return
    end
    local target_uid = GetOwnerUid(msg_data.target_obj_id)
    if not target_uid or target_uid <= 0 then
        LOG_ERROR("MMO attack failed, target not exists uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.Attack(role.uid, target_uid)
end

local function OnCastSkill(netid, role, msg_data)
    if not role then
        return
    end
    local target_uid = GetOwnerUid(msg_data.target_obj_id)
    if not target_uid or target_uid <= 0 then
        LOG_ERROR("MMO skill failed, target not exists uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.CastSkill(role.uid, msg_data.skill_id, target_uid)
end

-- 归属服: 客户端申请进入场景
local function OnSceneEnterRequest(netid, role, msg_data)
    if not role then
        LOG_WARN("enter scene failed, role has no bound connection netid:" .. tostring(netid))
        return
    end

    local scene_id = msg_data.scene_id or 0
    if scene_id <= 0 then
        scene_id = cpp_MmoGetDefaultSceneId()
    end
    local scene_config = scene_id > 0 and cpp_MmoGetSceneConfig(scene_id) or nil
    if not scene_config then
        LOG_ERROR("enter scene failed, scene not exists uid:" .. tostring(role.uid)
            .. " scene:" .. tostring(scene_id))
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC,
            { success = false, error = "场景不存在" })
        return
    end

    local activity_id = msg_data.activity_id or 0
    local current = MmoWorld.GetRole(role.uid)

    -- 托管节点不负责场景迁移 必须由归属节点发起
    if role:IsHosting() then
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC, {
            success = false,
            error = "跨服场景中无法切换场景 请先退出",
        })
        return
    end
    -- 申请中或已迁出 会话不在本节点 重复请求直接忽略 结果由首次申请回包
    if role:IsMigrating() then
        return
    end

    -- 离开当前场景前记录该场景的坐标
    if current and current.scene_id
        and current.scene_id > 0 and current.scene_id ~= scene_id then
        local live_pos = cpp_MmoGetRolePosition(role.uid)
        if live_pos then
            SaveScenePosition(role.uid, current.scene_id, live_pos.x, live_pos.y, live_pos.z)
            -- 立即回写, 保证跨服进场时带上最新的场景坐标
            GLO.RoleData.Flush(role.uid, true)
        end
    end

    LOG_INFO("apply enter scene uid:%d scene:%d(%s) activity:%d",
        role.uid, scene_id, scene_config.name, activity_id)

    if not scene_config.is_cross then
        -- 归属服场景: 沿用当前连接进场
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC, {
            success = true,
            error = "",
            scene_id = scene_id,
        })
        return
    end

    -- 跨服场景: 先申请迁移(内部会取当前实时坐标做落点) 成功后再离场
    local line_id = msg_data.line_id or 0
    if not cpp_CrossApplyEnter(role.uid, scene_config.cross_type, scene_id, activity_id, line_id) then
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC,
            { success = false, error = "场景申请失败" })
        return
    end
    MmoWorld.Leave(role.uid)
end

-- 当前节点: 客户端申请退出跨服场景 结算与迁回由 C++ 完成
local function OnSceneLeaveRequest(netid, role, msg_data)
    if not role then
        LOG_WARN("leave scene failed, role has no bound connection netid:" .. tostring(netid))
        return
    end

    -- 退出前记录当前场景坐标 结算会把这份存档带回归属服
    local current = MmoWorld.GetRole(role.uid)
    if current and current.scene_id and current.scene_id > 0 then
        local live_pos = cpp_MmoGetRolePosition(role.uid)
        if live_pos then
            SaveScenePosition(role.uid, current.scene_id, live_pos.x, live_pos.y, live_pos.z)
            -- 立即回写 保证结算快照带上该场景坐标
            GLO.RoleData.Flush(role.uid, true)
        end
    end

    local result = cpp_CrossApplyLeave(role.uid)
    if result == 1 then
        -- 不在托管中 直接回最近去过的归属服场景
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_LEAVE_SC, {
            success = true,
            error = "",
            scene_id = GetLatestHomeSceneId(role.uid),
        })
    elseif result < 0 then
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_LEAVE_SC, {
            success = false,
            error = "当前状态无法退出场景",
        })
    end
    -- result == 0: 已发起结算 结果由 C++ 回包
end

EventManager.RegisterListener(EventManager.cpp_OnMmoEvent, OnRoleMmoEvent)

MsgManager.RegisterMsg(MHT.MHT_MMO_ENTER_SCENE_CS, OnEnterScene)
MsgManager.RegisterMsg(MHT.MHT_SCENE_ENTER_CS, OnSceneEnterRequest)
MsgManager.RegisterMsg(MHT.MHT_SCENE_LEAVE_CS, OnSceneLeaveRequest)
MsgManager.RegisterMsg(MHT.MHT_MMO_LEAVE_SCENE_CS, OnLeaveScene)
MsgManager.RegisterMsg(MHT.MHT_MMO_MOVE_CS, OnMove)
MsgManager.RegisterMsg(MHT.MHT_MMO_STOP_MOVE_CS, OnStopMove)
MsgManager.RegisterMsg(MHT.MHT_MMO_ATTACK_CS, OnAttack)
MsgManager.RegisterMsg(MHT.MHT_MMO_SKILL_CS, OnCastSkill)

return M
