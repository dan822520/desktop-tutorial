import Joi from 'joi';

export const inventoryListQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  status: Joi.string().valid('待执行', '执行中', '已完成', '已取消').optional()
});

export const createInventoryTaskSchema = Joi.object({
  name: Joi.string().required().messages({
    'any.required': '任务名称不能为空'
  }),
  org_id: Joi.number().integer().required().messages({
    'any.required': '组织ID不能为空'
  }),
  scope_type: Joi.string().valid('全盘', '抽盘').optional(),
  start_date: Joi.date().optional().allow(null),
  end_date: Joi.date().optional().allow(null),
  asset_ids: Joi.array().items(Joi.number().integer()).optional(),
  remark: Joi.string().allow('', null).optional()
});

export const scanInventorySchema = Joi.object({
  asset_id: Joi.number().integer().required().messages({
    'any.required': '资产ID不能为空'
  }),
  result_status: Joi.string().valid('正常', '位置不符', '未找到', '状态异常').optional(),
  actual_location: Joi.string().allow('', null).optional(),
  remark: Joi.string().allow('', null).optional()
});
