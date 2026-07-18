// ===== STATE =====
let cart = [];
let activeCategory = 'all';
let detailQty = 1;
let detailProductId = null;
let productList = PRODUCTS;
// Use API when running locally (file:// or localhost), static data on GitHub Pages
const isLocal = !window.location.hostname || window.location.hostname === 'localhost' || window.location.protocol === 'file:';
const API_BASE = isLocal ? 'http://localhost:3000/api' : '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
    loadCart();
    await loadProducts();
    renderCategories();
    renderProducts();
    updateCartCount();
    updateWhatsAppLink();
    document.getElementById('footer-phone').textContent = PHONE_DISPLAY;
});

async function loadProducts() {
    if (!API_BASE) { console.log('No API, using static data'); return; }
    console.log('Fetching products from', API_BASE);
    try {
        const res = await fetch(API_BASE + '/products');
        const data = await res.json();
        if (data && data.length) {
            console.log('Loaded', data.length, 'products from API');
            productList = data.map(p => ({
                id: p.id,
                sku: p.sku,
                name: p.name,
                nameEn: p.name_en,
                price: p.price,
                category: p.category,
                catName: p.cat_name,
                catNameEn: p.cat_name_en,
                param: p.param,
                paramEn: p.param_en,
                emoji: p.emoji
            }));
        }
    } catch(e) {
        console.log('Using static products (API not available)');
    }
}

// ===== LOCAL STORAGE =====
function loadCart() {
    const saved = localStorage.getItem('oman_shop_cart');
    if (saved) { try { cart = JSON.parse(saved); } catch(e) { cart = []; } }
}
function saveCart() { localStorage.setItem('oman_shop_cart', JSON.stringify(cart)); }

