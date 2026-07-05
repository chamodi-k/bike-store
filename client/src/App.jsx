import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { LoginPage, RegisterPage } from './AuthPages';

const categories = ['Engine Parts', 'Exhaust Systems', 'Lights & LED Accessories', 'Tires & Wheels', 'Body Kits', 'Brake Systems', 'Oil & Service Products', 'Helmets & Riding Gear'];

const formatCurrency = (value) => `Rs. ${value.toLocaleString()}`;

function HomePage() {
  const [products, setProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    fetch('/api/products?sort=popular')
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 4)));
    fetch('/api/testimonials').then((res) => res.json()).then(setTestimonials);
    fetch('/api/gallery').then((res) => res.json()).then(setGallery);
  }, []);

  return (
    <div>
      <section className="hero">
        <div>
          <p className="eyebrow">Sri Lanka's Performance Parts Hub</p>
          <h1>Built In The Workshop. Proven On The Road.</h1>
          <p>Race-grade exhausts, lighting, brakes, and body kits — sourced, stocked, and shipped island-wide for riders who build their own machine.</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/shop">Shop Parts</Link>
            <Link className="btn secondary" to="/admin">Admin Login</Link>
          </div>
          <div className="spec-strip">
            <div><strong>500+</strong><span>Parts In Stock</span></div>
            <div><strong>25</strong><span>Districts Delivered</span></div>
            <div><strong>4.8/5</strong><span>Rider Rated</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Featured Categories</h2>
          <p>Built for serious riders and custom bike builds.</p>
        </div>
        <div className="category-grid">
          {categories.slice(0, 6).map((category) => (
            <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`} className="card category-card">
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Best Selling Parts</h2>
          <p>High-performance upgrades trusted by riders islandwide.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card product-card">
              <img src={product.images[0]} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <div className="price-row">
                <div className="price-block">
                  <strong>{formatCurrency(product.discountPrice || product.price)}</strong>
                  {product.discountPrice && product.discountPrice < product.price ? (
                    <span className="discount-badge">Save {formatCurrency(product.price - product.discountPrice)}</span>
                  ) : null}
                </div>
                {product.discountPrice && product.discountPrice < product.price ? (
                  <span className="old-price">{formatCurrency(product.price)}</span>
                ) : null}
              </div>
              <Link className="btn primary full" to={`/product/${product.id}`}>View Product</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Customer Reviews</h2>
          <p>Trusted by enthusiasts and everyday riders alike.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div key={item.name} className="card testimonial-card">
              <p>“{item.quote}”</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Modification Gallery</h2>
          <p>Before and after transformations that turn heads.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <div key={item.title} className="card gallery-card">
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '', brand: '', model: '', priceMax: '', sort: 'popular' });

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.category) params.set('category', filters.category);
    if (filters.brand) params.set('brand', filters.brand);
    if (filters.model) params.set('model', filters.model);
    if (filters.priceMax) params.set('priceMax', filters.priceMax);
    if (filters.sort) params.set('sort', filters.sort);

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then(setProducts);
  }, [filters]);

  return (
    <div className="shop-layout">
      <aside className="sidebar card">
        <h3>Filters</h3>
        <input placeholder="Search parts" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All Categories</option>
          {categories.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
        <select value={filters.brand} onChange={(e) => setFilters({ ...filters, brand: e.target.value })}>
          <option value="">All Brands</option>
          <option value="Akrapovic">Akrapovic</option>
          <option value="Motec">Motec</option>
          <option value="BMC">BMC</option>
          <option value="Brembo">Brembo</option>
        </select>
        <input placeholder="Bike Model" value={filters.model} onChange={(e) => setFilters({ ...filters, model: e.target.value })} />
        <input type="number" placeholder="Max Price" value={filters.priceMax} onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })} />
        <select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="popular">Popularity</option>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </aside>
      <div className="content-area">
        <div className="section-heading">
          <h2>Shop Parts</h2>
          <p>Premium components for every street and track build.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card product-card">
              <img src={product.images[0]} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <div className="price-row">
                <div className="price-block">
                  <strong>{formatCurrency(product.discountPrice || product.price)}</strong>
                  {product.discountPrice && product.discountPrice < product.price ? (
                    <span className="discount-badge">Save {formatCurrency(product.price - product.discountPrice)}</span>
                  ) : null}
                </div>
                {product.discountPrice && product.discountPrice < product.price ? (
                  <span className="old-price">{formatCurrency(product.price)}</span>
                ) : null}
              </div>
              <Link className="btn primary full" to={`/product/${product.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductPage() {
  const location = useLocation();
  const id = location.pathname.split('/').pop();
  const [product, setProduct] = useState(null);
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    district: 'Colombo',
    address: '',
    paymentMethod: 'Cash on Delivery',
    courier: 'Domex',
  });
  const [orderMessage, setOrderMessage] = useState('');

  useEffect(() => {
    fetch(`/api/products/${id}`).then((res) => res.json()).then(setProduct);
  }, [id]);

  const handleOrderSubmit = async (event) => {
    event.preventDefault();
    if (!orderForm.name || !orderForm.phone || !orderForm.address) {
      setOrderMessage('Please fill in your name, phone number, and delivery address.');
      return;
    }

    const payload = {
      customer: orderForm.name,
      phone: orderForm.phone,
      district: orderForm.district,
      address: orderForm.address,
      paymentMethod: orderForm.paymentMethod,
      courier: orderForm.courier,
      items: [product.name],
      total: product.discountPrice || product.price,
    };

    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const message = `Hello CK Bike Parts, I would like to order ${product.name}.\nCustomer: ${orderForm.name}\nPhone: ${orderForm.phone}\nDistrict: ${orderForm.district}\nAddress: ${orderForm.address}\nPayment: ${orderForm.paymentMethod}\nCourier: ${orderForm.courier}\nTotal: ${formatCurrency(product.discountPrice || product.price)}`;
      window.open(`https://wa.me/94765293994?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      setOrderMessage(`Order placed successfully for ${product.name}. We will contact you shortly.`);
      setOrderForm({ ...orderForm, name: '', phone: '', address: '' });
    } else {
      setOrderMessage('Order could not be placed. Please try again.');
    }
  };

  if (!product) return <div className="card">Loading product...</div>;

  const whatsappMessage = `Hello CK Bike Parts, I would like to order ${product.name}.\nCustomer: ${orderForm.name || 'Your Name'}\nPhone: ${orderForm.phone || 'Your Phone'}\nDistrict: ${orderForm.district || 'Your District'}\nAddress: ${orderForm.address || 'Your Address'}\nPayment: ${orderForm.paymentMethod}\nCourier: ${orderForm.courier}\nTotal: ${formatCurrency(product.discountPrice || product.price)}`;
  const whatsappLink = `https://wa.me/94765293994?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="product-page card">
      <div className="product-hero">
        <img src={product.images[0]} alt={product.name} />
        <div>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="price-row large">
            <div className="price-block">
              <strong>{formatCurrency(product.discountPrice || product.price)}</strong>
              {product.discountPrice && product.discountPrice < product.price ? (
                <span className="discount-badge">Save {formatCurrency(product.price - product.discountPrice)}</span>
              ) : null}
            </div>
            {product.discountPrice && product.discountPrice < product.price ? (
              <span className="old-price">{formatCurrency(product.price)}</span>
            ) : null}
          </div>
          <p>Stock: {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          <div className="hero-actions">
            <button className="btn primary">Add to Cart</button>
            <button className="btn secondary">Buy Now</button>
            <a className="btn whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp Order</a>
          </div>
          <div className="meta-block">
            <h3>Compatible Bike Models</h3>
            <p>{product.compatibleModels.join(', ')}</p>
          </div>
        </div>
      </div>

      <div className="checkout-card">
        <h3>Order & Delivery Details</h3>
        <p>Choose your payment method and courier service for delivery across Sri Lanka.</p>
        <form className="checkout-form" onSubmit={handleOrderSubmit}>
          <input placeholder="Your Name" value={orderForm.name} onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })} />
          <input placeholder="Phone Number" value={orderForm.phone} onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })} />
          <input placeholder="Delivery District" value={orderForm.district} onChange={(e) => setOrderForm({ ...orderForm, district: e.target.value })} />
          <textarea placeholder="Delivery Address" value={orderForm.address} onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })} />
          <select value={orderForm.paymentMethod} onChange={(e) => setOrderForm({ ...orderForm, paymentMethod: e.target.value })}>
            <option>Cash on Delivery</option>
            <option>Bank Transfer</option>
            <option>Debit/Credit Card</option>
          </select>
          <select value={orderForm.courier} onChange={(e) => setOrderForm({ ...orderForm, courier: e.target.value })}>
            <option>Domex</option>
            <option>PickMe</option>
            <option>SL Post</option>
            <option>LAL Mobile</option>
          </select>
          <button className="btn primary" type="submit">Place Order</button>
        </form>
        {orderMessage ? <p className="order-message">{orderMessage}</p> : null}
      </div>
    </div>
  );
}

