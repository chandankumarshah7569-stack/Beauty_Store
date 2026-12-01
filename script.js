/* PINKGLASS Beauty Storefront — Full Interactive Logic */
const CFG = {
  storageKey: "pinkglass_v1",
  freeShippingThreshold: 50,
  shippingFee: 6,
  holidayExtraDiscount: 0.20 // Extra 20% off on Holiday Sets at checkout
};

const PRODUCTS = [
  {
    id: 1,
    title: "Mix & Mingle Jelly Tint Set",
    subtitle: "Three shades in one bag",
    category: "Sets",
    tags: ["Sets", "New Sticks", "Lips"],
    badge: "NEW",
    price: 99,
    compareAt: 135,
    rating: 4.9,
    reviews: 128,
    holidaySet: true,
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Berry Burst", hex: "#9c2848" },
      { name: "Peachy Pop", hex: "#e58972" },
      { name: "Rose Glaze", hex: "#f4b6c2" }
    ],
    desc: "Three bouncy, cooling jelly tint sticks packed inside an iridescent travel pouch. Buildable sheer-to-juicy pigment for cheeks and lips."
  },
  {
    id: 2,
    title: "The Dress Code Set",
    subtitle: "Pick your own shades",
    category: "Sets",
    tags: ["Sets", "New Sticks", "Face", "Best Sellers"],
    badge: "CUSTOMIZABLE",
    price: 99,
    compareAt: 168,
    rating: 4.8,
    reviews: 86,
    holidaySet: true,
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Rosewood Trio", hex: "#c89598" },
      { name: "Velvet Mauve", hex: "#9e6b70" },
      { name: "Espresso Suede", hex: "#543631" }
    ],
    desc: "Our signature cream cheek & contour stick trio paired with a sleek metallic clutch. Blends effortlessly with fingertips in seconds."
  },
  {
    id: 3,
    title: "Last Call Lips Set",
    subtitle: "Lip color, liner and tin",
    category: "Lips",
    tags: ["Lips", "Sets", "New Sticks"],
    badge: "NEW",
    price: 30,
    compareAt: 50,
    rating: 4.7,
    reviews: 214,
    holidaySet: true,
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Cabernet", hex: "#6f1024" },
      { name: "Crimson Kiss", hex: "#c81d41" }
    ],
    desc: "Satin-matte lipstick and precision lip liner housed in a keepsake brushed-steel pocket tin. 8-hour comfortable, non-drying wear."
  },
  {
    id: 4,
    title: "Glow Stick Highlighter",
    subtitle: "Lit-from-within finish",
    category: "Face",
    tags: ["Face", "New Sticks", "Best Sellers"],
    badge: "BEST SELLER",
    price: 28,
    compareAt: null,
    rating: 4.9,
    reviews: 514,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Champagne Glass", hex: "#f5e3d3" },
      { name: "Petal Dew", hex: "#efb4bf" }
    ],
    desc: "Balm-to-glass illuminator stick infused with squalane and micro-pearls. Gives cheekbones a wet-look glass skin sheen with zero glitter."
  },
  {
    id: 5,
    title: "Glass Lash & Brow Gel",
    subtitle: "Feathered, lifted hold",
    category: "Eyes",
    tags: ["Eyes", "Best Sellers"],
    badge: "BEST SELLER",
    price: 22,
    compareAt: null,
    rating: 4.8,
    reviews: 342,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Clear Glass", hex: "#eef0f4" },
      { name: "Soft Espresso", hex: "#5a4236" },
      { name: "Midnight Black", hex: "#1b1b1f" }
    ],
    desc: "Flake-free peptide sculpting gel that lifts lashes and laminates brows for up to 12 hours without stiffness."
  },
  {
    id: 6,
    title: "Cloud Blur Cheek Stick",
    subtitle: "Soft-focus cream blush",
    category: "Face",
    tags: ["Face", "New Sticks"],
    badge: "NEW",
    price: 26,
    compareAt: 32,
    rating: 4.9,
    reviews: 189,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Electric Pink", hex: "#ef1c78" },
      { name: "Sunlit Apricot", hex: "#e88a68" },
      { name: "Plum Wine", hex: "#7d2948" }
    ],
    desc: "Weightless cream-to-velvet blush stick that blurs pores and melts seamlessly into bare skin or over foundation."
  },
  {
    id: 7,
    title: "Silk Peptide Lip Oil",
    subtitle: "High-shine cushion gloss",
    category: "Lips",
    tags: ["Lips", "Best Sellers"],
    badge: "BEST SELLER",
    price: 20,
    compareAt: null,
    rating: 4.8,
    reviews: 410,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Pinkglass", hex: "#f59ec1" },
      { name: "Cherry Syrup", hex: "#b81d3a" },
      { name: "Honey Glaze", hex: "#dfab7b" }
    ],
    desc: "Non-sticky treatment lip oil packed with tri-peptides and jojoba for mirror-like shine and instant hydration."
  },
  {
    id: 8,
    title: "Starlight Eye Shimmer Stick",
    subtitle: "Crease-proof 8hr shadow",
    category: "Eyes",
    tags: ["Eyes", "New Sticks"],
    badge: "NEW",
    price: 24,
    compareAt: 30,
    rating: 4.7,
    reviews: 95,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80",
    fb: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
    swatches: [
      { name: "Moonstone", hex: "#e9dce3" },
      { name: "Bronze Halo", hex: "#a67658" },
      { name: "Smoky Quartz", hex: "#594c52" }
    ],
    desc: "Swipe-and-go cream eyeshadow stick that sets in 30 seconds for budge-proof holiday shimmer all night."
  }
];

