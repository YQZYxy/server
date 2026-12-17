-- msgmanager.lua
-- 消息管理器 - 处理C++发送到Lua的消息回调

local GLO = GLO
local M = {}

-- 耗时统计用单调时钟
local function NowUs()
    return GLO.Utils.NowUs()
end

-- 消息处理函数注册表 {msg_type: callback_function}
local m_msg_func_list = {}

-- ================注册消息处理函数==============================
-- msg_type: 消息类型
-- func: 处理函数 function(netid, role, msg_data)  role参数只有用户消息才有,战斗服和内部协议没有role参数
--
-- 约束:
--   回包用 Protobuf.SendMsgToRole / SendMsgToUid 不要用 netid
--      玩家在跨服时连接在托管节点 按 netid 发包会丢
--   归属域 (2xxxx) 跨服时归属服是只读代理 需要改 RoleData 的玩法用 role:IsLocal() 守卫
--   改角色数据前后用 role:IsDataAuthority() 判断 归属角色与托管角色都算持有数据
--   改完角色数据关键节点显式 GLO.RoleData.Flush(uid, true) 保证快照与迁回带上
function M.RegisterMsg(msg_type, func)
    if not msg_type or type(func) ~= "function" then
        LOG_ERROR("invalid parameter .. msg_type: " .. tostring(msg_type) .. ", func: " .. tostring(func))
        return false
    end
    
    m_msg_func_list[msg_type] = func
    
    return true
end

-- ================处理消息==============================
-- netid: 网络连接ID
-- msg_type: 消息类型
-- msg_str: 消息字符串 (protobuf序列化后的数据)
-- uid: 用户ID (只有用户消息才有uid,战斗服和内部协议没有uid)
function M.OnRecv(netid, msg_type, msg_str, uid)
    local t0 = NowUs()

    -- 查找消息处理函数
    local handler_func = m_msg_func_list[msg_type]
    
    if not handler_func then
        LOG_WARN("message handler not found: msg_type=%d", msg_type)
        return
    end
    
    -- 直接解码包体 (C++已经解析过消息头, 只传了包体数据)
    local msg_data = GLO.Protobuf.DecodeBody(msg_type, msg_str)
    if not msg_data then
        LOG_ERROR("decode packet body failed: msg_type=%d", msg_type)
        return
    end
    local t_decode = NowUs()

    if GLO.MHT.MHT_DOMAIN_HOME_BEGIN < msg_type then

        local role = GLO.RoleManager.GetRole(uid)
        if not role then
            LOG_ERROR("role not found for message: msg_type=%d, uid=%d", msg_type, uid)
            return
        end

        -- 调用处理函数
        local success, err = pcall(handler_func, netid, role, msg_data)
        if not success then
            LOG_ERROR("message handler execution failed: msg_type=%d, error=%s", msg_type, tostring(err))
        end
    else
        -- 调用处理函数
        local success, err = pcall(handler_func, netid, nil, msg_data)
        if not success then
            LOG_ERROR("message handler execution failed: msg_type=%d, error=%s", msg_type, tostring(err))
        end
    end

    local t_end = NowUs()
    local cost = (t_end - t0) / 1000
    if cost > 50 then
        local decode_ms = (t_decode - t0) / 1000
        local handler_ms = (t_end - t_decode) / 1000
        local info = debug.getinfo(handler_func, "S")
        local src = info and info.source or "?"
        local linedef = info and info.linedefined or "?"
        LOG_INFO("msg_type=%d, cost: %.2f ms (decode: %.3f ms + handle: %.2f ms),  handler=%s:%s",
            msg_type, cost, decode_ms, handler_ms, src, linedef)
    end
end

return M