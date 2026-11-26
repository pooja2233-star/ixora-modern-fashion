import { Router } from 'express';
import { requireDB } from '../middleware/validate.js';
import { getCustomerProfile, upsertCustomerProfile, listCustomers } from '../controllers/customerController.js';

const router = Router();
router.get('/', requireDB, listCustomers);
router.get('/profile', requireDB, getCustomerProfile);
router.put('/profile', requireDB, upsertCustomerProfile);
router.post('/profile', requireDB, upsertCustomerProfile);
export default router;
