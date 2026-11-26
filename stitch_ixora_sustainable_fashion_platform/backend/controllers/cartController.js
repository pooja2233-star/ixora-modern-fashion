import Cart from '../models/Cart.js';
import { PRODUCTS_DATA } from '../seed/productsData.js';

export async function getCart(req, res, next) {
  try {
    const { sessionId } = req.params;
    const cart = await Cart.findOne({ sessionId }).lean();
    res.json({ cart: cart || { sessionId, items: [] } });
  } catch (err) {
    next(err);
  }
}

export async function saveCart(req, res, next) {
  try {
    const { sessionId } = req.params;
    const rawItems = Array.isArray(req.body.items) ? req.body.items : [];
    const items = [];
    for (const item of rawItems) {
      const prod = PRODUCTS_DATA.find((p) => p.productId === item.productId);
      if (!prod) continue;
      items.push({
        productId: prod.productId,
        name: prod.name,
        price: prod.price,
        size: String(item.size || prod.sizes[0]),
        qty: Math.max(1, Number(item.qty) || 1),
        image: prod.image,
      });
    }
    const cart = await Cart.findOneAndUpdate(
      { sessionId },
      { $set: { sessionId, items } },
      { upsert: true, new: true }
    ).lean();
    res.json({ cart });
  } catch (err) {
    next(err);
  }
}

export async function clearCart(req, res, next) {
  try {
    const { sessionId } = req.params;
    await Cart.findOneAndDelete({ sessionId });
    res.json({ message: 'Cart cleared.' });
  } catch (err) {
    next(err);
  }
}
