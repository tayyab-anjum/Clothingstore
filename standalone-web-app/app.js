/**
 * CLOTH STUDIO — STORE ENGINE & CATALOG DATA
 * Crash-Proof, High-Performance Storefront Logic
 */

// 1. PRODUCT CATALOG DATA
const PRODUCTS_DATA = [
  {
    id: 1,
    title: "Flight Bomber Jacket — Black",
    category: "outerwear",
    categoryLabel: "Outerwear",
    price: 260,
    comparePrice: null,
    rating: 4.9,
    reviewsCount: 42,
    badge: "New",
    description: "Matte flight nylon shell with bonded thermal lining. Raglan cut with heavy ribbing, two-way YKK zip, and internal chest pocket.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Black", hex: "#111113" },
      { name: "Moss", hex: "#3e4235" },
      { name: "Cement", hex: "#8c8c88" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    weight: "Nylon Twill",
    inStock: true
  },
  {
    id: 2,
    title: "480gsm Blank Hoodie — Washed Black",
    category: "hoodies",
    categoryLabel: "Hoodies & Sweats",
    price: 145,
    comparePrice: null,
    rating: 5.0,
    reviewsCount: 128,
    badge: "Restock",
    description: "Custom 480gsm organic loopback fleece. Dropped shoulders with a boxy, relaxed body. Pre-shrunk with an organic garment wash in Portugal.",
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Washed Black", hex: "#1c1c20" },
      { name: "Vintage Cream", hex: "#e5dec9" },
      { name: "Mocha", hex: "#4a3c31" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    weight: "480 GSM",
    inStock: true
  },
  {
    id: 3,
    title: "Boxy Heavyweight Tee — Off White",
    category: "tees",
    categoryLabel: "T-Shirts",
    price: 75,
    comparePrice: null,
    rating: 4.8,
    reviewsCount: 89,
    badge: "Core",
    description: "280gsm heavyweight combed jersey cotton. 1.2\" rib-knit collar with dropped shoulders and a boxy, relaxed drape.",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Off White", hex: "#f1eee6" },
      { name: "Black", hex: "#111113" },
      { name: "Sand", hex: "#c9bba6" }
    ],
    sizes: ["S", "M", "L", "XL"],
    weight: "280 GSM",
    inStock: true
  },
  {
    id: 4,
    title: "Double-Breasted Wool Overcoat — Charcoal",
    category: "outerwear",
    categoryLabel: "Outerwear",
    price: 380,
    comparePrice: 460,
    rating: 4.9,
    reviewsCount: 34,
    badge: "Limited",
    description: "Double-faced 100% Melton wool. Unstructured shoulders with horn buttons, deep welt pockets, and a full Bemberg lining.",
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Charcoal", hex: "#2b2b30" },
      { name: "Camel", hex: "#9b7149" }
    ],
    sizes: ["S", "M", "L", "XL"],
    weight: "720 GSM",
    inStock: true
  },
  {
    id: 5,
    title: "Two-Way Zip Hoodie — Carbon Grey",
    category: "hoodies",
    categoryLabel: "Hoodies & Sweats",
    price: 160,
    comparePrice: null,
    rating: 4.9,
    reviewsCount: 62,
    badge: "Core",
    description: "Heavy 480gsm fleece with matte steel YKK double-zipper hardware and seamless ribbing. Relaxed drape with ribbed side gussets.",
    images: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Carbon Grey", hex: "#242429" },
      { name: "Chalk", hex: "#e8e8e8" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    weight: "480 GSM",
    inStock: true
  },
  {
    id: 6,
    title: "Pleated Ripstop Cargo — Olive",
    category: "bottoms",
    categoryLabel: "Trousers",
    price: 175,
    comparePrice: null,
    rating: 4.9,
    reviewsCount: 78,
    badge: "Restock",
    description: "Japanese cotton ripstop with front pleats and relaxed wide-leg profile. Hidden snap cargo pockets and drawcord hem.",
    images: [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Olive", hex: "#3e4235" },
      { name: "Black", hex: "#121214" },
      { name: "Grey", hex: "#7d8085" }
    ],
    sizes: ["S", "M", "L", "XL"],
    weight: "340 GSM",
    inStock: true
  },
  {
    id: 7,
    title: "Heavyweight Blank Tee — Washed Charcoal",
    category: "tees",
    categoryLabel: "T-Shirts",
    price: 75,
    comparePrice: null,
    rating: 4.7,
    reviewsCount: 51,
    badge: "Core",
    description: "280gsm jersey with garment enzyme wash. Clean neckline with subtle dropped shoulder seam.",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Washed Charcoal", hex: "#222226" },
      { name: "Ecru", hex: "#f4f1ea" }
    ],
    sizes: ["S", "M", "L", "XL"],
    weight: "280 GSM",
    inStock: true
  },
  {
    id: 8,
    title: "Relaxed Wool Blend Trouser — Black",
    category: "bottoms",
    categoryLabel: "Trousers",
    price: 195,
    comparePrice: 240,
    rating: 5.0,
    reviewsCount: 43,
    badge: "Limited",
    description: "Fluid tropical wool blend with a single front pleat and elasticated waistband at back for tailored comfort.",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop"
    ],
    colors: [
      { name: "Black", hex: "#16161a" },
      { name: "Navy", hex: "#161b26" }
    ],
    sizes: ["S", "M", "L", "XL"],
    weight: "360 GSM",
    inStock: true
  }
];

