export interface User {
    id: number;
    username: string;
    real_name: string;
    phone?: string;
    email?: string;
    org_id: number;
    department_id?: number;
    is_active: boolean;
    last_login_at?: Date;
    created_at: Date;
    updated_at: Date;
    // Relations
    org?: any; // Replace with Org interface when available
    department?: any; // Replace with Department interface when available
    roles?: any[]; // Replace with Role interface when available
}

export interface LoginResponse {
    token: string;
    user: User;
}