const CATEGORIES = ["All", "New Sticks", "Best Sellers", "Face", "Lips", "Eyes", "Sets"];

const $ = id => document.getElementById(id);
const esc = str => String(str).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const money = n => "$" + Number(n).toFixed(n % 1 === 0 ? 0 : 2);

const loadState = (suffix, fallback) => {
  try {
    const raw = localStorage.getItem(`${CFG.storageKey}_${suffix}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const saveState = (suffix, val) => {
  try {
    localStorage.setItem(`${CFG.storageKey}_${suffix}`, JSON.stringify(val));
  } catch { /* ignore storage quota errors */ }
};

let state = {
  cart: loadState("cart", []),
  wishlist: loadState("wish", []),
  orders: loadState("orders", []),
  rewardsPoints: loadState("pts", 120),
  category: "All",
  searchQuery: "",
  sort: "featured",
  savedOnly: false,
  selectedShadeByProduct: {}
};

// Default selected shade for every product
PRODUCTS.forEach(p => {
  state.selectedShadeByProduct[p.id] = p.swatches[0].name;
});

// Fallback image handler
document.addEventListener("error", e => {
  const img = e.target;
  if (!img || img.tagName !== "IMG") return;
  if (img.dataset.fb && !img.dataset.tried) {
    img.dataset.tried = "1";
    img.src = img.dataset.fb;
  }
}, true);

// Toast notification
let toastTimer;
function showToast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

// Smooth scroll helper
function scrollToSection(id) {
  const el = $(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Totals calculation (including Holiday Set extra 20% off!)
function getTotals() {
  let subtotal = 0;
  let holidayDiscount = 0;
  state.cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    if (p.holidaySet) {
      holidayDiscount += lineTotal * CFG.holidayExtraDiscount;
    }
  });
  const afterDiscount = Math.max(0, subtotal - holidayDiscount);
  const shipping = afterDiscount === 0 || afterDiscount >= CFG.freeShippingThreshold ? 0 : CFG.shippingFee;
  return {
    subtotal,
    holidayDiscount,
    afterDiscount,
    shipping,
    total: afterDiscount + shipping,
    count: state.cart.reduce((sum, x) => sum + x.qty, 0)
  };
}

// Render Category Chips & Sync Nav Active States
function renderFilterChips() {
  const wrap = $("filter-chips");
  wrap.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn" + (state.category === cat ? " active" : "");
    btn.textContent = cat === "All" ? "Shop All" : cat;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", state.category === cat ? "true" : "false");
    btn.onclick = () => setCategory(cat, false);
    wrap.appendChild(btn);
  });

  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === state.category);
  });
}

function setCategory(cat, shouldScroll = true) {
  state.category = cat;
  state.savedOnly = false;
  $("saved-filter-btn").setAttribute("aria-pressed", "false");
  renderFilterChips();
  renderProducts();
  closeMobileNav();
  if (shouldScroll) scrollToSection("shop");
}

// Intersection Observer for scroll animations
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Render Product Grid
function renderProducts(animate = true) {
  const grid = $("product-grid");
  const q = state.searchQuery.trim().toLowerCase();

  let list = PRODUCTS.filter(p => {
    const matchCat = state.category === "All" || p.tags.includes(state.category) || p.category === state.category;
    const matchWish = !state.savedOnly || state.wishlist.includes(p.id);
    const matchSearch = !q || (p.title + " " + p.subtitle + " " + p.category + " " + p.swatches.map(s => s.name).join(" ")).toLowerCase().includes(q);
    return matchCat && matchWish && matchSearch;
  });

  if (state.sort === "low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "high") list.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);

  // Active filter status banner
  const statusEl = $("active-filter-status");
  if (state.category !== "All" || state.savedOnly || q) {
    const parts = [];
    if (state.category !== "All") parts.push(`Category: ${state.category}`);
    if (state.savedOnly) parts.push("Saved items only");
    if (q) parts.push(`Search: "${state.searchQuery}"`);
    statusEl.hidden = false;
    statusEl.innerHTML = `<span>Showing <strong>${list.length}</strong> ${list.length === 1 ? "product" : "products"} (${parts.join(" · ")})</span><button class="reset-filters-btn" type="button" id="reset-filters-btn">Clear filters</button>`;
    $("reset-filters-btn").onclick = resetAllFilters;
  } else {
    statusEl.hidden = true;
  }

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><p>${state.savedOnly ? "You haven't saved any items yet. Tap the heart on any product to save it!" : "No products match your current filters."}</p><button class="btn btn-outline btn-sm" id="empty-reset" type="button">Show all products</button></div>`;
    $("empty-reset").onclick = resetAllFilters;
    return;
  }

  grid.innerHTML = "";
  list.forEach((p, idx) => {
    const isSaved = state.wishlist.includes(p.id);
    const activeShade = state.selectedShadeByProduct[p.id] || p.swatches[0].name;
    const discountPct = p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
    const cartLine = state.cart.find(x => x.id === p.id && x.shade === activeShade);

    const card = document.createElement("article");
    card.className = animate ? "product-card" : "product-card in-view";
    card.style.setProperty("--stagger", `${(idx % 4) * 70}ms`);

    card.innerHTML = `
      <div class="card-media" data-open>
        <img src="${p.img}" data-fb="${p.fb}" alt="${esc(p.title)}" loading="lazy">
        ${p.badge ? `<span class="card-badge">${esc(p.badge)}</span>` : ""}
        ${discountPct ? `<span class="discount-badge">-${discountPct}%</span>` : ""}
        <button class="wish-heart ${isSaved ? "saved" : ""}" type="button" aria-label="${isSaved ? "Remove from saved" : "Save item"}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <div class="card-rating">
          <span class="stars" aria-label="Rated ${p.rating} out of 5">★★★★★</span>
          <span class="review-count">(${p.reviews})</span>
        </div>
        <h3 class="card-title" data-open>${esc(p.title)}</h3>
        <p class="card-subtitle">${esc(p.subtitle)}</p>
        <div class="swatch-row" role="radiogroup" aria-label="Choose shade for ${esc(p.title)}">
          ${p.swatches.map(s => `
            <button
              type="button"
              class="swatch-dot ${s.name === activeShade ? "active" : ""}"
              style="--sw:${s.hex}"
              data-shade="${esc(s.name)}"
              title="${esc(s.name)}"
              aria-label="Shade ${esc(s.name)}"
              aria-checked="${s.name === activeShade ? "true" : "false"}"
            ></button>
          `).join("")}
          <span class="swatch-name">${esc(activeShade)}</span>
        </div>
        <div class="card-price">
          <strong>${money(p.price)}</strong>
          ${p.compareAt ? `<s>${money(p.compareAt)}</s>` : ""}
        </div>
        <div class="card-action"></div>
      </div>
    `;

    card.querySelectorAll("[data-open]").forEach(el => {
      el.onclick = () => openProductModal(p);
    });

    card.querySelector(".wish-heart").onclick = e => {
      e.stopPropagation();
      toggleWishlist(p.id);
    };

    card.querySelectorAll(".swatch-dot").forEach(dot => {
      dot.onclick = () => {
        state.selectedShadeByProduct[p.id] = dot.dataset.shade;
        renderProducts(false);
      };
    });

    const actionWrap = card.querySelector(".card-action");
    if (cartLine) {
      actionWrap.innerHTML = `
        <div class="qty-pill">
          <button type="button" aria-label="Decrease quantity">−</button>
          <span>${cartLine.qty} in bag</span>
          <button type="button" aria-label="Increase quantity">+</button>
        </div>
      `;
      const [decBtn, incBtn] = actionWrap.querySelectorAll("button");
      decBtn.onclick = () => updateCartQty(p.id, activeShade, -1);
      incBtn.onclick = () => updateCartQty(p.id, activeShade, 1);
    } else {
      actionWrap.innerHTML = `<button type="button" class="add-bag-btn">Add to bag</button>`;
      actionWrap.firstChild.onclick = () => {
        addToCart(p.id, activeShade, 1);
        showToast(`Added ${p.title} (${activeShade}) to bag`);
      };
    }

    grid.appendChild(card);
    if (animate) revealObserver.observe(card);
  });
}

function resetAllFilters() {
  state.category = "All";
  state.searchQuery = "";
  state.savedOnly = false;
  state.sort = "featured";
  $("search-input").value = "";
  $("clear-search").hidden = true;
  $("sort-select").value = "featured";
  $("saved-filter-btn").setAttribute("aria-pressed", "false");
  renderFilterChips();
  renderProducts();
}

// Cart & Wishlist Operations
function addToCart(id, shade, qty = 1) {
  const existing = state.cart.find(x => x.id === id && x.shade === shade);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, shade, qty });
  persistAndSync(true);
}

