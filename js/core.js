// ====================================================
// FARMOFRESH — CORE JS
// Cursor, Particles, Scroll Animations, Nav, Toast
// ====================================================

//  Custom Cursor 
function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
  });

  // Smooth ring follow
  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state
  const interactables = 'a, button, .product-card, .category-card, .btn, input, textarea, select, label';
  document.querySelectorAll(interactables).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  // Hide on leave
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '';
  });
}

//  Leaf Particle System 
function initParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  const LEAF_EMOJIS = ['', '', '', '', ''];
  const MAX_PARTICLES = 18;

  function createLeaf() {
    const leaf = document.createElement('div');
    leaf.style.cssText = `
      position: absolute;
      font-size: ${10 + Math.random() * 20}px;
      left: ${Math.random() * 100}%;
      bottom: -30px;
      pointer-events: none;
      z-index: 1;
      --drift-x: ${(Math.random() - 0.5) * 200}px;
      --drift-y: ${-(200 + Math.random() * 400)}px;
      --drift-r: ${180 + Math.random() * 360}deg;
      opacity: 0;
      animation: leafDrift ${6 + Math.random() * 8}s linear forwards;
    `;
    leaf.textContent = LEAF_EMOJIS[Math.floor(Math.random() * LEAF_EMOJIS.length)];
    canvas.appendChild(leaf);
    setTimeout(() => leaf.remove(), 14000);
  }

  // Create initial batch
  for (let i = 0; i < 6; i++) {
    setTimeout(() => createLeaf(), i * 600);
  }

  // Continuously spawn
  setInterval(() => {
    if (canvas.childElementCount < MAX_PARTICLES) createLeaf();
  }, 1200);
}

//  Cinematic Scene-Reveal Manager (Intersection Observer)
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // High-fidelity animation reveal
        entry.target.classList.add('scene-active');
        if (entry.target.classList.contains('stagger-children')) {
          entry.target.querySelectorAll('.stagger-ready').forEach((child, i) => {
            setTimeout(() => child.classList.add('scene-active'), i * 120);
          });
        }
        // Once revealed, no need to keep observing (performance)
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Select all cinematic elements
  document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
  ).forEach(el => observer.observe(el));
}

//  Counter Animation 
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 1800;
        const start = Date.now();

        function update() {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          // Easing: easeOutQuart
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.round(eased * target).toLocaleString('en-IN') + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        update();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

//  Navbar Scroll State 
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const isTransparentStart = navbar.classList.contains('transparent');

  function updateNav() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else if (isTransparentStart) {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Mobile toggle
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-overlay');
  const closeBtn = document.querySelector('.mobile-menu-close');

  function openMenu() {
    mobileMenu?.classList.add('open');
    overlay?.classList.add('show');
    toggle?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu?.classList.remove('open');
    overlay?.classList.remove('show');
    toggle?.classList.remove('open');
    document.body.style.overflow = '';
  }

  toggle?.addEventListener('click', () => {
    mobileMenu?.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay?.addEventListener('click', closeMenu);
  closeBtn?.addEventListener('click', closeMenu);
}

//  Cart Sidebar Controls 
function initCartControls() {
  document.querySelectorAll('[data-cart-open]').forEach(el => {
    el.addEventListener('click', () => Cart.openSidebar());
  });

  document.getElementById('cart-close')?.addEventListener('click', () => Cart.closeSidebar());
  document.getElementById('cart-overlay')?.addEventListener('click', () => Cart.closeSidebar());

  document.getElementById('btn-whatsapp-cart')?.addEventListener('click', () => {
    Cart.orderViaWhatsApp();
  });

  document.getElementById('btn-checkout')?.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });
}

//  Toast Notifications 
function showToast(message, type = 'success', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '' : ''}</span>
    <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Make globally accessible
window.showToast = showToast;

//  Page Loader 
function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 500);
    }, 800);
  });
}

//  Smooth scroll for anchor links 
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

//  Cinematic Depth Controller (Parallax)
function initVideoParallax() {
  const video = document.querySelector('.hero-video');
  const overlay = document.querySelector('.hero-overlay');
  if (!video) return;

  function handleScroll() {
    const scrolled = window.scrollY;
    // Parallax video for depth
    video.style.transform = `translate3d(0, ${scrolled * 0.35}px, 0) scale(${1 + scrolled * 0.0002})`;
    
    // Subtle focus shift
    if (overlay) {
      overlay.style.opacity = `${Math.min(0.4 + scrolled * 0.001, 0.7)}`;
    }
    
    requestAnimationFrame(() => {}); // Performance anchor
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
}

//  Add to Cart Buttons 
function initAddToCartButtons() {
  document.querySelectorAll('[data-product-id]').forEach(btn => {
    btn.addEventListener('click', function () {
      const id = this.dataset.productId;
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;

      Cart.addItem(product);

      // Visual feedback
      const originalText = this.innerHTML;
      this.innerHTML = ' Added!';
      this.disabled = true;
      setTimeout(() => {
        this.innerHTML = originalText;
        this.disabled = false;
      }, 1500);
    });
  });
}

//  Product Tabs (homepage) 
function initProductTabs() {
  const tabs = document.querySelectorAll('.product-tab');
  const grid = document.querySelector('.products-grid');
  if (!tabs.length || !grid) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      const filtered = filter === 'all'
        ? PRODUCTS.filter(p => p.featured)
        : PRODUCTS.filter(p => p.category === filter);

      // Fade out
      grid.style.opacity = '0';
      grid.style.transform = 'translateY(20px)';
      grid.style.transition = 'all 0.3s ease';

      setTimeout(() => {
        grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
        initAddToCartButtons(); // re-bind
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
      }, 250);
    });
  });
}

