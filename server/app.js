import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { categories, testimonials, gallery, products as seedProducts } from './mockData.js';
import { hashPassword, comparePassword, signToken, toSafeUser, requireAuth, requireAdmin } from './auth.js';
import { connectDB } from './db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@ckbikeparts.lk';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'CkAdmin@2026';

let seeded = false;

// Creates the first admin account and demo products the first time the
// database is empty. Safe to run on every cold start — it's a no-op once
// the data already exists.
const seedDatabase = async () => {
  if (seeded) return;

  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const passwordHash = await hashPassword(ADMIN_PASSWORD);
    await User.create({
      id: 'user-admin-1',
      name: 'Shop Admin',
      email: ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
    });
    console.log(`Seeded admin account -> ${ADMIN_EMAIL} / ${ADMIN_PASSWORD} (change this immediately in production)`);
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(seedProducts);
    console.log(`Seeded ${seedProducts.length} demo products.`);
  }

  seeded = true;
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'CK Bike Parts API is running' });
});

// Every request past this point waits for the DB connection (and one-time
// seed) to be ready. On a warm Netlify Function instance this resolves
// instantly.
app.use(async (_req, res, next) => {
  try {
    await connectDB();
    await seedDatabase();
    next();
  } catch (error) {
    console.error('Database connection failed:', error.message);
    res.status(500).json({ message: 'Database connection failed. Check MONGODB_URI.' });
  }
});

// ---------------------------------------------------------------------------
// Auth routes
// ---------------------------------------------------------------------------

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are all required.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const passwordHash = await hashPassword(password);
  const newUser = await User.create({
    id: `user-${Date.now()}`,
    name,
    email: normalizedEmail,
    passwordHash,
    role: 'customer',
  });

  const token = signToken(newUser);
  res.status(201).json({ token, user: toSafeUser(newUser) });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  // Same generic message whether the email or the password was wrong, so a
  // caller can't use the response to guess which registered emails exist.
  const invalidMessage = 'Invalid email or password.';
  if (!user) return res.status(401).json({ message: invalidMessage });

  const passwordMatches = await comparePassword(password, user.passwordHash);
  if (!passwordMatches) return res.status(401).json({ message: invalidMessage });

  const token = signToken(user);
  res.json({ token, user: toSafeUser(user) });
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  const user = await User.findOne({ id: req.user.id });
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json({ user: toSafeUser(user) });
});

// ---------------------------------------------------------------------------
// Catalog routes
// ---------------------------------------------------------------------------

app.get('/api/categories', (_req, res) => res.json(categories));
app.get('/api/testimonials', (_req, res) => res.json(testimonials));
app.get('/api/gallery', (_req, res) => res.json(gallery));

app.get('/api/products', async (req, res) => {
  const { search, category, brand, model, priceMax, sort } = req.query;
  const query = {};

  if (search) {
    const term = search.trim();
    const pattern = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    query.$or = [
      { name: pattern },
      { description: pattern },
      { category: pattern },
      { brand: pattern },
      { compatibleModels: pattern },
    ];
  }
  if (category) query.category = category;
  if (brand) query.brand = brand;
  if (model) query.compatibleModels = model;
  if (priceMax) query.price = { $lte: Number(priceMax) };

  let sortSpec = {};
  if (sort === 'price-low') sortSpec = { price: 1 };
  if (sort === 'price-high') sortSpec = { price: -1 };
  if (sort === 'newest') sortSpec = { createdAt: -1 };
  if (sort === 'popular') sortSpec = { popularity: -1 };

  const results = await Product.find(query).sort(sortSpec).lean();
  res.json(results);
});

app.get('/api/products/:id', async (req, res) => {
  const product = await Product.findOne({ id: req.params.id }).lean();
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

app.get('/api/orders', requireAuth, requireAdmin, async (_req, res) => {
  const allOrders = await Order.find().sort({ createdAt: -1 }).lean();
  res.json(allOrders);
});

app.post('/api/orders', async (req, res) => {
  const order = await Order.create({
    id: `ORD-${Date.now()}`,
    ...req.body,
    status: 'Pending',
    createdAt: Date.now(),
  });
  res.status(201).json(order);
});

// ---------------------------------------------------------------------------
// Admin product management
// ---------------------------------------------------------------------------

app.post('/api/admin/products', requireAuth, requireAdmin, async (req, res) => {
  const newProduct = await Product.create({
    id: `prod-${Date.now()}`,
    ...req.body,
    images: req.body.images && req.body.images.length ? req.body.images : [
      'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80',
    ],
    popularity: 1,
    createdAt: Date.now(),
  });
  res.status(201).json(newProduct);
});

app.put('/api/admin/products/:id', requireAuth, requireAdmin, async (req, res) => {
  const updated = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true }).lean();
  if (!updated) return res.status(404).json({ message: 'Product not found.' });
  res.json(updated);
});

app.delete('/api/admin/products/:id', requireAuth, requireAdmin, async (req, res) => {
  await Product.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

export default app;
