import { Router } from 'express';
import { requireDB } from '../middleware/validate.js';
import { listOrders, getOrderByNumber } from '../controllers/orderController.js';

const router = Router();
router.get('/', requireDB, listOrders);
router.get('/:orderNo', requireDB, getOrderByNumber);
export default router;
