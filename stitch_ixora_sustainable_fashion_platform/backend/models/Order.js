import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    size: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNo: { type: String, required: true, unique: true, index: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null },
    customerEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    customerName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    paymentMethod: {
      type: String,
      enum: ['Cash on delivery', 'UPI (demo)', 'Card (demo)'],
      default: 'Cash on delivery',
    },
    paymentStatus: {
      type: String,
      enum: ['pending_cod', 'demo_unprocessed'],
      default: 'pending_cod',
    },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['placed', 'confirmed', 'shipped', 'delivered'], default: 'placed' },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
