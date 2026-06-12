// ── MENU DATA ──
const menuItems = [
  {
    id: 1,
    name: "Blueberry Mint",
    desc: "Refreshing mint drink with blueberry flavor.",
    price: 350,
    cat: "drinks",
    image: "images/drink.jpg",
    badge: "New"
  },
  {
    id: 2,
    name: "Monster Burger",
    desc: "Loaded burger packed with bold, smoky flavor.",
    price: 799,
    cat: "burgers",
    image: "images/monster-burger.jpg",
    badge: "Bestseller"
  },
  {
    id: 3,
    name: "Special Waffle",
    desc: "Fresh waffle topped with premium ingredients.",
    price: 499,
    cat: "waffles",
    image: "images/special-waffle.jpg",
    badge: ""
  },
  {
    id: 4,
    name: "Doodh Patti Chai",
    desc: "Rich Pakistani tea made fresh every time.",
    price: 220,
    cat: "tea",
    image: "images/doodh-patti-chai.jpg",
    badge: "Favorite"
  },
  {
    id: 5,
    name: "TTC Special Paratha",
    desc: "House-special signature paratha, crisp and golden.",
    price: 450,
    cat: "parathas",
    image: "images/ttc-special-paratha.jpg",
    badge: "Signature"
  },
  {
    id: 6,
    name: "Regular Fries with Mayo",
    desc: "Crispy golden fries served with creamy mayo.",
    price: 299,
    cat: "sides",
    image: "images/regular-fries.jpg",
    badge: ""
  },
  {
    id: 7,
    name: "Karahi Paratha",
    desc: "Spiced karahi filling wrapped in a soft paratha.",
    price: 550,
    cat: "parathas",
    image: "images/karahi-paratha.jpg",
    badge: ""
  },
  {
    id: 8,
    name: "Kashmiri Chai",
    desc: "Signature pink tea with a rich, nutty taste.",
    price: 280,
    cat: "tea",
    image: "images/kashmiri-chai.jpg",
    badge: "Special"
  },
  {
    id: 9,
    name: "Zinger Burger",
    desc: "Crispy chicken fillet with our secret sauce.",
    price: 650,
    cat: "burgers",
    image: "images/zinger-burger.jpg",
    badge: ""
  },
  {
    id: 10,
    name: "Chocolate Waffle",
    desc: "Waffle drizzled with dark Belgian chocolate.",
    price: 549,
    cat: "waffles",
    image: "images/chocolate-waffle.jpg",
    badge: ""
  },
  {
    id: 11,
    name: "Mango Shake",
    desc: "Fresh mango blended into a thick creamy shake.",
    price: 350,
    cat: "drinks",
    image: "images/mango-shake.jpg",
    badge: ""
  },
  {
    id: 12,
    name: "Loaded Fries",
    desc: "Fries topped with cheese sauce, jalapeños & chilli.",
    price: 399,
    cat: "sides",
    image: "images/loaded-fries.jpg",
    badge: ""
  }
];

let cart = [];
let activeFilter = "all";

