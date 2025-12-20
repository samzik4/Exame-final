import { Router } from 'express';
import serviceOrdersRoutes from './serviceOrders.routes.js';
import authRoutes from './auth.routes.js';


const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.use('/orders', serviceOrdersRoutes);
router.use('/auth', authRoutes);

export default router;
