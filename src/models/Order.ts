import { Schema, model, models } from 'mongoose';

const OrderSchema = new Schema({
  customerId: { type: String, required: true, index: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  vendorId: { type: String, required: true, index: true },
  vendorName: { type: String, required: true },
  items: [{
    product: { type: Schema.Types.Mixed, required: true },
    quantity: { type: Number, required: true },
  }],
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
    index: true,
  },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
  paymentMethod: { type: String },
}, { timestamps: true });

export const Order = models.Order || model('Order', OrderSchema);