// ── RENDER MENU ──
function renderMenu(items) {
  const grid = document.getElementById('menu-grid');
  if (!items.length) { grid.innerHTML = '<p style="color:var(--gray-400);grid-column:1/-1;padding:2rem 0">No items found.</p>'; return }
  grid.innerHTML = items.map(item => `
    <div class="menu-card fade-up" data-id="${item.id}">
     <div class="menu-card-img">
  ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
  <img src="${item.image}" alt="${item.name}">
</div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <div class="price"><sup>Rs </sup>${item.price.toLocaleString()}</div>
          <div class="qty-add">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-num" id="qty-${item.id}">1</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
            <button class="add-cart-btn" onclick="addToCart(${item.id})">Add</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  observeFadeUps();
}

function filterMenu() {
  const q = document.getElementById('menu-search').value.toLowerCase();
  const filtered = menuItems.filter(i => {
    const matchCat = activeFilter === 'all' || i.cat === activeFilter;
    const matchQ = !q || i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  renderMenu(filtered);
}

document.getElementById('filter-btns').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.cat;
  filterMenu();
});

// ── QTY ──
const qtys = {};
function changeQty(id, delta) {
  qtys[id] = Math.max(1, (qtys[id] || 1) + delta);
  const el = document.getElementById('qty-' + id);
  if (el) el.textContent = qtys[id];
}

// ── CART ──
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const qty = qtys[id] || 1;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ ...item, qty });
  updateCartUI();
  showToast(`✓ ${item.name} added to cart`);
  // Reset qty display
  qtys[id] = 1;
  const el = document.getElementById('qty-' + id);
  if (el) el.textContent = 1;
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function updateCartQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cart-count').textContent = count;
  const body = document.getElementById('cart-body');
  const footer = document.getElementById('cart-footer');
  if (!cart.length) {
    body.innerHTML = '<div class="cart-empty"><span class="image">🛍️</span>Your cart is empty.<br><small>Add items from the menu!</small></div>';
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  body.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-image">
  <img src="${c.image}" alt="${c.name}">
</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">Rs ${(c.price * c.qty).toLocaleString()}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="updateCartQty(${c.id},-1)">−</button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" onclick="updateCartQty(${c.id},1)">+</button>
        <button class="cart-remove" onclick="removeFromCart(${c.id})">✕</button>
      </div>
    </div>
  `).join('');
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + 100 + tax;
  document.getElementById('cart-subtotal').textContent = `Rs ${subtotal.toLocaleString()}`;
  document.getElementById('cart-tax').textContent = `Rs ${tax.toLocaleString()}`;
  document.getElementById('cart-total').textContent = `Rs ${total.toLocaleString()}`;
}

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

