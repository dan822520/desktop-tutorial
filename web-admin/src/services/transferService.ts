import { request } from './request';

export interface Transfer {
    id: number;
    asset_id: number;
    from_user_id: number;
    to_user_id: number;
    status: string; // Backend returns Chinese status
    request_date: string;
    reason?: string;
    asset?: {
        name: string;
        asset_id: string; // Changed from asset_code to asset_id
    };
    from_user?: {
        real_name: string;
        username: string;
    };
    to_user?: {
        real_name: string;
        username: string;
    };
}

export const getTransfers = async (params?: any) => {
    return request<{ data: { list: Transfer[], total: number } }>('/transfers', { method: 'GET', params });
};

export const createTransfer = async (data: any) => {
    return request('/transfers', { method: 'POST', body: JSON.stringify(data) });
};

export const approveTransfer = async (id: number) => {
    return request(`/transfers/${id}/approve`, { method: 'PUT', body: JSON.stringify({ approved: true }) });
};

export const rejectTransfer = async (id: number, reason?: string) => {
    return request(`/transfers/${id}/approve`, {
        method: 'PUT',
        body: JSON.stringify({ approved: false, reject_reason: reason })
    });
};

export const getTransferDetail = async (id: number) => {
    return request(`/transfers/${id}`, { method: 'GET' });
};
