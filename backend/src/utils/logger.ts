import winston from 'winston';
import path from 'path';
import fs from 'fs';

// 定义日志级别颜色
const colors = {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    http: 'magenta',
    debug: 'white',
};

winston.addColors(colors);

// 确保日志目录存在，避免运行时报错
const logDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

// 定义日志格式
const format = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss:ms' }),
    winston.format.colorize({ all: true }),
    winston.format.printf(
        (info) => `${info.timestamp} ${info.level}: ${info.message}`,
    ),
);

// 创建 Logger 实例
const logger = winston.createLogger({
    level: process.env.NODE_ENV === 'development' ? 'debug' : 'warn',
    levels: {
        error: 0,
        warn: 1,
        info: 2,
        http: 3,
        debug: 4,
    },
    transports: [
        // 控制台输出
        new winston.transports.Console({
            format,
        }),
        // 错误日志文件
        new winston.transports.File({
            filename: path.join(logDir, 'error.log'),
            level: 'error',
            format: winston.format.combine(
                winston.format.uncolorize(),
                winston.format.json()
            )
        }),
        // 所有日志文件
        new winston.transports.File({
            filename: path.join(logDir, 'all.log'),
            format: winston.format.combine(
                winston.format.uncolorize(),
                winston.format.json()
            )
        }),
    ],
});

export default logger;