function updateCartQty(id, shade, delta) {
  const item = state.cart.find(x => x.id === id && x.shade === shade);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(x => x !== item);
  }
  persistAndSync(false);
}

function toggleWishlist(id) {
  const exists = state.wishlist.includes(id);
  state.wishlist = exists ? state.wishlist.filter(x => x !== id) : [...state.wishlist, id];
  saveState("wish", state.wishlist);
  syncHeaderBadges();
  renderProducts(false);
  showToast(exists ? "Removed from saved items" : "Saved to your wishlist ♥");
}

function persistAndSync(bumpBadge) {
  saveState("cart", state.cart);
  syncHeaderBadges(bumpBadge);
  renderDrawer();
  renderProducts(false);
}

function syncHeaderBadges(bump = false) {
  const { count } = getTotals();
  const cartBadge = $("cart-count");
  cartBadge.textContent = count;
  if (bump) {
    cartBadge.classList.remove("bump");
    void cartBadge.offsetWidth;
    cartBadge.classList.add("bump");
  }

  const wishBadge = $("wish-count");
  wishBadge.textContent = state.wishlist.length;
  wishBadge.classList.toggle("is-zero", state.wishlist.length === 0);
}

// Bag Drawer
function renderDrawer() {
  const { subtotal, holidayDiscount, afterDiscount, shipping, total, count } = getTotals();
  $("drawer-count").textContent = `${count} ${count === 1 ? "item" : "items"}`;

  const container = $("drawer-items");
  if (!state.cart.length) {
    container.innerHTML = `<div class="empty-state"><p>Your bag is empty.</p><button class="btn btn-pink btn-sm" id="drawer-browse" type="button">Explore fresh drops</button></div>`;
    $("drawer-browse").onclick = () => { closeAllOverlays(); scrollToSection("shop"); };
  } else {
    container.innerHTML = "";
    state.cart.forEach(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return;
      const row = document.createElement("div");
      row.className = "bag-line";
      row.innerHTML = `
        <img src="${p.img}" data-fb="${p.fb}" alt="${esc(p.title)}">
        <div class="bag-line-info">
          <h4>${esc(p.title)}</h4>
          <div class="bag-line-meta">Shade: ${esc(item.shade)}${p.holidaySet ? " · 20% Holiday Set off" : ""}</div>
          <div class="bag-line-controls">
            <div class="mini-qty">
              <button type="button" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-line">Remove</button>
          </div>
        </div>
        <div class="bag-line-price">${money(p.price * item.qty)}</div>
      `;
      const [dec, inc, rem] = row.querySelectorAll("button");
      dec.onclick = () => updateCartQty(item.id, item.shade, -1);
      inc.onclick = () => updateCartQty(item.id, item.shade, 1);
      rem.onclick = () => updateCartQty(item.id, item.shade, -item.qty);
      container.appendChild(row);
    });
  }

  // Shipping meter
  const remaining = Math.max(0, CFG.freeShippingThreshold - afterDiscount);
  $("shipping-text").innerHTML = afterDiscount === 0
    ? `Free shipping on orders over <strong>$${CFG.freeShippingThreshold}</strong>.`
    : remaining === 0
      ? `✨ You've unlocked <strong>free shipping</strong>!`
      : `Add <strong>${money(remaining)}</strong> more for <strong>free shipping</strong>.`;
  $("shipping-fill").style.width = `${Math.min(100, (afterDiscount / CFG.freeShippingThreshold) * 100)}%`;

  // Totals
  $("drawer-totals").innerHTML = `
    <div class="totals-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
    ${holidayDiscount > 0 ? `<div class="totals-row discount"><span>Holiday Sets (20% off)</span><span>−${money(holidayDiscount)}</span></div>` : ""}
    <div class="totals-row"><span>Shipping</span><span>${afterDiscount === 0 ? "—" : shipping === 0 ? "Free" : money(shipping)}</span></div>
    <div class="totals-row grand"><span>Total</span><span>${money(total)}</span></div>
  `;
  $("checkout-btn").disabled = count === 0;
}

