import { getDBStatus } from '../config/db.js';

export function requireDB(req, res, next) {
  if (getDBStatus() !== 'connected') {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI in backend/.env and restart.',
    });
  }
  next();
}

export function validateProfilePayload(body = {}) {
  const errors = [];
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const mobile = String(body.mobile || '').trim();

  if (name.length < 2) errors.push('Full name must be at least 2 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
  if (!/^[+\d][\d\s-]{8,14}$/.test(mobile)) errors.push('Mobile number must be 9-15 digits.');

  return { errors, clean: { name, email, mobile, address: String(body.address || '').trim() } };
}
