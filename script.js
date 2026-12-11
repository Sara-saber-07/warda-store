(function () {
  'use strict';

  /* =========================================
     1. PRODUCT CATALOG DATA (6 EXACT ITEMS)
     ========================================= */
  const PRODUCTS = [
    {
      id: 'rose-cleanser',
      name: 'Rose Water Gentle Cleanser',
      skinTypes: ['Sensitive', 'Dry'],
      skinLabel: 'Sensitive, Dry',
      price: 220,
      originalPrice: null,
      rating: 4.9,
      volume: '150 ml',
      shortDesc: 'Gentle sulfate-free daily cleanser infused with natural rose water.',
      image: 'images/rose-cleanser.jpg',
      ingredients: 'Damask Rose Distillate, Plant-Derived Coco-Glucoside, Panthenol (Pro-Vitamin B5), Vegetable Glycerin, Chamomile Flower Extract.',
      howToUse: 'Massage 1–2 pumps onto damp face and neck for 30 seconds morning and night, then rinse with lukewarm water and pat dry.'
    },
    {
      id: 'greentea-cleanser',
      name: 'Green Tea Purifying Cleanser',
      skinTypes: ['Oily', 'Combination'],
      skinLabel: 'Oily, Combination',
      price: 230,
      originalPrice: null,
      rating: 4.8,
      volume: '150 ml',
      shortDesc: 'Oil-control gel cleanser with antioxidant green tea extract.',
      image: 'images/greentea-cleanser.jpg',
      ingredients: 'Camellia Sinensis (Green Tea) Leaf Extract, Niacinamide 2%, Zinc PCA, Gentle Amino Acid Surfactants, Cucumber Water.',
      howToUse: 'Lather a small amount between wet palms, massage gently across the T-zone and cheeks for 45 seconds, and rinse thoroughly.'
    },
    {
      id: 'vitc-serum',
      name: 'Vitamin C Glow Serum',
      skinTypes: ['All', 'Oily', 'Dry', 'Sensitive', 'Combination'],
      skinLabel: 'All Skin Types',
      price: 350,
      originalPrice: null,
      rating: 5.0,
      volume: '30 ml',
      shortDesc: 'Brightening daily serum for even skin tone and natural radiance.',
      image: 'images/vitc-serum.jpg',
      ingredients: '10% Stabilized Vitamin C (Sodium Ascorbyl Phosphate), Ferulic Acid, Vitamin E, Licorice Root Extract, Low-Molecular Hyaluronic Acid.',
      howToUse: 'Apply 3–4 drops onto clean, slightly damp skin each morning before moisturizer and sunscreen.'
    },
    {
      id: 'hyaluronic-moisturizer',
      name: 'Hyaluronic & Aloe Moisturizer',
      skinTypes: ['Dry', 'Combination'],
      skinLabel: 'Dry, Combination',
      price: 260,
      originalPrice: null,
      rating: 4.9,
      volume: '50 ml',
      shortDesc: 'Lightweight 24-hour hydration with hyaluronic acid and soothing aloe.',
      image: 'images/hyaluronic-moisturizer.jpg',
      ingredients: 'Multi-Weight Hyaluronic Acid, Organic Egyptian Aloe Vera Gel, Squalane, Ceramide NP, Jojoba Seed Oil.',
      howToUse: 'Smooth a pearl-sized amount evenly over face and neck morning and evening after cleansing or serum.'
    },
    {
      id: 'matte-sunscreen',
      name: 'Invisible Matte Sunscreen SPF 50',
      skinTypes: ['All', 'Oily', 'Dry', 'Sensitive', 'Combination'],
      skinLabel: 'All Skin Types',
      price: 310,
      originalPrice: null,
      rating: 4.8,
      volume: '50 ml',
      shortDesc: 'Broad-spectrum UV protection with zero white cast and matte finish.',
      image: 'images/matte-sunscreen.jpg',
      ingredients: 'Broad-Spectrum UVA/UVB Photostable Filters, Rice Starch (Matte Control), Niacinamide, Vitamin E, Centella Asiatica Extract.',
      howToUse: 'Apply two finger-lengths generously to face and neck 15 minutes before sun exposure. Reapply every 2–3 hours outdoors.'
    },
    {
      id: 'daily-routine-box',
      name: 'WARDA Daily Routine Box (Bundle - 15% OFF)',
      skinTypes: ['All', 'Oily', 'Dry', 'Sensitive', 'Combination'],
      skinLabel: 'All Skin Types',
      price: 690,
      originalPrice: 810,
      rating: 5.0,
      volume: '3 Full-Size Essentials',
      badge: '15% OFF',
      shortDesc: 'Complete 3-step routine (Cleanser + Moisturizer + Sunscreen) in a gift box.',
      image: 'images/daily-routine-box.jpg',
      ingredients: 'Includes your matched WARDA Daily Cleanser (150 ml), Hyaluronic & Aloe Moisturizer (50 ml), and Invisible Matte Sunscreen SPF 50 (50 ml) in a keepsake linen box.',
      howToUse: 'Step 1: Cleanse AM & PM. Step 2: Hydrate with Hyaluronic & Aloe Moisturizer. Step 3: Shield every morning with Invisible Matte Sunscreen SPF 50.'
    }
  ];

  /* =========================================
     2. APPLICATION STATE
     ========================================= */
  let state = {
    activeFilter: 'All',
    searchQuery: '',
    cart: [],
    promoApplied: false,
    quiz: {
      skinType: 'Oily',
      concern: 'Glow',
      preference: 'Single Product'
    },
    selectedReviewStars: 5,
    reviews: [
      {
        name: 'Nourhan M.',
        city: 'Cairo',
        product: 'Vitamin C Glow Serum',
        rating: 5,
        text: 'Within two weeks my post-acne marks looked noticeably softer and my skin had a healthy morning glow without feeling sticky in Cairo humidity.'
      },
      {
        name: 'Salma A.',
        city: 'Alexandria',
        product: 'Invisible Matte Sunscreen SPF 50',
        rating: 5,
        text: 'Finally a sunscreen with zero white cast and zero greasy shine! It sits beautifully under makeup and feels weightless all day.'
      },
      {
        name: 'Mariam K.',
        city: 'Giza',
        product: 'WARDA Daily Routine Box (Bundle - 15% OFF)',
        rating: 5,
        text: 'The packaging feels like an international luxury brand at honest Egyptian prices. My sensitive skin calmed down from the very first week.'
      }
    ],
    baseReviewCount: 125
  };

  try {
    const savedCart = localStorage.getItem('warda_cart_v1');
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      if (Array.isArray(parsed)) state.cart = parsed;
    }
  } catch (e) {
    // Ignore storage restrictions
  }

  function saveCart() {
    try {
      localStorage.setItem('warda_cart_v1', JSON.stringify(state.cart));
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  /* =========================================
     3. HELPERS
     ========================================= */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatEGP(amount) {
    return `${Number(amount).toLocaleString('en-EG')} EGP`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function attachImageFallback(imgEl, label) {
    if (!imgEl) return;
    imgEl.addEventListener('error', () => {
      const parent = imgEl.parentElement;
      if (!parent) return;
      imgEl.style.display = 'none';
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.innerHTML = `
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">
          <path d="M12 3C9.5 6 8 8.5 8 11.5C8 14 9.8 16 12 16C14.2 16 16 14 16 11.5C16 8.5 14.5 6 12 3Z"/>
          <path d="M12 16V21"/>
        </svg>
        <span>${escapeHtml(label || 'WARDA')}</span>
      `;
      parent.appendChild(fallback);
    });
  }

  /* =========================================
     4. RENDER PRODUCT CATALOG
     ========================================= */
  function renderProducts() {
    const grid = $('#productGrid');
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((p) => {
      const matchesSkin = state.activeFilter === 'All' || p.skinTypes.includes(state.activeFilter);
      const matchesQuery = !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.skinLabel.toLowerCase().includes(q);
      return matchesSkin && matchesQuery;
    });

    $('#resultsCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching formulas found</h3>
          <p>Try clearing your search or selecting "All" skin types to explore the full WARDA collection.</p>
          <button type="button" class="btn btn--outline btn--sm" id="resetFiltersBtn">Reset Filters</button>
        </div>
      `;
      $('#resetFiltersBtn').addEventListener('click', () => {
        state.activeFilter = 'All';
        state.searchQuery = '';
        $('#catalogSearchInput').value = '';
        $('#headerSearchInput').value = '';
        $('#mobileSearchInput').value = '';
        $$('#skinFilterBar .filter-pill').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.filter === 'All');
        });
        renderProducts();
      });
      return;
    }

    grid.innerHTML = filtered.map((p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" data-fallback-label="${escapeHtml(p.name)}" />
          <div class="product-badges">
            <span class="skin-badge">${escapeHtml(p.skinLabel)}</span>
            ${p.badge ? `<span class="promo-badge">${escapeHtml(p.badge)}</span>` : ''}
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(p.volume)}</span>
            <span class="rating-pill"><span class="star">&#9733;</span> ${p.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="product-price-row">
            <span class="price-current">${formatEGP(p.price)}</span>
            ${p.originalPrice ? `<span class="price-original">${formatEGP(p.originalPrice)}</span>` : ''}
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn--outline btn--sm" data-view-id="${p.id}">View Details</button>
            <button type="button" class="btn btn--primary btn--sm" data-add-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    `).join('');

    $$('#productGrid img').forEach((img) => attachImageFallback(img, img.dataset.fallbackLabel));
  }

  // Delegated clicks for product grid
  $('#productGrid').addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-view-id]');
    if (viewBtn) {
      openProductModal(viewBtn.dataset.viewId);
      return;
    }
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(addBtn.dataset.addId, 1);
    }
  });

  /* =========================================
     5. FILTERING & SEARCH SYNC
     ========================================= */
  $('#skinFilterBar').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    $$('#skinFilterBar .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
    renderProducts();
  });

  function handleSearchInput(val, scrollToShop) {
    state.searchQuery = val;
    if ($('#headerSearchInput').value !== val) $('#headerSearchInput').value = val;
    if ($('#catalogSearchInput').value !== val) $('#catalogSearchInput').value = val;
    if ($('#mobileSearchInput').value !== val) $('#mobileSearchInput').value = val;
    renderProducts();
    if (scrollToShop && val.trim().length === 1) {
      $('#shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  $('#catalogSearchInput').addEventListener('input', (e) => handleSearchInput(e.target.value, false));
  $('#headerSearchInput').addEventListener('input', (e) => handleSearchInput(e.target.value, true));
  $('#mobileSearchInput').addEventListener('input', (e) => handleSearchInput(e.target.value, true));

  /* =========================================
     6. PRODUCT DETAILS MODAL
     ========================================= */
  function openProductModal(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;

    $('#productModalContent').innerHTML = `
      <div class="product-modal-media">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" id="pmImg" />
      </div>
      <div class="product-modal-info">
        <span class="skin-badge" style="display:inline-block; margin-bottom:10px; background:var(--bg-cream);">${escapeHtml(p.skinLabel)}</span>
        <h3 id="pmTitle" style="font-size:1.85rem; margin-bottom:6px;">${escapeHtml(p.name)}</h3>
        <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
          <span class="price-current" style="font-size:1.25rem;">${formatEGP(p.price)}</span>
          ${p.originalPrice ? `<span class="price-original">${formatEGP(p.originalPrice)}</span>` : ''}
          <span class="rating-pill"><span class="star">&#9733;</span> ${p.rating.toFixed(1)}</span>
        </div>
        <p style="font-size:0.94rem;">${escapeHtml(p.shortDesc)}</p>

        <div class="detail-block">
          <h4>Key Ingredients</h4>
          <p>${escapeHtml(p.ingredients)}</p>
        </div>
        <div class="detail-block">
          <h4>How to Use</h4>
          <p>${escapeHtml(p.howToUse)}</p>
        </div>
        <div style="margin-top:22px; display:flex; gap:10px;">
          <button type="button" class="btn btn--primary btn--full" id="pmAddBtn">Add to Cart &mdash; ${formatEGP(p.price)}</button>
        </div>
      </div>
    `;

    attachImageFallback($('#pmImg'), p.name);
    $('#pmAddBtn').addEventListener('click', () => {
      addToCart(p.id, 1);
      closeAllModals();
    });

    openModal('#productModal');
  }

  /* =========================================
     7. INTERACTIVE 3-STEP SKIN QUIZ
     ========================================= */
  $$('.quiz-options').forEach((groupEl) => {
    groupEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-option');
      if (!btn) return;
      const group = groupEl.dataset.quizGroup;
      state.quiz[group] = btn.dataset.value;
      groupEl.querySelectorAll('.quiz-option').forEach((o) => o.classList.toggle('selected', o === btn));
    });
  });

  $('#seeRoutineBtn').addEventListener('click', () => {
    const { skinType, concern, preference } = state.quiz;
    let recIds = [];
    let reason = '';

    if (preference === 'Full Bundle') {
      recIds.push('daily-routine-box');
      if (concern === 'Glow') {
        recIds.push('vitc-serum');
        reason = `For ${skinType.toLowerCase()} skin focused on glow, pair our 3-step Daily Routine Box (15% off) with the Vitamin C Glow Serum for visible radiance and all-day UV protection.`;
      } else if (concern === 'Oil Control') {
        recIds.push('greentea-cleanser');
        reason = `For ${skinType.toLowerCase()} skin needing oil balance, our Daily Routine Box paired with the antioxidant Green Tea Purifying Cleanser keeps shine controlled without stripping.`;
      } else {
        reason = `Our 3-step WARDA Daily Routine Box (15% off) already features the Hyaluronic & Aloe Moisturizer and Invisible Matte Sunscreen SPF 50—everything ${skinType.toLowerCase()} skin needs for 24-hour hydration.`;
      }
    } else {
      if (concern === 'Glow') {
        recIds = ['vitc-serum'];
        reason = `Our 5.0-rated Vitamin C Glow Serum suits ${skinType.toLowerCase()} skin beautifully, visibly brightening dullness and evening skin tone with a featherlight finish.`;
      } else if (concern === 'Oil Control') {
        recIds = ['greentea-cleanser'];
        reason = `Green Tea Purifying Cleanser gently lifts excess sebum and impurities while soothing ${skinType.toLowerCase()} skin with antioxidant botanicals.`;
      } else {
        if (skinType === 'Sensitive') {
          recIds = ['rose-cleanser'];
          reason = `For sensitive skin seeking calm hydration, our sulfate-free Rose Water Gentle Cleanser cleanses without tightness and protects your moisture barrier.`;
        } else {
          recIds = ['hyaluronic-moisturizer'];
          reason = `Hyaluronic & Aloe Moisturizer delivers 24-hour lightweight hydration tailored for ${skinType.toLowerCase()} skin without clogging pores.`;
        }
      }
    }

    const recProducts = recIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    const total = recProducts.reduce((sum, p) => sum + p.price, 0);

    const resultEl = $('#quizResult');
    resultEl.innerHTML = `
      <div class="quiz-result-banner">
        <span class="eyebrow" style="margin-bottom:6px;">Your Matched Ritual</span>
        <h3>${escapeHtml(skinType)} Skin &middot; ${escapeHtml(concern)}</h3>
        <p style="font-size:0.94rem; color:var(--text-dark);">${escapeHtml(reason)}</p>
      </div>
      <div class="quiz-rec-list">
        ${recProducts.map((p) => `
          <div class="quiz-rec-item">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" />
            <div>
              <h4>${escapeHtml(p.name)}</h4>
              <span>${formatEGP(p.price)}</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="quiz-rec-actions">
        <button type="button" class="btn btn--primary" id="addRecommendedBtn">Add Recommended to Cart (${formatEGP(total)})</button>
        <button type="button" class="btn btn--outline btn--sm" id="viewFirstRecBtn">Inspect Formula</button>
      </div>
    `;
    resultEl.classList.add('visible');

    $('#addRecommendedBtn').addEventListener('click', () => {
      recProducts.forEach((p) => addToCart(p.id, 1, true));
      showToast(`Added ${recProducts.length === 1 ? recProducts[0].name : 'your personalized routine'} to bag!`);
      openCart();
    });

    $('#viewFirstRecBtn').addEventListener('click', () => {
      if (recProducts[0]) openProductModal(recProducts[0].id);
    });
  });

  /* =========================================
     8. SHOPPING CART & ONE-PAGE CHECKOUT
     ========================================= */
  function addToCart(productId, qty = 1, silent = false) {
    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }
    saveCart();
    renderCart();
    const badge = $('#cartBadge');
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
    if (!silent) {
      const prod = PRODUCTS.find((p) => p.id === productId);
      showToast(`Added ${prod ? prod.name : 'item'} to your bag`);
    }
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((c) => c.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = subtotal === 0 ? 0 : (afterDiscount >= 500 ? 0 : 50);
    const total = afterDiscount + shipping;
    return { subtotal, discount, shipping, total };
  }

  function renderCart() {
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    $('#cartBadge').textContent = totalCount;

    const listEl = $('#cartItemsList');
    const totals = getCartTotals();

    if (state.cart.length === 0) {
      listEl.innerHTML = `
        <div class="cart-empty">
          <p style="font-family:var(--font-serif); font-size:1.5rem; color:var(--text-dark); margin-bottom:6px;">Your ritual bag is empty</p>
          <p style="font-size:0.88rem; margin-bottom:18px;">Explore our botanical essentials or take the 30-second skin quiz.</p>
          <button type="button" class="btn btn--outline btn--sm" id="cartShopNowBtn">Browse Collection</button>
        </div>
      `;
      $('#cartShopNowBtn').addEventListener('click', () => {
        closeCart();
        $('#shop').scrollIntoView({ behavior: 'smooth' });
      });
      $('#proceedCheckoutBtn').disabled = true;
      $('#proceedCheckoutBtn').style.opacity = '0.5';
    } else {
      listEl.innerHTML = state.cart.map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" />
            <div class="cart-item-info">
              <div class="cart-item-title">${escapeHtml(p.name)}</div>
              <div class="cart-item-price">${formatEGP(p.price * item.qty)}</div>
              <div class="cart-qty-row">
                <div class="qty-stepper">
                  <button type="button" data-qty-dec="${p.id}" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-inc="${p.id}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-btn" data-remove-id="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
      $('#proceedCheckoutBtn').disabled = false;
      $('#proceedCheckoutBtn').style.opacity = '1';
    }

    $('#cartSubtotal').textContent = formatEGP(totals.subtotal);
    if (state.promoApplied && totals.discount > 0) {
      $('#cartDiscountRow').style.display = 'flex';
      $('#cartDiscount').textContent = `-${formatEGP(totals.discount)}`;
    } else {
      $('#cartDiscountRow').style.display = 'none';
    }
    $('#cartShipping').textContent = totals.subtotal === 0 ? '—' : (totals.shipping === 0 ? 'Free' : formatEGP(totals.shipping));
    $('#cartTotal').textContent = formatEGP(totals.total);
  }

  $('#cartItemsList').addEventListener('click', (e) => {
    const inc = e.target.closest('[data-qty-inc]');
    if (inc) return updateCartQty(inc.dataset.qtyInc, 1);
    const dec = e.target.closest('[data-qty-dec]');
    if (dec) return updateCartQty(dec.dataset.qtyDec, -1);
    const rem = e.target.closest('[data-remove-id]');
    if (rem) return removeCartItem(rem.dataset.removeId);
  });

  $('#applyPromoBtn').addEventListener('click', () => {
    const code = $('#promoInput').value.trim().toUpperCase();
    const msg = $('#promoMsg');
    if (code === 'WARDA10') {
      state.promoApplied = true;
      msg.style.color = '#2E6F40';
      msg.textContent = 'WARDA10 applied — 10% off your order!';
      renderCart();
    } else {
      state.promoApplied = false;
      msg.style.color = '#B43B3B';
      msg.textContent = 'Code not recognized. Try WARDA10 for 10% off.';
      renderCart();
    }
  });

  function openCart() {
    closeAllModals(false);
    $('#cartDrawer').classList.add('open');
    $('#overlayBackdrop').classList.add('open');
  }

  function closeCart() {
    $('#cartDrawer').classList.remove('open');
    if (!$$('.modal.open').length) {
      $('#overlayBackdrop').classList.remove('open');
    }
  }

  $('#openCartBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeCart);

  // Checkout Modal
  $('#proceedCheckoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    closeCart();
    renderCheckoutForm();
    openModal('#checkoutModal');
  });

  function renderCheckoutForm() {
    const totals = getCartTotals();
    const itemCount = state.cart.reduce((s, i) => s + i.qty, 0);

    $('#checkoutBody').innerHTML = `
      <span class="eyebrow" style="margin-bottom:6px;">One-Page Checkout</span>
      <h3 id="checkoutTitle" style="font-size:1.85rem;">Complete Your Order</h3>
      <p style="font-size:0.88rem; margin-top:4px;">${itemCount} ${itemCount === 1 ? 'item' : 'items'} &middot; Total: <strong style="color:var(--text-dark);">${formatEGP(totals.total)}</strong> (${totals.shipping === 0 ? 'Free Shipping' : formatEGP(totals.shipping) + ' shipping'})</p>

      <form id="checkoutForm" novalidate>
        <div class="checkout-grid">
          <div class="form-field">
            <label for="coName">Full Name</label>
            <input type="text" id="coName" class="form-input" placeholder="e.g., Yasmine El-Sayed" required />
          </div>
          <div class="form-field">
            <label for="coPhone">Phone Number (Egypt)</label>
            <input type="tel" id="coPhone" class="form-input" placeholder="01X XXXX XXXX" required />
          </div>
          <div class="form-field form-field--full">
            <label for="coAddress">Delivery Address</label>
            <input type="text" id="coAddress" class="form-input" placeholder="Street, Building, District, City (e.g., Sheikh Zayed, Giza)" required />
          </div>

          <div class="form-field form-field--full">
            <label>Payment Method</label>
            <div class="payment-toggle" id="paymentToggle">
              <button type="button" class="payment-opt active" data-pay="Cash on Delivery">
                <strong>Cash on Delivery</strong>
                <span>Pay upon arrival in EGP</span>
              </button>
              <button type="button" class="payment-opt" data-pay="Credit Card">
                <strong>Credit / Debit Card</strong>
                <span>Visa &amp; Mastercard</span>
              </button>
            </div>
          </div>

          <div class="card-fields" id="cardFields">
            <div class="form-field form-field--full">
              <label for="coCardNum">Card Number</label>
              <input type="text" id="coCardNum" class="form-input" placeholder="4532 •••• •••• 1234" maxlength="19" />
            </div>
            <div class="form-field">
              <label for="coCardExp">Expiry</label>
              <input type="text" id="coCardExp" class="form-input" placeholder="MM / YY" maxlength="7" />
            </div>
            <div class="form-field">
              <label for="coCardCvv">CVV</label>
              <input type="password" id="coCardCvv" class="form-input" placeholder="•••" maxlength="4" />
            </div>
          </div>
        </div>

        <div class="security-badges">
          <div class="sec-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            SSL Encrypted
          </div>
          <div class="sec-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
            14-Day Return Guarantee
          </div>
          <div class="sec-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
            Safe Checkout
          </div>
        </div>

        <p id="checkoutError" style="color:#B43B3B; font-size:0.84rem; margin-bottom:12px; display:none;"></p>

        <button type="submit" class="btn btn--gold btn--full">Place Order &mdash; ${formatEGP(totals.total)}</button>
      </form>
    `;

    let selectedPay = 'Cash on Delivery';
    $('#paymentToggle').addEventListener('click', (e) => {
      const btn = e.target.closest('.payment-opt');
      if (!btn) return;
      selectedPay = btn.dataset.pay;
      $$('#paymentToggle .payment-opt').forEach((b) => b.classList.toggle('active', b === btn));
      $('#cardFields').classList.toggle('visible', selectedPay === 'Credit Card');
    });

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#coName').value.trim();
      const phone = $('#coPhone').value.trim();
      const address = $('#coAddress').value.trim();
      const errEl = $('#checkoutError');

      if (!name || !phone || !address) {
        errEl.textContent = 'Please enter your name, phone number, and delivery address.';
        errEl.style.display = 'block';
        return;
      }
      if (selectedPay === 'Credit Card' && $('#coCardNum').value.trim().length < 8) {
        errEl.textContent = 'Please enter valid card details or switch to Cash on Delivery.';
        errEl.style.display = 'block';
        return;
      }

      const orderNum = 'WRD-' + Math.floor(100000 + Math.random() * 900000);
      const finalTotal = getCartTotals().total;
      state.cart = [];
      state.promoApplied = false;
      saveCart();
      renderCart();

      $('#checkoutBody').innerHTML = `
        <div class="order-confirm-box">
          <div class="confirm-check">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"></path></svg>
          </div>
          <h3 style="font-size:2rem; margin-bottom:6px;">Thank You, ${escapeHtml(name)}!</h3>
          <p style="font-size:0.94rem;">Your WARDA order has been confirmed and is being prepared in Cairo.</p>
          <div class="order-number-pill">Order #${orderNum}</div>
          <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:24px;">
            Total: <strong style="color:var(--text-dark);">${formatEGP(finalTotal)}</strong> &middot; Payment: <strong style="color:var(--text-dark);">${escapeHtml(selectedPay)}</strong><br/>
            Delivering to: ${escapeHtml(address)} (1–3 business days)
          </p>
          <button type="button" class="btn btn--primary" id="continueShoppingBtn">Continue Shopping</button>
        </div>
      `;
      $('#continueShoppingBtn').addEventListener('click', () => closeAllModals());
    });
  }

  /* =========================================
     9. CUSTOMER REVIEWS (eWOM)
     ========================================= */
  function populateReviewProductSelect() {
    $('#revProduct').innerHTML = PRODUCTS.map((p) =>
      `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
    ).join('');
  }

  function renderReviews() {
    const totalCount = state.baseReviewCount + state.reviews.length;
    // Weighted average anchored at 4.9 across base reviews
    const sumRatings = (state.baseReviewCount * 4.9) + state.reviews.reduce((s, r) => s + r.rating, 0);
    const avg = (sumRatings / totalCount).toFixed(1);

    $('#avgRatingDisplay').textContent = avg;
    $('#reviewCountDisplay').textContent = totalCount;

    $('#reviewsGrid').innerHTML = state.reviews.map((r) => `
      <article class="review-card">
        <div class="review-top">
          <span class="rating-stars-gold" aria-label="${r.rating} out of 5 stars">${'&#9733;'.repeat(r.rating)}${'&#9734;'.repeat(5 - r.rating)}</span>
          <span class="verified-badge">&#10003; Verified Buyer</span>
        </div>
        <p class="review-quote">&ldquo;${escapeHtml(r.text)}&rdquo;</p>
        <div class="review-author">
          <div>
            <strong>${escapeHtml(r.name)}</strong>
            <span style="color:var(--text-muted);"> &middot; ${escapeHtml(r.city)}</span>
          </div>
          <span class="review-product-tag">${escapeHtml(r.product.split('(')[0].trim())}</span>
        </div>
      </article>
    `).join('');
  }

  $('#starPicker').addEventListener('click', (e) => {
    const btn = e.target.closest('.star-pick-btn');
    if (!btn) return;
    state.selectedReviewStars = Number(btn.dataset.star);
    $$('#starPicker .star-pick-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.star) <= state.selectedReviewStars);
    });
  });

  $('#reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#revName').value.trim();
    const product = $('#revProduct').value;
    const text = $('#revText').value.trim();
    const err = $('#reviewFormError');

    if (!name || text.length < 6) {
      err.textContent = 'Please enter your name and a brief review (at least 6 characters).';
      err.style.display = 'block';
      return;
    }
    err.style.display = 'none';

    state.reviews.unshift({
      name,
      city: 'Egypt',
      product,
      rating: state.selectedReviewStars,
      text
    });
    renderReviews();
    $('#reviewForm').reset();
    state.selectedReviewStars = 5;
    $$('#starPicker .star-pick-btn').forEach((b) => b.classList.add('active'));
    showToast('Thank you! Your review is now live.');
  });

  /* =========================================
     10. PERMISSION MARKETING (NEWSLETTER)
     ========================================= */
  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#clubEmail').value.trim();
    const consent = $('#clubConsent').checked;
    const fb = $('#clubFeedback');

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      fb.className = 'club-feedback visible error';
      fb.textContent = 'Please enter a valid email address to unlock your 10% welcome gift.';
      return;
    }
    if (!consent) {
      fb.className = 'club-feedback visible error';
      fb.textContent = 'Please check the consent box so we have your permission to email your offer.';
      return;
    }

    fb.className = 'club-feedback visible success';
    fb.innerHTML = `
      <strong>Welcome to the WARDA Club!</strong> Use your exclusive 10% off code at checkout:
      <div>
        <span class="promo-code-pill">
          WARDA10
          <button type="button" class="btn btn--outline btn--sm" id="copyCodeBtn" style="padding:4px 12px; font-size:0.76rem;">Copy</button>
        </span>
      </div>
    `;
    $('#clubEmail').value = '';
    $('#clubConsent').checked = false;

    $('#copyCodeBtn').addEventListener('click', () => {
      copyText('WARDA10');
      $('#promoInput').value = 'WARDA10';
      showToast('Promo code WARDA10 copied!');
    });
  });

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* =========================================
     11. FAQ ACCORDION
     ========================================= */
  $('#faqList').addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.parentElement;
    const content = item.querySelector('.faq-content');
    const isOpen = item.classList.contains('open');

    $$('.faq-item').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-content').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });

  /* =========================================
     12. FLOATING SUPPORT WIDGET (MINI CHATBOT)
     ========================================= */
  const BOT_REPLIES = {
    'Track Order': 'To track your WARDA order, share your order number (e.g., WRD-123456) or check the SMS sent upon dispatch. Cairo & Giza deliveries arrive in 1–2 business days.',
    'Best for Oily Skin?': 'For oily or combination skin, we recommend our Green Tea Purifying Cleanser (230 EGP) paired with Invisible Matte Sunscreen SPF 50 (310 EGP) for shine-free protection.',
    'Shipping & Returns': 'Shipping is FREE on orders over 500 EGP (otherwise 50 EGP across Egypt). Every purchase is backed by our 14-Day Return Guarantee for hassle-free exchanges or refunds.'
  };

  function appendChat(text, sender) {
    const box = $('#chatMessages');
    const div = document.createElement('div');
    div.className = `chat-bubble ${sender}`;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function respondToChat(userMsg) {
    appendChat(userMsg, 'user');
    let reply = BOT_REPLIES[userMsg];
    if (!reply) {
      const lower = userMsg.toLowerCase();
      if (lower.includes('oily') || lower.includes('acne') || lower.includes('shine')) {
        reply = BOT_REPLIES['Best for Oily Skin?'];
      } else if (lower.includes('track') || lower.includes('wrd-') || lower.includes('order')) {
        reply = BOT_REPLIES['Track Order'];
      } else if (lower.includes('ship') || lower.includes('return') || lower.includes('deliver')) {
        reply = BOT_REPLIES['Shipping & Returns'];
      } else if (lower.includes('dry') || lower.includes('sensitive')) {
        reply = 'For dry or sensitive skin, our Rose Water Gentle Cleanser (220 EGP) and Hyaluronic & Aloe Moisturizer (260 EGP) provide calm, lasting hydration.';
      } else if (lower.includes('promo') || lower.includes('discount') || lower.includes('code')) {
        reply = 'Join the WARDA Club or enter code WARDA10 in your bag for 10% off your first order! You also save 15% automatically on the Daily Routine Box.';
      } else {
        reply = 'Thank you for reaching out! Try our 30-second Skin Quiz above for a tailored routine, or tap a quick topic below.';
      }
    }
    setTimeout(() => appendChat(reply, 'bot'), 320);
  }

  $('#chatFab').addEventListener('click', () => {
    $('#chatWindow').classList.toggle('open');
  });
  $('#closeChatBtn').addEventListener('click', () => {
    $('#chatWindow').classList.remove('open');
  });

  $$('.quick-reply-btn').forEach((btn) => {
    btn.addEventListener('click', () => respondToChat(btn.dataset.quick));
  });

  $('#chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('#chatInput').value.trim();
    if (!val) return;
    $('#chatInput').value = '';
    respondToChat(val);
  });

  /* =========================================
     13. LEGAL & UNSUBSCRIBE MODALS
     ========================================= */
  const LEGAL_DOCS = {
    privacy: {
      title: 'Privacy Policy',
      html: `
        <p>WARDA Skincare Egypt respects your privacy and handles your personal data transparently in accordance with Egyptian Data Protection Law (No. 151 of 2020).</p>
        <p>We collect only the details necessary to fulfill your order (name, phone number, delivery address) and, with your explicit opt-in consent, your email for WARDA Club offers. We never sell or rent customer information to third parties.</p>
        <p>You may request access to, correction of, or deletion of your data at any time.</p>
      `
    },
    terms: {
      title: 'Terms & Conditions',
      html: `
        <p>All prices displayed on WARDA are in Egyptian Pounds (EGP) and include applicable VAT. Orders are confirmed via instant order number and delivered within 1–4 business days across Egypt.</p>
        <p>Our 14-Day Return Guarantee covers unopened items, transit damage, or verified skin sensitivity reactions. Refunds are issued via original payment method or instant store credit.</p>
      `
    },
    unsubscribe: {
      title: 'Unsubscribe (Opt-Out)',
      html: `
        <p>We respect your inbox. Enter your email below to immediately opt out of all WARDA Club promotional newsletters.</p>
        <form id="unsubForm" style="display:flex; gap:10px; margin-top:16px; flex-wrap:wrap;">
          <input type="email" id="unsubEmail" class="form-input" style="flex:1; min-width:200px;" placeholder="you@example.com" required />
          <button type="submit" class="btn btn--primary btn--sm">Unsubscribe</button>
        </form>
        <p id="unsubStatus" style="margin-top:12px; font-size:0.86rem; color:#2E6F40; display:none;"></p>
      `
    }
  };

  $$('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = LEGAL_DOCS[btn.dataset.legal];
      if (!doc) return;
      $('#legalBody').innerHTML = `<h3 id="legalTitle">${doc.title}</h3>${doc.html}`;
      if (btn.dataset.legal === 'unsubscribe') {
        $('#unsubForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const em = $('#unsubEmail').value.trim();
          if (!em) return;
          $('#unsubStatus').textContent = `${em} has been unsubscribed from WARDA marketing emails.`;
          $('#unsubStatus').style.display = 'block';
          $('#unsubEmail').value = '';
        });
      }
      openModal('#legalModal');
    });
  });

  /* =========================================
     14. MODAL, HEADER & MOBILE NAV CONTROLS
     ========================================= */
  function openModal(selector) {
    closeAllModals(false);
    $(selector).classList.add('open');
    $('#overlayBackdrop').classList.add('open');
  }

  function closeAllModals(hideBackdrop = true) {
    $$('.modal.open').forEach((m) => m.classList.remove('open'));
    $('#cartDrawer').classList.remove('open');
    if (hideBackdrop) {
      $('#overlayBackdrop').classList.remove('open');
    }
  }

  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeAllModals());
  });

  $('#overlayBackdrop').addEventListener('click', () => closeAllModals());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      $('#chatWindow').classList.remove('open');
    }
  });

  $('#mobileMenuBtn').addEventListener('click', () => {
    const nav = $('#mobileNav');
    const isOpen = nav.classList.toggle('open');
    $('#mobileMenuBtn').setAttribute('aria-expanded', String(isOpen));
  });

  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      $('#mobileNav').classList.remove('open');
      $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', () => {
    $('#siteHeader').classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  /* =========================================
     15. INITIALIZE APP
     ========================================= */
  attachImageFallback($('#heroImg'), 'WARDA SKINCARE');
  populateReviewProductSelect();
  renderProducts();
  renderReviews();
  renderCart();
})();
