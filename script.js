// ================================
//  DIVA BEAUTY — SCRIPT.JS
// ================================

// ---- PRODUCT DATA ----
const products = [
    { id: 1, name: "Velvet Rouge Lipstick", category: "makeup", price: 1299, original: 1599, emoji: "💄", rating: 5, reviews: 248, badge: "hot", desc: "Long-lasting matte formula with rich pigmentation. Stays up to 12 hours without drying your lips." },
    { id: 2, name: "Glow Boost Serum", category: "skincare", price: 2199, original: 2799, emoji: "✨", rating: 5, reviews: 186, badge: "new", desc: "Vitamin C & hyaluronic acid serum for radiant, youthful skin. Lightweight and fast absorbing." },
    { id: 3, name: "Oud Bliss Perfume", category: "fragrance", price: 3499, original: 4200, emoji: "🌸", rating: 5, reviews: 132, badge: "sale", desc: "A luxurious blend of oud, rose & amber. Long-lasting 8-10 hour projection with exceptional sillage." },
    { id: 4, name: "Silk Repair Shampoo", category: "haircare", price: 749, original: 999, emoji: "💇‍♀️", rating: 4, reviews: 94, badge: "new", desc: "Keratin-enriched formula that repairs damage, adds luminous shine, and controls frizz." },
    { id: 5, name: "Blush Palette – Rose Dreams", category: "makeup", price: 1899, original: 2299, emoji: "🌹", rating: 5, reviews: 203, badge: "hot", desc: "6 beautifully curated blush shades from soft pinks to deep corals. Silky, buildable pigment." },
    { id: 6, name: "Crystal Glow Moisturizer", category: "skincare", price: 1649, original: null, emoji: "💎", rating: 4, reviews: 117, badge: "new", desc: "24-hour hydration with peptides and ceramides. Leaves skin plump, smooth and visibly glowing." },
    { id: 7, name: "Petal Soft Nail Color", category: "nailcare", price: 349, original: 499, emoji: "💅", rating: 4, reviews: 78, badge: "sale", desc: "Chip-resistant, glossy nail color in 40 stunning shades. Quick-dry formula, vegan & cruelty-free." },
    { id: 8, name: "Rose Gold Eye Shadow", category: "makeup", price: 1499, original: 1799, emoji: "👁️", rating: 5, reviews: 165, badge: null, desc: "12-pan rose gold eyeshadow palette with shimmers, mattes and glitters for every look." },
    { id: 9, name: "Midnight Jasmine Perfume", category: "fragrance", price: 2999, original: 3500, emoji: "🌙", rating: 4, reviews: 89, badge: null, desc: "Intoxicating floral-oriental fragrance with jasmine, sandalwood, and a touch of vanilla." },
    { id: 10, name: "Vitamin C Face Wash", category: "skincare", price: 599, original: 799, emoji: "🍋", rating: 4, reviews: 143, badge: "hot", desc: "Brightening face wash with natural vitamin C and turmeric extracts. Gently cleanses and evens tone." },
    { id: 11, name: "Argan Oil Hair Mask", category: "haircare", price: 899, original: 1199, emoji: "🌿", rating: 5, reviews: 102, badge: null, desc: "Deep conditioning treatment with argan and coconut oil. Transforms dry, brittle hair in 10 minutes." },
    { id: 12, name: "Shea Body Butter", category: "bodycare", price: 799, original: null, emoji: "🧴", rating: 4, reviews: 67, badge: "new", desc: "Rich, whipped shea body butter with cocoa and mango butter. Intensely nourishes skin for 24 hours." },
    { id: 13, name: "Matte Foundation", category: "makeup", price: 1199, original: 1499, emoji: "🎨", rating: 4, reviews: 211, badge: null, desc: "Full coverage matte foundation available in 30 shades. Lightweight formula for an all-day flawless finish." },
    { id: 14, name: "Nail Art Kit", category: "nailcare", price: 649, original: 899, emoji: "🎀", rating: 4, reviews: 53, badge: "new", desc: "Complete nail art kit with stamping plates, dotting tools, striping tape and 5 base colors." },
    { id: 15, name: "Lavender Body Scrub", category: "bodycare", price: 699, original: 899, emoji: "💜", rating: 5, reviews: 98, badge: null, desc: "Exfoliating sugar body scrub with lavender essential oil. Buffs away dead skin for a silky smooth finish." },
    { id: 16, name: "Mascara – Volume Black", category: "makeup", price: 899, original: 1099, emoji: "🪄", rating: 5, reviews: 189, badge: "hot", desc: "Volumizing mascara that lifts, curls and lengthens lashes. Smudge-proof, water-resistant formula." },
];

