import { Schema, model, models } from 'mongoose';

const VendorSchema = new Schema({
  userId: { type: String, required: true },
  storeName: { type: String, required: true },
  description: { type: String },
  logo: { type: String },
  banner: { type: String },
  category: { type: String, required: true, index: true },
  status: { type: String, enum: ['pending', 'approved', 'suspended'], default: 'pending', index: true },
  rating: { type: Number, default: 0 },
  totalSales: { type: Number, default: 0 },
  totalProducts: { type: Number, default: 0 },
  address: { type: String },
  phone: { type: String },
  email: { type: String },
}, { timestamps: true });

export const Vendor = models.Vendor || model('Vendor', VendorSchema);
