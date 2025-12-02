export const formatAction = (action: string): string => {
    const [method, path] = action.split(' ');

    // Auth
    if (path.includes('/auth/login')) return '用户登录';
    if (path.includes('/auth/register')) return '用户注册';

    // Assets
    if (path.includes('/assets')) {
        if (method === 'POST') return '新增资产';
        if (method === 'PUT') return '更新资产';
        if (method === 'DELETE') return '删除资产';
        if (method === 'GET') return '查看资产';
    }

    // Transfers
    if (path.includes('/transfers')) {
        if (method === 'POST') return '发起调拨';
        if (method === 'PUT') {
            if (path.includes('approve')) return '同意调拨';
            if (path.includes('reject')) return '驳回调拨';
            return '更新调拨';
        }
    }

    // Repairs
    if (path.includes('/repairs')) {
        if (method === 'POST') return '新增报修';
        if (method === 'PUT') {
            if (path.includes('assign')) return '指派维修';
            if (path.includes('complete')) return '完成维修';
            return '更新维修';
        }
    }

    // Inventory
    if (path.includes('/inventory')) {
        if (method === 'POST') return '新建盘点';
        if (method === 'PUT') return '更新盘点';
    }

    // Users
    if (path.includes('/users')) {
        if (method === 'POST') return '新增用户';
        if (method === 'PUT') return '更新用户';
        if (method === 'DELETE') return '删除用户';
    }

    return action; // Fallback to raw string
};

export const formatResourceType = (type: string): string => {
    const map: Record<string, string> = {
        'auth': '认证',
        'asset': '资产',
        'transfer': '调拨',
        'repair': '维修',
        'inventory': '盘点',
        'user': '用户',
        'role': '角色',
        'dept': '部门',
        'org': '组织'
    };
    return map[type] || type;
};

export const formatDetail = (json: string): any => {
    try {
        return JSON.parse(json);
    } catch (e) {
        return json;
    }
};
