'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.bulkInsert('asset_category', [
            {
                name: '电子设备',
                code: 'ELEC',
                level: 1,
                is_active: true,
                sort_order: 1,
                created_at: new Date(),
                updated_at: new Date()
            },
            {
                name: '办公家具',
                code: 'FURN',
                level: 1,
                is_active: true,
                sort_order: 2,
                created_at: new Date(),
                updated_at: new Date()
            },
            {
                name: '笔记本电脑',
                code: 'LAPTOP',
                level: 2,
                parent_id: 1, // Assuming '电子设备' gets ID 1
                is_active: true,
                sort_order: 1,
                created_at: new Date(),
                updated_at: new Date()
            }
        ], { ignoreDuplicates: true });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('asset_category', null, {});
    }
};
