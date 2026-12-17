-- ====================================================================
-- RoleData - 角色数据访问层
--   数据权威在 C++
--   Get<Name>(uid)      只读取该子结构的 table (首次访问从 C++ 拉取) 不参与回写
--   Mutable<Name>(uid)  取同一份 table 并标记待回写 有修改时用这个
--   定时只回写被 Mutable 标记且内容变化过的模块, 内容没变化不落库
--   停服/登出时把未回写的模块统一推回 C++
-- ====================================================================

local GLO = GLO
local M = {}
local LOC = {}

-- 时间预算使用单调时钟(微秒)
local function NowUs()
    return GLO.Utils.NowUs()
end

-- 回写调度间隔(秒), 每次只处理一批角色
local FLUSH_INTERVAL = 0.1
-- 单次回写的时间预算(微秒), 超过就让出主循环
local FLUSH_TIME_BUDGET_US = 2000
-- 单批最少处理的角色数, 实际会按在线数自适应, 保证 1 秒内能轮完一遍
local MIN_ROLE_PER_UPDATE = 100
-- 回写失败的重试退避(秒)
local RETRY_BASE_DELAY = 1
local RETRY_MAX_DELAY = 60
-- 同一模块失败日志的最小间隔(秒)
local FAIL_LOG_INTERVAL = 60

-- 已解码数据缓存 [uid][name] = table
local m_cache = {}
-- 可写版本 [uid][name] = 自增序号, 只有 Mutable 会递增
local m_mutable = {}
-- 已回写版本 [uid][name] = 回写成功时的可写版本
local m_saved = {}
-- 失败退避 [uid][name] = { count = 连续失败次数, retry_at = 下次重试时间, log_at = 上次日志时间 }
local m_fail = {}
-- 已回写的内容 [uid][name] = 编码后的字符串, 用来跳过内容没变化的模块
local m_last_encoded = {}

-- 数据绑定表: name -> { path = PB_RoleData 内的字段路径, type = proto 类型名 }
-- 新增子结构要同时做三件事:
--   roledata.proto 里加 PB_ 结构 并挂到 PB_RoleGrowthData
--   这里加一行绑定
--   重新生成协议
-- 本表数据随角色迁移 跨服时由托管节点写 迁回时整份覆盖归属服
local m_binds = {
    BaseInfo  = { path = "base_info",     type = "PB_RoleBaseInfo" },
    Knapsack  = { path = "knapsack",     type = "PB_KnapsackData" },
    Hero      = { path = "growth.hero",   type = "PB_HeroListData" },
    Lineup    = { path = "growth.lineup", type = "PB_LineupListData" },
    Task     = { path = "growth.task",  type = "PB_TaskData" },
    Activity = { path = "growth.activity", type = "PB_ActivityRoleData" },
    Mmo      = { path = "mmo",          type = "PB_MmoSceneData" },
}

-- 字段路径 -> name, 供点号访问用
local m_path_index = {}
for name, bind in pairs(m_binds) do
    m_path_index[bind.path] = name
end
-- [uid] = 点号访问代理
local m_proxy_cache = {}
-- [uid] = 可写点号访问代理
local m_mutable_proxy_cache = {}

-- 分批轮转用的角色列表(删除时留 nil 洞, 定期压缩)
local m_uids = {}
local m_uid_pos = {}
local m_uid_slots = 0
local m_uid_count = 0
local m_uid_cursor = 1

-- 取绑定的编码后数据
function LOC.Encode(name, data)
    local bind = m_binds[name]
    if not bind then
        return nil
    end
    return GLO.Protobuf.Encode(data or {}, bind.type)
end

-- 从 C++ 读取并解码某个子结构
function LOC.Load(uid, name)
    local bind = m_binds[name]
    if not bind then
        LOG_ERROR("RoleData: unregistered data binding " .. tostring(name))
        return nil
    end

    local raw = cpp_RoleGetField(uid, bind.path)
    if raw == nil then
        -- 角色不在线(C++ 没有对应 RoleModule)
        return nil
    end

    local data = nil
    if raw ~= "" then
        data = GLO.Protobuf.Decode(raw, bind.type)
        if not data then
            LOG_ERROR(string.format("RoleData: decode failed uid=%d name=%s", uid, name))
            return nil
        end
    end
    data = data or {}

    if not m_cache[uid] then
        -- 首次加载该角色, 加入分批轮转列表
        m_cache[uid] = {}
        m_uid_count = m_uid_count + 1
        m_uid_slots = m_uid_slots + 1
        m_uids[m_uid_slots] = uid
        m_uid_pos[uid] = m_uid_slots
    end
    m_cache[uid][name] = data
    -- 刚从 C++ 读出来的内容就是 C++ 里的内容, 下次回写可直接跳过
    m_last_encoded[uid] = m_last_encoded[uid] or {}
    m_last_encoded[uid][name] = raw
    return data
end

