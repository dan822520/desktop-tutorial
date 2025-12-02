import { Request, Response, NextFunction } from 'express';
import { Op } from 'sequelize';
import { AuditLog, User } from '../models';

export const getAuditLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page = 1, limit = 20, action, user_id, start_date, end_date } = req.query;
        const offset = (Number(page) - 1) * Number(limit);

        const where: any = {};

        if (action) {
            where.action = { [Op.like]: `%${action}%` };
        }

        if (user_id) {
            where.user_id = user_id;
        }

        if (start_date && end_date) {
            where.created_at = {
                [Op.between]: [new Date(String(start_date)), new Date(String(end_date))]
            };
        }

        const { count, rows } = await AuditLog.findAndCountAll({
            where,
            limit: Number(limit),
            offset,
            order: [['created_at', 'DESC']],
            // We could include User model if we set up association, but we can also just return user_id
            // Let's assume we want to show username, so we might need association or just fetch users separately.
            // For now, let's keep it simple.
        });

        res.json({
            data: {
                list: rows,
                total: count,
                page: Number(page),
                limit: Number(limit)
            }
        });
    } catch (error) {
        next(error);
    }
};
