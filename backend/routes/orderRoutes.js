import { Router } from 'express';
import { createOrder, myOrders, allOrders, updateOrder } from '../controllers/orderController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.post('/', protect, createOrder);
router.get('/mine', protect, myOrders);
router.get('/', protect, adminOnly, allOrders);
router.put('/:id', protect, adminOnly, updateOrder);
export default router;
