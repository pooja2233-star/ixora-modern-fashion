import Customer from '../models/Customer.js';
import { validateProfilePayload } from '../middleware/validate.js';

export async function getCustomerProfile(req, res, next) {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!email) return res.status(400).json({ error: 'Query parameter "email" is required.' });
    const customer = await Customer.findOne({ email }).lean();
    if (!customer) return res.status(404).json({ error: 'Profile not found.' });
    res.json({ customer });
  } catch (err) {
    next(err);
  }
}

export async function upsertCustomerProfile(req, res, next) {
  try {
    const { errors, clean } = validateProfilePayload(req.body);
    if (errors.length) return res.status(400).json({ error: errors.join(' '), errors });

    const customer = await Customer.findOneAndUpdate(
      { email: clean.email },
      {
        $set: {
          name: clean.name,
          email: clean.email,
          mobile: clean.mobile,
          address: clean.address,
          ...(req.body.preferences ? { preferences: req.body.preferences } : {}),
        },
      },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    res.status(200).json({ message: 'Profile saved to MongoDB.', customer });
  } catch (err) {
    next(err);
  }
}

export async function listCustomers(_req, res, next) {
  try {
    const customers = await Customer.find().sort({ updatedAt: -1 }).limit(50).lean();
    res.json({ count: customers.length, customers });
  } catch (err) {
    next(err);
  }
}
