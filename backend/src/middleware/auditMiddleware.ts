import { Request, Response, NextFunction } from 'express';
import AuditLog from '../models/AuditLog';
import logger from '../utils/logger';

// Extend Request interface to include user info (populated by auth middleware)
interface AuthenticatedRequest extends Request {
    user?: {
        id: number;
        username: string;
        org_id: number;
        department_id?: number;
        roles: string[];
        [key: string]: any;
    };
}

export const auditMiddleware = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // Only audit write operations (POST, PUT, DELETE, PATCH)
    if (req.method === 'GET' || req.method === 'OPTIONS' || req.method === 'HEAD') {
        return next();
    }

    const originalSend = res.send;
    let responseBody: any;

    // Intercept response to get the result (e.g., created ID)
    res.send = function (body): Response {
        responseBody = body;
        return originalSend.call(this, body);
    };

    res.on('finish', async () => {
        // Only log successful operations or specific failures if needed
        if (res.statusCode >= 200 && res.statusCode < 400) {
            try {
                const userId = req.user?.id;
                const action = `${req.method} ${req.baseUrl}${req.path} `;
                const ip = req.ip || req.socket.remoteAddress;
                const userAgent = req.get('User-Agent');

                // Determine target type and ID based on URL conventions
                // e.g., /api/assets/123 -> target_type: assets, target_id: 123
                const pathParts = req.baseUrl.split('/');
                const resource = pathParts[pathParts.length - 1] || 'unknown';

                let targetId = req.params.id;

                // If creating a new resource, try to find ID in response
                if (!targetId && req.method === 'POST' && responseBody) {
                    try {
                        const parsedBody = typeof responseBody === 'string' ? JSON.parse(responseBody) : responseBody;
                        if (parsedBody && parsedBody.data && parsedBody.data.id) {
                            targetId = parsedBody.data.id;
                        } else if (parsedBody && parsedBody.id) {
                            targetId = parsedBody.id;
                        }
                    } catch (e) {
                        // Ignore parsing errors
                    }
                }

                const details = {
                    body: req.body,
                    query: req.query,
                    params: req.params,
                };

                // Mask sensitive data in details (e.g., password)
                if (details.body && details.body.password) {
                    details.body.password = '******';
                }

                await AuditLog.create({
                    user_id: userId,
                    action: action,
                    target_type: resource,
                    target_id: targetId ? String(targetId) : undefined,
                    detail_json: JSON.stringify(details),
                    ip_address: typeof ip === 'string' ? ip : undefined,
                    user_agent: userAgent,
                });

            } catch (error) {
                logger.error(`Failed to save audit log: ${error} `);
            }
        }
    });

    next();
};
