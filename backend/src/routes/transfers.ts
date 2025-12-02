import { Router } from 'express';
import * as transferController from '../controllers/transferController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { approveTransferSchema, createTransferSchema, transferListQuerySchema } from '../schemas/transfer.schema';

const router = Router();

router.use(authenticate);

// 获取调拨列表
router.get('/', validate(transferListQuerySchema, 'query'), transferController.getTransfers);

// 创建调拨申请
router.post('/', validate(createTransferSchema), transferController.createTransfer);

// 审批调拨（需要管理员权限）
router.put(
  '/:id/approve',
  authorize('SUPER_ADMIN', 'ORG_ADMIN'),
  validate(approveTransferSchema),
  transferController.approveTransfer
);

export default router;
