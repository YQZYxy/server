-- ====================================================================
--  RoleManager - 角色管理器
-- ====================================================================

local GLO = GLO
local M = {}
local LOC = {}
local EventManager = GLO.EventManager

-- 获取或初始化数据
function LOC.GetOrSetData()
    if not M.m_data then
        M.m_data = {
            m_roles = {
                --[[
                [uid] = {
                    -- role   = {} Role实例
                }
                --]]
            },
        }
    end
    
    return M.m_data
end

-- 丢弃角色对象, 不做数据回写
-- 托管角色(数据归属其他服)在本节点被销毁时用 数据由归属服落库
function M.ForgetRole(uid)
    local data = LOC.GetOrSetData()
    if not data.m_roles[uid] then
        return false
    end
    data.m_roles[uid] = nil
    return true
end

-- ==================初始化和清理==================

-- 清理角色管理器
function M.Shutdown()

    -- 回写所有未保存的角色数据(忽略退避, C++ 随后落库)
    GLO.RoleData.Update(true)

    -- 清理所有角色
    M.RemoveAllRoles()
end

-- ==================角色实例==================

-- 创建角色
function LOC.CreateRole(uid)
    local data = LOC.GetOrSetData()
    
    -- 检查是否已存在
    if data.m_roles[uid] and data.m_roles[uid].role then
        LOG_ERROR("role already exists uid:" .. tostring(uid))
        return data.m_roles[uid].role
    end

    -- 角色数据由 C++ 持有, 这里只校验 C++ 是否已创建角色模块
    if not GLO.RoleData.GetBaseInfo(uid) then
        LOG_ERROR("role data not exists uid:" .. tostring(uid))
        return nil
    end

    -- 创建角色实例
    local role = GLO.Role.Role:New(uid)
    if not role then
        LOG_ERROR("create role instance failed uid:" .. tostring(uid))
        return nil
    end

    -- 先存入缓存
    local entry = {
        role = role,
    }
    data.m_roles[uid] = entry

    -- 初始化角色子模块
    if not role:Init(uid) then
        LOG_ERROR("init role instance failed uid:" .. tostring(uid))
        data.m_roles[uid] = nil
        return nil
    end

    -- LOG_INFO("创建角色 uid:" .. tostring(uid) .. " name:" .. role:GetName())
    return role
end

-- 获取角色
function M.GetRole(uid)
    local data = LOC.GetOrSetData()
    local entry = data.m_roles[uid]
    if entry and entry.role then
        return entry.role
    end
    -- 缓存未命中,尝试C++加载
    return LOC.CreateRole(uid)
end

-- 删除角色
function M.RemoveRole(uid)
    local data = LOC.GetOrSetData()
    local entry = data.m_roles[uid]
    if not entry or not entry.role then
        LOG_WARN("role not exists, cannot delete uid:" .. tostring(uid))
        return false
    end

    -- 回写该角色的脏数据(C++ 在 OnLogout 里随后落库)
    GLO.RoleData.Remove(uid)

    -- 清理缓存
    data.m_roles[uid] = nil

    LOG_INFO("delete role uid:" .. tostring(uid))
    return true
end

-- 获取所有角色
function M.GetAllRoles()
    local data = LOC.GetOrSetData()
    return data.m_roles
end

-- 获取角色数量
function M.GetRoleCount()
    local data = LOC.GetOrSetData()
    local count = 0
    for _ in pairs(data.m_roles) do
        count = count + 1
    end
    return count
end

-- 清理所有角色
function M.RemoveAllRoles()
    local data = LOC.GetOrSetData()
    local uids = {}
    for uid,_ in pairs(data.m_roles) do
        table.insert(uids,uid)
    end

    for _,uid in ipairs(uids) do
        M.RemoveRole(uid)
    end

    LOG_INFO("clear all roles, count:" .. #uids)
end

-- 通过ASC获取角色
function M.GetRoleByASC(asc)
    local data = LOC.GetOrSetData()
    for _,entry in pairs(data.m_roles) do
        if entry.role and entry.role.asc == asc then
            return entry.role
        end
    end
    return nil
end

-- =================注册事件监听器===============
-- 角色登录事件
EventManager.RegisterListener(EventManager.cpp_OnRoleLogin, function(event_data)
    local uid = event_data.uid

    local role = M.GetRole(uid)
    if not role then
        role = LOC.CreateRole(uid) -- 创建角色实例
    end
    if not role then
        LOG_ERROR("role login finished failed uid:" .. tostring(uid))
    end
end,EventManager.EVENT_PRIORITY_ROLE_LOGIN_CREATE_ROLE)

-- 角色登出事件
EventManager.RegisterListener(EventManager.cpp_OnRoleLogout, function(event_data)
    local uid = event_data.uid

    -- 删除角色实例
    M.RemoveRole(uid)
end,EventManager.EVENT_PRIORITY_ROLE_LOGOUT_SAVE_ROLE_DATA)

return M