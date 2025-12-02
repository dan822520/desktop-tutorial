import { request } from './request';

export const getUsers = async (params?: any) => {
    return request<{ data: any[] }>('/users', { method: 'GET', params });
};

export const getUserDetail = async (id: number) => {
    return request(`/users/${id}`, { method: 'GET' });
};