const testimonials = [
    { name: "Priya Sharma", location: "Mumbai", stars: 5, text: "I've been using Diva's skincare for 6 months now and my skin has never looked better! The Glow Serum literally transformed my complexion. I get compliments every single day.", product: "Glow Boost Serum", avatar: "PS", color: "#e91e8c" },
    { name: "Anjali Mehta", location: "Delhi", stars: 5, text: "The Velvet Rouge Lipstick is everything I've ever wanted in a lipstick. The colour is intense, it lasts all day and my lips never feel dry. Absolutely obsessed!", product: "Velvet Rouge Lipstick", avatar: "AM", color: "#9b59b6" },
    { name: "Sneha Iyer", location: "Bangalore", stars: 5, text: "Oud Bliss is the most luxurious perfume I've ever owned. It smells divine, lasts the entire day and I always get asked what perfume I'm wearing. Worth every rupee!", product: "Oud Bliss Perfume", avatar: "SI", color: "#d4a853" },
    { name: "Meera Patel", location: "Ahmedabad", stars: 5, text: "The Rose Gold Eye Shadow palette has the most gorgeous pigment. I've tried many palettes but nothing comes close to this quality at this price. Diva is truly luxury for all!", product: "Rose Gold Eye Shadow", avatar: "MP", color: "#e67e22" },
    { name: "Kavya Reddy", location: "Hyderabad", stars: 5, text: "The body butter from Diva is heavenly! It soaks in so well without leaving residue. My skin stayed hydrated for the ENTIRE day. Will never use another brand now.", product: "Shea Body Butter", avatar: "KR", color: "#1abc9c" },
    { name: "Riya Ghosh", location: "Kolkata", stars: 5, text: "Fast delivery, beautiful packaging and the products are even better in person. Diva's customer service is also top notch. I'm a loyal customer for life!", product: "Blush Palette", avatar: "RG", color: "#3498db" },
];

// ---- STATE ----
let cart = JSON.parse(localStorage.getItem('diva-cart') || '[]');
let currentFilter = 'all';
let visibleCount = 8;

// ---- LOADER ----
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1800);
});

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
    updateActiveNavLink();
    revealOnScroll();
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '';
    spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
});

// ---- ACTIVE NAV LINK ----
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) current = section.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
}

// ---- SEARCH ----
const searchToggle = document.getElementById('search-toggle');
const searchBar = document.getElementById('search-bar');
const searchInput = document.getElementById('search-input');
searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('open');
    if (searchBar.classList.contains('open')) searchInput.focus();
});
searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') performSearch();
    if (e.key === 'Escape') searchBar.classList.remove('open');
});

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;
    searchBar.classList.remove('open');
    currentFilter = 'all';
    visibleCount = 16;
    updateFilterButtons('all');
    renderProducts(query);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    showToast(`🔍 Searching for "${query}"`);
}

// ---- CART ----
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');

cartBtn.addEventListener('click', () => openSidebar());
closeCartBtn.addEventListener('click', () => closeSidebar());
cartOverlay.addEventListener('click', () => closeSidebar());

function openSidebar() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`✅ ${product.name} added to cart!`);
    cartBtn.animate([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 300 });
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem('diva-cart', JSON.stringify(cart));
    document.getElementById('cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    if (cart.length === 0) {
        container.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛍️</div><p>Your cart is empty</p><a href="#products" class="btn-primary" onclick="closeSidebar()">Shop Now</a></div>`;
        footer.style.display = 'none';
        return;
    }
    footer.style.display = 'block';
    container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-visual" style="background:linear-gradient(135deg,var(--dark3),var(--surface))">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.category}</p>
        <p class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')} <span style="color:var(--text-muted);font-size:0.78rem;">×${item.qty}</span></p>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕ Remove</button>
        <div style="display:flex;align-items:center;gap:8px;">
          <button onclick="changeQty(${item.id},-1)" style="width:26px;height:26px;border-radius:50%;background:var(--dark3);border:1px solid var(--border);color:var(--text);cursor:pointer;">−</button>
          <span style="font-size:0.85rem;font-weight:600;">${item.qty}</span>
          <button onclick="changeQty(${item.id},1)" style="width:26px;height:26px;border-radius:50%;background:var(--dark3);border:1px solid var(--border);color:var(--text);cursor:pointer;">+</button>
        </div>
      </div>
    </div>
  `).join('');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('cart-total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function checkout() {
    showToast('🎉 Order placed! Thank you for shopping with Diva 💕');
    cart = [];
    saveCart();
    renderCart();
    closeSidebar();
}

