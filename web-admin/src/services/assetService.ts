import { Asset } from '@asset-system/shared';
import { request } from './request';

export const getAssets = async (params?: any) => {
    return request<{ data: { list: Asset[], total: number } }>('/assets', { method: 'GET', params });
};

export const getAssetStats = async () => {
    const response = await request<any>('/assets/stats', { method: 'GET' });
    return response.data?.data;
};

export const getAssetCategories = async () => {
    const response = await request<any>('/assets/categories', { method: 'GET' });
    return response.data;
};

export const createAsset = async (data: Partial<Asset>) => {
    return request('/assets', { method: 'POST', body: JSON.stringify(data) });
};

export const updateAsset = async (id: number, data: Partial<Asset>) => {
    return request(`/assets/${id}`, { method: 'PUT', body: JSON.stringify(data) });
};

export const deleteAsset = async (id: number) => {
    return request(`/assets/${id}`, { method: 'DELETE' });
};

export const getAssetDetail = async (id: number) => {
    return request(`/assets/${id}`, { method: 'GET' });
};
