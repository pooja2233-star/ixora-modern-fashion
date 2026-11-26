import 'dotenv/config';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { PRODUCTS_DATA, CATEGORIES_DATA } from './productsData.js';

async function seed() {
  const ok = await connectDB();
  if (!ok) {
    console.error('Cannot seed without a valid MONGODB_URI in backend/.env');
    process.exit(1);
  }

  for (const cat of CATEGORIES_DATA) {
    await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true });
  }
  for (const prod of PRODUCTS_DATA) {
    await Product.findOneAndUpdate({ productId: prod.productId }, prod, { upsert: true, new: true });
  }

  console.log(`Seeded ${CATEGORIES_DATA.length} categories and ${PRODUCTS_DATA.length} products.`);
  process.exit(0);
}

seed();
