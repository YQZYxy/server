-- ====================================================================
--  活动相关常量定义
-- ====================================================================

local M = {}

-- 活动状态
M.ActivityState = {
    CLOSED = 0,     -- 未开启
    PREPARE = 1,    -- 预告中
    RUNNING = 2,    -- 进行中
    SETTLE = 3,     -- 结算中
    FINISHED = 4,   -- 本轮已结束
}

-- 参与限制检查结果
M.ActivityJoinResult = {
    OK = 0,                 -- 可以参与
    NOT_OPEN = 1,           -- 活动未开启
    PLAYER_FULL = 2,        -- 人数已满
    LEVEL_LOW = 3,          -- 等级不足
    LEVEL_HIGH = 4,         -- 等级超过
    ROLE_DAYS_LOW = 5,      -- 创角天数不足
    ROLE_DAYS_HIGH = 6,     -- 创角天数超过
}

return M
