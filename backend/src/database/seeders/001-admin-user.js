'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Check if admin exists
        const admins = await queryInterface.rawSelect('user', {
            where: {
                username: 'admin',
            },
        }, ['id']);

        if (admins) return;

        // 1. Create Org
        await queryInterface.bulkInsert('org', [{
            name: '总公司',
            code: 'HQ',
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        }], { ignoreDuplicates: true });

        // Get Org ID (bulkInsert might not return ID in all dialects/versions, so select it)
        const orgIdResult = await queryInterface.sequelize.query(
            `SELECT id FROM org WHERE code = 'HQ' LIMIT 1;`
        );
        const orgId = orgIdResult[0][0].id;

        // 2. Create Role
        await queryInterface.bulkInsert('role', [{
            name: '超级管理员',
            code: 'SUPER_ADMIN',
            description: '系统最高权限',
            is_active: true,
            created_at: new Date(),
            updated_at: new Date()
        }], { ignoreDuplicates: true });

        const roleIdResult = await queryInterface.sequelize.query(
            `SELECT id FROM role WHERE code = 'SUPER_ADMIN' LIMIT 1;`
        );
        const roleId = roleIdResult[0][0].id;

        // 3. Create Admin User
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        // Check if user exists
        const existingUser = await queryInterface.rawSelect('user', {
            where: { username: 'admin' },
        }, ['id']);

        let userId;
        if (!existingUser) {
            await queryInterface.bulkInsert('user', [{
                username: 'admin',
                password_hash: hashedPassword,
                real_name: '系统管理员',
                org_id: orgId,
                is_active: true,
                created_at: new Date(),
                updated_at: new Date()
            }]);

            const userIdResult = await queryInterface.sequelize.query(
                `SELECT id FROM user WHERE username = 'admin' LIMIT 1;`
            );
            userId = userIdResult[0][0].id;
        } else {
            userId = existingUser;
        }

        // 4. Assign Role
        await queryInterface.bulkInsert('user_role', [{
            user_id: userId,
            role_id: roleId,
            created_at: new Date()
        }], { ignoreDuplicates: true });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('user', { username: 'admin' }, {});
        await queryInterface.bulkDelete('org', { code: 'HQ' }, {});
    }
};