// 2. APPLICATION STATE
const STATE = {
  cart: [
    {
      id: 2,
      title: "480gsm Blank Hoodie — Washed Black",
      price: 145,
      image: PRODUCTS_DATA[1].images[0],
      color: "Washed Black",
      size: "L",
      qty: 1
    }
  ],
  wishlist: [1, 2],
  currentCategory: "all",
  currentSort: "featured",
  activePromo: null,
  freeShippingThreshold: 150,
  quickViewCurrentProduct: null,
  quickViewSelectedColor: null,
  quickViewSelectedSize: "M",
  quickViewQty: 1
};

// 3. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();
  renderProducts();
  updateCartUI();
  updateWishlistBadges();
  bindEventListeners();
});

// 4. EVENT LISTENERS
function bindEventListeners() {
  // Category Filter Pills
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      STATE.currentCategory = pill.getAttribute("data-category");
      renderProducts();
    });
  });

  // Nav Links
  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const filter = link.getAttribute("data-filter");
      if (filter) {
        STATE.currentCategory = filter;
        document.querySelectorAll(".filter-pill").forEach(pill => {
          pill.classList.toggle("active", pill.getAttribute("data-category") === filter);
        });
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        renderProducts();
        closeMobileDrawer();
      }
    });
  });

  // Sort
  const sortSelect = document.getElementById("catalog-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      STATE.currentSort = e.target.value;
      renderProducts();
    });
  }

  // Cart Drawer
  safeClick("cart-trigger-btn", openCartDrawer);
  safeClick("close-cart-btn", closeCartDrawer);
  safeClick("drawer-overlay", () => {
    closeCartDrawer();
    closeMobileDrawer();
  });
  safeClick("empty-cart-shop-btn", () => {
    closeCartDrawer();
    const cat = document.getElementById("catalog");
    if (cat) cat.scrollIntoView({ behavior: "smooth" });
  });

  // Mobile Menu
  safeClick("mobile-menu-toggle", openMobileDrawer);
  safeClick("close-mobile-menu", closeMobileDrawer);

  // Search
  safeClick("search-trigger-btn", openSearchOverlay);
  safeClick("clear-search-btn", () => {
    const input = document.getElementById("live-search-input");
    if (input) {
      input.value = "";
      input.focus();
      renderLiveSearchResults("");
    }
  });

  const searchInput = document.getElementById("live-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderLiveSearchResults(e.target.value);
    });
  }

  document.querySelectorAll("[data-search-term]").forEach(btn => {
    btn.addEventListener("click", () => {
      const term = btn.getAttribute("data-search-term");
      if (searchInput) {
        searchInput.value = term;
        renderLiveSearchResults(term);
      }
    });
  });

  // Modals Close
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  safeClick("close-quickview-btn", () => {
    const qv = document.getElementById("quickview-modal-backdrop");
    if (qv) qv.classList.remove("open");
  });

  safeClick("qv-size-guide-btn", () => {
    const sg = document.getElementById("sizeguide-modal-backdrop");
    if (sg) sg.classList.add("open");
  });

  safeClick("close-sizeguide-btn", () => {
    const sg = document.getElementById("sizeguide-modal-backdrop");
    if (sg) sg.classList.remove("open");
  });

  // Promo Code
  safeClick("apply-promo-btn", applyPromoCode);

  // Quick View Qty
  safeClick("qv-qty-minus", () => {
    if (STATE.quickViewQty > 1) {
      STATE.quickViewQty--;
      const disp = document.getElementById("qv-qty-display");
      if (disp) disp.innerText = STATE.quickViewQty;
      updateQuickViewAddBtnText();
    }
  });

  safeClick("qv-qty-plus", () => {
    STATE.quickViewQty++;
    const disp = document.getElementById("qv-qty-display");
    if (disp) disp.innerText = STATE.quickViewQty;
    updateQuickViewAddBtnText();
  });

  safeClick("qv-add-cart-btn", addQuickViewToCart);

  // Hotspots
  document.querySelectorAll(".quick-add-pin-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const prodId = parseInt(btn.getAttribute("data-id"));
      openQuickViewModal(prodId);
    });
  });

  // Checkout Steps
  safeClick("open-checkout-modal-btn", () => {
    if (STATE.cart.length === 0) {
      showToast("Your cart is empty", "info");
      return;
    }
    closeCartDrawer();
    openCheckoutModal();
  });

  safeClick("close-checkout-btn", () => {
    const co = document.getElementById("checkout-modal-backdrop");
    if (co) co.classList.remove("open");
  });

  safeClick("goto-step-2-btn", () => {
    showPane("checkout-step-2");
    setStepActive(2);
  });

  safeClick("backto-step-1-btn", () => {
    showPane("checkout-step-1");
    setStepActive(1);
  });

  safeClick("goto-step-3-btn", () => {
    showPane("checkout-step-3");
    setStepActive(3);
  });

  safeClick("backto-step-2-btn", () => {
    showPane("checkout-step-2");
    setStepActive(2);
  });

  safeClick("submit-order-btn", completeOrderSimulation);

  safeClick("continue-shopping-success-btn", () => {
    const succ = document.getElementById("success-modal-backdrop");
    if (succ) succ.classList.remove("open");
    const cat = document.getElementById("catalog");
    if (cat) cat.scrollIntoView({ behavior: "smooth" });
  });

  const newsForm = document.getElementById("newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const email = emailInput ? emailInput.value : "";
      showToast(`Thank you. Confirmation sent to ${email}`, "success");
      newsForm.reset();
    });
  }
}

