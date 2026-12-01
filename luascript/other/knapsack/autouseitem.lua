-- ====================================================================
-- 道具使用效果
-- ====================================================================

local GLO = GLO
local M = {}
local Knapsack = GLO.Knapsack

-- 增加角色经验
Knapsack.RegisterUseHandler(Knapsack.USE_TYPE.ADD_EXP, function(role, item_config, num)
    if not role then
        return false
    end
    role:AddExp(num)
    return true
end)

return M
