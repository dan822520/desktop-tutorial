import Joi from 'joi';

export const transferListQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  status: Joi.string().valid('草稿', '审批中', '已通过', '已驳回', '已取消').optional(),
  asset_id: Joi.number().integer().optional()
});

export const createTransferSchema = Joi.object({
  asset_id: Joi.number().integer().required().messages({
    'any.required': '资产ID不能为空'
  }),
  to_org_id: Joi.number().integer().required().messages({
    'any.required': '调入组织不能为空'
  }),
  to_department_id: Joi.number().integer().optional().allow(null),
  to_user_id: Joi.number().integer().optional().allow(null),
  reason: Joi.string().allow('', null).optional()
});

export const approveTransferSchema = Joi.object({
  approved: Joi.boolean().required().messages({
    'any.required': '审批结果不能为空'
  }),
  reject_reason: Joi.string().allow('', null).optional()
});
