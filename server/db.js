const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

function readJSON(file) {
  const p = path.join(DATA_DIR, file);
  if (!fs.existsSync(p)) return [];
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function writeJSON(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
}

// ===== USERS =====
function getUsers() { return readJSON('users.json'); }
function saveUsers(users) { writeJSON('users.json', users); }

function initUsers() {
  let users = getUsers();
  if (users.length === 0) {
    const hash = bcrypt.hashSync('admin123', 10);
    users.push({ id: uuidv4(), username: 'admin', password: hash, created_at: new Date().toISOString() });
    saveUsers(users);
    console.log('Admin created: admin / admin123');
  }
}

// ===== PRODUCTS =====
function getProducts() { return readJSON('products.json'); }
function saveProducts(products) { writeJSON('products.json', products); }

function initProducts() {
  let products = getProducts();
  if (products.length === 0) {
    const seed = require('../js/products.js');
    // products.js exports an array when required
    const arr = Array.isArray(seed) ? seed : [];
    products = arr.map((p, i) => ({
      id: i + 1,
      sku: p.sku,
      name: p.name,
      name_en: p.nameEn,
      price: p.price,
      category: p.category,
      cat_name: p.catName,
      cat_name_en: p.catNameEn,
      param: p.param || '',
      param_en: p.paramEn || '',
      emoji: p.emoji,
      active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }));
    saveProducts(products);
    console.log(`Seeded ${products.length} products`);
  }
}

// ===== ORDERS =====
function getOrders() { return readJSON('orders.json'); }
function saveOrders(orders) { writeJSON('orders.json', orders); }

// ===== INIT =====
initUsers();
initProducts();

module.exports = { getUsers, saveUsers, getProducts, saveProducts, getOrders, saveOrders };
