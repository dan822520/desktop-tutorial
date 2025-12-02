import { request } from './request';

export interface InventoryTask {
    id: number;
    name: string;
    start_date?: string;
    end_date?: string;
    status: string;
    total_count?: number;
    scanned_count?: number;
    creator_id?: number;
    creator?: {
        real_name: string;
    };
}

export const getInventoryTasks = async (params?: any) => {
    return request<{ data: { list: InventoryTask[] } }>('/inventory/tasks', { method: 'GET', params });
};

export const createInventoryTask = async (data: any) => {
    return request('/inventory/tasks', { method: 'POST', body: JSON.stringify(data) });
};

export const updateInventoryStatus = async (id: number, status: string) => {
    if (status === 'completed') {
        return request(`/inventory/tasks/${id}/finish`, { method: 'PUT' });
    }
    return request(`/inventory/tasks/${id}`, { method: 'PUT', body: JSON.stringify({ status }) });
};

export const getInventoryDetail = async (id: number) => {
    return request(`/inventory/tasks/${id}`, { method: 'GET' });
};