//  Render Product Card 
function renderProductCard(product) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return `
    <article class="product-card reveal">
      <div class="product-card-img">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card-badges">
          ${product.badge ? `<span class="badge badge-${product.badgeType || 'green'}">${product.badge}</span>` : ''}
          ${discount ? `<span class="badge badge-orange">-${discount}%</span>` : ''}
        </div>
        <div class="product-card-actions">
          <button class="product-action-btn" title="Quick View" onclick="quickView('${product.id}')"></button>
          <button class="product-action-btn" title="Wishlist"></button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-cat">${product.categoryLabel}</div>
        <h3 class="product-card-name">${product.name}</h3>
        <p class="product-card-desc">${product.description}</p>
        <div class="product-card-freshness">
          <span></span> ${product.freshness}
        </div>
        <div class="product-card-footer">
          <div class="product-price">
            <span class="price-current">₹${product.price}</span>
            ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice}</span>` : ''}
            <span class="price-unit">${product.unit}</span>
          </div>
          <button class="btn-add-cart" data-product-id="${product.id}">
             Add
          </button>
        </div>
      </div>
    </article>`;
}

//  Quick View Modal 
function quickView(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const existing = document.getElementById('quick-view-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'quick-view-modal';
  modal.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:1000;
    display:flex;align-items:center;justify-content:center;padding:1rem;
    backdrop-filter:blur(8px);animation:fadeIn 0.3s ease;
  `;
  modal.innerHTML = `
    <div style="background:white;border-radius:20px;max-width:640px;width:100%;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,0.3);animation:scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1)">
      <div style="position:relative">
        <img src="${product.image}" alt="${product.name}" style="width:100%;height:260px;object-fit:cover">
        <button onclick="document.getElementById('quick-view-modal').remove()" style="position:absolute;top:1rem;right:1rem;width:36px;height:36px;border-radius:50%;background:white;border:none;font-size:1.1rem;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.15);cursor:none"></button>
        <span style="position:absolute;top:1rem;left:1rem;background:#2E7D32;color:white;padding:0.3rem 0.8rem;border-radius:999px;font-size:0.78rem;font-weight:600">${product.badge || product.categoryLabel}</span>
      </div>
      <div style="padding:1.5rem">
        <p style="font-size:0.72rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#8BC34A;margin-bottom:0.5rem">${product.categoryLabel}</p>
        <h2 style="font-family:'Playfair Display',serif;font-size:1.6rem;font-weight:700;color:#1B5E20;margin-bottom:0.75rem">${product.name}</h2>
        <p style="color:#6a8a6a;font-size:0.9rem;line-height:1.65;margin-bottom:1rem">${product.description}</p>
        <p style="color:#2E7D32;font-size:0.82rem;margin-bottom:1rem"> ${product.freshness}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem">
          <div>
            <span style="font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:700;color:#1B5E20">₹${product.price}</span>
            ${product.originalPrice ? `<span style="margin-left:0.5rem;color:#aaa;text-decoration:line-through;font-size:1rem">₹${product.originalPrice}</span>` : ''}
            <span style="color:#888;font-size:0.8rem;display:block">${product.unit}</span>
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap">
            <button onclick="Cart.orderViaWhatsApp(${JSON.stringify(product).replace(/"/g, '&quot;')})" style="display:inline-flex;align-items:center;gap:6px;padding:0.7rem 1.3rem;background:linear-gradient(135deg,#25D366,#128C7E);color:white;border:none;border-radius:999px;font-weight:600;font-size:0.85rem;cursor:none"> WhatsApp</button>
            <button onclick="Cart.addItem(${JSON.stringify(product).replace(/"/g, '&quot;')});document.getElementById('quick-view-modal').remove()" style="display:inline-flex;align-items:center;gap:6px;padding:0.7rem 1.3rem;background:linear-gradient(135deg,#2E7D32,#4CAF50);color:white;border:none;border-radius:999px;font-weight:600;font-size:0.85rem;cursor:none"> Add to Cart</button>
          </div>
        </div>
      </div>
    </div>`;

  modal.addEventListener('click', e => {
    if (e.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
}
window.quickView = quickView;

//  Announce bar ticker 
function initAnnouncementBar() {
  // Auto-scrolling ticker is handled by CSS backgroundShift animation
}

//  Initialize Everything 
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  // initCursor();   // disabled – using native cursor
  // initParticles(); // disabled – no leaf particles
  initNavbar();
  initScrollAnimations();
  initCounters();
  initSmoothScroll();
  initVideoParallax();
  initCartControls();
  initProductTabs();
  initAddToCartButtons();
  initAnnouncementBar();

  // Initialize cart
  if (typeof Cart !== 'undefined') Cart.init();

  // Page entry animation
  document.body.classList.add('page-enter');
});
