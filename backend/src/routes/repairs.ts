import { Router } from 'express';
import * as repairController from '../controllers/repairController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  assignRepairSchema,
  completeRepairSchema,
  createRepairSchema,
  repairListQuerySchema
} from '../schemas/repair.schema';

const router = Router();

router.use(authenticate);

// 获取维修工单列表
router.get('/', validate(repairListQuerySchema, 'query'), repairController.getRepairs);

// 创建报修
router.post('/', validate(createRepairSchema), repairController.createRepair);

// 派单（需要管理员权限）
router.put(
  '/:id/assign',
  authorize('SUPER_ADMIN', 'ORG_ADMIN', 'DEPT_ADMIN'),
  validate(assignRepairSchema),
  repairController.assignRepair
);

// 完成维修（维修人员或管理员）
router.put(
  '/:id/complete',
  authorize('SUPER_ADMIN', 'ORG_ADMIN', 'DEPT_ADMIN', 'REPAIR_STAFF'),
  validate(completeRepairSchema),
  repairController.completeRepair
);

export default router;