-- 取某个子结构, 首次访问时从 C++ 拉取
-- 只读入口 不记录可写版本 不参与回写
function M.Get(uid, name)
    uid = tonumber(uid)
    if not uid or uid <= 0 then
        LOG_ERROR("RoleData: invalid uid " .. tostring(uid))
        return nil
    end

    local uid_cache = m_cache[uid]
    if uid_cache and uid_cache[name] ~= nil then
        return uid_cache[name]
    end
    return LOC.Load(uid, name)
end

-- 取某个子结构用于修改 标记该模块待回写
-- 内容真的变了才会回写 C++ 并落库
function M.Mutable(uid, name)
    local data = M.Get(uid, name)
    if not data then
        return nil
    end

    uid = tonumber(uid)
    m_mutable[uid] = m_mutable[uid] or {}
    m_mutable[uid][name] = (m_mutable[uid][name] or 0) + 1
    return data
end

-- 该模块自上次回写后是否又被以可写方式访问过
-- force: 忽略失败退避
function LOC.IsChanged(uid, name, now, force)
    local uid_mutable = m_mutable[uid]
    local mutable = (uid_mutable and uid_mutable[name]) or 0
    if mutable <= 0 then
        -- 从未以可写方式访问过, 跳过
        return false
    end
    local uid_saved = m_saved[uid]
    local saved = (uid_saved and uid_saved[name]) or 0
    if mutable <= saved then
        return false
    end
    if not force then
        local uid_fail = m_fail[uid]
        local fail = uid_fail and uid_fail[name]
        if fail and fail.retry_at and now < fail.retry_at then
            -- 还在退避期
            return false
        end
    end
    return true
end

-- 记录一次回写失败, 指数退避并限制日志频率
function LOC.OnFail(uid, name, now)
    m_fail[uid] = m_fail[uid] or {}
    local fail = m_fail[uid][name]
    if not fail then
        fail = { count = 0 }
        m_fail[uid][name] = fail
    end

    fail.count = fail.count + 1
    local delay = RETRY_BASE_DELAY
    for _ = 2, fail.count do
        delay = delay * 2
        if delay >= RETRY_MAX_DELAY then
            break
        end
    end
    if delay > RETRY_MAX_DELAY then
        delay = RETRY_MAX_DELAY
    end
    fail.retry_at = now + delay

    if not fail.log_at or now - fail.log_at >= FAIL_LOG_INTERVAL then
        fail.log_at = now
        LOG_ERROR(string.format("RoleData: writeback failed uid=%d name=%s consecutive failures=%d, retry in %d sec",
            uid, tostring(name), fail.count, delay))
    end
end

-- 回写成功后清除失败状态
function LOC.OnSuccess(uid, name)
    local uid_fail = m_fail[uid]
    if not uid_fail then
        return
    end
    uid_fail[name] = nil
    if next(uid_fail) == nil then
        m_fail[uid] = nil
    end
end

-- 把单个角色被 Mutable 标记过的模块写回 C++
-- force: true 时忽略失败退避(停服/登出用)
-- 编码结果和上次回写的一致就直接跳过, 省掉一次 C++ 调用
-- C++ 侧也会比较内容, 没变化就不置脏, 也不会落库
function M.Flush(uid, force, now)
    uid = tonumber(uid)
    if not uid then
        return true
    end

    local uid_cache = m_cache[uid]
    local uid_mutable = m_mutable[uid]
    if not uid_cache or not uid_mutable then
        return true
    end

    now = now or GLO.Utils.GetServerTime()
    local is_all_ok = true
    for name in pairs(uid_mutable) do
        local data = uid_cache[name]
        if data ~= nil and LOC.IsChanged(uid, name, now, force) then
            local bind = m_binds[name]
            local mutable = uid_mutable[name]
            local encoded = LOC.Encode(name, data)
            if not bind or encoded == nil then
                is_all_ok = false
                LOC.OnFail(uid, name, now)
            else
                local last_encoded = m_last_encoded[uid] and m_last_encoded[uid][name]
                if encoded == last_encoded then
                    -- 内容没变, 不必再调 C++, 只更新已保存版本
                    m_saved[uid] = m_saved[uid] or {}
                    m_saved[uid][name] = mutable
                    LOC.OnSuccess(uid, name)
                elseif cpp_RoleSetField(uid, bind.path, encoded) then
                    m_saved[uid] = m_saved[uid] or {}
                    m_saved[uid][name] = mutable
                    m_last_encoded[uid] = m_last_encoded[uid] or {}
                    m_last_encoded[uid][name] = encoded
                    LOC.OnSuccess(uid, name)
                else
                    is_all_ok = false
                    LOC.OnFail(uid, name, now)
                end
            end
        end
    end
    return is_all_ok
end

