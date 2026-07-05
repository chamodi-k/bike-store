import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  customer: String,
  phone: String,
  district: String,
  address: String,
  paymentMethod: String,
  courier: String,
  items: [String],
  total: Number,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Number, default: () => Date.now() },
});

export default mongoose.models.Order || mongoose.model('Order', orderSchema);
