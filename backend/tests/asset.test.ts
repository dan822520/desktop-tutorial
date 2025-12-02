import request from 'supertest';
import app from '../src/index';
import sequelize from '../src/config/database';
import User from '../src/models/User';
import Asset from '../src/models/Asset';
import jwt from 'jsonwebtoken';

// Mock auth token
const generateToken = (user: any) => {
    return jwt.sign(
        { id: user.id, username: user.username, org_id: user.org_id },
        process.env.JWT_SECRET || 'test_secret',
        { expiresIn: '1h' }
    );
};

describe('Asset API', () => {
    let token: string;
    let testUser: any;

    beforeAll(async () => {
        // Ensure DB connection
        await sequelize.authenticate();
        // await sequelize.sync({ alter: true }); // Disabled due to sync errors

        // Create a test user if not exists (or use existing admin)
        // For simplicity, we'll assume the seed data exists or we mock the auth middleware
        // But since we are doing integration test, let's try to get a token for 'admin'
        // If DB is empty, this might fail. We should ideally setup a test DB.
        // For this phase, we'll assume the local DB has the seed data from Phase 1.

        testUser = {
            id: 1,
            username: 'admin',
            org_id: 1
        };
        token = generateToken(testUser);
    });

    afterAll(async () => {
        await sequelize.close();
    });

    describe('POST /api/assets', () => {
        it('should return 401 if no token provided', async () => {
            const res = await request(app)
                .post('/api/assets')
                .send({ name: 'Test Asset' });

            expect(res.status).toBe(401);
        });

        it('should return 400 if required fields are missing', async () => {
            const res = await request(app)
                .post('/api/assets')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    // Missing name, category_id, org_id
                    status: '在用'
                });

            expect(res.status).toBe(400);
            // Expect message or error depending on middleware
            // Based on output: {"message": "...", "status": "fail"}
            expect(res.body).toHaveProperty('message');
        });

        it('should create an asset successfully with valid data', async () => {
            const newAsset = {
                name: 'Integration Test Asset',
                category_id: 1, // Assuming category 1 exists
                org_id: 1,
                status: '在用',
                asset_id: `TEST-${Date.now()}` // Unique asset ID
            };

            const res = await request(app)
                .post('/api/assets')
                .set('Authorization', `Bearer ${token}`)
                .send(newAsset);

            if (res.status !== 201) {
                console.error('Create Asset Failed:', JSON.stringify(res.body, null, 2));
            }
            expect(res.status).toBe(201);
            expect(res.body.data).toHaveProperty('id');
            expect(res.body.data.name).toBe(newAsset.name);

            // Cleanup: Delete the created asset
            if (res.body.data.id) {
                await Asset.destroy({ where: { id: res.body.data.id } });
            }
        });
    });
});