-- 压缩轮转列表: 删除过半时重建, 避免空槽越来越多
function LOC.CompactUidList()
    if m_uid_count > 0 and (m_uid_slots - m_uid_count) < m_uid_count then
        return
    end
    if m_uid_count <= 0 then
        m_uids = {}
        m_uid_pos = {}
        m_uid_slots = 0
        m_uid_cursor = 1
        return
    end

    local new_uids = {}
    local new_pos = {}
    for index = 1, m_uid_slots do
        local uid = m_uids[index]
        if uid and m_cache[uid] then
            new_uids[#new_uids + 1] = uid
            new_pos[uid] = #new_uids
        end
    end
    m_uids = new_uids
    m_uid_pos = new_pos
    m_uid_slots = #new_uids
    m_uid_count = #new_uids
    m_uid_cursor = 1
end

-- 定时调用: 分批轮转处理角色, 只回写被 Mutable 标记且内容变化过的模块
-- force: true 时忽略退避并一次处理完(停服用)
function M.Update(force)
    if force then
        local now = GLO.Utils.GetServerTime()
        for uid, _ in pairs(m_cache) do
            M.Flush(uid, true, now)
        end
        return
    end

    LOC.CompactUidList()
    if m_uid_slots <= 0 then
        return
    end

    -- 按在线数自适应批大小, 保证 1 秒内能轮完一遍
    local tick_count = 1 / FLUSH_INTERVAL
    local batch = math.ceil(m_uid_count / tick_count)
    if batch < MIN_ROLE_PER_UPDATE then
        batch = MIN_ROLE_PER_UPDATE
    end

    local start_us = NowUs()
    local now = GLO.Utils.GetServerTime()
    local processed = 0
    local scanned = 0
    while scanned < m_uid_slots and processed < batch do
        if m_uid_cursor > m_uid_slots then
            m_uid_cursor = 1
        end
        local uid = m_uids[m_uid_cursor]
        m_uid_cursor = m_uid_cursor + 1
        scanned = scanned + 1

        if uid and m_cache[uid] then
            M.Flush(uid, false, now)
            processed = processed + 1
            if NowUs() - start_us >= FLUSH_TIME_BUDGET_US then
                break
            end
        end
    end
end

-- 清理角色缓存
function M.ClearCache(uid)
    uid = tonumber(uid)
    if not uid then
        return
    end
    m_cache[uid] = nil
    m_mutable[uid] = nil
    m_saved[uid] = nil
    m_fail[uid] = nil
    m_last_encoded[uid] = nil
    m_proxy_cache[uid] = nil
    m_mutable_proxy_cache[uid] = nil

    local pos = m_uid_pos[uid]
    if pos then
        m_uids[pos] = nil
        m_uid_pos[uid] = nil
        m_uid_count = m_uid_count - 1
    end
end

-- 回写并清理角色缓存(登出时忽略退避)
function M.Remove(uid)
    M.Flush(uid, true)
    M.ClearCache(uid)
end

-- 按路径表生成 Get<Name> 只读 与 Mutable<Name> 可写
function LOC.InitBinds()
    for name in pairs(m_binds) do
        M["Get" .. name] = function(uid)
            return M.Get(uid, name)
        end
        M["Mutable" .. name] = function(uid)
            return M.Mutable(uid, name)
        end
    end
end

-- 生成点号访问节点 逐层下钻到路径表里的叶子
-- is_mutable: true 时叶子走 Mutable 标记回写
local function MakeNode(uid, prefix, is_mutable)
    return setmetatable({}, {
        __index = function(_, key)
            local path = (not prefix) and key or (prefix .. "." .. key)
            local name = m_path_index[path]
            if name then
                if is_mutable then
                    return M.Mutable(uid, name)
                end
                return M.Get(uid, name)
            end
            return MakeNode(uid, path, is_mutable)
        end,
    })
end

-- 取角色的只读数据访问代理 支持点号路径
-- 用法: GLO.RoleData.Of(uid).base_info  GLO.RoleData.Of(uid).growth.hero
function M.Of(uid)
    uid = tonumber(uid)
    if not uid or uid <= 0 then
        LOG_ERROR("RoleData.Of: invalid uid " .. tostring(uid))
        return nil
    end

    local proxy = m_proxy_cache[uid]
    if not proxy then
        proxy = MakeNode(uid, nil, false)
        m_proxy_cache[uid] = proxy
    end
    return proxy
end

-- 取角色的可写数据访问代理 支持点号路径
-- 叶子模块会被标记回写, 只在确实要改数据时用
function M.MutableOf(uid)
    uid = tonumber(uid)
    if not uid or uid <= 0 then
        LOG_ERROR("RoleData.MutableOf: invalid uid " .. tostring(uid))
        return nil
    end

    local proxy = m_mutable_proxy_cache[uid]
    if not proxy then
        proxy = MakeNode(uid, nil, true)
        m_mutable_proxy_cache[uid] = proxy
    end
    return proxy
end

LOC.InitBinds()

GLO.TimerManager.CreateTimer(FLUSH_INTERVAL, function()
    M.Update()
end, true)

return M
