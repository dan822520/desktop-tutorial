'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // 1. Org
        await queryInterface.createTable('org', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            name: { type: Sequelize.STRING(100), allowNull: false },
            code: { type: Sequelize.STRING(50), allowNull: false, unique: true },
            parent_id: { type: Sequelize.INTEGER, allowNull: true },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 2. Department
        await queryInterface.createTable('department', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            org_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'org', key: 'id' } },
            name: { type: Sequelize.STRING(100), allowNull: false },
            code: { type: Sequelize.STRING(50), allowNull: false },
            parent_id: { type: Sequelize.INTEGER, allowNull: true },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 3. Role
        await queryInterface.createTable('role', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            name: { type: Sequelize.STRING(50), allowNull: false, unique: true },
            code: { type: Sequelize.STRING(50), allowNull: false, unique: true },
            description: { type: Sequelize.STRING(200) },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 4. User
        await queryInterface.createTable('user', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            username: { type: Sequelize.STRING(50), allowNull: false, unique: true },
            real_name: { type: Sequelize.STRING(50), allowNull: false },
            phone: { type: Sequelize.STRING(20) },
            email: { type: Sequelize.STRING(100) },
            password_hash: { type: Sequelize.STRING(255), allowNull: false },
            org_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'org', key: 'id' } },
            department_id: { type: Sequelize.INTEGER, references: { model: 'department', key: 'id' } },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            last_login_at: { type: Sequelize.DATE },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 5. UserRole
        await queryInterface.createTable('user_role', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'user', key: 'id' }, onDelete: 'CASCADE' },
            role_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'role', key: 'id' }, onDelete: 'CASCADE' },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 6. AssetCategory
        await queryInterface.createTable('asset_category', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            parent_id: { type: Sequelize.INTEGER },
            name: { type: Sequelize.STRING(100), allowNull: false },
            code: { type: Sequelize.STRING(50), allowNull: false, unique: true },
            level: { type: Sequelize.INTEGER, defaultValue: 1 },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            sort_order: { type: Sequelize.INTEGER, defaultValue: 0 },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 7. Asset
        await queryInterface.createTable('asset', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            asset_id: { type: Sequelize.STRING(100), allowNull: false, unique: true },
            name: { type: Sequelize.STRING(200), allowNull: false },
            category_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset_category', key: 'id' } },
            org_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'org', key: 'id' } },
            department_id: { type: Sequelize.INTEGER, references: { model: 'department', key: 'id' } },
            user_id: { type: Sequelize.INTEGER, references: { model: 'user', key: 'id' } },
            location: { type: Sequelize.STRING(200) },
            status: { type: Sequelize.ENUM('在用', '闲置', '维修中', '调拨中', '报废'), defaultValue: '在用' },
            brand: { type: Sequelize.STRING(100) },
            model: { type: Sequelize.STRING(100) },
            serial_no: { type: Sequelize.STRING(100) },
            supplier: { type: Sequelize.STRING(200) },
            purchase_date: { type: Sequelize.DATEONLY },
            purchase_price: { type: Sequelize.DECIMAL(15, 2) },
            warranty_expire_date: { type: Sequelize.DATEONLY },
            expected_life_years: { type: Sequelize.INTEGER },
            qr_code_content: { type: Sequelize.TEXT },
            qr_code_image_url: { type: Sequelize.STRING(500) },
            remark: { type: Sequelize.TEXT },
            created_by: { type: Sequelize.INTEGER },
            updated_by: { type: Sequelize.INTEGER },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 8. AssetPhoto
        await queryInterface.createTable('asset_photo', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            asset_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset', key: 'id' }, onDelete: 'CASCADE' },
            url: { type: Sequelize.STRING(500), allowNull: false },
            sort_order: { type: Sequelize.INTEGER, defaultValue: 0 },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 9. AssetTransfer
        await queryInterface.createTable('asset_transfer', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            transfer_no: { type: Sequelize.STRING(100), allowNull: false, unique: true },
            asset_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset', key: 'id' } },
            from_org_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'org', key: 'id' } },
            from_department_id: { type: Sequelize.INTEGER },
            from_user_id: { type: Sequelize.INTEGER },
            to_org_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'org', key: 'id' } },
            to_department_id: { type: Sequelize.INTEGER },
            to_user_id: { type: Sequelize.INTEGER },
            reason: { type: Sequelize.TEXT },
            status: { type: Sequelize.ENUM('草稿', '审批中', '已通过', '已驳回', '已取消'), defaultValue: '草稿' },
            apply_user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'user', key: 'id' } },
            apply_time: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            approve_user_id: { type: Sequelize.INTEGER },
            approve_time: { type: Sequelize.DATE },
            reject_reason: { type: Sequelize.TEXT },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 10. AssetRepair
        await queryInterface.createTable('asset_repair', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            repair_no: { type: Sequelize.STRING(100), allowNull: false, unique: true },
            asset_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset', key: 'id' } },
            report_user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'user', key: 'id' } },
            report_time: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            level: { type: Sequelize.ENUM('轻微', '一般', '严重'), defaultValue: '一般' },
            description: { type: Sequelize.TEXT, allowNull: false },
            can_continue_use: { type: Sequelize.BOOLEAN, defaultValue: false },
            assign_user_id: { type: Sequelize.INTEGER },
            repair_user_id: { type: Sequelize.INTEGER, references: { model: 'user', key: 'id' } },
            repair_start_time: { type: Sequelize.DATE },
            repair_finish_time: { type: Sequelize.DATE },
            result: { type: Sequelize.TEXT },
            used_parts: { type: Sequelize.TEXT },
            cost: { type: Sequelize.DECIMAL(10, 2) },
            status: { type: Sequelize.ENUM('待派单', '待维修', '维修中', '已完成', '已关闭'), defaultValue: '待派单' },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 11. AssetRepairPhoto
        await queryInterface.createTable('asset_repair_photo', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            repair_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset_repair', key: 'id' }, onDelete: 'CASCADE' },
            url: { type: Sequelize.STRING(500), allowNull: false },
            photo_type: { type: Sequelize.ENUM('故障照片', '维修照片'), defaultValue: '故障照片' },
            sort_order: { type: Sequelize.INTEGER, defaultValue: 0 },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 12. InventoryTask
        await queryInterface.createTable('inventory_task', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            task_no: { type: Sequelize.STRING(100), allowNull: false, unique: true },
            name: { type: Sequelize.STRING(200), allowNull: false },
            org_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'org', key: 'id' } },
            creator_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'user', key: 'id' } },
            status: { type: Sequelize.ENUM('待执行', '执行中', '已完成', '已取消'), defaultValue: '待执行' },
            scope_type: { type: Sequelize.ENUM('全盘', '抽盘'), defaultValue: '抽盘' },
            start_date: { type: Sequelize.DATEONLY },
            end_date: { type: Sequelize.DATEONLY },
            finish_date: { type: Sequelize.DATEONLY },
            total_count: { type: Sequelize.INTEGER, defaultValue: 0 },
            scanned_count: { type: Sequelize.INTEGER, defaultValue: 0 },
            remark: { type: Sequelize.TEXT },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 13. InventoryTaskAsset
        await queryInterface.createTable('inventory_task_asset', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            task_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'inventory_task', key: 'id' }, onDelete: 'CASCADE' },
            asset_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset', key: 'id' } },
            is_scanned: { type: Sequelize.BOOLEAN, defaultValue: false },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });

        // 14. InventoryRecord
        await queryInterface.createTable('inventory_record', {
            id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
            task_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'inventory_task', key: 'id' }, onDelete: 'CASCADE' },
            asset_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'asset', key: 'id' } },
            scan_user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'user', key: 'id' } },
            scan_time: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
            result_status: { type: Sequelize.ENUM('正常', '位置不符', '未找到', '状态异常'), defaultValue: '正常' },
            actual_location: { type: Sequelize.STRING(200) },
            remark: { type: Sequelize.TEXT }
        });

        // 15. AuditLog
        await queryInterface.createTable('audit_log', {
            id: { type: Sequelize.BIGINT, autoIncrement: true, primaryKey: true },
            user_id: { type: Sequelize.INTEGER },
            action: { type: Sequelize.STRING(100), allowNull: false },
            target_type: { type: Sequelize.STRING(50) },
            target_id: { type: Sequelize.STRING(100) },
            detail_json: { type: Sequelize.TEXT },
            ip_address: { type: Sequelize.STRING(50) },
            user_agent: { type: Sequelize.STRING(500) },
            created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });
    },

    down: async (queryInterface, Sequelize) => {
        // Drop tables in reverse order of dependencies
        await queryInterface.dropTable('audit_log');
        await queryInterface.dropTable('inventory_record');
        await queryInterface.dropTable('inventory_task_asset');
        await queryInterface.dropTable('inventory_task');
        await queryInterface.dropTable('asset_repair_photo');
        await queryInterface.dropTable('asset_repair');
        await queryInterface.dropTable('asset_transfer');
        await queryInterface.dropTable('asset_photo');
        await queryInterface.dropTable('asset');
        await queryInterface.dropTable('asset_category');
        await queryInterface.dropTable('user_role');
        await queryInterface.dropTable('user');
        await queryInterface.dropTable('role');
        await queryInterface.dropTable('department');
        await queryInterface.dropTable('org');
    }
};
