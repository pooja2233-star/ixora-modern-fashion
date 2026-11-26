import { Router } from 'express';
import { requireDB } from '../middleware/validate.js';
import { submitCheckout } from '../controllers/checkoutController.js';

const router = Router();
router.post('/', requireDB, submitCheckout);
export default router;
