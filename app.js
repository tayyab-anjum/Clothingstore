/**
 * CLOTH STUDIO — STORE ENGINE & CATALOG DATA
 * Authentic High-End Editorial Streetwear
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
    badgeType: "drop",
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
    badgeType: "bestseller",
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
    badgeType: "drop",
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
    badgeType: "drop",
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
    badgeType: "drop",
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
    badgeType: "bestseller",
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
    badgeType: "drop",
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
    badgeType: "drop",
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
  lucide.createIcons();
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

  // Nav Filter Sync
  document.querySelectorAll(".desktop-nav .nav-link, .mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const filter = link.getAttribute("data-filter");
      if (filter) {
        STATE.currentCategory = filter;
        document.querySelectorAll(".filter-pill").forEach(pill => {
          pill.classList.toggle("active", pill.getAttribute("data-category") === filter);
        });
        document.querySelectorAll(".desktop-nav .nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        renderProducts();
        closeMobileDrawer();
      }
    });
  });

  // Sort Select
  const sortSelect = document.getElementById("catalog-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      STATE.currentSort = e.target.value;
      renderProducts();
    });
  }

  // Cart Drawer
  document.getElementById("cart-trigger-btn").addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
  document.getElementById("drawer-overlay").addEventListener("click", () => {
    closeCartDrawer();
    closeMobileDrawer();
  });
  document.getElementById("empty-cart-shop-btn").addEventListener("click", () => {
    closeCartDrawer();
    document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
  });

  // Search
  document.getElementById("search-trigger-btn").addEventListener("click", openSearchOverlay);
  document.getElementById("clear-search-btn").addEventListener("click", () => {
    const input = document.getElementById("live-search-input");
    input.value = "";
    input.focus();
    renderLiveSearchResults("");
  });
  document.getElementById("live-search-input").addEventListener("input", (e) => {
    renderLiveSearchResults(e.target.value);
  });
  document.querySelectorAll(".tag-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const term = btn.getAttribute("data-search-term");
      const input = document.getElementById("live-search-input");
      input.value = term;
      renderLiveSearchResults(term);
    });
  });

  // Modals & ESC
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.getElementById("close-quickview-btn").addEventListener("click", () => {
    document.getElementById("quickview-modal-backdrop").classList.remove("open");
  });

  document.getElementById("qv-size-guide-btn").addEventListener("click", () => {
    document.getElementById("sizeguide-modal-backdrop").classList.add("open");
  });
  document.getElementById("close-sizeguide-btn").addEventListener("click", () => {
    document.getElementById("sizeguide-modal-backdrop").classList.remove("open");
  });

  // Promo Code
  document.getElementById("apply-promo-btn").addEventListener("click", applyPromoCode);

  // Quick View Qty
  document.getElementById("qv-qty-minus").addEventListener("click", () => {
    if (STATE.quickViewQty > 1) {
      STATE.quickViewQty--;
      document.getElementById("qv-qty-display").innerText = STATE.quickViewQty;
      updateQuickViewAddBtnText();
    }
  });
  document.getElementById("qv-qty-plus").addEventListener("click", () => {
    STATE.quickViewQty++;
    document.getElementById("qv-qty-display").innerText = STATE.quickViewQty;
    updateQuickViewAddBtnText();
  });

  document.getElementById("qv-add-cart-btn").addEventListener("click", addQuickViewToCart);

  // Hotspots
  document.querySelectorAll(".quick-add-pin-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const prodId = parseInt(btn.getAttribute("data-id"));
      openQuickViewModal(prodId);
    });
  });

  // Checkout
  document.getElementById("open-checkout-modal-btn").addEventListener("click", () => {
    if (STATE.cart.length === 0) {
      showToast("Your cart is empty", "info");
      return;
    }
    closeCartDrawer();
    openCheckoutModal();
  });
  document.getElementById("close-checkout-btn").addEventListener("click", () => {
    document.getElementById("checkout-modal-backdrop").classList.remove("open");
  });

  document.getElementById("goto-step-2-btn").addEventListener("click", () => {
    document.getElementById("checkout-step-1").style.display = "none";
    document.getElementById("checkout-step-2").style.display = "block";
    document.getElementById("step-badge-1").classList.remove("active");
    document.getElementById("step-badge-2").classList.add("active");
  });

  document.getElementById("backto-step-1-btn").addEventListener("click", () => {
    document.getElementById("checkout-step-2").style.display = "none";
    document.getElementById("checkout-step-1").style.display = "block";
    document.getElementById("step-badge-2").classList.remove("active");
    document.getElementById("step-badge-1").classList.add("active");
  });

  document.getElementById("goto-step-3-btn").addEventListener("click", () => {
    document.getElementById("checkout-step-2").style.display = "none";
    document.getElementById("checkout-step-3").style.display = "block";
    document.getElementById("step-badge-2").classList.remove("active");
    document.getElementById("step-badge-3").classList.add("active");
  });

  document.getElementById("backto-step-2-btn").addEventListener("click", () => {
    document.getElementById("checkout-step-3").style.display = "none";
    document.getElementById("checkout-step-2").style.display = "block";
    document.getElementById("step-badge-3").classList.remove("active");
    document.getElementById("step-badge-2").classList.add("active");
  });

  document.getElementById("submit-order-btn").addEventListener("click", completeOrderSimulation);

  document.getElementById("continue-shopping-success-btn").addEventListener("click", () => {
    document.getElementById("success-modal-backdrop").classList.remove("open");
    document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email").value;
    showToast(`Thank you. Confirmation sent to ${email}`, "success");
    document.getElementById("newsletter-form").reset();
  });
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
  } else if (STATE.currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  document.getElementById("count-all").innerText = PRODUCTS_DATA.length;
  document.getElementById("visible-product-count").innerText = filtered.length;
  
  const categoryNames = {
    all: "All Pieces",
    outerwear: "Outerwear",
    hoodies: "Hoodies & Sweats",
    tees: "T-Shirts",
    bottoms: "Trousers"
  };
  document.getElementById("active-category-name").innerText = categoryNames[STATE.currentCategory] || "Selected";

  grid.innerHTML = filtered.map(prod => {
    const isWishlisted = STATE.wishlist.includes(prod.id);
    const colorDots = prod.colors.map(c => `<span class="color-dot" style="background-color: ${c.hex};" title="${c.name}"></span>`).join("");
    
    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="product-media">
          <img src="${prod.images[0]}" alt="${prod.title}" class="product-img-primary" loading="lazy">
          <img src="${prod.images[1] || prod.images[0]}" alt="${prod.title}" class="product-img-hover" loading="lazy">
          
          <span class="card-badge">${prod.badge}</span>
          
          <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${prod.id})" aria-label="Save to Wishlist">
            <i data-lucide="heart"></i>
          </button>
          
          <button class="quick-view-overlay-btn" onclick="openQuickViewModal(${prod.id})">
            <i data-lucide="eye"></i>
            <span>Quick View</span>
          </button>
        </div>

        <div class="product-info">
          <div class="product-category-row">
            <span class="product-category">${prod.categoryLabel}</span>
            <span style="font-size:0.7rem; color:var(--text-muted);">${prod.weight}</span>
          </div>

          <h3 class="product-title" onclick="openQuickViewModal(${prod.id})" style="cursor: pointer;">${prod.title}</h3>
          
          <div class="product-price-row">
            <span class="product-price">$${prod.price.toFixed(2)}</span>
            ${prod.comparePrice ? `<span class="product-compare-price">$${prod.comparePrice.toFixed(2)}</span>` : ''}
          </div>

          <div class="product-colors-preview">
            ${colorDots}
          </div>
        </div>
      </article>
    `;
  }).join("");

  lucide.createIcons();
}

// 6. QUICK VIEW
function openQuickViewModal(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  STATE.quickViewCurrentProduct = product;
  STATE.quickViewSelectedColor = product.colors[0].name;
  STATE.quickViewSelectedSize = "M";
  STATE.quickViewQty = 1;

  document.getElementById("qv-title").innerText = product.title;
  document.getElementById("qv-category").innerText = product.categoryLabel;
  document.getElementById("qv-rating-text").innerText = `${product.rating} (${product.reviewsCount} reviews)`;
  document.getElementById("qv-price").innerText = `$${product.price.toFixed(2)}`;
  document.getElementById("qv-compare-price").innerText = product.comparePrice ? `$${product.comparePrice.toFixed(2)}` : '';
  document.getElementById("qv-description").innerText = product.description;
  document.getElementById("qv-badge").innerText = product.badge;
  
  const mainImg = document.getElementById("qv-main-image");
  mainImg.src = product.images[0];
  mainImg.alt = product.title;

  const thumbWrap = document.getElementById("qv-thumbnails");
  thumbWrap.innerHTML = product.images.map((img, idx) => `
    <img src="${img}" alt="Thumbnail ${idx+1}" class="qv-thumb ${idx === 0 ? 'active' : ''}" onclick="switchQuickViewImage('${img}', this)">
  `).join("");

  document.getElementById("qv-selected-color").innerText = product.colors[0].name;
  const swatchWrap = document.getElementById("qv-color-swatches");
  swatchWrap.innerHTML = product.colors.map((c, idx) => `
    <button class="swatch-btn ${idx === 0 ? 'active' : ''}" style="background-color: ${c.hex};" title="${c.name}" onclick="selectQuickViewColor('${c.name}', this)"></button>
  `).join("");

  const sizeGrid = document.getElementById("qv-size-grid");
  sizeGrid.innerHTML = product.sizes.map(size => `
    <button class="size-btn ${size === 'M' ? 'active' : ''}" data-size="${size}" onclick="selectQuickViewSize('${size}', this)">${size}</button>
  `).join("");

  document.getElementById("qv-qty-display").innerText = "1";
  updateQuickViewAddBtnText();

  const isWishlisted = STATE.wishlist.includes(product.id);
  document.getElementById("qv-wishlist-toggle-btn").classList.toggle("active", isWishlisted);

  document.getElementById("quickview-modal-backdrop").classList.add("open");
  lucide.createIcons();
}

function switchQuickViewImage(imgSrc, el) {
  document.getElementById("qv-main-image").src = imgSrc;
  document.querySelectorAll(".qv-thumb").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
}

function selectQuickViewColor(colorName, el) {
  STATE.quickViewSelectedColor = colorName;
  document.getElementById("qv-selected-color").innerText = colorName;
  document.querySelectorAll(".swatch-btn").forEach(s => s.classList.remove("active"));
  el.classList.add("active");
}

function selectQuickViewSize(size, el) {
  STATE.quickViewSelectedSize = size;
  document.querySelectorAll(".size-btn").forEach(s => s.classList.remove("active"));
  el.classList.add("active");
}

function updateQuickViewAddBtnText() {
  if (!STATE.quickViewCurrentProduct) return;
  const total = (STATE.quickViewCurrentProduct.price * STATE.quickViewQty).toFixed(2);
  document.getElementById("qv-add-btn-text").innerText = `Add to Bag — $${total}`;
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

  document.getElementById("quickview-modal-backdrop").classList.remove("open");
  updateCartUI();
  openCartDrawer();
  showToast(`Added ${product.title} (${STATE.quickViewSelectedSize}) to bag`, "success");
}

// 7. CART DRAWER
function openCartDrawer() {
  document.getElementById("cart-drawer-container").classList.add("open");
  document.getElementById("drawer-overlay").classList.add("active");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer-container").classList.remove("open");
  document.getElementById("drawer-overlay").classList.remove("active");
}

function updateCartUI() {
  const itemsContainer = document.getElementById("cart-drawer-items");
  const cartBadge = document.getElementById("cart-badge");
  const headerTotal = document.getElementById("header-cart-total");
  const drawerCount = document.getElementById("cart-drawer-count");
  const emptyState = document.getElementById("empty-cart-state");

  const totalItemsCount = STATE.cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.innerText = totalItemsCount;
  drawerCount.innerText = `(${totalItemsCount})`;

  let subtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = STATE.activePromo ? subtotal * (STATE.activePromo.discountPercent / 100) : 0;
  let finalTotal = Math.max(0, subtotal - discount);

  headerTotal.innerText = `$${finalTotal.toFixed(2)}`;
  document.getElementById("cart-subtotal-val").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("cart-total-val").innerText = `$${finalTotal.toFixed(2)}`;

  const discountRow = document.getElementById("cart-discount-row");
  if (STATE.activePromo && discount > 0) {
    discountRow.style.display = "flex";
    document.getElementById("cart-discount-val").innerText = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = "none";
  }

  const freeThreshold = STATE.freeShippingThreshold;
  const remainingForFree = freeThreshold - subtotal;
  const trackerMsg = document.getElementById("shipping-tracker-msg");
  const trackerFill = document.getElementById("shipping-progress-fill");

  if (subtotal >= freeThreshold) {
    trackerMsg.innerHTML = `<span style="color: var(--text-primary); font-weight: 600;">✓ Free express shipping unlocked</span>`;
    trackerFill.style.width = "100%";
    document.getElementById("cart-shipping-val").innerText = "Free";
  } else if (subtotal > 0) {
    trackerMsg.innerHTML = `Add <strong>$${remainingForFree.toFixed(2)}</strong> for free shipping`;
    const percentage = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
    trackerFill.style.width = `${percentage}%`;
    document.getElementById("cart-shipping-val").innerText = "$15.00";
  } else {
    trackerMsg.innerHTML = `Free shipping on orders over $${freeThreshold.toFixed(2)}`;
    trackerFill.style.width = "0%";
    document.getElementById("cart-shipping-val").innerText = "$0.00";
  }

  if (STATE.cart.length === 0) {
    itemsContainer.innerHTML = "";
    itemsContainer.appendChild(emptyState);
    emptyState.style.display = "flex";
    document.getElementById("cart-drawer-footer").style.opacity = "0.5";
    document.getElementById("open-checkout-modal-btn").disabled = true;
  } else {
    emptyState.style.display = "none";
    document.getElementById("cart-drawer-footer").style.opacity = "1";
    document.getElementById("open-checkout-modal-btn").disabled = false;

    itemsContainer.innerHTML = STATE.cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-header">
            <h4 class="cart-item-title">${item.title}</h4>
            <button class="cart-item-remove-btn" onclick="removeFromCart(${index})" aria-label="Remove item">
              <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
          <div class="cart-item-variant">${item.color} • Size ${item.size}</div>
          
          <div class="cart-item-footer">
            <div class="cart-qty-picker">
              <button class="cart-qty-btn" onclick="changeCartQty(${index}, -1)">-</button>
              <span class="cart-qty-val">${item.qty}</span>
              <button class="cart-qty-btn" onclick="changeCartQty(${index}, 1)">+</button>
            </div>
            <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>
      </div>
    `).join("");
  }

  lucide.createIcons();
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
    const title = STATE.cart[index].title;
    STATE.cart.splice(index, 1);
    updateCartUI();
    showToast(`Removed from bag`, "info");
  }
}

function applyPromoCode() {
  const input = document.getElementById("cart-promo-input");
  const code = input.value.trim().toUpperCase();
  const statusMsg = document.getElementById("promo-status-msg");

  if (code === "PITCH20" || code === "CLOTH20" || code === "VIP20") {
    STATE.activePromo = { code: code, discountPercent: 20 };
    statusMsg.innerHTML = `<span style="color: var(--text-primary);">✓ Code "${code}" applied (20% off)</span>`;
    showToast(`Code "${code}" applied: 20% discount`, "success");
    updateCartUI();
  } else if (code === "") {
    statusMsg.innerText = "";
  } else {
    statusMsg.innerHTML = `<span style="color: var(--danger);">✕ Invalid code</span>`;
  }
}

// 8. WISHLIST
function toggleWishlist(productId) {
  const index = STATE.wishlist.indexOf(productId);
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (index > -1) {
    STATE.wishlist.splice(index, 1);
    showToast(`Removed from saved pieces`, "info");
  } else {
    STATE.wishlist.push(productId);
    showToast(`Saved to wishlist`, "success");
  }
  updateWishlistBadges();
  renderProducts();
}

function updateWishlistBadges() {
  const badge = document.getElementById("wishlist-badge");
  if (badge) badge.innerText = STATE.wishlist.length;
}

// 9. CHECKOUT
function openCheckoutModal() {
  const modal = document.getElementById("checkout-modal-backdrop");
  
  let subtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = STATE.activePromo ? subtotal * (STATE.activePromo.discountPercent / 100) : 0;
  let shippingCost = subtotal >= STATE.freeShippingThreshold ? 0 : 15;
  let total = Math.max(0, subtotal - discount + shippingCost);

  document.getElementById("co-subtotal").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("co-shipping").innerText = shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`;
  document.getElementById("co-total").innerText = `$${total.toFixed(2)}`;
  document.getElementById("complete-order-btn-text").innerText = `Place Order — $${total.toFixed(2)}`;

  if (discount > 0) {
    document.getElementById("co-discount-row").style.display = "flex";
    document.getElementById("co-discount").innerText = `-$${discount.toFixed(2)}`;
  } else {
    document.getElementById("co-discount-row").style.display = "none";
  }

  const itemsContainer = document.getElementById("co-items-list");
  itemsContainer.innerHTML = STATE.cart.map(item => `
    <div class="co-item">
      <img src="${item.image}" alt="${item.title}" class="co-item-img">
      <div class="co-item-info">
        <div class="co-item-name">${item.title}</div>
        <div class="co-item-sub">Qty: ${item.qty} • Size ${item.size}</div>
      </div>
      <div class="co-item-cost">$${(item.price * item.qty).toFixed(2)}</div>
    </div>
  `).join("");

  document.getElementById("checkout-step-1").style.display = "block";
  document.getElementById("checkout-step-2").style.display = "none";
  document.getElementById("checkout-step-3").style.display = "none";
  document.getElementById("step-badge-1").className = "step-badge active";
  document.getElementById("step-badge-2").className = "step-badge";
  document.getElementById("step-badge-3").className = "step-badge";

  modal.classList.add("open");
  lucide.createIcons();
}

function completeOrderSimulation() {
  const submitBtn = document.getElementById("submit-order-btn");
  submitBtn.disabled = true;
  submitBtn.innerHTML = `Processing...`;

  setTimeout(() => {
    const randomOrderId = "CLOTH-" + Math.floor(10000 + Math.random() * 90000);
    const emailVal = document.getElementById("co-email").value || "client@example.com";
    
    document.getElementById("confirmed-order-id").innerText = `#${randomOrderId}`;
    document.getElementById("confirmed-email").innerText = emailVal;

    const subtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discount = STATE.activePromo ? subtotal * (STATE.activePromo.discountPercent / 100) : 0;
    const finalPaid = Math.max(0, subtotal - discount);

    document.getElementById("confirmed-order-recap").innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
        <span>Items:</span>
        <strong>${STATE.cart.length} item(s)</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
        <span>Total Paid:</span>
        <strong style="font-size:1rem;">$${finalPaid.toFixed(2)} USD</strong>
      </div>
      <div style="display:flex; justify-content:space-between;">
        <span>Estimated Delivery:</span>
        <strong>2-3 Business Days</strong>
      </div>
    `;

    STATE.cart = [];
    updateCartUI();
    document.getElementById("checkout-modal-backdrop").classList.remove("open");
    document.getElementById("success-modal-backdrop").classList.add("open");
    
    if (typeof confetti === "function") {
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#d6d3cd', '#ffffff', '#111113']
      });
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = `<i data-lucide="lock"></i> <span id="complete-order-btn-text">Place Order</span>`;
    lucide.createIcons();
  }, 1000);
}

// 10. SEARCH
function openSearchOverlay() {
  const overlay = document.getElementById("search-overlay");
  overlay.classList.add("open");
  const input = document.getElementById("live-search-input");
  input.value = "";
  input.focus();
  renderLiveSearchResults("");
}

function renderLiveSearchResults(query) {
  const resultsContainer = document.getElementById("search-live-results");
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
    resultsContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.85rem; grid-column: 1/-1;">No pieces found.</p>`;
    return;
  }

  resultsContainer.innerHTML = matched.map(p => `
    <div class="search-result-card" onclick="openQuickViewModal(${p.id}); closeAllModals();" style="background: var(--bg-card); border: 1px solid var(--surface-border); border-radius: 4px; padding: 0.6rem; display: flex; gap: 0.6rem; align-items: center; cursor: pointer;">
      <img src="${p.images[0]}" alt="${p.title}" style="width: 44px; height: 55px; object-fit: cover; border-radius: 2px;">
      <div>
        <h5 style="font-size: 0.82rem; font-weight: 600;">${p.title}</h5>
        <span style="font-size: 0.75rem; font-weight: 700;">$${p.price.toFixed(2)}</span>
      </div>
    </div>
  `).join("");
}

function openMobileDrawer() {
  document.getElementById("mobile-drawer").classList.add("open");
  document.getElementById("drawer-overlay").classList.add("active");
}

function closeMobileDrawer() {
  document.getElementById("mobile-drawer").classList.remove("open");
  document.getElementById("drawer-overlay").classList.remove("active");
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
  document.getElementById("search-overlay").classList.remove("open");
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
  }, 3000);
}
