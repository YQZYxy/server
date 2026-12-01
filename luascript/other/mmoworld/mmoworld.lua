-- ====================================================================
--  MMO 世界框架层
--  C++ 世界绑定与查询
-- ====================================================================

local GLO = GLO
local M = {}

local EventManager = GLO.EventManager
local Protobuf = GLO.Protobuf
local MHT = GLO.MHT
local MmoDef = GLO.MmoWorldDef

function M.Enter(init_table)
    return cpp_MmoEnter(init_table)
end

function M.Leave(role_uid)
    return cpp_MmoLeave(role_uid)
end

function M.Move(role_uid, x, y, z, speed)
    return cpp_MmoMove(role_uid, x, y, z, speed)
end

function M.Attack(role_uid, target_uid)
    return cpp_MmoAttack(role_uid, target_uid)
end

function M.CastSkill(role_uid, skill_id, target_uid)
    return cpp_MmoCastSkill(role_uid, skill_id, target_uid)
end

function M.Revive(role_uid, hp)
    return cpp_MmoRevive(role_uid, hp)
end

function M.GetRole(role_uid)
    return cpp_MmoGetRole(role_uid)
end

function M.GetSceneRoles(scene_id)
    return cpp_MmoGetSceneRoles(scene_id)
end

function M.GetObjId(role_uid)
    return cpp_MmoGetObjId(role_uid)
end

function M.GetOwnerUid(obj_id)
    return cpp_MmoGetOwnerUid(obj_id)
end

-- 按视野列表批量下发, 包体只编码一次
local function SendToViewers(event_data, msg_type, body)
    local viewers = event_data.viewers
    if not viewers or viewers == "" then
        return
    end

    local uids = {}
    for uid_text in string.gmatch(viewers, "[^,]+") do
        local uid = tonumber(uid_text)
        if uid and uid > 0 then
            uids[#uids + 1] = uid
        end
    end
    if #uids > 0 then
        Protobuf.SendMsgToUids(uids, msg_type, body)
    end
end

-- 战斗状态同步: 伤害/死亡/复活
-- 进入视野/离开视野/移动由 C++ 直接下发, 这些事件不会再推到 Lua
-- 离场存档与战斗结算属于业务, 由 mmoworldrole 处理
local function SyncMmoEvent(event_data)
    local event_type = event_data.event_type

    if event_type == MmoDef.EVENT_DAMAGE then
        SendToViewers(event_data, MHT.MHT_MMO_DAMAGE_SC, {
            obj_id = event_data.obj_id,
            attacker_uid = event_data.target_uid,
            damage = event_data.value,
            hp = event_data.hp,
            dead = event_data.dead,
        })
    elseif event_type == MmoDef.EVENT_DEAD then
        SendToViewers(event_data, MHT.MHT_MMO_ROLE_STATE_SC, {
            obj_id = event_data.obj_id,
            owner_uid = event_data.role_uid,
            hp = 0,
            max_hp = event_data.max_hp,
            dead = true,
            value = event_data.value,
        })
    elseif event_type == MmoDef.EVENT_REVIVE then
        SendToViewers(event_data, MHT.MHT_MMO_ROLE_STATE_SC, {
            obj_id = event_data.obj_id,
            owner_uid = event_data.role_uid,
            hp = event_data.hp,
            max_hp = event_data.max_hp,
            dead = false,
            value = event_data.value,
        })
    end
end

EventManager.RegisterListener(EventManager.cpp_OnMmoEvent, SyncMmoEvent)

return M
