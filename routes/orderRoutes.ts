import { Router } from 'express';
import { createOrder, getMyOrders } from '../controllers/orderController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// All order routes require a valid login (protect)
router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);

export default router;
