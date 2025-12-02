import { Router } from 'express';
import * as aiController from '../controllers/aiController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Apply authentication to all AI routes
router.use(authenticate);

// Chat endpoint
router.post('/chat', aiController.chat);

export default router;
