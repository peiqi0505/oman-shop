const express = require('express');
const cors = require('cors');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const { getUsers, saveUsers, getProducts, saveProducts, getOrders, saveOrders } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'oman-shop-secret-change-me';

app.use(cors());
app.use(express.json());
app.use('/img', express.static(path.join(__dirname, '..', 'img')));

// ===== AUTH MIDDLEWARE =====
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ===== AUTH =====
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const users = getUsers();
  const user = users.find(u => u.username === username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, username: user.username });
});

// ===== PRODUCTS (PUBLIC) =====
app.get('/api/products', (req, res) => {
  let products = getProducts().filter(p => p.active !== false);
  if (req.query.category && req.query.category !== 'all') {
    products = products.filter(p => p.category === req.query.category);
  }
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const p = getProducts().find(p => p.id == req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

// ===== PRODUCTS (ADMIN) =====
app.post('/api/products', auth, (req, res) => {
  const products = getProducts();
  const maxId = products.reduce((m, p) => Math.max(m, p.id), 0);
  const product = {
    id: maxId + 1,
    sku: req.body.sku,
    name: req.body.name,
    name_en: req.body.name_en,
    price: req.body.price,
    category: req.body.category,
    cat_name: req.body.cat_name,
    cat_name_en: req.body.cat_name_en,
    param: req.body.param || '',
    param_en: req.body.param_en || '',
    emoji: req.body.emoji || '📦',
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  products.push(product);
  saveProducts(products);
  res.json(product);
});

app.put('/api/products/:id', auth, (req, res) => {
  const products = getProducts();
  const idx = products.findIndex(p => p.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  Object.assign(products[idx], req.body, { updated_at: new Date().toISOString() });
  saveProducts(products);
  res.json(products[idx]);
});

app.delete('/api/products/:id', auth, (req, res) => {
  const products = getProducts();
  const p = products.find(p => p.id == req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  p.active = false;
  p.updated_at = new Date().toISOString();
  saveProducts(products);
  res.json({ success: true });
});

// ===== ORDERS =====
app.post('/api/orders', (req, res) => {
  const { customer_name, customer_phone, customer_city, customer_address, notes, items } = req.body;
  if (!items || !items.length) return res.status(400).json({ error: 'No items' });

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const orders = getOrders();
  const order = {
    id: uuidv4(),
    customer_name, customer_phone, customer_city, customer_address,
    notes: notes || '',
    items,
    total,
    status: 'new',
    created_at: new Date().toISOString()
  };
  orders.push(order);
  saveOrders(orders);
  res.json({ id: order.id, total });
});

app.get('/api/orders', auth, (req, res) => {
  res.json(getOrders().sort((a, b) => b.created_at.localeCompare(a.created_at)));
});

app.put('/api/orders/:id', auth, (req, res) => {
  const orders = getOrders();
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  order.status = req.body.status;
  saveOrders(orders);
  res.json(order);
});

// ===== STATS (ADMIN) =====
app.get('/api/stats', auth, (req, res) => {
  const products = getProducts().filter(p => p.active !== false);
  const orders = getOrders();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  res.json({
    products: products.length,
    orders: orders.length,
    newOrders: orders.filter(o => o.status === 'new').length,
    revenue: Math.round(revenue * 1000) / 1000
  });
});

// ===== START =====
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Admin: admin / admin123`);
});
