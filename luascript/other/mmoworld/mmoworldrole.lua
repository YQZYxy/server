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
        LOG_ERROR("MMO取角色基础数据失败 uid:" .. tostring(role.uid))
        return nil
    end

    local snapshot = GLO.RoleBattleSnapshot.SnapshotRef(role)
    if not snapshot then
        LOG_ERROR("MMO取角色战斗快照失败 uid:" .. tostring(role.uid))
        return nil
    end

    local hero_id = base_info.hero_id
    if not hero_id or hero_id <= 0 then
        local hero_ids = GLO.RoleBattleSnapshot.GetLineupHeroIds(snapshot,
            GLO.BattleDef.BattleType.MAIN_BATTLE, 0)
        if not hero_ids or #hero_ids == 0 then
            LOG_ERROR("MMO绑定出战英雄失败, 主战阵容为空 uid:" .. tostring(role.uid))
            return nil
        end
        hero_id = hero_ids[1]
        base_info.hero_id = hero_id
        LOG_INFO("角色 %d 首次绑定MMO出战英雄 hero_id:%d", role.uid, hero_id)
    end

    local hero_data = GLO.RoleBattleSnapshot.FindHero(snapshot, hero_id)
    if not hero_data then
        LOG_ERROR("MMO出战英雄不在角色数据中 uid:" .. tostring(role.uid)
            .. " hero_id:" .. tostring(hero_id))
        return nil
    end
    if not hero_data.level or hero_data.level <= 0 then
        LOG_ERROR("MMO出战英雄等级无效 uid:" .. tostring(role.uid)
            .. " hero_id:" .. tostring(hero_id))
        return nil
    end

    local attrs = GLO.Hero.GetAttrsAndPower(snapshot, hero_id)
    local attr_pairs = {}
    for attr_id, value in pairs(attrs) do
        attr_pairs[#attr_pairs + 1] = { attr_id = attr_id, value = value }
    end
    if #attr_pairs == 0 then
        LOG_ERROR("MMO出战英雄属性为空 uid:" .. tostring(role.uid)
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

-- 角色场景存档: { current = 当前场景, last = 上一个场景(返回点) }
local function GetMmoArchive(role_uid)
    return GLO.RoleData.GetMmo(role_uid)
end

-- 记录当前场景与坐标, 跨服上的角色是临时数据不写档
local function SaveCurrentScene(role_uid, scene_id, x, y, z)
    if not role_uid or role_uid <= 0 or cpp_IsCrossRole(role_uid) then
        return
    end
    local mmo_data = GetMmoArchive(role_uid)
    if not mmo_data then
        LOG_ERROR("MMO保存场景失败, 取不到角色MMO数据 uid:" .. tostring(role_uid))
        return
    end
    mmo_data.current = {
        scene_id = scene_id,
        pos = { x = x, y = y, z = z },
    }
end

-- 前往下一个场景前持久化上一个场景的场景id与坐标
local function SaveLastScene(role_uid)
    if not role_uid or role_uid <= 0 or cpp_IsCrossRole(role_uid) then
        return
    end
    local mmo_data = GetMmoArchive(role_uid)
    local current = mmo_data and mmo_data.current
    if not current or not current.scene_id or current.scene_id <= 0 or not current.pos then
        return
    end
    mmo_data.last = {
        scene_id = current.scene_id,
        pos = { x = current.pos.x, y = current.pos.y, z = current.pos.z },
    }
end

-- 返回点使用后清掉, 避免反复回跳
local function ClearLastScene(role_uid)
    local mmo_data = GetMmoArchive(role_uid)
    if mmo_data then
        mmo_data.last = nil
    end
end

-- 取返回点, 没有有效返回点返回nil
local function GetLastScene(role_uid)
    local mmo_data = GetMmoArchive(role_uid)
    local last = mmo_data and mmo_data.last
    if last and last.scene_id and last.scene_id > 0 and last.pos then
        return last
    end
    return nil
end

-- 同一场景优先用上次存档坐标
local function GetEnterPosition(role, scene_id)
    local mmo_data = GetMmoArchive(role.uid)
    local current = mmo_data and mmo_data.current
    if current and current.scene_id == scene_id and current.pos then
        return current.pos.x, current.pos.y, current.pos.z
    end
    return nil
end

-- 坐标是否可用, 缺失或落在原点都视为没有坐标
local function IsValidPosition(x, y)
    return x ~= nil and y ~= nil and not (x == 0 and y == 0)
end

-- 离开场景时把最后位置写进角色数据
local function SaveMmoPosition(event_data)
    local uid = event_data.role_uid
    if not uid or uid <= 0 then
        return
    end
    SaveCurrentScene(uid, event_data.scene_id, event_data.x, event_data.y, event_data.z)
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
            LOG_ERROR("MMO结算失败, 角色不在线 uid:" .. tostring(event_data.role_uid))
            return
        end
        GLO.HeroModule.AddHeroExp(role, event_data.hero_id, event_data.value)
    end
end

local function OnEnterScene(netid, role, msg_data)
    if not role then
        LOG_WARN("MMO进入场景失败, 角色未绑定连接 netid:" .. tostring(netid))
        return
    end

    -- 目标场景: 客户端请求的场景 > 上个场景返回点 > 配置的默认场景
    local scene_id = 0
    local x, y, z
    local used_last_scene = false
    if cpp_IsCrossRole(role.uid) then
        -- 跨服节点: 场景与落点都用归属服进场时带来的会话信息
        local enter_info = cpp_CrossEnterInfo(role.uid)
        if not enter_info or enter_info.scene_id <= 0 then
            LOG_ERROR("跨服角色进入场景失败, 没有跨服会话信息 uid:" .. tostring(role.uid))
            return
        end
        scene_id = enter_info.scene_id
        x, y, z = enter_info.x, enter_info.y, enter_info.z
        if not IsValidPosition(x, y) then
            -- 归属服没带实时坐标时兜底到地图的安全区
            local safe_pos = cpp_MmoGetSafePosition(scene_id)
            if not safe_pos then
                LOG_ERROR("跨服角色进入场景失败, 地图安全区不存在 uid:" .. tostring(role.uid)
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
            local last_scene = GetLastScene(role.uid)
            if last_scene then
                requested = last_scene.scene_id
                used_last_scene = true
            else
                requested = cpp_MmoGetDefaultSceneId()
            end
        end
        scene_id = requested

        -- 本服只承载本服场景, 跨服场景必须经服务端切到跨服节点
        local scene_config = cpp_MmoGetSceneConfig(scene_id)
        if not scene_config or scene_config.is_cross then
            LOG_ERROR("MMO进入场景失败, 场景不合法 uid:" .. tostring(role.uid)
                .. " scene:" .. tostring(scene_id))
            return
        end

        local current = MmoWorld.GetRole(role.uid)
        if current and current.scene_id == scene_id then
            -- 已经在目标场景: 沿用实时坐标
            local live_pos = cpp_MmoGetRolePosition(role.uid)
            if live_pos then
                x, y, z = live_pos.x, live_pos.y, live_pos.z
            end
        elseif used_last_scene then
            local last_scene = GetLastScene(role.uid)
            x, y, z = last_scene.pos.x, last_scene.pos.y, last_scene.pos.z
        end

        if not IsValidPosition(x, y) then
            -- 同一场景优先用上次存档坐标
            x, y, z = GetEnterPosition(role, scene_id)
        end
        if not IsValidPosition(x, y) then
            -- 只有异常情况拿不到坐标时才落到地图配置的安全区
            local safe_pos = cpp_MmoGetSafePosition(scene_id)
            if not safe_pos then
                LOG_ERROR("MMO进入场景失败, 地图安全区不存在 uid:" .. tostring(role.uid)
                    .. " scene:" .. tostring(scene_id))
                return
            end
            x, y, z = safe_pos.x, safe_pos.y, safe_pos.z
        end
    end
    if scene_id == 0 then
        LOG_ERROR("MMO进入场景失败, 场景id无效 uid:" .. tostring(role.uid))
        return
    end
    LOG_INFO("MMO落点 uid:%d scene:%d pos:(%.2f,%.2f) 返回点:%s",
        role.uid, scene_id, x, y, tostring(used_last_scene))

    local hero = BuildMmoHero(role)
    if not hero then
        LOG_ERROR("MMO进入场景失败, 出战英雄数据无效 uid:" .. tostring(role.uid))
        return
    end

    local ok = MmoWorld.Enter({
        role_uid = role.uid,
        role_name = role:GetName(),
        scene_id = scene_id,
        x = x,
        y = y,
        z = z,
        hero = hero,
    })

    if not ok then
        LOG_ERROR("进入场景失败 uid:" .. tostring(role.uid))
        return
    end

    if not cpp_IsCrossRole(role.uid) then
        -- 进入原服场景时记录当前场景与坐标
        SaveCurrentScene(role.uid, scene_id, x, y, z)
        if used_last_scene then
            ClearLastScene(role.uid)
        end
    end

    -- 回一份自己的真实状态
    local self_info = MmoWorld.GetRole(role.uid)
    if not self_info then
        LOG_ERROR("MMO进入场景后取不到角色状态 uid:" .. tostring(role.uid))
        return
    end
    Protobuf.SendMsgToUid(role.uid, MHT.MHT_MMO_ROLE_STATE_SC, {
        obj_id = MmoWorld.GetObjId(role.uid),
        owner_uid = role.uid,
        hp = self_info.hp,
        max_hp = self_info.max_hp,
        dead = false,
        value = 0,
        -- 服务端权威落点, 客户端据此摆放自己
        pos = { x = x, y = y, z = z },
    })
end

local function OnLeaveScene(netid, role, msg_data)
    if not role then
        return
    end
    MmoWorld.Leave(role.uid)
end

local function OnMove(netid, role, msg_data)
    if not role then
        return
    end
    local pos = msg_data.pos
    if not pos or pos.x == nil or pos.y == nil or pos.z == nil then
        LOG_ERROR("MMO移动失败, 坐标缺失 uid:" .. tostring(role.uid))
        return
    end
    if not msg_data.speed or msg_data.speed <= 0 then
        LOG_ERROR("MMO移动失败, 速度无效 uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.Move(role.uid, pos.x, pos.y, pos.z, msg_data.speed)
end

local function OnStopMove(netid, role, msg_data)
    if not role then
        return
    end
    local pos = msg_data.pos
    if not pos or pos.x == nil or pos.y == nil or pos.z == nil then
        LOG_ERROR("MMO停止移动失败, 坐标缺失 uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.Move(role.uid, pos.x, pos.y, pos.z, 0)
end

local function OnAttack(netid, role, msg_data)
    if not role then
        return
    end
    local target_uid = GetOwnerUid(msg_data.target_obj_id)
    if not target_uid or target_uid <= 0 then
        LOG_ERROR("MMO攻击失败, 目标不存在 uid:" .. tostring(role.uid))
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
        LOG_ERROR("MMO技能失败, 目标不存在 uid:" .. tostring(role.uid))
        return
    end
    MmoWorld.CastSkill(role.uid, msg_data.skill_id, target_uid)
end

-- 归属服: 客户端申请进入场景
local function OnSceneEnterRequest(netid, role, msg_data)
    if not role then
        LOG_WARN("进入场景失败, 角色未绑定连接 netid:" .. tostring(netid))
        return
    end

    local scene_id = msg_data.scene_id or 0
    if scene_id <= 0 then
        scene_id = cpp_MmoGetDefaultSceneId()
    end
    local scene_config = scene_id > 0 and cpp_MmoGetSceneConfig(scene_id) or nil
    if not scene_config then
        LOG_ERROR("进入场景失败, 场景不存在 uid:" .. tostring(role.uid)
            .. " scene:" .. tostring(scene_id))
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC,
            { success = false, error = "场景不存在" })
        return
    end

    local activity_id = msg_data.activity_id or 0

    -- 离开当前场景前把场景id与坐标持久化, 作为下次回到该场景的返回点
    local current = MmoWorld.GetRole(role.uid)
    if not cpp_IsCrossRole(role.uid) and current and current.scene_id
        and current.scene_id > 0 and current.scene_id ~= scene_id then
        local live_pos = cpp_MmoGetRolePosition(role.uid)
        if live_pos then
            SaveCurrentScene(role.uid, current.scene_id, live_pos.x, live_pos.y, live_pos.z)
            SaveLastScene(role.uid)
            -- 立即回写, 保证跨服进场快照能带上返回点
            GLO.RoleData.Flush(role.uid, true)
        end
    end

    LOG_INFO("申请进入场景 uid:%d scene:%d(%s) activity:%d",
        role.uid, scene_id, scene_config.name, activity_id)

    if not scene_config.is_cross then
        -- 本服场景: 沿用当前连接进场, 不需要切换网关
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC, {
            success = true,
            error = "",
            scene_id = scene_id,
        })
        return
    end

    -- 跨服场景: 申请跨服节点, 结果回来后下发给客户端
    if not cpp_CrossApplyEnter(role.uid, scene_config.cross_type, scene_id, activity_id) then
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_ENTER_SC,
            { success = false, error = "场景申请失败" })
    end
end

-- 归属服: 场景申请结果, 下发场景网关地址与令牌给客户端
local function OnSceneEnterResult(event_data)
    local role_uid = event_data.role_uid
    if not role_uid or role_uid <= 0 then
        return
    end

    if event_data.success == 1 and not cpp_IsCrossRole(role_uid) then
        -- 前往下一个场景: 先离场把实时坐标写进当前场景, 再持久化返回点
        MmoWorld.Leave(role_uid)
        SaveLastScene(role_uid)
        GLO.RoleData.Flush(role_uid, true)
    elseif not cpp_IsCrossRole(role_uid) and MmoWorld.GetRole(role_uid) then
        -- 申请失败仍在本服场景, 清掉刚写入的返回点
        ClearLastScene(role_uid)
    end

    Protobuf.SendMsgToUid(role_uid, MHT.MHT_SCENE_ENTER_SC, {
        success = event_data.success == 1,
        error = event_data.error or "",
        scene_ip = event_data.scene_ip or "",
        scene_port = event_data.scene_port or 0,
        token = event_data.token or "",
        expire_time = event_data.expire_time or 0,
        scene_id = event_data.scene_id or 0,
    })
end

-- 归属服: 客户端申请退出跨服场景, 结算完成后回包
local function OnSceneLeaveRequest(netid, role, msg_data)
    if not role then
        LOG_WARN("退出场景失败, 角色未绑定连接 netid:" .. tostring(netid))
        return
    end

    local result = cpp_CrossApplyLeave(role.uid)
    if result == 1 then
        -- 已经不在跨服, 直接让客户端切回原服场景
        local last_scene = GetLastScene(role.uid)
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_LEAVE_SC, {
            success = true,
            error = "",
            scene_id = last_scene and last_scene.scene_id or 0,
        })
    elseif result < 0 then
        Protobuf.SendMsgToUid(role.uid, MHT.MHT_SCENE_LEAVE_SC, {
            success = false,
            error = "当前状态无法退出场景",
        })
    end
    -- result == 0: 已发起退出, 等 cpp_OnCrossSettleResult 回包
end

-- 归属服: 跨服结算完成(或超时), 通知客户端切回原服场景
local function OnCrossSettleResult(event_data)
    local role_uid = event_data.role_uid
    if not role_uid or role_uid <= 0 then
        return
    end

    local last_scene = GetLastScene(role_uid)
    Protobuf.SendMsgToUid(role_uid, MHT.MHT_SCENE_LEAVE_SC, {
        success = event_data.success == 1,
        error = event_data.error or "",
        scene_id = last_scene and last_scene.scene_id or 0,
    })
end

EventManager.RegisterListener(EventManager.cpp_OnMmoEvent, OnRoleMmoEvent)
EventManager.RegisterListener(EventManager.cpp_OnCrossEnterResult, OnSceneEnterResult)
EventManager.RegisterListener(EventManager.cpp_OnCrossSettleResult, OnCrossSettleResult)

MsgManager.RegisterMsg(MHT.MHT_MMO_ENTER_SCENE_CS, OnEnterScene)
MsgManager.RegisterMsg(MHT.MHT_SCENE_ENTER_CS, OnSceneEnterRequest)
MsgManager.RegisterMsg(MHT.MHT_SCENE_LEAVE_CS, OnSceneLeaveRequest)
MsgManager.RegisterMsg(MHT.MHT_MMO_LEAVE_SCENE_CS, OnLeaveScene)
MsgManager.RegisterMsg(MHT.MHT_MMO_MOVE_CS, OnMove)
MsgManager.RegisterMsg(MHT.MHT_MMO_STOP_MOVE_CS, OnStopMove)
MsgManager.RegisterMsg(MHT.MHT_MMO_ATTACK_CS, OnAttack)
MsgManager.RegisterMsg(MHT.MHT_MMO_SKILL_CS, OnCastSkill)

return M
