import mongoose, { Schema, model, models } from 'mongoose';

const ProductSchema = new Schema({
  vendorId: { type: String, required: true, index: true },
  vendorName: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  comparePrice: { type: Number },
  images: [{ type: String }],
  category: { type: String, required: true, index: true },
  tags: [{ type: String }],
  stock: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'draft', 'out_of_stock'], default: 'active', index: true },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
}, { timestamps: true });

export const Product = models.Product || model('Product', ProductSchema);
