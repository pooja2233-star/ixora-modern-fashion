import Customer from '../models/Customer.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import { PRODUCTS_DATA } from '../seed/productsData.js';
import { validateProfilePayload } from '../middleware/validate.js';

export async function submitCheckout(req, res, next) {
  try {
    const { errors, clean } = validateProfilePayload(req.body);
    if (!clean.address) errors.push('Delivery address is required.');

    const rawItems = Array.isArray(req.body.items) ? req.body.items : [];
    if (!rawItems.length) errors.push('Cart cannot be empty.');
    if (errors.length) return res.status(400).json({ error: errors.join(' '), errors });

    // Re-compute item prices server-side from authoritative catalog
    const orderItems = [];
    for (const i of rawItems) {
      const prod = PRODUCTS_DATA.find((p) => p.productId === i.productId);
      if (!prod) return res.status(400).json({ error: `Unknown product: ${i.productId}` });
      orderItems.push({
        productId: prod.productId,
        name: prod.name,
        size: String(i.size || prod.sizes[0]),
        qty: Math.max(1, Number(i.qty) || 1),
        price: prod.price,
      });
    }

    const total = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const paymentMethod = ['Cash on delivery', 'UPI (demo)', 'Card (demo)'].includes(req.body.paymentMethod)
      ? req.body.paymentMethod
      : 'Cash on delivery';

    // Never claim online payment was processed without a real payment gateway
    const paymentStatus = paymentMethod === 'Cash on delivery' ? 'pending_cod' : 'demo_unprocessed';

    const customer = await Customer.findOneAndUpdate(
      { email: clean.email },
      { $set: { name: clean.name, email: clean.email, mobile: clean.mobile, address: clean.address } },
      { upsert: true, new: true }
    );

    const orderNo = 'IX' + Date.now().toString().slice(-6);
    const order = await Order.create({
      orderNo,
      customer: customer._id,
      customerEmail: clean.email,
      customerName: clean.name,
      mobile: clean.mobile,
      address: clean.address,
      paymentMethod,
      paymentStatus,
      items: orderItems,
      total,
      status: 'placed',
    });

    if (req.body.sessionId) {
      await Cart.findOneAndDelete({ sessionId: req.body.sessionId });
    }

    res.status(201).json({
      message: `Order ${orderNo} recorded (${paymentStatus === 'pending_cod' ? 'Cash on Delivery' : 'Demo Mode — no payment processed'}).`,
      order,
      customer,
    });
  } catch (err) {
    next(err);
  }
}
