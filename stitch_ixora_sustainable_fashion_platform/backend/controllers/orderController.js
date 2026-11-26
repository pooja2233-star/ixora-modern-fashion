import Order from '../models/Order.js';

export async function listOrders(req, res, next) {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    const filter = email ? { customerEmail: email } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(50).lean();
    res.json({ count: orders.length, orders });
  } catch (err) {
    next(err);
  }
}

export async function getOrderByNumber(req, res, next) {
  try {
    const order = await Order.findOne({ orderNo: req.params.orderNo }).lean();
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json({ order });
  } catch (err) {
    next(err);
  }
}