function openDrawer() {
  renderDrawer();
  $("overlay").hidden = false;
  $("bag-drawer").classList.add("open");
  $("bag-drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openModal(html, small = false) {
  const modal = $("modal");
  modal.className = "modal" + (small ? " sm" : "");
  modal.innerHTML = html + `<button class="modal-close" id="modal-close-btn" type="button" aria-label="Close modal">✕</button>`;
  modal.hidden = false;
  $("overlay").hidden = false;
  document.body.style.overflow = "hidden";
  $("modal-close-btn").onclick = closeAllOverlays;
}

function closeAllOverlays() {
  $("bag-drawer").classList.remove("open");
  $("bag-drawer").setAttribute("aria-hidden", "true");
  $("modal").hidden = true;
  $("overlay").hidden = true;
  document.body.style.overflow = "";
}

// Product Detail Modal
function openProductModal(p) {
  let chosenShade = state.selectedShadeByProduct[p.id] || p.swatches[0].name;
  let qty = 1;
  const discountPct = p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0;

  openModal(`
    <div class="detail-grid">
      <div class="detail-img">
        <img src="${p.img}" data-fb="${p.fb}" alt="${esc(p.title)}">
      </div>
      <div class="detail-info">
        <span class="section-eyebrow">${esc(p.category.toUpperCase())}${p.holidaySet ? " · EXTRA 20% OFF AT CHECKOUT" : ""}</span>
        <h3>${esc(p.title)}</h3>
        <div class="card-rating">
          <span class="stars">★★★★★</span>
          <span class="review-count">${p.rating} (${p.reviews} reviews)</span>
        </div>
        <div class="card-price" style="margin:10px 0 14px">
          <strong style="font-size:20px">${money(p.price)}</strong>
          ${p.compareAt ? `<s>${money(p.compareAt)}</s><span style="color:var(--pink);font-weight:700;font-size:13px">Save ${discountPct}%</span>` : ""}
        </div>
        <p style="color:var(--ink-2);font-size:14.5px;margin:0 0 14px">${esc(p.desc)}</p>
        <div style="font-size:13px;font-weight:600">Shade: <span id="modal-shade-label">${esc(chosenShade)}</span></div>
        <div class="detail-opts" id="modal-shade-opts">
          ${p.swatches.map(s => `
            <button type="button" class="opt-chip ${s.name === chosenShade ? "active" : ""}" data-shade="${esc(s.name)}">
              <span class="opt-dot" style="background:${s.hex}"></span>
              <span>${esc(s.name)}</span>
            </button>
          `).join("")}
        </div>
        <div style="display:flex;gap:12px;align-items:center">
          <div class="qty-pill" style="width:116px">
            <button type="button" id="m-dec" aria-label="Decrease">−</button>
            <span id="m-qty">1</span>
            <button type="button" id="m-inc" aria-label="Increase">+</button>
          </div>
          <button type="button" class="btn btn-pink btn-lg" id="m-add" style="flex:1">Add to bag</button>
        </div>
        <p style="font-size:12px;color:var(--muted);margin:14px 0 0">Vegan · Cruelty-free · Free returns for 30 days</p>
      </div>
    </div>
  `);

  const chips = $("modal-shade-opts").querySelectorAll(".opt-chip");
  chips.forEach(chip => {
    chip.onclick = () => {
      chosenShade = chip.dataset.shade;
      state.selectedShadeByProduct[p.id] = chosenShade;
      $("modal-shade-label").textContent = chosenShade;
      chips.forEach(c => c.classList.toggle("active", c === chip));
    };
  });
  $("m-dec").onclick = () => { qty = Math.max(1, qty - 1); $("m-qty").textContent = qty; };
  $("m-inc").onclick = () => { qty = Math.min(10, qty + 1); $("m-qty").textContent = qty; };
  $("m-add").onclick = () => {
    addToCart(p.id, chosenShade, qty);
    closeAllOverlays();
    showToast(`Added ${qty} × ${p.title} (${chosenShade}) to bag`);
  };
}

// 4-Step Interactive Shade Finder Quiz Modal
function openShadeQuiz(presetTone = null) {
  const questions = [
    { key: "tone", title: "1. What's your skin depth?", opts: ["Fair", "Light", "Medium", "Tan", "Deep"] },
    { key: "undertone", title: "2. What's your undertone?", opts: ["Cool / Rosy", "Neutral", "Warm / Golden", "Olive"] },
    { key: "finish", title: "3. Pick your favorite finish", opts: ["Dewy Glass", "Velvet Matte", "Sheer Jelly Tint", "Lit-from-within Glow"] },
    { key: "vibe", title: "4. Where are you wearing it?", opts: ["Everyday Glow", "Holiday Party", "Date Night", "Gift Set"] }
  ];
  let step = presetTone ? 1 : 0;
  const answers = presetTone ? { tone: presetTone } : {};

  function renderStep() {
    if (step >= questions.length) {
      const rec = answers.finish === "Sheer Jelly Tint"
        ? PRODUCTS[0]
        : answers.finish === "Velvet Matte"
          ? PRODUCTS[2]
          : answers.vibe === "Holiday Party" || answers.vibe === "Gift Set"
            ? PRODUCTS[1]
            : PRODUCTS[3];
      const matchedShade = rec.swatches[Math.min(rec.swatches.length - 1, answers.tone === "Deep" || answers.tone === "Tan" ? rec.swatches.length - 1 : 0)];

      openModal(`
        <div>
          <span class="section-eyebrow">YOUR SHADE MATCH</span>
          <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;margin:0 0 8px">We matched you to ${esc(matchedShade.name)}!</h3>
          <p style="color:var(--ink-2);font-size:14px;margin:0 0 18px">
            Based on your <strong>${esc(answers.tone || "Medium")}</strong> skin tone and <strong>${esc(answers.undertone || "Neutral")}</strong> undertone.
          </p>
          <div style="display:flex;gap:16px;align-items:center;background:var(--surface);padding:16px;border-radius:16px;margin-bottom:20px">
            <img src="${rec.img}" alt="${esc(rec.title)}" style="width:76px;height:76px;object-fit:cover;border-radius:12px">
            <div>
              <strong>${esc(rec.title)}</strong>
              <div style="font-size:13px;color:var(--muted);margin:2px 0">Shade: ${esc(matchedShade.name)}</div>
              <strong style="color:var(--pink)">${money(rec.price)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:10px">
            <button type="button" class="btn btn-pink btn-full" id="quiz-add">Add matched shade to bag</button>
          </div>
        </div>
      `, true);
      $("quiz-add").onclick = () => {
        addToCart(rec.id, matchedShade.name, 1);
        closeAllOverlays();
        openDrawer();
        showToast(`Added ${rec.title} (${matchedShade.name})!`);
      };
      return;
    }

    const q = questions[step];
    openModal(`
      <div>
        <span class="section-eyebrow">SHADE FINDER QUIZ</span>
        <div class="quiz-steps">
          ${questions.map((_, i) => `<div class="quiz-step-bar ${i <= step ? "done" : ""}"></div>`).join("")}
        </div>
        <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0">${q.title}</h3>
        <div class="quiz-options">
          ${q.opts.map(opt => `<button type="button" class="quiz-opt ${answers[q.key] === opt ? "selected" : ""}" data-opt="${esc(opt)}">${esc(opt)}</button>`).join("")}
        </div>
        ${step > 0 ? `<button type="button" class="btn btn-outline btn-sm" id="quiz-back">← Back</button>` : ""}
      </div>
    `, true);

    $("modal").querySelectorAll(".quiz-opt").forEach(btn => {
      btn.onclick = () => {
        answers[q.key] = btn.dataset.opt;
        step++;
        renderStep();
      };
    });
    if ($("quiz-back")) {
      $("quiz-back").onclick = () => { step--; renderStep(); };
    }
  }
  renderStep();
}

// Checkout Flow
function openCheckout() {
  $("bag-drawer").classList.remove("open");
  const { total, count } = getTotals();
  openModal(`
    <form class="form-stack" id="checkout-form" novalidate>
      <span class="section-eyebrow">EXPRESS CHECKOUT</span>
      <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 4px">Complete your order (${count} ${count === 1 ? "item" : "items"})</h3>
      <div class="form-row-2">
        <label class="field-label">Full name<input class="field-input" id="co-name" required placeholder="Alex Morgan"></label>
        <label class="field-label">Email<input class="field-input" id="co-email" type="email" required placeholder="alex@example.com"></label>
      </div>
      <label class="field-label">Shipping address<input class="field-input" id="co-addr" required placeholder="123 Glow Ave, Apt 4B"></label>
      <div class="form-row-2">
        <label class="field-label">City<input class="field-input" id="co-city" required placeholder="New York"></label>
        <label class="field-label">ZIP code<input class="field-input" id="co-zip" maxlength="10" required placeholder="10001"></label>
      </div>
      <div class="form-error" id="co-err"></div>
      <button type="submit" class="btn btn-pink btn-full">Place demo order · ${money(total)}</button>
    </form>
  `, true);

  $("checkout-form").onsubmit = e => {
    e.preventDefault();
    const name = $("co-name").value.trim();
    const email = $("co-email").value.trim();
    const addr = $("co-addr").value.trim();
    const zip = $("co-zip").value.trim();
    if (name.length < 2 || !email.includes("@") || addr.length < 5 || zip.length < 3) {
      $("co-err").textContent = "Please fill in your name, valid email, address, and ZIP code.";
      return;
    }
    const orderId = "PG-" + Date.now().toString().slice(-6);
    const earned = Math.round(total);
    state.orders.unshift({ id: orderId, total, items: count, date: new Date().toLocaleDateString() });
    state.rewardsPoints += earned;
    state.cart = [];
    saveState("orders", state.orders);
    saveState("pts", state.rewardsPoints);
    persistAndSync(false);

    openModal(`
      <div style="text-align:center;padding:12px 6px">
        <div style="width:56px;height:56px;border-radius:50%;background:var(--blush);color:var(--pink);display:grid;place-items:center;margin:0 auto 14px;font-size:24px;font-weight:700">✓</div>
        <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;margin:0 0 8px">Order confirmed!</h3>
        <p style="color:var(--ink-2);margin:0 0 12px">Thank you, <strong>${esc(name)}</strong>. Order <strong>${orderId}</strong> is ready for demo dispatch.</p>
        <p style="color:var(--pink);font-weight:600;font-size:14px;margin:0 0 22px">+${earned} Pinkglass Rewards points earned ✨</p>
        <button type="button" class="btn btn-black btn-lg" id="order-done-btn">Continue shopping</button>
      </div>
    `, true);
    $("order-done-btn").onclick = closeAllOverlays;
  };
}

// Rewards, Account & Info Modals
function openRewardsModal() {
  openModal(`
    <div>
      <span class="section-eyebrow">PINKGLASS REWARDS</span>
      <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;margin:0 0 8px">You have ${state.rewardsPoints} Glow Points</h3>
      <p style="color:var(--ink-2);font-size:14px;margin:0 0 18px">Earn 1 point per $1 spent. Unlock free minis, birthday gifts, and early access to holiday drops.</p>
      <div style="display:grid;gap:10px">
        <div style="padding:14px;border-radius:14px;background:var(--blush);display:flex;justify-content:space-between;align-items:center">
          <div><strong>100 pts</strong><div style="font-size:12.5px;color:var(--ink-2)">Free Mini Lip Oil</div></div>
          <span style="color:var(--pink);font-weight:700;font-size:13px">${state.rewardsPoints >= 100 ? "Unlocked ✓" : "Locked"}</span>
        </div>
        <div style="padding:14px;border-radius:14px;background:var(--surface);display:flex;justify-content:space-between;align-items:center">
          <div><strong>250 pts</strong><div style="font-size:12.5px;color:var(--ink-2)">$15 Holiday Credit</div></div>
          <span style="color:var(--muted);font-weight:600;font-size:13px">${state.rewardsPoints >= 250 ? "Unlocked ✓" : `${250 - state.rewardsPoints} pts away`}</span>
        </div>
      </div>
    </div>
  `, true);
}

function openAccountModal() {
  const ordersHtml = state.orders.length
    ? state.orders.map(o => `<div style="padding:12px;border:1px solid var(--border);border-radius:12px;display:flex;justify-content:space-between"><span><strong>${o.id}</strong> · ${o.items} items</span><span>${money(o.total)} (${o.date})</span></div>`).join("")
    : `<p style="color:var(--muted);font-size:14px">No demo orders placed yet.</p>`;
  openModal(`
    <div>
      <span class="section-eyebrow">YOUR ACCOUNT</span>
      <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 14px">Recent Orders &amp; Saved</h3>
      <div style="display:grid;gap:10px;margin-bottom:18px">${ordersHtml}</div>
      <button type="button" class="btn btn-outline btn-sm" id="acc-view-saved">View ${state.wishlist.length} saved items</button>
    </div>
  `, true);
  $("acc-view-saved").onclick = () => {
    closeAllOverlays();
    state.savedOnly = true;
    $("saved-filter-btn").setAttribute("aria-pressed", "true");
    renderProducts();
    scrollToSection("shop");
  };
}

const INFO_COPY = {
  shipping: { title: "Shipping & Delivery", body: "Free standard shipping on all orders over $50. Orders ship within 24 hours with carbon-neutral delivery." },
  returns: { title: "30-Day Free Returns", body: "Not your shade? Return or exchange any item within 30 days for free—no questions asked." },
  contact: { title: "Contact Us", body: "Reach our shade specialists 7 days a week at hello@pinkglass.example or via live chat." },
  story: { title: "Our Story", body: "Pinkglass was born to make glass-skin glow effortless, vegan, and inclusive for every shade and every night out." },
  ingredients: { title: "Clean Ingredients", body: "100% vegan, cruelty-free, paraben-free, and dermatologist-tested formulas enriched with squalane and peptides." },
  careers: { title: "Careers", body: "Join our beauty & creative team! Send your portfolio to careers@pinkglass.example." },
  privacy: { title: "Privacy Policy", body: "Your cart and wishlist are stored locally in your browser. This is an interactive storefront demo." },
  terms: { title: "Terms of Service", body: "Demo storefront for Pinkglass Beauty. No real payments or charges are processed." },
  accessibility: { title: "Accessibility", body: "We design for full keyboard navigation, screen-reader labels, high contrast, and reduced-motion preferences." }
};

// Event Wiring
function closeMobileNav() {
  $("mobile-nav").hidden = true;
  $("mobile-menu-btn").setAttribute("aria-expanded", "false");
}

$("mobile-menu-btn").onclick = () => {
  const nav = $("mobile-nav");
  const next = !nav.hidden;
  nav.hidden = next;
  $("mobile-menu-btn").setAttribute("aria-expanded", String(!next));
};

document.querySelectorAll("[data-nav]").forEach(btn => {
  btn.onclick = () => setCategory(btn.dataset.nav, true);
});

$("announce-shop").onclick = () => setCategory("Sets", true);
$("hero-shop-btn").onclick = () => setCategory("Sets", true);
$("hero-shade-btn").onclick = () => openShadeQuiz();
$("start-quiz-btn").onclick = () => openShadeQuiz();
$("footer-shade-link").onclick = () => openShadeQuiz();
$("view-all-btn").onclick = () => setCategory("All", true);

document.querySelectorAll(".skin-tile").forEach(tile => {
  tile.onclick = () => openShadeQuiz(tile.dataset.tone);
});

$("search-toggle").onclick = () => {
  const panel = $("search-panel");
  const open = panel.hidden;
  panel.hidden = !open;
  $("search-toggle").setAttribute("aria-expanded", String(open));
  if (open) $("search-input").focus();
};

$("search-input").oninput = e => {
  state.searchQuery = e.target.value;
  $("clear-search").hidden = !state.searchQuery;
  renderProducts();
};
$("clear-search").onclick = () => {
  state.searchQuery = "";
  $("search-input").value = "";
  $("clear-search").hidden = true;
  renderProducts();
};
document.querySelectorAll(".tag-pill").forEach(tag => {
  tag.onclick = () => {
    state.searchQuery = tag.dataset.q;
    $("search-input").value = tag.dataset.q;
    $("clear-search").hidden = false;
    renderProducts();
    scrollToSection("shop");
  };
});

$("saved-filter-btn").onclick = () => {
  state.savedOnly = !state.savedOnly;
  $("saved-filter-btn").setAttribute("aria-pressed", String(state.savedOnly));
  renderProducts();
};
$("wishlist-btn").onclick = () => {
  state.savedOnly = !state.savedOnly;
  $("saved-filter-btn").setAttribute("aria-pressed", String(state.savedOnly));
  renderProducts();
  scrollToSection("shop");
};
$("sort-select").onchange = e => {
  state.sort = e.target.value;
  renderProducts();
};

$("cart-btn").onclick = openDrawer;
$("drawer-close").onclick = closeAllOverlays;
$("overlay").onclick = closeAllOverlays;
$("checkout-btn").onclick = openCheckout;
$("rewards-btn").onclick = openRewardsModal;
$("account-btn").onclick = openAccountModal;

document.querySelectorAll("[data-info]").forEach(btn => {
  btn.onclick = () => {
    const info = INFO_COPY[btn.dataset.info];
    if (info) {
      openModal(`<span class="section-eyebrow">PINKGLASS</span><h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 10px">${info.title}</h3><p style="color:var(--ink-2);margin:0">${info.body}</p>`, true);
    }
  };
});

document.querySelectorAll(".social-icon").forEach(a => {
  a.onclick = e => {
    e.preventDefault();
    showToast(`Follow @pinkglass on ${a.dataset.social} ✨`);
  };
});

$("newsletter-form").onsubmit = e => {
  e.preventDefault();
  const email = $("newsletter-email").value.trim();
  if (!email.includes("@")) {
    showToast("Please enter a valid email address");
    return;
  }
  $("newsletter-email").value = "";
  showToast("Welcome to Pinkglass! 15% off code sent ✨");
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeAllOverlays();
    closeMobileNav();
  }
});

