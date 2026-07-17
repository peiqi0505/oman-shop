// ===== CART STATE =====
let cart = [];
let activeCategory = 'all';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderCategories();
    renderProducts();
    updateCartCount();
    updateWhatsAppLink();
    document.getElementById('footer-phone').textContent = PHONE_DISPLAY;
});

// ===== LOAD CART FROM LOCAL STORAGE =====
function loadCart() {
    const saved = localStorage.getItem('oman_shop_cart');
    if (saved) {
        try { cart = JSON.parse(saved); } catch(e) { cart = []; }
    }
}

function saveCart() {
    localStorage.setItem('oman_shop_cart', JSON.stringify(cart));
}

// ===== RENDER CATEGORIES =====
function renderCategories() {
    const cats = new Map();
    PRODUCTS.forEach(p => cats.set(p.category, { name: p.catName, nameEn: p.catNameEn }));
    
    const container = document.getElementById('category-filter');
    let html = `<button class="cat-btn active" onclick="filterProducts('all')">الكل / All</button>`;
    cats.forEach((v, k) => {
        html += `<button class="cat-btn" onclick="filterProducts('${k}')">${v.name} / ${v.nameEn}</button>`;
    });
    container.innerHTML = html;
}

function filterProducts(cat) {
    activeCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    renderProducts();
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const grid = document.getElementById('product-grid');
    const filtered = activeCategory === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p style="text-align:center;padding:40px;color:#999;">لا توجد منتجات / No products</p>';
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img class="product-image" src="img/${p.sku.toLowerCase()}.jpg" 
                 alt="${p.name}" loading="lazy"
                 onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
            <div class="product-image product-img-fallback" style="display:none;">${p.emoji}</div>
            <div class="product-info">
                <div class="product-sku">${p.sku}</div>
                <div class="product-name">${p.name}</div>
                <div class="product-name-en">${p.nameEn}</div>
                ${p.param ? `<div class="product-param">${p.param}${p.paramEn ? ' / '+p.paramEn : ''}</div>` : ''}
                <div class="product-price">${p.price.toFixed(3)} OMR</div>
                <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
                    أضف للسلة / Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            sku: product.sku,
            name: product.name,
            nameEn: product.nameEn,
            price: product.price,
            emoji: product.emoji,
            qty: 1
        });
    }
    saveCart();
    updateCartCount();
    renderCartItems();
    showToast('تمت الإضافة / Added! ✅');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    saveCart();
    updateCartCount();
    renderCartItems();
}

function clearCart() {
    if (!confirm('تفريغ السلة؟ / Clear cart?')) return;
    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').textContent = count;
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');

    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty">السلة فارغة / Cart is empty</p>';
        footer.style.display = 'none';
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(3)} OMR</div>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                    <span class="qty-num">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
            </div>
        `).join('');
        footer.style.display = 'block';
        document.getElementById('cart-total-amount').textContent = getCartTotal().toFixed(3) + ' OMR';
    }
}

// ===== CART SIDEBAR =====
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('show');
    document.getElementById('cart-overlay').classList.toggle('show');
    renderCartItems();
}

// ===== WHATSAPP CHECKOUT =====
function checkoutWhatsApp() {
    if (cart.length === 0) return;

    let message = '🛍️ *New Order* / *طلب جديد*%0A%0A';
    cart.forEach((item, i) => {
        message += `${i + 1}. [${item.sku}] ${item.name}%0A`;
        message += `   ${item.nameEn} | Qty: ${item.qty} × ${item.price.toFixed(3)} = ${(item.qty * item.price).toFixed(3)} OMR%0A%0A`;
    });
    message += `%0A💰 *Total / المجموع: ${getCartTotal().toFixed(3)} OMR*%0A`;
    message += `%0A📦 Payment: Cash on Delivery / الدفع عند الاستلام%0A`;
    message += `%0A📍 Please deliver to:%0A`;
    message += `Name / الاسم:%0A`;
    message += `Phone / الهاتف:%0A`;
    message += `Address / العنوان:%0A`;
    message += `City / المدينة:%0A`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
}

function updateWhatsAppLink() {
    const link = document.getElementById('whatsapp-float');
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=مرحباً، لدي استفسار / Hi, I have a question`;
}

// ===== TOAST =====
function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}
