import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

// 自定义应用错误类
export class AppError extends Error {
  statusCode: number;
  status: string;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

// 404处理
export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = new AppError(`未找到路径 - ${req.originalUrl}`, 404);
  next(error);
};

// 全局错误处理
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    logger.error(`Error: ${err.message}`);
    if (err.stack) {
      logger.error(err.stack);
    }

    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack
    });
  } else {
    // 生产环境
    if (err.isOperational) {
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message
      });
    } else {
      // 编程错误或其他未知错误，不泄露细节
      logger.error('ERROR 💥', err);

      res.status(500).json({
        status: 'error',
        message: '服务器内部错误'
      });
    }
  }
};
