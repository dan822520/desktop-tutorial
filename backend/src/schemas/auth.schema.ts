import Joi from 'joi';

export const loginSchema = Joi.object({
    username: Joi.string().required().messages({
        'string.empty': '用户名不能为空',
        'any.required': '用户名是必填项'
    }),
    password: Joi.string().required().messages({
        'string.empty': '密码不能为空',
        'any.required': '密码是必填项'
    })
});

export const registerSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(6).required(),
    real_name: Joi.string().required(),
    phone: Joi.string().pattern(/^1[3-9]\d{9}$/).optional(),
    org_id: Joi.number().integer().required(),
    department_id: Joi.number().integer().optional()
});
