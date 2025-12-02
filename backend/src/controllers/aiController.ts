import { Request, Response, NextFunction } from 'express';
import { AIService } from '../services/aiService';
import { AppError } from '../middleware/errorHandler';

export const chat = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { query } = req.body;

        if (!query) {
            throw new AppError('Query is required', 400);
        }

        // Assuming user is attached to req by auth middleware
        const user = (req as any).user;
        if (!user) {
            throw new AppError('Unauthorized', 401);
        }

        const result = await AIService.processQuery(user.id, user.org_id, query);

        res.json({
            status: 'success',
            data: result
        });
    } catch (error) {
        next(error);
    }
};
