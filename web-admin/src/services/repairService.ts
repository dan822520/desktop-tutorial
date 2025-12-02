import { request } from './request';

export interface Repair {
    id: number;
    asset_id: number;
    user_id: number; // Reporter
    repairer_id?: number;
    status: string; // Backend returns Chinese status
    description: string;
    report_date: string;
    finish_date?: string;
    cost?: number;
    asset?: {
        name: string;
        asset_id: string; // Changed from asset_code to asset_id
    };
    reporter?: {
        real_name: string;
    };
    repairer?: {
        real_name: string;
    };
}

export const getRepairs = async (params?: any) => {
    return request<{ data: { list: Repair[], total: number } }>('/repairs', { method: 'GET', params });
};

export const createRepair = async (data: any) => {
    return request('/repairs', { method: 'POST', body: JSON.stringify(data) });
};

export const assignRepair = async (id: number, repairerId: number) => {
    return request(`/repairs/${id}/assign`, {
        method: 'PUT',
        body: JSON.stringify({ repairer_id: repairerId })
    });
};

export const completeRepair = async (id: number, result?: string) => {
    return request(`/repairs/${id}/complete`, {
        method: 'PUT',
        body: JSON.stringify({ result })
    });
};

export const getRepairDetail = async (id: number) => {
    return request(`/repairs/${id}`, { method: 'GET' });
};
