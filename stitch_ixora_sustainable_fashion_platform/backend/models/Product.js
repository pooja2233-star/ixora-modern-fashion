import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true, trim: true },
    pos: { type: String, default: 'top' },
    sizes: [{ type: String, required: true }],
    desc: { type: String, required: true },
    material: { type: String, default: 'Sustainable Atelier Craft' },
    studioCategory: { type: String, default: 'Ethnic Wear' },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