document.addEventListener("click", e => {
  const nav = $("mobile-nav");
  if (!nav.hidden && !$("site-header").contains(e.target)) {
    closeMobileNav();
  }
});

// Scroll Progress, Sticky Header Shadow, and Back-to-Top
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
  $("scroll-progress").style.width = `${pct}%`;
  $("site-header").classList.toggle("scrolled", scrollY > 12);
  $("back-to-top").classList.toggle("visible", scrollY > 420);
}, { passive: true });

$("back-to-top").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// GSAP PillNav Integration
function initPillNav() {
  if (typeof window.gsap === "undefined") return;
  const gsap = window.gsap;
  const ease = "power3.out";
  const pills = Array.from(document.querySelectorAll("#pill-nav-track .pill-item"));
  const timelines = [];
  const activeTweens = [];

  const layout = () => {
    pills.forEach((pill, index) => {
      const circle = pill.querySelector(".hover-circle");
      if (!circle) return;

      const rect = pill.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (!w || !h) return;

      const R = ((w * w) / 4 + h * h) / (2 * h);
      const D = Math.ceil(2 * R) + 2;
      const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
      const originY = D - delta;

      circle.style.width = `${D}px`;
      circle.style.height = `${D}px`;
      circle.style.bottom = `-${delta}px`;

      gsap.set(circle, {
        xPercent: -50,
        scale: 0,
        transformOrigin: `50% ${originY}px`
      });

      const label = pill.querySelector(".pill-label");
      const hoverLabel = pill.querySelector(".pill-label-hover");
      if (label) gsap.set(label, { y: 0 });
      if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 });

      if (timelines[index]) timelines[index].kill();
      const tl = gsap.timeline({ paused: true });

      tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.75, ease, overwrite: "auto" }, 0);
      if (label) {
        tl.to(label, { y: -(h + 8), duration: 0.55, ease, overwrite: "auto" }, 0);
      }
      if (hoverLabel) {
        gsap.set(hoverLabel, { y: Math.ceil(h + 20), opacity: 0 });
        tl.to(hoverLabel, { y: 0, opacity: 1, duration: 0.55, ease, overwrite: "auto" }, 0);
      }

      timelines[index] = tl;
    });
  };

  pills.forEach((pill, i) => {
    pill.addEventListener("mouseenter", () => {
      const tl = timelines[i];
      if (!tl) return;
      if (activeTweens[i]) activeTweens[i].kill();
      activeTweens[i] = tl.tweenTo(tl.duration(), { duration: 0.4, ease, overwrite: "auto" });
    });
    pill.addEventListener("mouseleave", () => {
      const tl = timelines[i];
      if (!tl) return;
      if (activeTweens[i]) activeTweens[i].kill();
      activeTweens[i] = tl.tweenTo(0, { duration: 0.3, ease, overwrite: "auto" });
    });
  });

  // Rotating Logo Badge on Hover
  const brandWrap = $("brand-logo");
  const logoIcon = $("pill-logo-icon");
  let logoTween = null;
  if (brandWrap && logoIcon) {
    brandWrap.addEventListener("mouseenter", () => {
      if (logoTween) logoTween.kill();
      logoTween = gsap.to(logoIcon, {
        rotate: 360,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
        onComplete: () => gsap.set(logoIcon, { rotate: 0 })
      });
    });
  }

  // Initial Load Entrance Animation
  const logoBadge = $("pill-logo-badge");
  const navTrack = $("pill-nav-track");
  if (logoBadge) {
    gsap.fromTo(logoBadge, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.75, ease: "back.out(1.7)" });
  }
  if (navTrack) {
    const items = navTrack.querySelectorAll("li");
    gsap.fromTo(items, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.55, stagger: 0.045, ease: "power2.out", delay: 0.15 });
  }

  layout();
  window.addEventListener("resize", layout);
  if (document.fonts) {
    document.fonts.ready.then(layout).catch(() => {});
  }
}

// Initial Render
renderFilterChips();
syncHeaderBadges(false);
renderProducts();
initPillNav();
