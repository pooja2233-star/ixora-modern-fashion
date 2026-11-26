import { Router } from 'express';
import { requireDB } from '../middleware/validate.js';
import { getCart, saveCart, clearCart } from '../controllers/cartController.js';

const router = Router();
router.get('/:sessionId', requireDB, getCart);
router.put('/:sessionId', requireDB, saveCart);
router.delete('/:sessionId', requireDB, clearCart);
export default router;
