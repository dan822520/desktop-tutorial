export type AssetStatus = '在用' | '闲置' | '维修中' | '调拨中' | '报废';

export interface Asset {
    id: number;
    asset_id: string;
    name: string;
    category_id: number;
    org_id: number;
    department_id?: number;
    user_id?: number;
    location?: string;
    status: AssetStatus;
    brand?: string;
    model?: string;
    serial_no?: string;
    supplier?: string;
    purchase_date?: Date;
    purchase_price?: number;
    warranty_expire_date?: Date;
    expected_life_years?: number;
    qr_code_content?: string;
    qr_code_image_url?: string;
    remark?: string;
    created_by?: number;
    created_at: Date;
    updated_by?: number;
    updated_at: Date;
    // Relations
    category?: any;
    org?: any;
    department?: any;
    user?: any;
}