// ── CHECKOUT ──
function openCheckout() {
  if (!cart.length) { showToast('⚠ Your cart is empty!'); return }
  closeCart();
  renderCheckoutForm();
  document.getElementById('checkout-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function renderCheckoutForm() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + 100 + tax;
  document.getElementById('checkout-body').innerHTML = `
    <div class="checkout-summary">
      <div class="checkout-summary-title">Order Summary (${cart.reduce((s, c) => s + c.qty, 0)} items)</div>
      ${cart.map(c => `<div style="display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:.3rem"><span>${c.name} × ${c.qty}</span><span>Rs ${(c.price * c.qty).toLocaleString()}</span></div>`).join('')}
      <div style="display:flex;justify-content:space-between;font-size:.85rem;margin-top:.5rem;color:var(--gray-600)"><span>Delivery</span><span>Rs 100</span></div>
      <div style="display:flex;justify-content:space-between;font-size:.85rem;color:var(--gray-600)"><span>Tax (5%)</span><span>Rs ${tax.toLocaleString()}</span></div>
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1rem;margin-top:.6rem;padding-top:.6rem;border-top:2px solid var(--gray-200)"><span>Total</span><span style="color:var(--amber)">Rs ${total.toLocaleString()}</span></div>
    </div>
    <div class="form-section-title">Customer Information</div>
    <div class="form-row">
      <div class="form-group" id="fg-name">
        <label>Full Name *</label>
        <input type="text" id="f-name" placeholder="Muhammad Ali"/>
        <div class="error-msg">Please enter at least 3 characters.</div>
      </div>
      <div class="form-group" id="fg-phone">
        <label>Phone Number *</label>
        <input type="tel" id="f-phone" placeholder="03301234567"/>
        <div class="error-msg">Enter a valid Pakistan number (03XXXXXXXXX).</div>
      </div>
    </div>
    <div class="form-group">
      <label>Email (optional)</label>
      <input type="email" id="f-email" placeholder="you@example.com"/>
    </div>
    <div class="form-section-title">Order Type</div>
    <div class="radio-group" id="order-type-group">
      <label class="radio-option"><input type="radio" name="order-type" value="delivery" checked/><label>🚗 Delivery</label></label>
      <label class="radio-option"><input type="radio" name="order-type" value="pickup"/><label>🏪 Pickup</label></label>
    </div>
    <div id="address-section">
      <div class="form-section-title">Delivery Address</div>
      <div class="form-group" id="fg-address">
        <label>Street Address *</label>
        <input type="text" id="f-address" placeholder="House No. / Street Name"/>
        <div class="error-msg">Please enter your street address.</div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Area *</label><input type="text" id="f-area" placeholder="North Nazimabad"/></div>
        <div class="form-group"><label>City *</label><input type="text" id="f-city" placeholder="Karachi" value="Karachi"/></div>
      </div>
    </div>
    <div class="form-section-title">Payment Method</div>
    <div class="radio-group" id="payment-group">
      <label class="radio-option"><input type="radio" name="payment" value="cod" checked/><label>💵 Cash on Delivery</label></label>
      <label class="radio-option"><input type="radio" name="payment" value="card"/><label>💳 Card Payment</label></label>
      <label class="radio-option"><input type="radio" name="payment" value="bank"/><label>🏦 Bank Transfer</label></label>
    </div>
    <div class="form-section-title">Order Notes</div>
    <div class="form-group">
      <textarea id="f-notes" placeholder="Any special requests or instructions..."></textarea>
    </div>
    <button class="btn btn-primary btn-full" style="margin-top:.5rem" onclick="placeOrder()">✓ Place Order</button>
  `;
  // Toggle address section
  document.querySelectorAll('input[name="order-type"]').forEach(r => {
    r.addEventListener('change', () => {
      document.getElementById('address-section').style.display = r.value === 'delivery' ? 'block' : 'none';
    });
  });
}

function placeOrder() {
  let valid = true;
  const name = document.getElementById('f-name').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  const isDelivery = document.querySelector('input[name="order-type"]:checked').value === 'delivery';
  const address = isDelivery ? document.getElementById('f-address').value.trim() : 'PICKUP';

  // Validate name
  if (name.length < 3) {
    document.getElementById('fg-name').classList.add('has-error'); valid = false;
  } else document.getElementById('fg-name').classList.remove('has-error');

  // Validate phone
  const phoneRegex = /^03[0-9]{9}$/;
  if (!phoneRegex.test(phone)) {
    document.getElementById('fg-phone').classList.add('has-error'); valid = false;
  } else document.getElementById('fg-phone').classList.remove('has-error');

  // Validate address
  if (isDelivery) {
    const fg = document.getElementById('fg-address');
    if (!address) { fg.classList.add('has-error'); valid = false; }
    else fg.classList.remove('has-error');
  }

  if (!valid) { showToast('⚠ Please fix the errors above.'); return }

  document.getElementById('checkout-body').innerHTML = `
    <div class="success-screen">
      <span class="check">🎉</span>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you, <strong>${name}</strong>! Your order has been received.<br>We'll call you at <strong>${phone}</strong> to confirm.</p>
      <p style="margin-top:1rem;font-size:.85rem">Estimated ${isDelivery ? 'delivery' : 'pickup'}: <strong>30–45 minutes</strong></p>
      <button class="btn btn-primary btn-lg" style="margin-top:2rem;width:100%;justify-content:center" onclick="closeCheckout();resetCart()">Back to Menu</button>
    </div>
  `;
}

function resetCart() { cart = []; updateCartUI(); }

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── SCROLL ANIMATIONS ──
function observeFadeUps() {
  const els = document.querySelectorAll('.fade-up:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } });
  }, { threshold: .12 });
  els.forEach(el => obs.observe(el));
}

// ── ANIMATED COUNTERS ──
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    let curr = 0; const step = Math.ceil(target / 50);
    const t = setInterval(() => { curr = Math.min(curr + step, target); el.textContent = curr + '+'; if (curr >= target) clearInterval(t); }, 30);
  });
}
new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); } });
}, { threshold: .3 }).observe(document.getElementById('about'));

// ── STICKY ORDER BTN ──
window.addEventListener('scroll', () => {
  const st = document.getElementById('sticky-order');
  if (window.scrollY > 400) st.classList.add('visible');
  else st.classList.remove('visible');
});

// ── MOBILE MENU ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('open');
});
function closeMobileMenu() { document.getElementById('mobile-menu').classList.remove('open') }

// ── INIT ──
renderMenu(menuItems);
observeFadeUps();
updateCartUI();

