// ====================================================
// FARMOFRESH — CART ENGINE
// localStorage-based cart with real-time UI updates
// ====================================================

const Cart = (() => {
  let items = [];
  const STORAGE_KEY = 'farmofresh_cart';
  const WHATSAPP_NUM = '919999999999'; // Replace with actual number

  //  Init 
  function init() {
    load();
    renderBadge();
    renderSidebar();
  }

  //  Load from localStorage 
  function load() {
    try {
      items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch { items = []; }
  }

  //  Save to localStorage 
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  //  Add Item 
  function addItem(product, qty = 1) {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ ...product, qty });
    }
    save();
    renderBadge(true);
    renderSidebar();
    showToast(` ${product.name} added to cart!`);
    openSidebar();
  }

  //  Remove Item 
  function removeItem(id) {
    items = items.filter(i => i.id !== id);
    save();
    renderBadge();
    renderSidebar();
  }

  //  Update Quantity 
  function updateQty(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeItem(id); return; }
    save();
    renderSidebar();
    renderBadge();
  }

  //  Get Total 
  function getTotal() {
    return items.reduce((sum, i) => sum + (i.price * i.qty), 0);
  }

  //  Get Count 
  function getCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  //  Clear Cart 
  function clear() {
    items = [];
    save();
    renderBadge();
    renderSidebar();
  }

  //  Render Badge 
  function renderBadge(bump = false) {
    document.querySelectorAll('.cart-badge').forEach(el => {
      const count = getCount();
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
      if (bump) {
        el.classList.remove('bump');
        void el.offsetWidth; // reflow
        el.classList.add('bump');
      }
    });
  }

  //  Render Sidebar 
  function renderSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    if (!sidebar) return;

    const itemsContainer = sidebar.querySelector('.cart-items');
    const totalEl = sidebar.querySelector('.cart-total-amount');

    if (!itemsContainer) return;

    if (items.length === 0) {
      itemsContainer.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:#8a9a8a">
          <div style="font-size:3rem;margin-bottom:1rem"></div>
          <p style="font-weight:600;margin-bottom:0.5rem">Your cart is empty</p>
          <p style="font-size:0.85rem">Add fresh produce to get started!</p>
        </div>`;
    } else {
      itemsContainer.innerHTML = items.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-img">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
          </div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">₹${item.price} ${item.unit}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="Cart.updateQty('${item.id}', -1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="Cart.updateQty('${item.id}', 1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="Cart.removeItem('${item.id}')" title="Remove"></button>
        </div>`).join('');
    }

    if (totalEl) totalEl.textContent = `₹${getTotal().toLocaleString('en-IN')}`;
  }

  //  Open / Close Sidebar 
  function openSidebar() {
    document.getElementById('cart-sidebar')?.classList.add('open');
    document.getElementById('cart-overlay')?.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    document.getElementById('cart-sidebar')?.classList.remove('open');
    document.getElementById('cart-overlay')?.classList.remove('show');
    document.body.style.overflow = '';
  }

  //  WhatsApp Order 
  function orderViaWhatsApp(productOverride = null) {
    let message = ' *FarmOFresh Order*\n\n';
    if (productOverride) {
      message += `*${productOverride.name}*\n`;
      message += `Price: ₹${productOverride.price} ${productOverride.unit}\n\n`;
    } else {
      if (items.length === 0) { alert('Cart is empty'); return; }
      message += ' *Cart Summary:*\n';
      items.forEach(item => {
        message += `• ${item.name} × ${item.qty} — ₹${item.price * item.qty}\n`;
      });
      message += `\n *Total: ₹${getTotal().toLocaleString('en-IN')}*\n`;
    }
    message += '\nName:\nPhone:\nAddress:\nDelivery Slot:';
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encoded}`, '_blank');
  }

  //  Get Items (for checkout) 
  function getItems() { return [...items]; }

  return {
    init, addItem, removeItem, updateQty,
    getTotal, getCount, getItems, clear,
    openSidebar, closeSidebar, orderViaWhatsApp
  };
})();
