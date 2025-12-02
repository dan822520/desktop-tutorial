import Joi from 'joi';

export const createAssetSchema = Joi.object({
    name: Joi.string().required().messages({
        'any.required': '资产名称不能为空'
    }),
    category_id: Joi.number().integer().required().messages({
        'any.required': '资产分类不能为空'
    }),
    org_id: Joi.number().integer().required().messages({
        'any.required': '所属组织不能为空'
    }),
    department_id: Joi.number().integer().optional().allow(null),
    user_id: Joi.number().integer().optional().allow(null),
    location: Joi.string().optional().allow(''),
    brand: Joi.string().optional().allow(''),
    model: Joi.string().optional().allow(''),
    serial_no: Joi.string().optional().allow(''),
    supplier: Joi.string().optional().allow(''),
    purchase_date: Joi.date().optional().allow(null),
    purchase_price: Joi.number().min(0).optional().allow(null),
    warranty_expire_date: Joi.date().optional().allow(null),
    expected_life_years: Joi.number().min(0).optional().allow(null),
    remark: Joi.string().optional().allow('')
});

export const updateAssetSchema = Joi.object({
    name: Joi.string().optional(),
    category_id: Joi.number().integer().optional(),
    department_id: Joi.number().integer().optional().allow(null),
    user_id: Joi.number().integer().optional().allow(null),
    location: Joi.string().optional().allow(''),
    status: Joi.string().valid('闲置', '在用', '维修中', '报废', '调拨中').optional(),
    brand: Joi.string().optional().allow(''),
    model: Joi.string().optional().allow(''),
    serial_no: Joi.string().optional().allow(''),
    supplier: Joi.string().optional().allow(''),
    purchase_date: Joi.date().optional().allow(null),
    purchase_price: Joi.number().min(0).optional().allow(null),
    warranty_expire_date: Joi.date().optional().allow(null),
    expected_life_years: Joi.number().min(0).optional().allow(null),
    remark: Joi.string().optional().allow('')
});

export const assetQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
    category_id: Joi.number().integer().optional(),
    org_id: Joi.number().integer().optional(),
    department_id: Joi.number().integer().optional(),
    status: Joi.string().valid('闲置', '在用', '维修中', '报废', '调拨中').optional(),
    keyword: Joi.string().optional().allow('')
});
