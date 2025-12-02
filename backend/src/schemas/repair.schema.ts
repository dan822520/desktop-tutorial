import Joi from 'joi';

export const repairListQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  status: Joi.string().valid('待派单', '待维修', '维修中', '已完成', '已关闭').optional(),
  asset_id: Joi.number().integer().optional()
});

export const createRepairSchema = Joi.object({
  asset_id: Joi.number().integer().required().messages({
    'any.required': '资产ID不能为空'
  }),
  level: Joi.string().valid('轻微', '一般', '严重', '紧急').optional(),
  description: Joi.string().required().messages({
    'any.required': '故障描述不能为空'
  }),
  can_continue_use: Joi.boolean().optional()
});

export const assignRepairSchema = Joi.object({
  repair_user_id: Joi.number().integer().required().messages({
    'any.required': '维修人员不能为空'
  })
});

export const completeRepairSchema = Joi.object({
  result: Joi.string().allow('', null).optional(),
  used_parts: Joi.string().allow('', null).optional(),
  cost: Joi.number().min(0).optional()
});
