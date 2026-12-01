-- ====================================================================
-- 任务子任务匹配实现
-- 每种 obj_type 对应一个匹配处理器, 任务进度更新时由 task.lua 回调
-- 新增子任务类型只需要在本文件注册, 不用改动 task.lua
-- ====================================================================

local GLO = GLO
local M = {}
local Task = GLO.Task
local TaskDef = GLO.TaskDef

-- 消灭指定id敌人
Task.RegisterObjHandler(TaskDef.TaskObjType.KILL_MONSTER_ID, function(conditions, event_data)
    if not event_data.monster_id then
        return false
    end

    local target_monster_id = conditions[1]
    return target_monster_id == event_data.monster_id
end)

-- 收集指定id道具
Task.RegisterObjHandler(TaskDef.TaskObjType.COLLECT_ITEM_ID, function(conditions, event_data)
    if not event_data.item_id then
        return false
    end

    local target_item_id = conditions[1]
    return target_item_id == event_data.item_id
end)

-- 指定npcid对话
Task.RegisterObjHandler(TaskDef.TaskObjType.TALK_NPC_ID, function(conditions, event_data)
    if not event_data.npc_id then
        return false
    end

    local target_npc_id = conditions[1]
    return target_npc_id == event_data.npc_id
end)

-- 探索指定地图id和区域id
Task.RegisterObjHandler(TaskDef.TaskObjType.EXPLORE_ID, function(conditions, event_data)
    if not event_data.map_id or not event_data.zone_id then
        return false
    end

    local target_map_id = conditions[1]
    local target_zone_id = conditions[2]

    return target_map_id == event_data.map_id and target_zone_id == event_data.zone_id
end)

-- 使用指定id物品
Task.RegisterObjHandler(TaskDef.TaskObjType.USE_ITEM_ID, function(conditions, event_data)
    if not event_data.item_id then
        return false
    end

    local target_item_id = conditions[1]
    return target_item_id == event_data.item_id
end)

-- 消灭指定类型敌人
Task.RegisterObjHandler(TaskDef.TaskObjType.KILL_MONSTER_TYPE, function(conditions, event_data)
    if not event_data.monster_type then
        return false
    end

    local target_monster_type = conditions[1]
    return target_monster_type == event_data.monster_type
end)

-- 收集指定品质和类型道具
Task.RegisterObjHandler(TaskDef.TaskObjType.COLLECT_ITEM_QUALITY_TYPE, function(conditions, event_data)
    if not event_data.item_quality or not event_data.item_type then
        return false
    end

    local target_quality = conditions[1]
    local target_type = conditions[2]

    return target_quality == event_data.item_quality and target_type == event_data.item_type
end)

return M