function safeClick(id, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", fn);
}

function showPane(paneId) {
  ["checkout-step-1", "checkout-step-2", "checkout-step-3"].forEach(id => {
    const pane = document.getElementById(id);
    if (pane) pane.style.display = (id === paneId) ? "block" : "none";
  });
}

function setStepActive(stepNum) {
  for (let i = 1; i <= 3; i++) {
    const badge = document.getElementById(`step-badge-${i}`);
    if (badge) {
      badge.style.color = (i === stepNum) ? "var(--text-main)" : "var(--text-muted)";
    }
  }
}

// 5. PRODUCT RENDERING
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  let filtered = PRODUCTS_DATA.filter(item => {
    if (STATE.currentCategory === "all") return true;
    return item.category === STATE.currentCategory;
  });

  if (STATE.currentSort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (STATE.currentSort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  const countAll = document.getElementById("count-all");
  if (countAll) countAll.innerText = PRODUCTS_DATA.length;

  grid.innerHTML = filtered.map(prod => {
    const isWishlisted = STATE.wishlist.includes(prod.id);
    
    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="card-media">
          <img src="${prod.images[0]}" alt="${prod.title}" class="card-img-main" loading="lazy">
          <img src="${prod.images[1] || prod.images[0]}" alt="${prod.title}" class="card-img-hover" loading="lazy">
          
          <span class="card-tag">${prod.badge}</span>
          
          <button class="card-quick-btn" onclick="openQuickViewModal(${prod.id})">
            <span>Quick View</span>
          </button>
        </div>

        <div class="card-info">
          <div class="card-meta">
            <span>${prod.categoryLabel}</span>
            <span>${prod.weight}</span>
          </div>

          <h3 class="card-title" onclick="openQuickViewModal(${prod.id})" style="cursor: pointer;">${prod.title}</h3>
          
          <div class="card-price-row">
            <span class="price">$${prod.price.toFixed(2)}</span>
            ${prod.comparePrice ? `<span class="compare">$${prod.comparePrice.toFixed(2)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  }).join("");

  if (window.lucide) lucide.createIcons();
}

// 6. QUICK VIEW
function openQuickViewModal(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  STATE.quickViewCurrentProduct = product;
  STATE.quickViewSelectedColor = product.colors[0].name;
  STATE.quickViewSelectedSize = "M";
  STATE.quickViewQty = 1;

  const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.innerText = txt; };

  setT("qv-title", product.title);
  setT("qv-category", product.categoryLabel);
  setT("qv-price", `$${product.price.toFixed(2)}`);
  setT("qv-compare-price", product.comparePrice ? `$${product.comparePrice.toFixed(2)}` : '');
  setT("qv-description", product.description);
  setT("qv-selected-color", product.colors[0].name);

  const mainImg = document.getElementById("qv-main-image");
  if (mainImg) {
    mainImg.src = product.images[0];
    mainImg.alt = product.title;
  }

  const thumbWrap = document.getElementById("qv-thumbnails");
  if (thumbWrap) {
    thumbWrap.innerHTML = product.images.map((img, idx) => `
      <img src="${img}" alt="Thumb" class="qv-thumb ${idx === 0 ? 'active' : ''}" onclick="switchQuickViewImage('${img}', this)">
    `).join("");
  }

  const swatchWrap = document.getElementById("qv-color-swatches");
  if (swatchWrap) {
    swatchWrap.innerHTML = product.colors.map((c, idx) => `
      <button style="width:24px; height:24px; border-radius:50%; background-color:${c.hex}; border:1px solid rgba(255,255,255,0.2); cursor:pointer;" title="${c.name}" onclick="selectQuickViewColor('${c.name}', this)"></button>
    `).join("");
  }

  const sizeGrid = document.getElementById("qv-size-grid");
  if (sizeGrid) {
    sizeGrid.innerHTML = product.sizes.map(size => `
      <button class="btn-secondary" style="padding:0.4rem; font-size:0.8rem; ${size === 'M' ? 'background:var(--text-main); color:var(--text-inverse);' : ''}" onclick="selectQuickViewSize('${size}', this)">${size}</button>
    `).join("");
  }

  const qtyDisp = document.getElementById("qv-qty-display");
  if (qtyDisp) qtyDisp.innerText = "1";
  updateQuickViewAddBtnText();

  const modal = document.getElementById("quickview-modal-backdrop");
  if (modal) modal.classList.add("open");
  if (window.lucide) lucide.createIcons();
}

function switchQuickViewImage(imgSrc, el) {
  const mainImg = document.getElementById("qv-main-image");
  if (mainImg) mainImg.src = imgSrc;
  document.querySelectorAll(".qv-thumb").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
}

function selectQuickViewColor(colorName, el) {
  STATE.quickViewSelectedColor = colorName;
  const sel = document.getElementById("qv-selected-color");
  if (sel) sel.innerText = colorName;
}

function selectQuickViewSize(size, el) {
  STATE.quickViewSelectedSize = size;
  const parent = el.parentElement;
  if (parent) {
    parent.querySelectorAll("button").forEach(b => {
      b.style.background = "transparent";
      b.style.color = "var(--text-main)";
    });
    el.style.background = "var(--text-main)";
    el.style.color = "var(--text-inverse)";
  }
}

function updateQuickViewAddBtnText() {
  if (!STATE.quickViewCurrentProduct) return;
  const total = (STATE.quickViewCurrentProduct.price * STATE.quickViewQty).toFixed(2);
  const btnText = document.getElementById("qv-add-btn-text");
  if (btnText) btnText.innerText = `Add to Bag — $${total}`;
}

function addQuickViewToCart() {
  if (!STATE.quickViewCurrentProduct) return;

  const product = STATE.quickViewCurrentProduct;
  const existingItemIndex = STATE.cart.findIndex(
    item => item.id === product.id && item.color === STATE.quickViewSelectedColor && item.size === STATE.quickViewSelectedSize
  );

  if (existingItemIndex > -1) {
    STATE.cart[existingItemIndex].qty += STATE.quickViewQty;
  } else {
    STATE.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
      color: STATE.quickViewSelectedColor,
      size: STATE.quickViewSelectedSize,
      qty: STATE.quickViewQty
    });
  }

  const qv = document.getElementById("quickview-modal-backdrop");
  if (qv) qv.classList.remove("open");
  updateCartUI();
  openCartDrawer();
  showToast(`Added ${product.title} to bag`, "success");
}

// 7. CART DRAWER
function openCartDrawer() {
  const cd = document.getElementById("cart-drawer-container");
  const ov = document.getElementById("drawer-overlay");
  if (cd) cd.classList.add("open");
  if (ov) ov.classList.add("active");
}

function closeCartDrawer() {
  const cd = document.getElementById("cart-drawer-container");
  const ov = document.getElementById("drawer-overlay");
  if (cd) cd.classList.remove("open");
  if (ov) ov.classList.remove("active");
}

function updateCartUI() {
  const itemsContainer = document.getElementById("cart-drawer-items");
  const cartBadge = document.getElementById("cart-badge");
  const headerTotal = document.getElementById("header-cart-total");
  const drawerCount = document.getElementById("cart-drawer-count");
  const emptyState = document.getElementById("empty-cart-state");

  const totalItemsCount = STATE.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadge) cartBadge.innerText = totalItemsCount;
  if (drawerCount) drawerCount.innerText = `(${totalItemsCount})`;

  let subtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = STATE.activePromo ? subtotal * (STATE.activePromo.discountPercent / 100) : 0;
  let finalTotal = Math.max(0, subtotal - discount);

  if (headerTotal) headerTotal.innerText = `$${finalTotal.toFixed(2)}`;
  
  const subEl = document.getElementById("cart-subtotal-val");
  if (subEl) subEl.innerText = `$${subtotal.toFixed(2)}`;
  
  const totEl = document.getElementById("cart-total-val");
  if (totEl) totEl.innerText = `$${finalTotal.toFixed(2)}`;

  const discountRow = document.getElementById("cart-discount-row");
  if (discountRow) {
    if (STATE.activePromo && discount > 0) {
      discountRow.style.display = "flex";
      const dVal = document.getElementById("cart-discount-val");
      if (dVal) dVal.innerText = `-$${discount.toFixed(2)}`;
    } else {
      discountRow.style.display = "none";
    }
  }

  const freeThreshold = STATE.freeShippingThreshold;
  const remainingForFree = freeThreshold - subtotal;
  const trackerMsg = document.getElementById("shipping-tracker-msg");
  const trackerFill = document.getElementById("shipping-progress-fill");

  if (trackerMsg && trackerFill) {
    if (subtotal >= freeThreshold) {
      trackerMsg.innerHTML = `<span style="color:var(--text-main); font-weight:600;">✓ Free shipping unlocked</span>`;
      trackerFill.style.width = "100%";
    } else if (subtotal > 0) {
      trackerMsg.innerHTML = `Add <strong>$${remainingForFree.toFixed(2)}</strong> for free shipping`;
      const percentage = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
      trackerFill.style.width = `${percentage}%`;
    } else {
      trackerMsg.innerHTML = `Free shipping on orders over $${freeThreshold.toFixed(2)}`;
      trackerFill.style.width = "0%";
    }
  }

  if (!itemsContainer) return;

  if (STATE.cart.length === 0) {
    itemsContainer.innerHTML = "";
    if (emptyState) {
      itemsContainer.appendChild(emptyState);
      emptyState.style.display = "block";
    }
  } else {
    itemsContainer.innerHTML = STATE.cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-details">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <h4 style="font-size:0.85rem; font-weight:600;">${item.title}</h4>
            <button onclick="removeFromCart(${index})" style="color:var(--text-muted); font-size:0.75rem; cursor:pointer;"><i data-lucide="trash-2" style="width:14px; height:14px;"></i></button>
          </div>
          <div style="font-size:0.72rem; color:var(--text-muted); margin:0.2rem 0 0.5rem 0;">${item.color} • Size ${item.size}</div>
          
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
            <div style="display:flex; align-items:center; border:1px solid var(--border); border-radius:2px;">
              <button onclick="changeCartQty(${index}, -1)" style="width:24px; height:24px; font-size:0.75rem; cursor:pointer;">-</button>
              <span style="font-size:0.75rem; font-weight:600; padding:0 0.3rem;">${item.qty}</span>
              <button onclick="changeCartQty(${index}, 1)" style="width:24px; height:24px; font-size:0.75rem; cursor:pointer;">+</button>
            </div>
            <span style="font-size:0.85rem; font-weight:700;">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>
      </div>
    `).join("");
  }

  if (window.lucide) lucide.createIcons();
}

function changeCartQty(index, delta) {
  if (STATE.cart[index]) {
    STATE.cart[index].qty += delta;
    if (STATE.cart[index].qty <= 0) {
      STATE.cart.splice(index, 1);
    }
    updateCartUI();
  }
}

function removeFromCart(index) {
  if (STATE.cart[index]) {
    STATE.cart.splice(index, 1);
    updateCartUI();
    showToast(`Removed from bag`, "info");
  }
}

function applyPromoCode() {
  const input = document.getElementById("cart-promo-input");
  const code = input ? input.value.trim().toUpperCase() : "";
  const statusMsg = document.getElementById("promo-status-msg");

  if (code === "PITCH20" || code === "CLOTH20" || code === "VIP20") {
    STATE.activePromo = { code: code, discountPercent: 20 };
    if (statusMsg) statusMsg.innerHTML = `<span style="color:var(--text-main);">✓ Code "${code}" applied (20% off)</span>`;
    showToast(`Code "${code}" applied: 20% discount`, "success");
    updateCartUI();
  } else if (code === "") {
    if (statusMsg) statusMsg.innerText = "";
  } else {
    if (statusMsg) statusMsg.innerHTML = `<span style="color:var(--danger);">✕ Invalid code</span>`;
  }
}

function updateWishlistBadges() {
  const badge = document.getElementById("wishlist-badge");
  if (badge) badge.innerText = STATE.wishlist.length;
}

// 8. CHECKOUT
function openCheckoutModal() {
  const modal = document.getElementById("checkout-modal-backdrop");
  if (!modal) return;
  
  let subtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = STATE.activePromo ? subtotal * (STATE.activePromo.discountPercent / 100) : 0;
  let shippingCost = subtotal >= STATE.freeShippingThreshold ? 0 : 15;
  let total = Math.max(0, subtotal - discount + shippingCost);

  const sub = document.getElementById("co-subtotal");
  if (sub) sub.innerText = `$${subtotal.toFixed(2)}`;
  
  const ship = document.getElementById("co-shipping");
  if (ship) ship.innerText = shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`;
  
  const tot = document.getElementById("co-total");
  if (tot) tot.innerText = `$${total.toFixed(2)}`;
  
  const btnTxt = document.getElementById("complete-order-btn-text");
  if (btnTxt) btnTxt.innerText = `Place Order — $${total.toFixed(2)}`;

  const discRow = document.getElementById("co-discount-row");
  if (discRow) {
    if (discount > 0) {
      discRow.style.display = "flex";
      const discVal = document.getElementById("co-discount");
      if (discVal) discVal.innerText = `-$${discount.toFixed(2)}`;
    } else {
      discRow.style.display = "none";
    }
  }

  const itemsContainer = document.getElementById("co-items-list");
  if (itemsContainer) {
    itemsContainer.innerHTML = STATE.cart.map(item => `
      <div style="display:flex; gap:0.5rem; align-items:center;">
        <img src="${item.image}" alt="${item.title}" style="width:40px; height:48px; object-fit:cover; border-radius:2px;">
        <div style="flex-grow:1;">
          <div style="font-size:0.78rem; font-weight:600;">${item.title}</div>
          <div style="font-size:0.68rem; color:var(--text-muted);">Qty: ${item.qty} • Size ${item.size}</div>
        </div>
        <div style="font-size:0.8rem; font-weight:700;">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
    `).join("");
  }

  showPane("checkout-step-1");
  setStepActive(1);
  modal.classList.add("open");
  if (window.lucide) lucide.createIcons();
}

function completeOrderSimulation() {
  const submitBtn = document.getElementById("submit-order-btn");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `Processing...`;
  }

  setTimeout(() => {
    const randomOrderId = "CLOTH-" + Math.floor(10000 + Math.random() * 90000);
    const emailInput = document.getElementById("co-email");
    const emailVal = emailInput ? emailInput.value : "client@example.com";
    
    const confId = document.getElementById("confirmed-order-id");
    if (confId) confId.innerText = `#${randomOrderId}`;

    const subtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discount = STATE.activePromo ? subtotal * (STATE.activePromo.discountPercent / 100) : 0;
    const finalPaid = Math.max(0, subtotal - discount);

    const recap = document.getElementById("confirmed-order-recap");
    if (recap) {
      recap.innerHTML = `
        <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
          <span>Items:</span>
          <strong>${STATE.cart.length} item(s)</strong>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
          <span>Total Paid:</span>
          <strong style="font-size:1rem;">$${finalPaid.toFixed(2)} USD</strong>
        </div>
        <div style="display:flex; justify-content:space-between;">
          <span>Delivery:</span>
          <strong>2-3 Business Days</strong>
        </div>
      `;
    }

    STATE.cart = [];
    updateCartUI();
    
    const co = document.getElementById("checkout-modal-backdrop");
    if (co) co.classList.remove("open");
    
    const succ = document.getElementById("success-modal-backdrop");
    if (succ) succ.classList.add("open");
    
    if (typeof confetti === "function") {
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#c5a059', '#ffffff', '#111113']
      });
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span id="complete-order-btn-text">Place Order</span>`;
    }
    if (window.lucide) lucide.createIcons();
  }, 900);
}

// 9. SEARCH
function openSearchOverlay() {
  const overlay = document.getElementById("search-overlay");
  if (overlay) overlay.classList.add("open");
  const input = document.getElementById("live-search-input");
  if (input) {
    input.value = "";
    input.focus();
    renderLiveSearchResults("");
  }
}

function renderLiveSearchResults(query) {
  const resultsContainer = document.getElementById("search-live-results");
  if (!resultsContainer) return;
  
  if (!query || query.trim() === "") {
    resultsContainer.innerHTML = "";
    return;
  }

  const q = query.toLowerCase().trim();
  const matched = PRODUCTS_DATA.filter(p => 
    p.title.toLowerCase().includes(q) ||
    p.categoryLabel.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );

  if (matched.length === 0) {
    resultsContainer.innerHTML = `<p style="color:var(--text-muted); font-size:0.85rem; grid-column:1/-1;">No pieces found.</p>`;
    return;
  }

  resultsContainer.innerHTML = matched.map(p => `
    <div onclick="openQuickViewModal(${p.id}); closeAllModals();" style="background:var(--bg-card); border:1px solid var(--border); border-radius:2px; padding:0.5rem; display:flex; gap:0.5rem; align-items:center; cursor:pointer;">
      <img src="${p.images[0]}" alt="${p.title}" style="width:40px; height:48px; object-fit:cover; border-radius:2px;">
      <div>
        <h5 style="font-size:0.8rem; font-weight:600;">${p.title}</h5>
        <span style="font-size:0.75rem; font-weight:700;">$${p.price.toFixed(2)}</span>
      </div>
    </div>
  `).join("");
}

function openMobileDrawer() {
  const md = document.getElementById("mobile-drawer");
  const ov = document.getElementById("drawer-overlay");
  if (md) md.classList.add("open");
  if (ov) ov.classList.add("active");
}

function closeMobileDrawer() {
  const md = document.getElementById("mobile-drawer");
  const ov = document.getElementById("drawer-overlay");
  if (md) md.classList.remove("open");
  if (ov) ov.classList.remove("active");
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
  const so = document.getElementById("search-overlay");
  if (so) so.classList.remove("open");
  closeCartDrawer();
  closeMobileDrawer();
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}
