-- ====================================================================
-- 自动生成配置 :错误提示文本
-- ====================================================================

--[[
字段结构说明:

  id - 错误码 (int)
  text_zh - 中文文本 (string)
  text_en - 英文文本 (string)
--]]

local M = {
    [1] = {
        id = 1,
        text_zh = "参数错误",
        text_en = "Invalid parameter",
    },

    [2] = {
        id = 2,
        text_zh = "该玩法需返回归属服进行",
        text_en = "This feature requires returning to your home server",
    },

    [3] = {
        id = 3,
        text_zh = "角色数据未就绪 请稍后再试",
        text_en = "Role data is not ready, please try again later",
    },

    [4] = {
        id = 4,
        text_zh = "角色不在场景中",
        text_en = "Role is not in the scene",
    },

    [5] = {
        id = 5,
        text_zh = "目标不存在",
        text_en = "Target does not exist",
    },

    [6] = {
        id = 6,
        text_zh = "背包已满",
        text_en = "Knapsack is full",
    },

    [7] = {
        id = 7,
        text_zh = "道具数量不足",
        text_en = "Not enough items",
    },

    [8] = {
        id = 8,
        text_zh = "当前状态不允许该操作",
        text_en = "Operation not allowed in current state",
    },

    [9] = {
        id = 9,
        text_zh = "没有权限",
        text_en = "No permission",
    },

}


return M
