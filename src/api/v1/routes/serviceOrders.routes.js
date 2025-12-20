import { Router } from 'express';
import ServiceOrderController from '../controllers/ServiceOrderController.js';
import authMiddleware from '../../../security/auth.middleware.js';
import { allowRoles } from '../../../security/roles.middleware.js';

const router = Router();

router.post('/', authMiddleware, ServiceOrderController.create);
router.get('/', authMiddleware, ServiceOrderController.list);
router.patch(
  '/:id/status',
  authMiddleware,
  allowRoles('ADMIN', 'TECNICO'),
  ServiceOrderController.changeStatus
);

export default router;
