import { apiRequest as baseApiRequest, ApiResponse } from './apiClient';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const request = async <T = unknown>(
    path: string,
    options: RequestInit & { params?: any } = {}
): Promise<ApiResponse<T>> => {
    const token = localStorage.getItem('token');
    const { params, ...fetchOptions } = options;

    return baseApiRequest<T>(
        BASE_URL,
        token,
        path,
        {
            ...fetchOptions,
            query: params
        }
    );
};