function AdminPage() {
  const { authFetch, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', brand: '', price: '', discountPrice: '', stock: '', description: '', image: '' });

  useEffect(() => {
    authFetch('/api/orders').then((res) => res.json()).then(setOrders);
    fetch('/api/products').then((res) => res.json()).then(setProducts);
  }, []);

  const submitProduct = async (event) => {
    event.preventDefault();
    await authFetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : Number(form.price),
        stock: Number(form.stock),
        images: form.image ? [form.image] : [],
      }),
    });
    window.location.reload();
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar card">
        <h2>Admin Dashboard</h2>
        <p>Signed in as {user?.name} ({user?.email}).</p>
      </aside>
      <div className="content-area">
        <div className="stats-grid">
          <div className="card stat-card"><h3>Total Orders</h3><strong>{orders.length}</strong></div>
          <div className="card stat-card"><h3>Products</h3><strong>{products.length}</strong></div>
          <div className="card stat-card"><h3>Revenue</h3><strong>Rs. 1,450,000</strong></div>
        </div>

        <div className="card">
          <h3>Add New Product</h3>
          <p className="helper-text">Paste an image link to show the part photo on the shop page.</p>
          <form className="admin-form" onSubmit={submitProduct}>
            <input placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <input type="number" placeholder="Discount Price" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} />
            <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            {form.image ? <img className="preview-image" src={form.image} alt="Preview" /> : null}
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <button className="btn primary" type="submit">Save Product</button>
          </form>
        </div>

        <div className="card">
          <h3>Recent Orders</h3>
          <ul className="order-list">
            {orders.map((order) => (
              <li key={order.id}>
                <strong>{order.customer}</strong> — {order.items.join(', ')} — {order.status}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Blocks the /admin route unless the visitor is logged in as an admin.
// Logged-out visitors go to /login; logged-in customers go back to the shop.
function RequireAdmin({ children }) {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">CK Bike Parts</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          {isAdmin ? <Link to="/admin">Admin</Link> : null}
          {user ? (
            <>
              <span className="nav-user">Hi, {user.name}</span>
              <button className="btn secondary nav-logout" onClick={handleLogout}>Log Out</button>
            </>
          ) : (
            <>
              <Link to="/login">Log In</Link>
              <Link className="btn primary nav-cta" to="/register">Sign Up</Link>
            </>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminPage />
              </RequireAdmin>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
