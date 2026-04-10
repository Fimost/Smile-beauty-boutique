import { Router } from 'express';
import { listOrders, postOrder } from '../controllers/orderController.js';

const router = Router();
router.get('/', listOrders);
router.post('/', postOrder);

export default router;
