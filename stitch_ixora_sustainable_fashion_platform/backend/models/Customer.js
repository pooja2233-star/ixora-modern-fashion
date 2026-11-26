import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    address: { type: String, default: '', trim: true },
    preferences: {
      theme: { type: String, enum: ['auto', 'light'], default: 'auto' },
      newsletter: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Customer', customerSchema);
