import Product from '../models/Product.js';
import { getDBStatus } from '../config/db.js';
import { PRODUCTS_DATA } from '../seed/productsData.js';

export async function listProducts(req, res, next) {
  try {
    const { category, studioCategory } = req.query;
    if (getDBStatus() === 'connected') {
      const filter = {};
      if (category && category !== 'All') filter.category = category;
      if (studioCategory) filter.studioCategory = studioCategory;
      const docs = await Product.find(filter).sort({ createdAt: 1 }).lean();
      if (docs.length > 0) {
        return res.json({ source: 'mongodb', count: docs.length, products: docs });
      }
    }
    let items = PRODUCTS_DATA;
    if (category && category !== 'All') items = items.filter((p) => p.category === category);
    if (studioCategory) items = items.filter((p) => p.studioCategory === studioCategory);
    return res.json({ source: 'catalog_fallback', count: items.length, products: items });
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    if (getDBStatus() === 'connected') {
      const doc = await Product.findOne({ productId: id }).lean();
      if (doc) return res.json({ source: 'mongodb', product: doc });
    }
    const item = PRODUCTS_DATA.find((p) => p.productId === id);
    if (!item) return res.status(404).json({ error: `Product not found: ${id}` });
    return res.json({ source: 'catalog_fallback', product: item });
  } catch (err) {
    next(err);
  }
}
