import { Asset } from '@asset-system/shared';

const API_BASE = '/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
    };
};

export const login = async (username: string, password: string) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        throw new Error('Login failed');
    }

    return response.json();
};

export const getMyAssets = async (): Promise<Asset[]> => {
    // Currently fetching all assets. In a real scenario, backend should support ?user_id=me or similar
    // For now, we fetch all and filter client side, or just show all for demo
    const response = await fetch(`${API_BASE}/assets`, {
        headers: getHeaders(),
    });

    if (!response.ok) {
        throw new Error('Failed to fetch assets');
    }

    const result = await response.json();
    return result.data;
};
