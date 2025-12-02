import dotenv from 'dotenv';
dotenv.config();
import sequelize from '../src/config/database';
import '../src/models'; // Import models to ensure they are registered

async function reset() {
    try {
        console.log('Resetting database...');
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0', { raw: true });
        await sequelize.sync({ force: true });
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1', { raw: true });
        console.log('Database reset complete.');
        process.exit(0);
    } catch (error) {
        console.error('Database reset failed:', error);
        process.exit(1);
    }
}

reset();
