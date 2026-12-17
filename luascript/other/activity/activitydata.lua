-- ====================================================================
--  个人活动数据
-- ====================================================================

local GLO = GLO
local M = {}

-- 取单个活动节点, 不存在返回 nil
function M.Get(uid, activity_id)
    local data = GLO.RoleData.GetActivity(uid)
    if not data then
        return nil
    end
    for _, node in ipairs(data.nodes or {}) do
        if node.activity_id == activity_id then
            return node
        end
    end
    return nil
end

-- 更新单个活动节点, updater 直接在节点上改字段
function M.Update(uid, activity_id, updater)
    local data = GLO.RoleData.MutableActivity(uid)
    if not data then
        LOG_ERROR("failed to get activity data uid:" .. tostring(uid))
        return false
    end
    if not data.nodes then
        data.nodes = {}
    end

    local target = nil
    for _, node in ipairs(data.nodes) do
        if node.activity_id == activity_id then
            target = node
            break
        end
    end

    if not target then
        target = {
            activity_id = activity_id,
            round = 0,
            count = 0,
            score = 0,
            last_time = 0,
            rewarded = false,
            extra = "",
        }
        table.insert(data.nodes, target)
    end

    if updater then
        updater(target)
    end
    return true
end

-- 清空某个活动的个人数据
function M.Reset(uid, activity_id)
    local data = GLO.RoleData.MutableActivity(uid)
    if not data then
        LOG_ERROR("failed to get activity data uid:" .. tostring(uid))
        return false
    end
    if not data.nodes then
        data.nodes = {}
    end

    local remain = {}
    for _, node in ipairs(data.nodes) do
        if node.activity_id ~= activity_id then
            table.insert(remain, node)
        end
    end
    data.nodes = remain
    return true
end

return M