// ===== CATEGORIES =====
function renderCategories() {
    const cats = new Map();
    productList.forEach(p => cats.set(p.category, { name: p.catName, nameEn: p.catNameEn }));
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

// ===== PRODUCT GRID =====
function renderProducts() {
    const grid = document.getElementById('product-grid');
    const filtered = activeCategory === 'all' ? productList : productList.filter(p => p.category === activeCategory);
    if (filtered.length === 0) {
        grid.innerHTML = '<p style="text-align:center;padding:40px;color:#999;">لا توجد منتجات / No products</p>';
        return;
    }
    grid.innerHTML = filtered.map(p => `
        <div class="product-card" onclick="openDetail(${p.id})">
            <img class="product-image" src="img/${p.sku.toLowerCase()}.jpg"
                 alt="${p.name}" loading="lazy"
                 onerror="if(this.src.endsWith('.jpg'))this.src=this.src.replace('.jpg','.png');else this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><rect fill=%22%23f0f0f0%22 width=%22200%22 height=%22200%22/><text x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23ccc%22 font-size=%2216%22>No Image</text></svg>'">
            <div class="product-info">
                <div class="product-sku">${p.sku}</div>
                <div class="product-name">${p.name}</div>
                <div class="product-name-en">${p.nameEn}</div>
                ${p.param ? `<div class="product-param">${p.param}${p.paramEn ? ' / '+p.paramEn : ''}</div>` : ''}
                <div class="product-price">${p.price.toFixed(3)} OMR</div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation();quickAdd(${p.id})">
                    أضف للسلة / Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function quickAdd(id) {
    addToCart(id, 1);
}

// ===== PRODUCT DETAIL MODAL =====
function openDetail(id) {
    const p = productList.find(x => x.id === id);
    if (!p) return;
    detailProductId = id;
    detailQty = 1;

    const sku = p.sku.toLowerCase();
    // Build image gallery - start all hidden, initGallery will show loaded ones
    let galleryHTML = `<div class="detail-gallery" id="detail-gallery">`;
    galleryHTML += `<div class="gallery-slides" id="gallery-slides">`;
    for (let i = 1; i <= 22; i++) {
        galleryHTML += `<img class="gallery-slide" src="img/${sku}/${i}.jpg"
            onerror="if(this.src.endsWith('.jpg')){this.src=this.src.replace('.jpg','.png')}else{this.remove()}"
            style="display:none;">`;
    }
    galleryHTML += `</div>`;
    galleryHTML += `<button class="gallery-prev" onclick="galleryMove(-1)" style="display:none;">‹</button>`;
    galleryHTML += `<button class="gallery-next" onclick="galleryMove(1)" style="display:none;">›</button>`;
    galleryHTML += `<div class="gallery-dots" id="gallery-dots"></div>`;
    galleryHTML += `</div>`;

    const content = document.getElementById('detail-content');
    content.innerHTML = `
        ${galleryHTML}
        <div class="detail-body">
            <div class="detail-sku">${p.sku}</div>
            <div class="detail-name">${p.name}</div>
            <div class="detail-name-en">${p.nameEn}</div>
            ${p.param ? `<div class="detail-param">${p.param}${p.paramEn ? ' / '+p.paramEn : ''}</div>` : ''}
            <div class="detail-price">${p.price.toFixed(3)} OMR</div>
            <div class="detail-qty-row">
                <span>الكمية / Qty:</span>
                <button class="qty-btn" onclick="detailQtyChange(-1)">−</button>
                <span class="qty-num" id="detail-qty-num">1</span>
                <button class="qty-btn" onclick="detailQtyChange(1)">+</button>
            </div>
            <button class="detail-add-btn" onclick="addFromDetail()">
                أضف للسلة / Add to Cart — ${p.price.toFixed(3)} OMR
            </button>
        </div>
    `;

    document.getElementById('detail-overlay').classList.add('show');
    document.getElementById('detail-modal').classList.add('show');
    document.body.style.overflow = 'hidden';

    // TikTok Pixel: ViewContent
    if (typeof ttq !== 'undefined') {
        ttq.track('ViewContent', {
            content_id: p.sku,
            content_name: p.nameEn,
            content_type: 'product',
            price: p.price,
            currency: 'OMR'
        });
    }

    // Init gallery after DOM update
    setTimeout(initGallery, 100);
}

function initGallery() {
    const gallery = document.getElementById('detail-gallery');
    const slides = document.querySelectorAll('.gallery-slide');
    if (!slides.length) return;

    // Check which images are loaded (works for cached images too)
    function getLoaded() {
        const loaded = [];
        slides.forEach((s, i) => {
            // complete=true means loaded/error, naturalWidth>0 means success
            if (s.complete && s.naturalWidth > 0 && s.parentNode) {
                loaded.push(i);
            }
        });
        return loaded;
    }

    function showGallery() {
        const loaded = getLoaded();
        if (loaded.length === 0) {
            // Retry in 300ms if not all loaded yet
            const pending = Array.from(slides).filter(s => !s.complete).length;
            if (pending > 0) {
                setTimeout(showGallery, 300);
                return;
            }
            // No images at all - show placeholder
            gallery.innerHTML = '<div style="height:280px;display:flex;align-items:center;justify-content:center;color:#ccc;font-size:1rem;background:#f0f0f0;">No Images Available</div>';
            return;
        }

        // Show first image
        slides[loaded[0]].style.display = 'block';

        // Nav buttons
        if (loaded.length > 1) {
            document.querySelector('.gallery-prev').style.display = 'flex';
            document.querySelector('.gallery-next').style.display = 'flex';
            const dotsContainer = document.getElementById('gallery-dots');
            dotsContainer.innerHTML = loaded.map((_, i) =>
                `<span class="gallery-dot${i===0?' active':''}" onclick="galleryGo(${i})"></span>`
            ).join('');
        }

        gallery._visible = loaded;
        gallery._current = 0;
    }

    // Start checking after a short delay
    setTimeout(showGallery, 100);
}

function galleryMove(dir) {
    const gallery = document.getElementById('detail-gallery');
    if (!gallery || !gallery._visible) return;
    const visible = gallery._visible;
    let idx = gallery._current + dir;
    if (idx < 0) idx = visible.length - 1;
    if (idx >= visible.length) idx = 0;
    galleryGo(idx);
}

function galleryGo(idx) {
    const gallery = document.getElementById('detail-gallery');
    if (!gallery || !gallery._visible) return;
    const visible = gallery._visible;
    const slides = document.querySelectorAll('.gallery-slide');
    const dots = document.querySelectorAll('.gallery-dot');

    // Hide all, show target
    slides.forEach(s => s.style.display = 'none');
    slides[visible[idx]].style.display = 'block';

    // Update dots
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));

    gallery._current = idx;
}

function closeDetail() {
    document.getElementById('detail-overlay').classList.remove('show');
    document.getElementById('detail-modal').classList.remove('show');
    document.body.style.overflow = '';
}

function detailQtyChange(delta) {
    detailQty = Math.max(1, detailQty + delta);
    document.getElementById('detail-qty-num').textContent = detailQty;
    const p = productList.find(x => x.id === detailProductId);
    if (p) {
        const btn = document.querySelector('.detail-add-btn');
        btn.textContent = `أضف للسلة / Add to Cart — ${(p.price * detailQty).toFixed(3)} OMR`;
    }
}

function addFromDetail() {
    addToCart(detailProductId, detailQty);
    closeDetail();
}

// ===== CART LOGIC =====
function addToCart(productId, qty) {
    const product = productList.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            id: product.id,
            sku: product.sku,
            name: product.name,
            nameEn: product.nameEn,
            price: product.price,
            emoji: product.emoji,
            qty: qty
        });
    }
    saveCart();
    updateCartCount();
    renderCartItems();
    showToast(`تمت الإضافة / Added! ✅ (${qty > 1 ? qty + 'x ' : ''}${product.name})`);

    // TikTok Pixel: AddToCart
    if (typeof ttq !== 'undefined') {
        ttq.track('AddToCart', {
            content_id: product.sku,
            content_name: product.nameEn,
            content_type: 'product',
            price: product.price,
            quantity: qty,
            currency: 'OMR'
        });
    }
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
    if (item.qty <= 0) { removeFromCart(productId); return; }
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
    showCart();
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

// ===== CART / CHECKOUT VIEW SWITCH =====
function showCart() {
    document.getElementById('cart-view').style.display = 'flex';
    document.getElementById('checkout-view').style.display = 'none';
    renderCartItems();
}

function showCheckout() {
    if (cart.length === 0) return;
    document.getElementById('cart-view').style.display = 'none';
    document.getElementById('checkout-view').style.display = 'flex';
    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const container = document.getElementById('checkout-summary');
    let html = cart.map(item => `
        <div class="checkout-summary-item">
            <span>${item.sku} ${item.name} ×${item.qty}</span>
            <span>${(item.price * item.qty).toFixed(3)} OMR</span>
        </div>
    `).join('');
    html += `<div class="checkout-summary-item"><span>المجموع / Total</span><span>${getCartTotal().toFixed(3)} OMR</span></div>`;
    container.innerHTML = html;
}

// ===== CART SIDEBAR TOGGLE =====
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    const isOpen = sidebar.classList.contains('show');
    if (isOpen) {
        sidebar.classList.remove('show');
        overlay.classList.remove('show');
    } else {
        sidebar.classList.add('show');
        overlay.classList.add('show');
        showCart();
    }
}

// ===== SUBMIT ORDER =====
async function submitOrder(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById('cust-name').value.trim();
    const prefix = document.getElementById('cust-phone-prefix').value;
    const phone = prefix + document.getElementById('cust-phone').value.trim();
    const city = document.getElementById('cust-city').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const notes = document.getElementById('cust-notes').value.trim();

    if (!name || !phone || !city || !address) {
        showToast('يرجى ملء جميع الحقول المطلوبة / Please fill all required fields ⚠️');
        return;
    }

    const items = cart.map(item => ({
        id: item.id, sku: item.sku, name: item.name, price: item.price, qty: item.qty
    }));
    const orderData = { customer_name:name, customer_phone:phone, customer_city:city, customer_address:address, notes, items };

    // Try API first
    let apiSuccess = false;
    if (API_BASE) {
        try {
            await fetch(API_BASE + '/orders', {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify(orderData)
            });
            apiSuccess = true;
        } catch(e) { console.log('API order failed, using WhatsApp fallback'); }
    }

    // Always send WhatsApp notification
    let message = '🛍️ *New Order* / *طلب جديد*%0A%0A';
    if (apiSuccess) message += '✅ Saved to server%0A%0A';
    message += '━━━━━━━━━━━━━━━%0A';
    message += '📦 *المنتجات / Products:*%0A';
    cart.forEach((item, i) => {
        message += `${i + 1}. [${item.sku}] ${item.name}%0A`;
        message += `   ${item.nameEn} | Qty: ${item.qty} × ${item.price.toFixed(3)} = ${(item.qty * item.price).toFixed(3)} OMR%0A`;
    });
    message += '%0A━━━━━━━━━━━━━━━%0A';
    message += `💰 *Total / المجموع: ${getCartTotal().toFixed(3)} OMR*%0A`;
    message += `💵 Payment: Cash on Delivery%0A`;
    message += '%0A━━━━━━━━━━━━━━━%0A';
    message += '👤 *Customer Info:*%0A';
    message += `Name: ${name}%0A`;
    message += `WhatsApp: ${phone}%0A`;
    message += `City: ${city}%0A`;
    message += `Address: ${address}%0A`;
    if (notes) message += `Notes: ${notes}%0A`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');

    // TikTok Pixel: PlaceOrder
    if (typeof ttq !== 'undefined') {
        ttq.track('PlaceOrder', {
            content_type: 'product',
            value: getCartTotal(),
            currency: 'OMR',
            contents: cart.map(item => ({
                content_id: item.sku,
                content_name: item.nameEn,
                price: item.price,
                quantity: item.qty
            }))
        });
    }

    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
    showCart();
    document.getElementById('checkout-form').reset();
    showToast('تم إرسال الطلب / Order Sent! ✅');
}

// ===== WHATSAPP FLOAT =====
function updateWhatsAppLink() {
    const link = document.getElementById('whatsapp-float');
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=مرحباً، لدي استفسار / Hi, I have a question`;
}

// ===== TOAST =====
function showToast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}
