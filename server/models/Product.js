import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: Number,
  category: String,
  brand: String,
  compatibleModels: [String],
  description: String,
  images: [String],
  stock: { type: Number, default: 0 },
  popularity: { type: Number, default: 1 },
  reviews: { type: Number, default: 0 },
  createdAt: { type: Number, default: () => Date.now() },
});

export default mongoose.models.Product || mongoose.model('Product', productSchema);