// ---- PRODUCTS ----
function renderProducts(searchQuery = '') {
    const grid = document.getElementById('products-grid');
    let filtered = currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter);
    if (searchQuery) {
        filtered = products.filter(p =>
            p.name.toLowerCase().includes(searchQuery) ||
            p.category.toLowerCase().includes(searchQuery) ||
            p.desc.toLowerCase().includes(searchQuery)
        );
    }
    const visible = filtered.slice(0, visibleCount);
    document.getElementById('load-more').style.display = filtered.length > visibleCount ? 'inline-block' : 'none';

    if (visible.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted)"><div style="font-size:3rem;margin-bottom:12px;">🔍</div><p>No products found for "${searchQuery}"</p></div>`;
        return;
    }

    grid.innerHTML = visible.map(p => {
        const stars = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
        const badgeHtml = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : '';
        const originalHtml = p.original ? `<span class="original">₹${p.original.toLocaleString('en-IN')}</span>` : '';
        const discount = p.original ? Math.round((1 - p.price / p.original) * 100) : 0;
        return `
      <div class="product-card reveal" onclick="openModal(${p.id})">
        <div class="product-image">
          ${badgeHtml}
          ${discount > 0 ? `<span class="product-badge badge-sale" style="left:auto;right:12px;">${discount}% OFF</span>` : ''}
          <button class="product-wishlist" onclick="wishlist(event,${p.id})" aria-label="Add to wishlist">🤍</button>
          <span style="font-size:4.5rem;filter:drop-shadow(0 4px 16px rgba(233,30,140,0.3));z-index:1;">${p.emoji}</span>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-stars">${stars} <span style="color:var(--text-muted);font-size:0.78rem;">(${p.reviews})</span></div>
          <div class="product-footer">
            <div class="product-price">₹${p.price.toLocaleString('en-IN')}${originalHtml}</div>
            <button class="add-to-cart" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    }).join('');
    revealOnScroll();
}

function filterProducts(cat) {
    currentFilter = cat;
    visibleCount = 8;
    updateFilterButtons(cat);
    renderProducts();
    if (cat !== 'all') {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

function updateFilterButtons(cat) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === cat);
    });
}

function loadMore() {
    visibleCount += 4;
    renderProducts();
}

function wishlist(event, id) {
    event.stopPropagation();
    const product = products.find(p => p.id === id);
    const btn = event.currentTarget;
    btn.textContent = btn.textContent === '🤍' ? '❤️' : '🤍';
    if (btn.textContent === '❤️') {
        showToast(`❤️ ${product.name} added to wishlist!`);
    }
}

// ---- MODAL ----
function openModal(id) {
    const p = products.find(pr => pr.id === id);
    if (!p) return;
    const stars = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
    const discount = p.original ? Math.round((1 - p.price / p.original) * 100) : 0;
    document.getElementById('modal-content').innerHTML = `
    <div class="modal-product">
      <div class="modal-image">${p.emoji}</div>
      <div class="modal-details">
        <div class="product-category">${p.category}</div>
        <h2>${p.name}</h2>
        <div class="product-stars">${stars} <span style="color:var(--text-muted);font-size:0.82rem;">${p.reviews} reviews</span></div>
        <p>${p.desc}</p>
        <div class="modal-price">₹${p.price.toLocaleString('en-IN')} ${p.original ? `<span class="old-price">₹${p.original.toLocaleString('en-IN')}</span>` : ''}</div>
        ${discount > 0 ? `<p style="color:#1abc9c;font-size:0.85rem;margin-bottom:12px;">🏷️ You save ₹${(p.original - p.price).toLocaleString('en-IN')} (${discount}% off)</p>` : ''}
        <div class="quantity-selector">
          <span style="font-size:0.85rem;color:var(--text-muted)">Qty:</span>
          <button onclick="this.nextElementSibling.textContent = Math.max(1,parseInt(this.nextElementSibling.textContent)-1)">−</button>
          <span id="modal-qty">1</span>
          <button onclick="this.previousElementSibling.textContent = parseInt(this.previousElementSibling.textContent)+1">+</button>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button class="btn-primary" onclick="addToCart(${p.id});closeModal()">Add to Cart</button>
          <button class="btn-outline" onclick="wishlist(event,${p.id})" id="modal-wish">🤍 Wishlist</button>
        </div>
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);display:flex;gap:16px;flex-wrap:wrap;">
          <span style="font-size:0.78rem;color:var(--text-muted)">🚚 Free shipping above ₹999</span>
          <span style="font-size:0.78rem;color:var(--text-muted)">↩️ Easy 30-day returns</span>
          <span style="font-size:0.78rem;color:var(--text-muted)">✅ Genuine & Certified</span>
        </div>
      </div>
    </div>
  `;
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
});

// ---- TESTIMONIALS ----
function renderTestimonials() {
    const container = document.getElementById('testimonials-slider');
    container.innerHTML = testimonials.map(t => `
    <div class="testimonial-card reveal">
      <div class="testi-stars">${'★'.repeat(t.stars)}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-avatar" style="background:${t.color}">${t.avatar}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-location">📍 ${t.location}</div>
          <span class="testi-product">${t.product}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('nl-email').value;
    showToast(`💕 Thank you! Welcome to the Diva Circle!`);
    document.getElementById('nl-email').value = '';
}

// ---- CONTACT ----
function submitContact(e) {
    e.preventDefault();
    showToast('💌 Message sent! We\'ll get back to you within 24 hours.');
    e.target.reset();
}

// ---- TOAST ----
let toastTimer;
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- SCROLL REVEAL ----
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal:not(.visible)');
    const windowH = window.innerHeight;
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < windowH - 80) el.classList.add('visible');
    });
}

// ---- ADD REVEAL CLASS to sections ----
function addRevealClasses() {
    document.querySelectorAll('.category-card, .about-content > *, .contact-form, .contact-info > *').forEach(el => {
        el.classList.add('reveal');
    });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderTestimonials();
    addRevealClasses();
    saveCart();
    renderCart();
    revealOnScroll();
});
