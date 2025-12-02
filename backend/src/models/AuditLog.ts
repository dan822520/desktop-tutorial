import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

export interface AuditLogAttributes {
    id?: number;
    user_id?: number;
    action: string;
    target_type?: string;
    target_id?: string;
    detail_json?: string;
    ip_address?: string;
    user_agent?: string;
    created_at?: Date;
}

class AuditLog extends Model<AuditLogAttributes> implements AuditLogAttributes {
    public id!: number;
    public user_id!: number;
    public action!: string;
    public target_type!: string;
    public target_id!: string;
    public detail_json!: string;
    public ip_address!: string;
    public user_agent!: string;
    public readonly created_at!: Date;
}

AuditLog.init(
    {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        action: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        target_type: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        target_id: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },
        detail_json: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        ip_address: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        user_agent: {
            type: DataTypes.STRING(500),
            allowNull: true,
        },
        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        tableName: 'audit_log',
        timestamps: false, // Only created_at is needed
        underscored: true,
    }
);

export default AuditLog;
