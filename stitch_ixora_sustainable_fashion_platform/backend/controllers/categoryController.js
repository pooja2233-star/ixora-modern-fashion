import Category from '../models/Category.js';
import { getDBStatus } from '../config/db.js';
import { CATEGORIES_DATA } from '../seed/productsData.js';

export async function listCategories(_req, res, next) {
  try {
    if (getDBStatus() === 'connected') {
      const docs = await Category.find().sort({ name: 1 }).lean();
      if (docs.length > 0) return res.json({ source: 'mongodb', categories: docs });
    }
    return res.json({ source: 'catalog_fallback', categories: CATEGORIES_DATA });
  } catch (err) {
    next(err);
  }
}
