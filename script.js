/* PINKGLASS Beauty Storefront — Full Interactive Logic */
const CFG = {
  storageKey: "pinkglass_v1"
};

const DEFAULT_SETTINGS = {
  announceText: "Holiday Sets: extra 20% off at checkout",
  freeShippingThreshold: 50,
  shippingFee: 6,
  holidayExtraDiscount: 0.20 // Extra 20% off on Holiday Sets at checkout
};

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    title: "Mix & Mingle Jelly Tint Set",
    subtitle: "Three shades in one bag",
    category: "Sets",
    tags: ["Sets", "New Sticks", "Lips"],
    badge: "NEW",
    price: 99,
    compareAt: 135,
    stock: 24,
    rating: 4.9,
    reviews: 128,
    holidaySet: true,
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 18,
    rating: 4.8,
    reviews: 86,
    holidaySet: true,
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 32,
    rating: 4.7,
    reviews: 214,
    holidaySet: true,
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 42,
    rating: 4.9,
    reviews: 514,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 36,
    rating: 4.8,
    reviews: 342,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 20,
    rating: 4.9,
    reviews: 189,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 29,
    rating: 4.8,
    reviews: 410,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format,compress&fit=crop&w=640&q=75",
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
    stock: 15,
    rating: 4.7,
    reviews: 95,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format,compress&fit=crop&w=640&q=75",
    swatches: [
      { name: "Moonstone", hex: "#e9dce3" },
      { name: "Bronze Halo", hex: "#a67658" },
      { name: "Smoky Quartz", hex: "#594c52" }
    ],
    desc: "Swipe-and-go cream eyeshadow stick that sets in 30 seconds for budge-proof holiday shimmer all night."
  }
];

const CATEGORIES = ["All", "New Sticks", "Best Sellers", "Face", "Lips", "Eyes", "Sets"];
const DEFAULT_PROMO_CODES = [
  { code: "GLOW15", percent: 15, active: true },
  { code: "VIP20", percent: 20, active: true }
];
const DEFAULT_REVIEWS = {
  1: [{ author: "Maya K.", rating: 5, text: "Juicy, cooling, and lasts all evening without feeling sticky.", date: "11/28/2026" }],
  4: [{ author: "Chloe R.", rating: 5, text: "Pure glass-skin sheen on cheekbones with zero chunky glitter.", date: "12/01/2026" }],
  7: [{ author: "Sienna L.", rating: 5, text: "My everyday go-to lip oil. Super cushiony and hydrating.", date: "12/02/2026" }]
};

const $ = id => document.getElementById(id);
const esc = str => String(str ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const money = n => "$" + Number(n).toFixed(n % 1 === 0 ? 0 : 2);

// =========================================================
// Security Core: Hashing, URL/Hex Sanitization & Integrity
// =========================================================
const SEC_SALT = "pinkglass_sec_v2";
const INTEGRITY_KEY = "pinkglass_integrity_v2";
const FALLBACK_IMG = "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format,compress&fit=crop&w=640&q=75";

const safeUrl = (raw, fallback = FALLBACK_IMG) => {
  const val = String(raw ?? "").trim();
  if (!val) return fallback;
  try {
    const parsed = new URL(val, window.location.href);
    const isHttps = parsed.protocol === "https:";
    const isLocalHttp = parsed.protocol === "http:" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
    if (isHttps || isLocalHttp) return parsed.href;
  } catch { /* invalid URL rejected */ }
  return fallback;
};

const safeHex = (raw, fallback = "#ef1c78") => {
  const val = String(raw ?? "").trim();
  return /^#[0-9a-fA-F]{6}$/.test(val) ? val : fallback;
};

const sha256Sync = msg => {
  const bytes = new TextEncoder().encode(String(msg));
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Uint32Array(64);
  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map(v => v.toString(16).padStart(8, "0")).join("");
};

const sha256Async = async msg => {
  if (window.crypto?.subtle) {
    try {
      const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(msg)));
      return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch { /* fallback to sync SHA-256 */ }
  }
  return sha256Sync(msg);
};

const signPayload = (suffix, data) => sha256Sync(`${INTEGRITY_KEY}:${suffix}:${JSON.stringify(data)}`);

const tamperAlerts = [];
const loadState = (suffix, fallback, verifyIntegrity = false) => {
  try {
    const raw = localStorage.getItem(`${CFG.storageKey}_${suffix}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && parsed.__sec === 2 && "data" in parsed && "sig" in parsed) {
      const expected = signPayload(suffix, parsed.data);
      if (parsed.sig !== expected) {
        if (verifyIntegrity) tamperAlerts.push(suffix);
        return fallback;
      }
      return parsed.data;
    }
    return parsed;
  } catch {
    return fallback;
  }
};

const saveState = (suffix, val, sign = false) => {
  try {
    const payload = sign ? { __sec: 2, data: val, sig: signPayload(suffix, val) } : val;
    localStorage.setItem(`${CFG.storageKey}_${suffix}`, JSON.stringify(payload));
  } catch { /* ignore storage quota errors */ }
};

const cloneDefaultProducts = () =>
  DEFAULT_PRODUCTS.map(p => ({
    ...p,
    tags: [...p.tags],
    swatches: p.swatches.map(s => ({ ...s }))
  }));

const normalizeProduct = p => ({
  ...p,
  img: safeUrl(p.img, FALLBACK_IMG),
  fb: safeUrl(p.fb || p.img, FALLBACK_IMG),
  stock: Number.isFinite(Number(p.stock)) ? Math.max(0, Number(p.stock)) : 25,
  tags: Array.isArray(p.tags) && p.tags.length ? p.tags : [p.category || "Face"],
  swatches: Array.isArray(p.swatches) && p.swatches.length
    ? p.swatches.map(s => ({ name: String(s.name || "Shade"), hex: safeHex(s.hex) }))
    : [{ name: "Original", hex: "#ef1c78" }]
});

const savedProducts = loadState("products", null, true);
const savedSettings = loadState("settings", null, true);

let state = {
  products: Array.isArray(savedProducts) && savedProducts.length
    ? savedProducts.map(normalizeProduct)
    : cloneDefaultProducts(),
  settings: { ...DEFAULT_SETTINGS, ...(savedSettings || {}) },
  promoCodes: loadState("promos", DEFAULT_PROMO_CODES, true),
  appliedPromo: loadState("applied_promo", null),
  reviews: loadState("reviews", DEFAULT_REVIEWS, true),
  auditLog: loadState("audit", [], true),
  cart: loadState("cart", []),
  wishlist: loadState("wish", []),
  orders: loadState("orders", [], true),
  subscribers: loadState("subs", []),
  rewardsPoints: loadState("pts", 120),
  category: "All",
  searchQuery: "",
  sort: "featured",
  savedOnly: false,
  selectedShadeByProduct: {}
};

function logSecurityEvent(type, severity, details) {
  const entry = {
    id: "SEC-" + Date.now().toString(36).toUpperCase(),
    time: new Date().toLocaleString(),
    type,
    severity,
    details: String(details)
  };
  state.auditLog.unshift(entry);
  if (state.auditLog.length > 80) state.auditLog.length = 80;
  saveState("audit", state.auditLog, true);
}

if (tamperAlerts.length) {
  logSecurityEvent("TAMPER_DETECTED", "HIGH", `Reset modified local data for: ${tamperAlerts.join(", ")}`);
}

function syncDefaultShades() {
  state.products.forEach(p => {
    const valid = p.swatches.some(s => s.name === state.selectedShadeByProduct[p.id]);
    if (!valid && p.swatches[0]) {
      state.selectedShadeByProduct[p.id] = p.swatches[0].name;
    }
  });
}

function applyStoreSettings() {
  if ($("announce-text")) {
    $("announce-text").textContent = state.settings.announceText;
  }
  if ($("trust-shipping-text")) {
    $("trust-shipping-text").textContent = `Free shipping over ${money(state.settings.freeShippingThreshold)}`;
  }
}

syncDefaultShades();
applyStoreSettings();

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

// Totals calculation (including Holiday Set & Promo Code discounts)
function getTotals() {
  let subtotal = 0;
  let holidayDiscount = 0;
  state.cart.forEach(item => {
    const p = state.products.find(x => x.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    if (p.holidaySet) {
      holidayDiscount += lineTotal * state.settings.holidayExtraDiscount;
    }
  });
  const afterHoliday = Math.max(0, subtotal - holidayDiscount);
  const activePromo = state.promoCodes.find(c => c.active && c.code === state.appliedPromo);
  const promoDiscount = activePromo ? afterHoliday * (activePromo.percent / 100) : 0;
  const afterDiscount = Math.max(0, afterHoliday - promoDiscount);
  const shipping = afterDiscount === 0 || afterDiscount >= state.settings.freeShippingThreshold ? 0 : state.settings.shippingFee;
  return {
    subtotal,
    holidayDiscount,
    promoDiscount,
    appliedPromo: activePromo ? activePromo.code : null,
    appliedPromoPct: activePromo ? activePromo.percent : 0,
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

  let list = state.products.filter(p => {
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
    const isSoldOut = p.stock <= 0;
    const cartLine = state.cart.find(x => x.id === p.id && x.shade === activeShade);

    const card = document.createElement("article");
    card.className = animate ? "product-card" : "product-card in-view";
    card.style.setProperty("--stagger", `${(idx % 4) * 70}ms`);

    card.innerHTML = `
      <div class="card-media" data-open>
        <img src="${esc(safeUrl(p.img))}" data-fb="${esc(safeUrl(p.fb))}" alt="${esc(p.title)}" width="400" height="420" loading="lazy" decoding="async">
        ${isSoldOut ? `<span class="card-badge sold-out">SOLD OUT</span>` : p.badge ? `<span class="card-badge">${esc(p.badge)}</span>` : ""}
        ${discountPct ? `<span class="discount-badge">-${discountPct}%</span>` : ""}
        <button class="wish-heart ${isSaved ? "saved" : ""}" type="button" aria-label="${isSaved ? "Remove from saved" : "Save item"}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <div class="card-rating">
          <span class="stars" aria-label="Rated ${p.rating} out of 5">★★★★★</span>
          <span class="review-count">${p.rating} (${p.reviews})</span>
        </div>
        <h3 class="card-title" data-open>${esc(p.title)}</h3>
        <p class="card-subtitle">${esc(p.subtitle)}</p>
        <div class="swatch-row" role="radiogroup" aria-label="Choose shade for ${esc(p.title)}">
          ${p.swatches.map(s => `
            <button
              type="button"
              class="swatch-dot ${s.name === activeShade ? "active" : ""}"
              style="--sw:${safeHex(s.hex)}"
              data-shade="${esc(s.name)}"
              title="${esc(s.name)}"
              aria-label="Shade ${esc(s.name)}"
              aria-checked="${s.name === activeShade ? "true" : "false"}"
            ></button>
          `).join("")}
          <span class="swatch-name">${esc(activeShade)}</span>
        </div>
        ${!isSoldOut && p.stock <= 5 ? `<p class="stock-low-note">Only ${p.stock} left in stock</p>` : ""}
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
    if (isSoldOut) {
      actionWrap.innerHTML = `<button type="button" class="add-bag-btn" disabled>Sold out</button>`;
    } else if (cartLine) {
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
        if (addToCart(p.id, activeShade, 1)) {
          showToast(`Added ${p.title} (${activeShade}) to bag`);
        }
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

// Cart & Wishlist Operations (stock-enforced)
function getProductCartQty(id) {
  return state.cart.filter(x => x.id === id).reduce((sum, x) => sum + x.qty, 0);
}

function addToCart(id, shade, qty = 1) {
  const p = state.products.find(x => x.id === id);
  if (!p || p.stock <= 0) {
    showToast("This item is currently sold out");
    return false;
  }
  const inBag = getProductCartQty(id);
  const allowed = Math.max(0, p.stock - inBag);
  if (allowed <= 0) {
    showToast(`Only ${p.stock} available in stock`);
    return false;
  }
  const addQty = Math.min(qty, allowed);
  if (addQty < qty) {
    showToast(`Added ${addQty} (max available stock reached)`);
  }
  const existing = state.cart.find(x => x.id === id && x.shade === shade);
  if (existing) existing.qty += addQty;
  else state.cart.push({ id, shade, qty: addQty });
  persistAndSync(true);
  return true;
}

function updateCartQty(id, shade, delta) {
  const item = state.cart.find(x => x.id === id && x.shade === shade);
  if (!item) return;
  if (delta > 0) {
    const p = state.products.find(x => x.id === id);
    if (p && getProductCartQty(id) + delta > p.stock) {
      showToast(`Only ${p.stock} available in stock`);
      return;
    }
  }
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
  const { subtotal, holidayDiscount, promoDiscount, appliedPromo, appliedPromoPct, afterDiscount, shipping, total, count } = getTotals();
  $("drawer-count").textContent = `${count} ${count === 1 ? "item" : "items"}`;

  const container = $("drawer-items");
  if (!state.cart.length) {
    container.innerHTML = `<div class="empty-state"><p>Your bag is empty.</p><button class="btn btn-pink btn-sm" id="drawer-browse" type="button">Explore fresh drops</button></div>`;
    $("drawer-browse").onclick = () => { closeAllOverlays(); scrollToSection("shop"); };
  } else {
    container.innerHTML = "";
    state.cart.forEach(item => {
      const p = state.products.find(x => x.id === item.id);
      if (!p) return;
      const discountPct = Math.round(state.settings.holidayExtraDiscount * 100);
      const row = document.createElement("div");
      row.className = "bag-line";
      row.innerHTML = `
        <img src="${esc(safeUrl(p.img))}" data-fb="${esc(safeUrl(p.fb))}" alt="${esc(p.title)}">
        <div class="bag-line-info">
          <h4>${esc(p.title)}</h4>
          <div class="bag-line-meta">Shade: ${esc(item.shade)}${p.holidaySet && discountPct > 0 ? ` · ${discountPct}% Holiday Set off` : ""}</div>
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

  // Promo code pill
  const promoStatus = $("promo-status");
  if (appliedPromo) {
    promoStatus.hidden = false;
    promoStatus.innerHTML = `<span>Promo <strong>${esc(appliedPromo)}</strong> (${appliedPromoPct}% off) applied</span><button type="button" id="promo-remove-btn" aria-label="Remove promo code">✕</button>`;
    $("promo-remove-btn").onclick = () => {
      state.appliedPromo = null;
      saveState("applied_promo", null);
      if ($("promo-feedback")) $("promo-feedback").textContent = "";
      renderDrawer();
      showToast("Promo code removed");
    };
  } else {
    promoStatus.hidden = true;
  }

  // Shipping meter
  const threshold = state.settings.freeShippingThreshold;
  const remaining = Math.max(0, threshold - afterDiscount);
  $("shipping-text").innerHTML = afterDiscount === 0
    ? `Free shipping on orders over <strong>${money(threshold)}</strong>.`
    : remaining === 0
      ? `✨ You've unlocked <strong>free shipping</strong>!`
      : `Add <strong>${money(remaining)}</strong> more for <strong>free shipping</strong>.`;
  $("shipping-fill").style.width = `${threshold > 0 ? Math.min(100, (afterDiscount / threshold) * 100) : 100}%`;

  // Totals
  const discountPctLabel = Math.round(state.settings.holidayExtraDiscount * 100);
  $("drawer-totals").innerHTML = `
    <div class="totals-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
    ${holidayDiscount > 0 ? `<div class="totals-row discount"><span>Holiday Sets (${discountPctLabel}% off)</span><span>−${money(holidayDiscount)}</span></div>` : ""}
    ${promoDiscount > 0 ? `<div class="totals-row discount"><span>Promo ${esc(appliedPromo)} (${appliedPromoPct}% off)</span><span>−${money(promoDiscount)}</span></div>` : ""}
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

function openModal(html, size = false) {
  const modal = $("modal");
  const sizeClass = size === "admin" ? " modal-admin" : size === true || size === "sm" ? " sm" : "";
  modal.className = "modal" + sizeClass;
  modal.innerHTML = html + `<button class="modal-close" id="modal-close-btn" type="button" aria-label="Close modal">✕</button>`;
  modal.hidden = false;
  $("overlay").hidden = false;
  document.body.style.overflow = "hidden";
  $("modal-close-btn").onclick = closeAllOverlays;
}

function closeAllOverlays() {
  stopAdminTimers();
  $("bag-drawer").classList.remove("open");
  $("bag-drawer").setAttribute("aria-hidden", "true");
  $("modal").hidden = true;
  $("overlay").hidden = true;
  document.body.style.overflow = "";
}

// Product Detail Modal with Customer Reviews
function openProductModal(p) {
  let chosenShade = state.selectedShadeByProduct[p.id] || p.swatches[0].name;
  let qty = 1;
  const discountPct = p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const productReviews = state.reviews[p.id] || [];
  const reviewsHtml = productReviews.length
    ? productReviews.map(r => `
        <div class="review-card">
          <div class="review-card-top">
            <strong>${esc(r.author)}</strong>
            <span style="color:var(--pink);font-size:12px">${"★".repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)))} · ${esc(r.date)}</span>
          </div>
          <div style="color:var(--ink-2)">${esc(r.text)}</div>
        </div>
      `).join("")
    : `<p style="font-size:13px;color:var(--muted);margin:0 0 12px">No written reviews yet. Be the first to review!</p>`;

  openModal(`
    <div class="detail-grid">
      <div class="detail-img">
        <img src="${esc(safeUrl(p.img))}" data-fb="${esc(safeUrl(p.fb))}" alt="${esc(p.title)}">
      </div>
      <div class="detail-info">
        <span class="section-eyebrow">${esc(p.category.toUpperCase())}${p.holidaySet ? ` · EXTRA ${Math.round(state.settings.holidayExtraDiscount * 100)}% OFF AT CHECKOUT` : ""}</span>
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
              <span class="opt-dot" style="background:${safeHex(s.hex)}"></span>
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
          <button type="button" class="btn btn-pink btn-lg" id="m-add" style="flex:1" ${p.stock <= 0 ? "disabled" : ""}>${p.stock <= 0 ? "Sold out" : "Add to bag"}</button>
        </div>
        <p style="font-size:12px;color:var(--muted);margin:14px 0 0">${p.stock > 0 ? `${p.stock} in stock · ` : "Currently out of stock · "}Vegan · Cruelty-free · Free returns for 30 days</p>

        <div class="reviews-box">
          <div class="reviews-header">
            <h4>Customer Reviews</h4>
            <span style="font-size:12px;color:var(--muted)">${productReviews.length} verified</span>
          </div>
          <div class="review-list">${reviewsHtml}</div>
          <form class="form-stack" id="review-form" style="gap:8px" novalidate>
            <div class="form-row-2">
              <input class="field-input" id="rev-author" placeholder="Your name" maxlength="40" required style="padding:8px 12px;font-size:13px">
              <select class="field-input" id="rev-rating" aria-label="Rating" style="padding:8px 12px;font-size:13px">
                <option value="5">★★★★★ (5/5)</option>
                <option value="4">★★★★☆ (4/5)</option>
                <option value="3">★★★☆☆ (3/5)</option>
              </select>
            </div>
            <div style="display:flex;gap:8px">
              <input class="field-input" id="rev-text" placeholder="Share how this shade wears..." maxlength="200" required style="flex:1;padding:8px 12px;font-size:13px">
              <button type="submit" class="btn btn-outline btn-sm">Post</button>
            </div>
            <div class="inline-feedback" id="rev-feedback" role="status" aria-live="polite"></div>
          </form>
        </div>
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
  $("m-inc").onclick = () => { qty = Math.min(Math.max(1, p.stock), qty + 1); $("m-qty").textContent = qty; };
  $("m-add").onclick = () => {
    if (addToCart(p.id, chosenShade, qty)) {
      closeAllOverlays();
      showToast(`Added ${qty} × ${p.title} (${chosenShade}) to bag`);
    }
  };
  $("review-form").onsubmit = e => {
    e.preventDefault();
    const author = $("rev-author").value.trim();
    const text = $("rev-text").value.trim();
    const rating = Math.min(5, Math.max(1, Number($("rev-rating").value) || 5));
    if (author.length < 2 || text.length < 4) {
      $("rev-feedback").className = "inline-feedback err";
      $("rev-feedback").textContent = "Please enter your name (2+ characters) and a short review.";
      showToast("Please enter your name and a short review");
      return;
    }
    const list = state.reviews[p.id] || [];
    list.unshift({ author, rating, text, date: new Date().toLocaleDateString() });
    state.reviews[p.id] = list.slice(0, 20);
    p.reviews = (p.reviews || 0) + 1;
    p.rating = Number((((p.rating || 4.8) * Math.max(1, p.reviews - 1) + rating) / p.reviews).toFixed(1));
    saveState("reviews", state.reviews, true);
    saveState("products", state.products, true);
    renderProducts(false);
    openProductModal(p);
    showToast("Thank you for your review ✨");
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
      const findById = id => state.products.find(p => p.id === id);
      const rec = (
        answers.finish === "Sheer Jelly Tint"
          ? findById(1)
          : answers.finish === "Velvet Matte"
            ? findById(3)
            : answers.vibe === "Holiday Party" || answers.vibe === "Gift Set"
              ? findById(2)
              : findById(4)
      ) || state.products[0];
      if (!rec) {
        closeAllOverlays();
        showToast("No products available right now");
        return;
      }
      const matchedShade = rec.swatches[Math.min(rec.swatches.length - 1, answers.tone === "Deep" || answers.tone === "Tan" ? rec.swatches.length - 1 : 0)];

      openModal(`
        <div>
          <span class="section-eyebrow">YOUR SHADE MATCH</span>
          <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;margin:0 0 8px">We matched you to ${esc(matchedShade.name)}!</h3>
          <p style="color:var(--ink-2);font-size:14px;margin:0 0 18px">
            Based on your <strong>${esc(answers.tone || "Medium")}</strong> skin tone and <strong>${esc(answers.undertone || "Neutral")}</strong> undertone.
          </p>
          <div style="display:flex;gap:16px;align-items:center;background:var(--surface);padding:16px;border-radius:16px;margin-bottom:20px">
            <img src="${esc(safeUrl(rec.img))}" alt="${esc(rec.title)}" style="width:76px;height:76px;object-fit:cover;border-radius:12px">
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

// Checkout Flow (anti-bot honeypot, input validation, inventory decrement)
let lastCheckoutSubmit = 0;
function openCheckout() {
  $("bag-drawer").classList.remove("open");
  const { total, count, appliedPromo } = getTotals();
  openModal(`
    <form class="form-stack" id="checkout-form" novalidate>
      <span class="section-eyebrow">EXPRESS CHECKOUT</span>
      <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 4px">Complete your order (${count} ${count === 1 ? "item" : "items"})</h3>
      <input type="text" id="co-hp" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form-row-2">
        <label class="field-label">Full name<input class="field-input" id="co-name" required maxlength="80" placeholder="Full name"></label>
        <label class="field-label">Email<input class="field-input" id="co-email" type="email" required maxlength="100" placeholder="name@email.com"></label>
      </div>
      <label class="field-label">Shipping address<input class="field-input" id="co-addr" required maxlength="140" placeholder="Street address and apartment"></label>
      <div class="form-row-2">
        <label class="field-label">City<input class="field-input" id="co-city" required maxlength="60" placeholder="City"></label>
        <label class="field-label">ZIP code<input class="field-input" id="co-zip" maxlength="10" required placeholder="Postal code"></label>
      </div>
      <div class="form-error" id="co-err"></div>
      <button type="submit" class="btn btn-pink btn-full">Place order · ${money(total)}</button>
    </form>
  `, true);

  $("checkout-form").onsubmit = e => {
    e.preventDefault();
    if ($("co-hp").value.trim()) {
      logSecurityEvent("BOT_BLOCKED", "WARN", "Automated checkout submission blocked by honeypot.");
      closeAllOverlays();
      return;
    }
    const now = Date.now();
    if (now - lastCheckoutSubmit < 2000) {
      $("co-err").textContent = "Please wait a moment before submitting again.";
      return;
    }
    const name = $("co-name").value.trim();
    const email = $("co-email").value.trim();
    const addr = $("co-addr").value.trim();
    const city = $("co-city").value.trim();
    const zip = $("co-zip").value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validZip = /^[A-Za-z0-9\-\s]{3,10}$/.test(zip);
    if (name.length < 2 || !validEmail || addr.length < 5 || city.length < 2 || !validZip) {
      $("co-err").textContent = "Please fill in a valid name, email, address, city, and ZIP code.";
      return;
    }
    lastCheckoutSubmit = now;
    const orderId = "PG-" + now.toString().slice(-6);
    const earned = Math.round(total);
    const lineItems = state.cart.map(item => {
      const p = state.products.find(x => x.id === item.id);
      if (p) p.stock = Math.max(0, p.stock - item.qty);
      return p ? { id: p.id, title: p.title, shade: item.shade, qty: item.qty, price: p.price } : null;
    }).filter(Boolean);
    state.orders.unshift({
      id: orderId,
      total,
      items: count,
      date: new Date().toLocaleDateString(),
      customerName: name,
      email,
      city,
      promoCode: appliedPromo,
      status: "Pending",
      lineItems
    });
    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: orderId,
        customer: name,
        email,
        total,
        status: "Pending",
        items: lineItems
      })
    }).catch((err) => console.error("Order sync failed:", err));
    state.rewardsPoints += earned;
    state.cart = [];
    state.appliedPromo = null;
    saveState("products", state.products, true);
    saveState("orders", state.orders, true);
    saveState("pts", state.rewardsPoints);
    saveState("applied_promo", null);
    persistAndSync(false);

    openModal(`
      <div style="text-align:center;padding:12px 6px">
        <div style="width:56px;height:56px;border-radius:50%;background:var(--blush);color:var(--pink);display:grid;place-items:center;margin:0 auto 14px;font-size:24px;font-weight:700">✓</div>
        <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;margin:0 0 8px">Order confirmed!</h3>
        <p style="color:var(--ink-2);margin:0 0 12px">Thank you, <strong>${esc(name)}</strong>. Order <strong>${orderId}</strong> is confirmed and being prepared.</p>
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
    ? state.orders.map(o => {
      const itemsText = Array.isArray(o.lineItems) && o.lineItems.length
        ? o.lineItems.map(li => `${li.qty}× ${li.title} (${li.shade})`).join(" · ")
        : `${o.items} items`;
      return `
          <div class="order-detail-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
              <span><strong>${esc(o.id)}</strong> <span class="admin-badge ${getOrderBadgeClass(o.status || "Pending")}" style="margin-left:6px">${esc(o.status || "Pending")}</span></span>
              <strong>${money(o.total)}</strong>
            </div>
            <div style="color:var(--ink-2);font-size:12.5px">${esc(itemsText)}</div>
            <div style="color:var(--muted);font-size:12px;margin-top:4px">${esc(o.date)}${o.city ? ` · ${esc(o.city)}` : ""}${o.promoCode ? ` · Promo: ${esc(o.promoCode)}` : ""}</div>
          </div>
        `;
    }).join("")
    : `<p style="color:var(--muted);font-size:14px">No orders placed yet.</p>`;
  openModal(`
    <div>
      <span class="section-eyebrow">YOUR ACCOUNT</span>
      <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 14px">Recent Orders &amp; Saved</h3>
      <div style="display:grid;gap:10px;margin-bottom:18px;max-height:300px;overflow-y:auto">${ordersHtml}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-outline btn-sm" id="acc-view-saved">View ${state.wishlist.length} saved items</button>
        <button type="button" class="btn btn-outline btn-sm" id="acc-open-admin">Open Admin Panel</button>
      </div>
    </div>
  `, true);
  $("acc-view-saved").onclick = () => {
    closeAllOverlays();
    state.savedOnly = true;
    $("saved-filter-btn").setAttribute("aria-pressed", "true");
    renderProducts();
    scrollToSection("shop");
  };
  $("acc-open-admin").onclick = () => openAdminPanel("overview");
}

// =========================================================
// Admin Panel & Security System
// =========================================================
const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const PRODUCT_CATEGORIES = ["Sets", "Face", "Lips", "Eyes"];
const PRODUCT_TAG_OPTIONS = ["New Sticks", "Best Sellers", "Face", "Lips", "Eyes", "Sets"];
const PRODUCT_BADGE_OPTIONS = ["", "NEW", "BEST SELLER", "CUSTOMIZABLE", "LIMITED"];

const DEFAULT_AUTH_CONFIG = {
  email: "admin@gmail.com",
  hash: "3de04ba7e93f441207b390f667c4818598976ac70f80dac3390d57c8ca84ad6b",
  pinEnabled: false,
  pinHash: null,
  sessionMinutes: 15
};
const ADMIN_SESSION_KEY = `${CFG.storageKey}_admin_session_v2`;

const getAuthConfig = () => ({ ...DEFAULT_AUTH_CONFIG, ...(loadState("auth_cfg", null, true) || {}) });
const saveAuthConfig = cfg => saveState("auth_cfg", cfg, true);

const getLockState = () => loadState("sec_lock", { failures: 0, lockUntil: 0 }, true);
const saveLockState = lock => saveState("sec_lock", lock, true);

const constantTimeEqual = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

const hashCredential = async (email, secret) => sha256Async(`${SEC_SALT}:${email.trim().toLowerCase()}:${secret}`);

const randomToken = () => {
  if (window.crypto?.getRandomValues) {
    const arr = new Uint8Array(16);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, b => b.toString(16).padStart(2, "0")).join("");
  }
  return sha256Sync(`${Date.now()}:${Math.random()}`);
};

const readAdminSession = () => {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const sess = JSON.parse(raw);
    const expectedSig = sha256Sync(`${INTEGRITY_KEY}:sess:${sess.token}:${sess.email}:${sess.expiresAt}`);
    if (!constantTimeEqual(String(sess.sig || ""), expectedSig)) return null;
    return sess;
  } catch {
    return adminState.session;
  }
};

const writeAdminSession = email => {
  const cfg = getAuthConfig();
  const token = randomToken();
  const expiresAt = Date.now() + cfg.sessionMinutes * 60 * 1000;
  const sig = sha256Sync(`${INTEGRITY_KEY}:sess:${token}:${email}:${expiresAt}`);
  const sess = { token, email, expiresAt, sig };
  adminState.session = sess;
  try {
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sess));
  } catch { /* ignore storage restrictions */ }
};

const clearAdminSession = () => {
  adminState.session = null;
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch { /* ignore */ }
};

const isAdminAuthenticated = () => {
  const sess = readAdminSession();
  if (!sess) return false;
  if (Date.now() >= sess.expiresAt) {
    clearAdminSession();
    logSecurityEvent("SESSION_EXPIRED", "WARN", "Admin session auto-locked after inactivity timeout.");
    return false;
  }
  return true;
};

const refreshAdminSession = () => {
  const sess = readAdminSession();
  if (!sess) return;
  const cfg = getAuthConfig();
  sess.expiresAt = Date.now() + cfg.sessionMinutes * 60 * 1000;
  sess.sig = sha256Sync(`${INTEGRITY_KEY}:sess:${sess.token}:${sess.email}:${sess.expiresAt}`);
  adminState.session = sess;
  try {
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sess));
  } catch { /* ignore */ }
};

const formatRemaining = ms => {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}m ${String(s).padStart(2, "0")}s`;
};

const adminState = {
  session: null,
  tab: "overview",
  productSearch: "",
  productCategory: "All",
  orderFilter: "All",
  editingProductId: null,
  confirmReset: false,
  sessionTimerId: null,
  lockTimerId: null
};

function stopAdminTimers() {
  if (adminState.sessionTimerId) {
    clearInterval(adminState.sessionTimerId);
    adminState.sessionTimerId = null;
  }
  if (adminState.lockTimerId) {
    clearInterval(adminState.lockTimerId);
    adminState.lockTimerId = null;
  }
}

function syncCatalogToStorefront() {
  const validIds = new Set(state.products.map(p => p.id));
  state.cart = state.cart.filter(item => validIds.has(item.id));
  state.wishlist = state.wishlist.filter(id => validIds.has(id));
  syncDefaultShades();
  saveState("products", state.products, true);
  saveState("cart", state.cart);
  saveState("wish", state.wishlist);
  syncHeaderBadges(false);
  renderDrawer();
  renderProducts(false);
}

function getStockBadge(stock) {
  if (stock <= 0) return `<span class="admin-badge danger">Out of stock</span>`;
  if (stock <= 5) return `<span class="admin-badge warn">Low (${stock})</span>`;
  return `<span class="admin-badge ok">In stock (${stock})</span>`;
}

function getOrderBadgeClass(status) {
  if (status === "Delivered") return "ok";
  if (status === "Shipped") return "pink";
  if (status === "Cancelled") return "danger";
  if (status === "Processing") return "warn";
  return "neutral";
}

function renderAdminOverview() {
  const totalRevenue = state.orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const avgOrder = state.orders.length ? totalRevenue / state.orders.length : 0;
  const pendingOrders = state.orders.filter(o => (o.status || "Pending") === "Pending").length;
  const lowOrOut = state.products.filter(p => p.stock <= 5).length;

  const categoryCounts = PRODUCT_CATEGORIES.map(cat => ({
    cat,
    count: state.products.filter(p => p.category === cat).length
  }));
  const maxCatCount = Math.max(1, ...categoryCounts.map(c => c.count));

  const recentOrdersHtml = state.orders.length
    ? state.orders.slice(0, 5).map(o => `
        <div class="admin-sub-row">
          <div>
            <strong>${esc(o.id)}</strong>
            <span class="admin-prod-sub"> · ${esc(o.customerName || "Guest")} · ${o.items} items</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="admin-badge ${getOrderBadgeClass(o.status || "Pending")}">${esc(o.status || "Pending")}</span>
            <strong>${money(o.total)}</strong>
          </div>
        </div>
      `).join("")
    : `<p style="color:var(--muted);font-size:13.5px;margin:0">No orders placed yet. Try completing a demo checkout from the storefront!</p>`;

  return `
    <div class="admin-kpi-grid">
      <div class="admin-kpi-card highlight">
        <div class="admin-kpi-label">Total Revenue</div>
        <div class="admin-kpi-value">${money(totalRevenue)}</div>
        <div class="admin-kpi-meta">${state.orders.length ? `Avg order ${money(avgOrder)}` : "No orders yet"}</div>
      </div>
      <div class="admin-kpi-card">
        <div class="admin-kpi-label">Orders</div>
        <div class="admin-kpi-value">${state.orders.length}</div>
        <div class="admin-kpi-meta">${pendingOrders} pending fulfillment</div>
      </div>
      <div class="admin-kpi-card">
        <div class="admin-kpi-label">Catalog</div>
        <div class="admin-kpi-value">${state.products.length}</div>
        <div class="admin-kpi-meta">${lowOrOut} low or out of stock</div>
      </div>
      <div class="admin-kpi-card">
        <div class="admin-kpi-label">Subscribers</div>
        <div class="admin-kpi-value">${state.subscribers.length}</div>
        <div class="admin-kpi-meta">${state.rewardsPoints} customer Glow Pts</div>
      </div>
    </div>

    <div class="admin-overview-grid">
      <div class="admin-panel-card">
        <h4>Catalog by Category</h4>
        <div class="admin-bar-list">
          ${categoryCounts.map(c => `
            <div class="admin-bar-row">
              <span>${esc(c.cat)}</span>
              <div class="admin-bar-track">
                <div class="admin-bar-fill" style="width:${(c.count / maxCatCount) * 100}%"></div>
              </div>
              <strong style="text-align:right">${c.count}</strong>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="admin-panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h4 style="margin:0">Recent Orders</h4>
          <button type="button" class="admin-icon-action" data-admin-go="orders">View all</button>
        </div>
        <div class="admin-list-stack">${recentOrdersHtml}</div>
      </div>
    </div>
  `;
}

function renderAdminProductForm() {
  const isNew = adminState.editingProductId === "new";
  const existing = isNew ? null : state.products.find(p => p.id === adminState.editingProductId);
  const draft = existing || {
    title: "",
    subtitle: "",
    category: "Face",
    tags: ["Face", "New Sticks"],
    badge: "NEW",
    price: 28,
    compareAt: "",
    stock: 25,
    holidaySet: false,
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format,compress&fit=crop&w=640&q=75",
    fb: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format,compress&fit=crop&w=640&q=75",
    swatches: [{ name: "Pinkglass", hex: "#ef1c78" }],
    desc: ""
  };

  return `
    <form class="admin-form-card form-stack" id="admin-product-form" novalidate>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <h4 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:17px;margin:0">${isNew ? "Add New Product" : `Edit: ${esc(draft.title)}`}</h4>
        <button type="button" class="admin-icon-action" id="admin-cancel-prod">← Back to list</button>
      </div>

      <div class="admin-preview-box">
        <img id="ap-img-preview" src="${esc(draft.img)}" data-fb="${esc(draft.fb)}" alt="Product preview">
        <div style="font-size:13px;color:var(--ink-2)">
          <strong>Live Image Preview</strong>
          <div style="color:var(--muted);font-size:12px">Paste any valid HTTPS image URL below to preview.</div>
        </div>
      </div>

      <div class="admin-form-grid">
        <label class="field-label">Product title<input class="field-input" id="ap-title" required value="${esc(draft.title)}" placeholder="Dewy Lip & Cheek Balm"></label>
        <label class="field-label">Subtitle<input class="field-input" id="ap-subtitle" required value="${esc(draft.subtitle)}" placeholder="Sheer buildable glow"></label>
      </div>

      <div class="admin-form-grid">
        <label class="field-label">Category
          <select class="field-input" id="ap-category">
            ${PRODUCT_CATEGORIES.map(c => `<option value="${c}" ${draft.category === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </label>
        <label class="field-label">Badge
          <select class="field-input" id="ap-badge">
            ${PRODUCT_BADGE_OPTIONS.map(b => `<option value="${b}" ${(draft.badge || "") === b ? "selected" : ""}>${b || "None"}</option>`).join("")}
          </select>
        </label>
      </div>

      <div class="admin-form-grid">
        <label class="field-label">Price ($)<input class="field-input" id="ap-price" type="number" min="1" step="0.01" required value="${esc(draft.price)}"></label>
        <label class="field-label">Compare-at price ($ optional)<input class="field-input" id="ap-compare" type="number" min="0" step="0.01" value="${draft.compareAt ? esc(draft.compareAt) : ""}" placeholder="Leave blank if none"></label>
      </div>

      <div class="admin-form-grid">
        <label class="field-label">Stock quantity<input class="field-input" id="ap-stock" type="number" min="0" step="1" required value="${esc(draft.stock)}"></label>
        <label class="field-label">Primary image URL<input class="field-input" id="ap-img" type="url" required value="${esc(draft.img)}"></label>
      </div>

      <label class="field-label">Description<input class="field-input" id="ap-desc" required value="${esc(draft.desc)}" placeholder="Describe formula, finish, and wear time..."></label>

      <div>
        <div class="field-label" style="margin-bottom:8px">Storefront Filter Tags</div>
        <div class="admin-tag-grid">
          ${PRODUCT_TAG_OPTIONS.map(tag => `
            <label class="admin-check-pill">
              <input type="checkbox" name="ap-tags" value="${tag}" ${draft.tags.includes(tag) ? "checked" : ""}>
              <span>${tag}</span>
            </label>
          `).join("")}
          <label class="admin-check-pill">
            <input type="checkbox" id="ap-holiday" ${draft.holidaySet ? "checked" : ""}>
            <span>Holiday Set (${Math.round(state.settings.holidayExtraDiscount * 100)}% off)</span>
          </label>
        </div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="field-label" style="margin:0">Shades / Swatches</span>
          <button type="button" class="admin-icon-action" id="ap-add-swatch">+ Add shade</button>
        </div>
        <div class="admin-swatch-list" id="ap-swatch-list">
          ${draft.swatches.map(s => `
            <div class="admin-swatch-row">
              <input type="color" class="admin-color-input" value="${esc(s.hex)}" aria-label="Shade color">
              <input type="text" class="field-input ap-swatch-name" value="${esc(s.name)}" placeholder="Shade name" required>
              <button type="button" class="admin-icon-action delete ap-remove-swatch">Remove</button>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="form-error" id="ap-err"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">
        <button type="button" class="btn btn-outline btn-sm" id="admin-cancel-prod-2">Cancel</button>
        <button type="submit" class="btn btn-pink btn-sm">${isNew ? "Create Product" : "Save Changes"}</button>
      </div>
    </form>
  `;
}

function renderAdminProducts() {
  if (adminState.editingProductId !== null) {
    return renderAdminProductForm();
  }

  const q = adminState.productSearch.trim().toLowerCase();
  const filtered = state.products.filter(p => {
    const matchCat = adminState.productCategory === "All" || p.category === adminState.productCategory;
    const matchQ = !q || (p.title + " " + p.subtitle + " " + p.category).toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return `
    <div class="admin-toolbar">
      <div class="admin-search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input id="admin-prod-search" type="search" placeholder="Search catalog..." value="${esc(adminState.productSearch)}">
      </div>
      <select id="admin-prod-cat" class="sort-select" aria-label="Filter catalog category">
        <option value="All">All Categories</option>
        ${PRODUCT_CATEGORIES.map(c => `<option value="${c}" ${adminState.productCategory === c ? "selected" : ""}>${c}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-pink btn-sm" id="admin-new-prod-btn">+ Add Product</button>
    </div>

    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map(p => `
            <tr>
              <td>
                <div class="admin-prod-cell">
                  <img class="admin-thumb" src="${esc(p.img)}" data-fb="${esc(p.fb)}" alt="${esc(p.title)}">
                  <div>
                    <div class="admin-prod-name">${esc(p.title)}</div>
                    <div class="admin-prod-sub">${esc(p.subtitle)} · ${p.swatches.length} shades</div>
                  </div>
                </div>
              </td>
              <td>
                <span class="admin-badge neutral">${esc(p.category)}</span>
                ${p.holidaySet ? `<span class="admin-badge pink" style="margin-left:4px">Holiday</span>` : ""}
              </td>
              <td>
                <strong>${money(p.price)}</strong>
                ${p.compareAt ? `<span class="admin-prod-sub" style="text-decoration:line-through;margin-left:4px">${money(p.compareAt)}</span>` : ""}
              </td>
              <td>${getStockBadge(p.stock)}</td>
              <td>
                <div class="admin-row-actions">
                  <button type="button" class="admin-icon-action" data-edit-prod="${p.id}">Edit</button>
                  <button type="button" class="admin-icon-action" data-dup-prod="${p.id}">Duplicate</button>
                  <button type="button" class="admin-icon-action delete" data-del-prod="${p.id}">Delete</button>
                </div>
              </td>
            </tr>
          `).join("") : `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:28px">No products match your filter.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminOrders() {
  const filtered = state.orders.filter(o => adminState.orderFilter === "All" || (o.status || "Pending") === adminState.orderFilter);

  return `
    <div class="admin-toolbar">
      <div style="font-size:13.5px;color:var(--ink-2)">Showing <strong>${filtered.length}</strong> of ${state.orders.length} orders</div>
      <select id="admin-order-filter" class="sort-select" aria-label="Filter orders by status">
        <option value="All">All Statuses</option>
        ${ORDER_STATUSES.map(s => `<option value="${s}" ${adminState.orderFilter === s ? "selected" : ""}>${s}</option>`).join("")}
      </select>
    </div>

    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map((o, idx) => {
    const realIdx = state.orders.indexOf(o);
    const itemSummary = Array.isArray(o.lineItems) && o.lineItems.length
      ? o.lineItems.map(li => `${li.qty}× ${li.title}`).join(", ")
      : `${o.items} items`;
    const curStatus = o.status || "Pending";
    return `
              <tr>
                <td>
                  <div class="admin-prod-name">${esc(o.id)}</div>
                  <div class="admin-prod-sub">${esc(o.date)}</div>
                </td>
                <td>
                  <div class="admin-prod-name">${esc(o.customerName || "Guest Customer")}</div>
                  <div class="admin-prod-sub">${esc(o.email || "—")}${o.city ? ` · ${esc(o.city)}` : ""}</div>
                </td>
                <td style="max-width:240px">
                  <div class="admin-prod-sub" style="color:var(--ink-2)">${esc(itemSummary)}</div>
                </td>
                <td><strong>${money(o.total)}</strong></td>
                <td>
                  <select class="admin-status-select" data-order-status="${realIdx}" aria-label="Order status for ${esc(o.id)}">
                    ${ORDER_STATUSES.map(s => `<option value="${s}" ${curStatus === s ? "selected" : ""}>${s}</option>`).join("")}
                  </select>
                </td>
                <td>
                  <button type="button" class="admin-icon-action delete" data-del-order="${realIdx}">Delete</button>
                </td>
              </tr>
            `;
  }).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:28px">No orders found for this status.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminSettings() {
  const subsHtml = state.subscribers.length
    ? state.subscribers.map((email, idx) => `
        <div class="admin-sub-row">
          <span>${esc(email)}</span>
          <button type="button" class="admin-icon-action delete" data-del-sub="${idx}">Remove</button>
        </div>
      `).join("")
    : `<p style="color:var(--muted);font-size:13.5px;margin:0">No newsletter signups recorded yet.</p>`;

  const promosHtml = state.promoCodes.length
    ? state.promoCodes.map((c, idx) => `
        <div class="admin-sub-row">
          <span><strong>${esc(c.code)}</strong> · ${c.percent}% off</span>
          <div class="admin-row-actions">
            <button type="button" class="admin-icon-action" data-toggle-promo="${idx}">${c.active ? "Active" : "Paused"}</button>
            <button type="button" class="admin-icon-action delete" data-del-promo="${idx}">Remove</button>
          </div>
        </div>
      `).join("")
    : `<p style="color:var(--muted);font-size:13.5px;margin:0">No promo codes configured.</p>`;

  return `
    <div class="admin-overview-grid">
      <div class="form-stack">
        <form class="admin-panel-card form-stack" id="admin-settings-form">
          <h4 style="margin:0">Storefront &amp; Shipping Settings</h4>
          <label class="field-label">Announcement bar message
            <input class="field-input" id="set-announce" required value="${esc(state.settings.announceText)}">
          </label>
          <div class="admin-form-grid">
            <label class="field-label">Free shipping over ($)
              <input class="field-input" id="set-threshold" type="number" min="0" step="1" required value="${esc(state.settings.freeShippingThreshold)}">
            </label>
            <label class="field-label">Standard shipping fee ($)
              <input class="field-input" id="set-shipfee" type="number" min="0" step="1" required value="${esc(state.settings.shippingFee)}">
            </label>
          </div>
          <label class="field-label">Holiday Set discount (%)
            <input class="field-input" id="set-discount" type="number" min="0" max="90" step="1" required value="${Math.round(state.settings.holidayExtraDiscount * 100)}">
          </label>
          <button type="submit" class="btn btn-pink btn-sm">Save Settings</button>
        </form>

        <div class="admin-panel-card form-stack">
          <h4 style="margin:0">Promo Codes</h4>
          <div class="admin-list-stack">${promosHtml}</div>
          <form id="admin-promo-form" style="display:flex;gap:8px;flex-wrap:wrap" novalidate>
            <input class="field-input" id="new-promo-code" placeholder="CODE (e.g. SPRING10)" maxlength="20" style="flex:1;min-width:120px;text-transform:uppercase">
            <input class="field-input" id="new-promo-pct" type="number" min="1" max="80" placeholder="%" style="width:78px">
            <button type="submit" class="btn btn-outline btn-sm">Add</button>
          </form>
        </div>
      </div>

      <div class="admin-panel-card form-stack">
        <h4 style="margin:0">Newsletter Subscribers (${state.subscribers.length})</h4>
        <div class="admin-list-stack" style="max-height:200px;overflow-y:auto">${subsHtml}</div>
        <hr style="border:0;border-top:1px solid var(--border);margin:6px 0">
        <h4 style="margin:0">Data Backup &amp; Reset</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-outline btn-sm" id="admin-export-btn">Export JSON</button>
          ${adminState.confirmReset
      ? `<button type="button" class="btn btn-pink btn-sm" id="admin-confirm-reset">Confirm Reset Catalog</button>
               <button type="button" class="btn btn-outline btn-sm" id="admin-cancel-reset">Cancel</button>`
      : `<button type="button" class="btn btn-outline btn-sm" id="admin-reset-btn">Reset Catalog Defaults</button>`}
        </div>
      </div>
    </div>
  `;
}

function renderAdminSecurity() {
  const cfg = getAuthConfig();
  const lock = getLockState();
  const sess = readAdminSession();
  const remaining = sess ? formatRemaining(sess.expiresAt - Date.now()) : "0m 00s";

  const auditRows = state.auditLog.length
    ? state.auditLog.slice(0, 30).map(ev => {
      const cls = ev.severity === "HIGH" ? "danger" : ev.severity === "WARN" ? "warn" : "ok";
      return `
          <tr>
            <td style="white-space:nowrap;font-size:12px;color:var(--muted)">${esc(ev.time)}</td>
            <td><strong>${esc(ev.type)}</strong></td>
            <td><span class="admin-badge ${cls}">${esc(ev.severity)}</span></td>
            <td style="color:var(--ink-2)">${esc(ev.details)}</td>
          </tr>
        `;
    }).join("")
    : `<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:22px">No security events logged yet.</td></tr>`;

  return `
    <div class="admin-shield-grid">
      <div class="admin-shield-card">
        <strong>CSP &amp; XSS Hardening</strong>
        <span>Strict script CSP, URL protocol allowlist, and HTML entity escaping on all dynamic views.</span>
      </div>
      <div class="admin-shield-card">
        <strong>Salted SHA-256 &amp; Integrity</strong>
        <span>Credentials hashed with salted SHA-256; stored catalog, orders, and audit logs signed against tampering.</span>
      </div>
      <div class="admin-shield-card">
        <strong>Brute-Force &amp; Idle Lock</strong>
        <span>Auto-lockout after 3 failed logins (${lock.failures} recent failures) · Session expires in <strong id="admin-sec-countdown">${remaining}</strong>.</span>
      </div>
    </div>

    <div class="admin-overview-grid">
      <form class="admin-panel-card form-stack" id="admin-pass-form" novalidate>
        <h4 style="margin:0">Rotate Admin Password</h4>
        <label class="field-label">Current password
          <input class="field-input" id="sec-cur-pass" type="password" required placeholder="Current password">
        </label>
        <div class="admin-form-grid">
          <label class="field-label">New password (min 8 chars)
            <input class="field-input" id="sec-new-pass" type="password" required minlength="8" placeholder="New password">
          </label>
          <label class="field-label">Confirm new password
            <input class="field-input" id="sec-conf-pass" type="password" required minlength="8" placeholder="Confirm password">
          </label>
        </div>
        <div class="form-error" id="sec-pass-err"></div>
        <button type="submit" class="btn btn-pink btn-sm">Update Password</button>
      </form>

      <div class="admin-panel-card form-stack">
        <h4 style="margin:0">2FA Security PIN &amp; Session Policy</h4>
        <form class="form-stack" id="admin-pin-form" style="gap:10px" novalidate>
          <label class="field-label">Optional 6-digit 2FA PIN (${cfg.pinEnabled ? "Currently Enabled" : "Currently Disabled"})
            <input class="field-input" id="sec-pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit PIN to enable">
          </label>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="submit" class="btn btn-outline btn-sm">${cfg.pinEnabled ? "Update 2FA PIN" : "Enable 2FA PIN"}</button>
            ${cfg.pinEnabled ? `<button type="button" class="btn btn-outline btn-sm" id="sec-disable-pin">Disable 2FA</button>` : ""}
          </div>
        </form>
        <div class="admin-form-grid" style="margin-top:6px">
          <label class="field-label">Idle auto-lock timeout
            <select class="field-input" id="sec-timeout-select">
              <option value="5" ${cfg.sessionMinutes === 5 ? "selected" : ""}>5 minutes</option>
              <option value="15" ${cfg.sessionMinutes === 15 ? "selected" : ""}>15 minutes</option>
              <option value="30" ${cfg.sessionMinutes === 30 ? "selected" : ""}>30 minutes</option>
            </select>
          </label>
          <div style="display:flex;align-items:flex-end">
            <button type="button" class="btn btn-outline btn-sm btn-full" id="sec-clear-lock">Clear Login Lockout</button>
          </div>
        </div>
      </div>
    </div>

    <div class="admin-panel-card form-stack">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <h4 style="margin:0">Security Audit Log (${state.auditLog.length})</h4>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-outline btn-sm" id="sec-clear-audit">Clear Log</button>
        </div>
      </div>
      <div class="admin-table-wrap" style="max-height:240px;overflow-y:auto">
        <table class="admin-table">
          <thead>
            <tr><th>Time</th><th>Event</th><th>Severity</th><th>Details</th></tr>
          </thead>
          <tbody>${auditRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function wireAdminEvents() {
  document.querySelectorAll("[data-admin-tab]").forEach(btn => {
    btn.onclick = () => {
      adminState.tab = btn.dataset.adminTab;
      adminState.editingProductId = null;
      adminState.confirmReset = false;
      renderAdminPanel(false);
    };
  });

  document.querySelectorAll("[data-admin-go]").forEach(btn => {
    btn.onclick = () => {
      adminState.tab = btn.dataset.adminGo;
      renderAdminPanel(false);
    };
  });

  if ($("admin-quick-add")) {
    $("admin-quick-add").onclick = () => {
      adminState.tab = "products";
      adminState.editingProductId = "new";
      renderAdminPanel(false);
    };
  }
  if ($("admin-logout-btn")) {
    $("admin-logout-btn").onclick = () => {
      logSecurityEvent("LOGOUT", "INFO", "Admin manually signed out and locked session.");
      clearAdminSession();
      closeAllOverlays();
      showToast("Signed out of Admin");
    };
  }

  // Products tab events
  if ($("admin-prod-search")) {
    $("admin-prod-search").oninput = e => {
      const pos = e.target.selectionStart;
      adminState.productSearch = e.target.value;
      renderAdminPanel(false);
      const inp = $("admin-prod-search");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    };
  }
  if ($("admin-prod-cat")) {
    $("admin-prod-cat").onchange = e => {
      adminState.productCategory = e.target.value;
      renderAdminPanel(false);
    };
  }
  if ($("admin-new-prod-btn")) {
    $("admin-new-prod-btn").onclick = () => {
      adminState.editingProductId = "new";
      renderAdminPanel(false);
    };
  }
  document.querySelectorAll("[data-edit-prod]").forEach(btn => {
    btn.onclick = () => {
      adminState.editingProductId = Number(btn.dataset.editProd);
      renderAdminPanel(false);
    };
  });
  document.querySelectorAll("[data-dup-prod]").forEach(btn => {
    btn.onclick = () => {
      const src = state.products.find(p => p.id === Number(btn.dataset.dupProd));
      if (!src) return;
      const nextId = Math.max(0, ...state.products.map(p => p.id)) + 1;
      state.products.unshift({
        ...src,
        id: nextId,
        title: `${src.title} (Copy)`,
        tags: [...src.tags],
        swatches: src.swatches.map(s => ({ ...s }))
      });
      syncCatalogToStorefront();
      logSecurityEvent("PRODUCT_DUPLICATED", "INFO", `Duplicated product "${src.title}".`);
      renderAdminPanel(false);
      showToast(`Duplicated "${src.title}"`);
    };
  });
  document.querySelectorAll("[data-del-prod]").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.delProd);
      const target = state.products.find(p => p.id === id);
      if (!target) return;
      state.products = state.products.filter(p => p.id !== id);
      syncCatalogToStorefront();
      logSecurityEvent("PRODUCT_DELETED", "WARN", `Deleted product "${target.title}" (#${id}).`);
      renderAdminPanel(false);
      showToast(`Deleted "${target.title}"`);
    };
  });

  // Product Form events
  if ($("admin-product-form")) {
    const cancelFn = () => {
      adminState.editingProductId = null;
      renderAdminPanel(false);
    };
    $("admin-cancel-prod").onclick = cancelFn;
    $("admin-cancel-prod-2").onclick = cancelFn;
    $("ap-img").oninput = e => {
      if (e.target.value.trim()) $("ap-img-preview").src = safeUrl(e.target.value.trim());
    };
    $("ap-add-swatch").onclick = () => {
      const row = document.createElement("div");
      row.className = "admin-swatch-row";
      row.innerHTML = `
        <input type="color" class="admin-color-input" value="#ef1c78" aria-label="Shade color">
        <input type="text" class="field-input ap-swatch-name" value="" placeholder="New shade name" required>
        <button type="button" class="admin-icon-action delete ap-remove-swatch">Remove</button>
      `;
      row.querySelector(".ap-remove-swatch").onclick = () => {
        if ($("ap-swatch-list").children.length > 1) row.remove();
        else showToast("Keep at least one shade");
      };
      $("ap-swatch-list").appendChild(row);
    };
    $("ap-swatch-list").querySelectorAll(".ap-remove-swatch").forEach(btn => {
      btn.onclick = () => {
        if ($("ap-swatch-list").children.length > 1) btn.closest(".admin-swatch-row").remove();
        else showToast("Keep at least one shade");
      };
    });
    $("admin-product-form").onsubmit = e => {
      e.preventDefault();
      const title = $("ap-title").value.trim();
      const subtitle = $("ap-subtitle").value.trim();
      const category = $("ap-category").value;
      const badge = $("ap-badge").value;
      const price = parseFloat($("ap-price").value);
      const compareRaw = $("ap-compare").value.trim();
      const compareAt = compareRaw ? parseFloat(compareRaw) : null;
      const stock = parseInt($("ap-stock").value, 10);
      const img = $("ap-img").value.trim();
      const desc = $("ap-desc").value.trim();
      const holidaySet = $("ap-holiday").checked;
      const tags = Array.from(document.querySelectorAll('input[name="ap-tags"]:checked')).map(el => el.value);
      if (!tags.includes(category)) tags.push(category);

      const swatches = Array.from($("ap-swatch-list").querySelectorAll(".admin-swatch-row")).map(row => ({
        hex: row.querySelector(".admin-color-input").value,
        name: row.querySelector(".ap-swatch-name").value.trim()
      })).filter(s => s.name);

      if (title.length < 2 || !subtitle || !Number.isFinite(price) || price <= 0 || !Number.isFinite(stock) || stock < 0 || !img || !desc || !swatches.length) {
        $("ap-err").textContent = "Please complete all required fields, valid price/stock, and at least one shade name.";
        return;
      }

      if (adminState.editingProductId === "new") {
        const nextId = Math.max(0, ...state.products.map(p => p.id)) + 1;
        state.products.unshift(normalizeProduct({
          id: nextId,
          title,
          subtitle,
          category,
          tags,
          badge: badge || null,
          price,
          compareAt: compareAt && compareAt > price ? compareAt : null,
          stock,
          rating: 5.0,
          reviews: 1,
          holidaySet,
          img,
          fb: img,
          swatches,
          desc
        }));
        logSecurityEvent("PRODUCT_CREATED", "INFO", `Created product "${title}".`);
        showToast(`Created "${title}"`);
      } else {
        const idx = state.products.findIndex(p => p.id === adminState.editingProductId);
        if (idx !== -1) {
          state.products[idx] = normalizeProduct({
            ...state.products[idx],
            title,
            subtitle,
            category,
            tags,
            badge: badge || null,
            price,
            compareAt: compareAt && compareAt > price ? compareAt : null,
            stock,
            holidaySet,
            img,
            swatches,
            desc
          });
          logSecurityEvent("PRODUCT_UPDATED", "INFO", `Updated product "${title}".`);
          showToast(`Updated "${title}"`);
        }
      }
      adminState.editingProductId = null;
      syncCatalogToStorefront();
      renderAdminPanel(false);
    };
  }

  // Orders tab events
  if ($("admin-order-filter")) {
    $("admin-order-filter").onchange = e => {
      adminState.orderFilter = e.target.value;
      renderAdminPanel(false);
    };
  }
  document.querySelectorAll("[data-order-status]").forEach(sel => {
    sel.onchange = e => {
      const idx = Number(sel.dataset.orderStatus);
      if (state.orders[idx]) {
        state.orders[idx].status = e.target.value;
        saveState("orders", state.orders, true);
        logSecurityEvent("ORDER_STATUS_CHANGED", "INFO", `Order ${state.orders[idx].id} set to ${e.target.value}.`);
        showToast(`Order ${state.orders[idx].id} marked ${e.target.value}`);
      }
    };
  });
  document.querySelectorAll("[data-del-order]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.delOrder);
      const removed = state.orders.splice(idx, 1)[0];
      saveState("orders", state.orders, true);
      if (removed) logSecurityEvent("ORDER_DELETED", "WARN", `Deleted order ${removed.id}.`);
      renderAdminPanel(false);
      if (removed) showToast(`Deleted order ${removed.id}`);
    };
  });

  // Settings tab events
  if ($("admin-settings-form")) {
    $("admin-settings-form").onsubmit = e => {
      e.preventDefault();
      const announceText = $("set-announce").value.trim() || DEFAULT_SETTINGS.announceText;
      const freeShippingThreshold = Math.max(0, Number($("set-threshold").value) || 0);
      const shippingFee = Math.max(0, Number($("set-shipfee").value) || 0);
      const discountPct = Math.min(90, Math.max(0, Number($("set-discount").value) || 0));
      state.settings = {
        announceText,
        freeShippingThreshold,
        shippingFee,
        holidayExtraDiscount: discountPct / 100
      };
      saveState("settings", state.settings, true);
      applyStoreSettings();
      renderDrawer();
      logSecurityEvent("SETTINGS_UPDATED", "INFO", "Updated storefront shipping & discount settings.");
      showToast("Store settings saved ✨");
    };
  }
  if ($("admin-promo-form")) {
    $("admin-promo-form").onsubmit = e => {
      e.preventDefault();
      const code = $("new-promo-code").value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
      const percent = Math.min(80, Math.max(1, parseInt($("new-promo-pct").value, 10) || 0));
      if (code.length < 3 || percent < 1) {
        showToast("Enter a valid code (3+ chars) and discount %");
        return;
      }
      if (state.promoCodes.some(c => c.code === code)) {
        showToast("Promo code already exists");
        return;
      }
      state.promoCodes.unshift({ code, percent, active: true });
      saveState("promos", state.promoCodes, true);
      logSecurityEvent("PROMO_UPDATED", "INFO", `Added promo code ${code} (${percent}% off).`);
      renderAdminPanel(false);
      showToast(`Added promo ${code}`);
    };
  }
  document.querySelectorAll("[data-toggle-promo]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.togglePromo);
      if (!state.promoCodes[idx]) return;
      state.promoCodes[idx].active = !state.promoCodes[idx].active;
      saveState("promos", state.promoCodes, true);
      renderDrawer();
      renderAdminPanel(false);
    };
  });
  document.querySelectorAll("[data-del-promo]").forEach(btn => {
    btn.onclick = () => {
      const removed = state.promoCodes.splice(Number(btn.dataset.delPromo), 1)[0];
      saveState("promos", state.promoCodes, true);
      if (removed) logSecurityEvent("PROMO_UPDATED", "WARN", `Removed promo code ${removed.code}.`);
      renderDrawer();
      renderAdminPanel(false);
    };
  });
  document.querySelectorAll("[data-del-sub]").forEach(btn => {
    btn.onclick = () => {
      state.subscribers.splice(Number(btn.dataset.delSub), 1);
      saveState("subs", state.subscribers);
      renderAdminPanel(false);
      showToast("Subscriber removed");
    };
  });
  if ($("admin-export-btn")) {
    $("admin-export-btn").onclick = () => {
      const payload = JSON.stringify({
        exportedAt: new Date().toISOString(),
        settings: state.settings,
        promoCodes: state.promoCodes,
        products: state.products,
        orders: state.orders,
        subscribers: state.subscribers
      }, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "pinkglass-store-export.json";
      a.click();
      URL.revokeObjectURL(url);
      logSecurityEvent("DATA_EXPORTED", "INFO", "Exported store snapshot JSON.");
      showToast("Exported store JSON");
    };
  }
  if ($("admin-reset-btn")) {
    $("admin-reset-btn").onclick = () => {
      adminState.confirmReset = true;
      renderAdminPanel(false);
    };
  }
  if ($("admin-cancel-reset")) {
    $("admin-cancel-reset").onclick = () => {
      adminState.confirmReset = false;
      renderAdminPanel(false);
    };
  }
  if ($("admin-confirm-reset")) {
    $("admin-confirm-reset").onclick = () => {
      state.products = cloneDefaultProducts();
      state.settings = { ...DEFAULT_SETTINGS };
      adminState.confirmReset = false;
      saveState("settings", state.settings, true);
      applyStoreSettings();
      syncCatalogToStorefront();
      logSecurityEvent("CATALOG_RESET", "WARN", "Restored default demo catalog & settings.");
      renderAdminPanel(false);
      showToast("Restored default demo catalog & settings");
    };
  }

  // Security tab events
  if ($("admin-pass-form")) {
    $("admin-pass-form").onsubmit = async e => {
      e.preventDefault();
      const cfg = getAuthConfig();
      const cur = $("sec-cur-pass").value;
      const next = $("sec-new-pass").value;
      const conf = $("sec-conf-pass").value;
      const curHash = await hashCredential(cfg.email, cur);
      if (!constantTimeEqual(curHash, cfg.hash)) {
        $("sec-pass-err").textContent = "Current password is incorrect.";
        return;
      }
      if (next.length < 8) {
        $("sec-pass-err").textContent = "New password must be at least 8 characters.";
        return;
      }
      if (next !== conf) {
        $("sec-pass-err").textContent = "New password and confirmation do not match.";
        return;
      }
      cfg.hash = await hashCredential(cfg.email, next);
      saveAuthConfig(cfg);
      logSecurityEvent("PASSWORD_CHANGED", "HIGH", "Admin password rotated and re-hashed.");
      renderAdminPanel(false);
      showToast("Admin password updated 🔒");
    };
  }
  if ($("admin-pin-form")) {
    $("admin-pin-form").onsubmit = async e => {
      e.preventDefault();
      const pin = $("sec-pin-input").value.trim();
      if (!/^\d{6}$/.test(pin)) {
        showToast("Enter an exact 6-digit numeric PIN");
        return;
      }
      const cfg = getAuthConfig();
      cfg.pinEnabled = true;
      cfg.pinHash = await hashCredential(cfg.email, `pin:${pin}`);
      saveAuthConfig(cfg);
      logSecurityEvent("PIN_UPDATED", "HIGH", "2FA 6-digit Security PIN enabled.");
      renderAdminPanel(false);
      showToast("2FA Security PIN enabled 🔒");
    };
  }
  if ($("sec-disable-pin")) {
    $("sec-disable-pin").onclick = () => {
      const cfg = getAuthConfig();
      cfg.pinEnabled = false;
      cfg.pinHash = null;
      saveAuthConfig(cfg);
      logSecurityEvent("PIN_DISABLED", "WARN", "2FA Security PIN disabled.");
      renderAdminPanel(false);
      showToast("2FA Security PIN disabled");
    };
  }
  if ($("sec-timeout-select")) {
    $("sec-timeout-select").onchange = e => {
      const cfg = getAuthConfig();
      cfg.sessionMinutes = Math.max(5, Number(e.target.value) || 15);
      saveAuthConfig(cfg);
      refreshAdminSession();
      logSecurityEvent("SESSION_POLICY_UPDATED", "INFO", `Session auto-lock set to ${cfg.sessionMinutes} minutes.`);
      renderAdminPanel(false);
      showToast(`Auto-lock set to ${cfg.sessionMinutes} min`);
    };
  }
  if ($("sec-clear-lock")) {
    $("sec-clear-lock").onclick = () => {
      saveLockState({ failures: 0, lockUntil: 0 });
      logSecurityEvent("LOCKOUT_CLEARED", "INFO", "Admin cleared login lockout counter.");
      renderAdminPanel(false);
      showToast("Login lockout counter reset");
    };
  }
  if ($("sec-clear-audit")) {
    $("sec-clear-audit").onclick = () => {
      state.auditLog = [];
      saveState("audit", [], true);
      logSecurityEvent("AUDIT_CLEARED", "WARN", "Security audit log cleared by admin.");
      renderAdminPanel(false);
    };
  }
}

function renderAdminPanel(animateOpen = true) {
  if (!isAdminAuthenticated()) {
    stopAdminTimers();
    openAdminLogin(adminState.tab);
    return;
  }
  refreshAdminSession();

  let bodyHtml = "";
  if (adminState.tab === "overview") bodyHtml = renderAdminOverview();
  else if (adminState.tab === "products") bodyHtml = renderAdminProducts();
  else if (adminState.tab === "orders") bodyHtml = renderAdminOrders();
  else if (adminState.tab === "security") bodyHtml = renderAdminSecurity();
  else bodyHtml = renderAdminSettings();

  const sess = readAdminSession();
  const remaining = sess ? formatRemaining(sess.expiresAt - Date.now()) : "15m 00s";

  const html = `
    <div class="admin-shell">
      <div class="admin-top">
        <div>
          <span class="section-eyebrow">STORE ADMIN</span>
          <h3 class="admin-title">PINKGLASS Control Panel</h3>
          <p class="admin-subtitle">Signed in as <strong>${esc(getAuthConfig().email)}</strong> · Integrity-verified browser session.</p>
        </div>
        <div class="admin-top-actions">
          <span class="admin-session-pill" id="admin-session-timer" title="Auto-locks after inactivity">🔒 ${remaining}</span>
          <button type="button" class="btn btn-outline btn-sm" id="admin-logout-btn">Log out</button>
          <button type="button" class="btn btn-pink btn-sm" id="admin-quick-add">+ Add Product</button>
        </div>
      </div>

      <div class="admin-tabs" role="tablist" aria-label="Admin sections">
        <button type="button" class="admin-tab ${adminState.tab === "overview" ? "active" : ""}" data-admin-tab="overview">Overview</button>
        <button type="button" class="admin-tab ${adminState.tab === "products" ? "active" : ""}" data-admin-tab="products">Products <span class="admin-tab-count">${state.products.length}</span></button>
        <button type="button" class="admin-tab ${adminState.tab === "orders" ? "active" : ""}" data-admin-tab="orders">Orders <span class="admin-tab-count">${state.orders.length}</span></button>
        <button type="button" class="admin-tab ${adminState.tab === "settings" ? "active" : ""}" data-admin-tab="settings">Settings</button>
        <button type="button" class="admin-tab ${adminState.tab === "security" ? "active" : ""}" data-admin-tab="security">Security <span class="admin-tab-count">${state.auditLog.length}</span></button>
      </div>

      ${bodyHtml}
    </div>
  `;

  if (animateOpen) {
    openModal(html, "admin");
  } else {
    const modal = $("modal");
    modal.innerHTML = html + `<button class="modal-close" id="modal-close-btn" type="button" aria-label="Close modal">✕</button>`;
    $("modal-close-btn").onclick = closeAllOverlays;
  }
  wireAdminEvents();

  stopAdminTimers();
  adminState.sessionTimerId = setInterval(() => {
    const cur = readAdminSession();
    if (!cur || Date.now() >= cur.expiresAt) {
      stopAdminTimers();
      clearAdminSession();
      logSecurityEvent("SESSION_EXPIRED", "WARN", "Admin session auto-locked due to inactivity.");
      closeAllOverlays();
      showToast("Admin session locked due to inactivity 🔒");
      return;
    }
    const label = formatRemaining(cur.expiresAt - Date.now());
    if ($("admin-session-timer")) $("admin-session-timer").textContent = `🔒 ${label}`;
    if ($("admin-sec-countdown")) $("admin-sec-countdown").textContent = label;
  }, 1000);
}

function openAdminLogin(targetTab = "overview") {
  stopAdminTimers();
  const cfg = getAuthConfig();
  let pendingPinChallenge = false;

  const renderLockBanner = () => {
    const lock = getLockState();
    const waitMs = lock.lockUntil - Date.now();
    const banner = $("admin-lock-banner");
    const submitBtn = $("admin-login-submit");
    if (!banner || !submitBtn) return false;
    if (waitMs > 0) {
      banner.hidden = false;
      banner.textContent = `Too many failed attempts. Login locked for ${Math.ceil(waitMs / 1000)}s.`;
      submitBtn.disabled = true;
      return true;
    }
    banner.hidden = true;
    submitBtn.disabled = false;
    return false;
  };

  openModal(`
    <form class="form-stack" id="admin-login-form" novalidate>
      <span class="section-eyebrow">PROTECTED ADMIN ACCESS</span>
      <h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 2px">Admin Sign In</h3>
      <p style="color:var(--ink-2);font-size:13.5px;margin:0 0 4px">Protected by salted SHA-256 verification, rate limiting, and session auto-lock.</p>
      <div class="admin-lock-banner" id="admin-lock-banner" hidden></div>
      <label class="field-label">Email
        <input class="field-input" id="admin-login-email" type="email" autocomplete="username" required placeholder="admin@gmail.com">
      </label>
      <label class="field-label">Password
        <div class="password-field-wrap">
          <input class="field-input" id="admin-login-pass" type="password" autocomplete="current-password" required placeholder="Enter password">
          <button type="button" class="password-toggle-btn" id="admin-toggle-pass" aria-label="Show password">Show</button>
        </div>
      </label>
      <label class="field-label" id="admin-pin-wrap" hidden>2FA Security PIN
        <input class="field-input" id="admin-login-pin" type="password" inputmode="numeric" maxlength="6" placeholder="6-digit Security PIN">
      </label>
      <div class="form-error" id="admin-login-err"></div>
      <button type="submit" class="btn btn-pink btn-full" id="admin-login-submit">Sign in to Admin</button>
    </form>
  `, "sm");

  $("admin-login-email").focus();
  renderLockBanner();
  adminState.lockTimerId = setInterval(renderLockBanner, 1000);

  $("admin-toggle-pass").onclick = () => {
    const passEl = $("admin-login-pass");
    const show = passEl.type === "password";
    passEl.type = show ? "text" : "password";
    $("admin-toggle-pass").textContent = show ? "Hide" : "Show";
    $("admin-toggle-pass").setAttribute("aria-label", show ? "Hide password" : "Show password");
  };

  $("admin-login-form").onsubmit = async e => {
    e.preventDefault();
    if (renderLockBanner()) return;

    const email = $("admin-login-email").value.trim().toLowerCase();
    const password = $("admin-login-pass").value;
    const candidateHash = await hashCredential(email, password);
    const validCreds = email === cfg.email && constantTimeEqual(candidateHash, cfg.hash);

    if (!validCreds) {
      const lock = getLockState();
      lock.failures = (lock.failures || 0) + 1;
      if (lock.failures >= 5) {
        lock.lockUntil = Date.now() + 120 * 1000;
        logSecurityEvent("BRUTE_FORCE_LOCKOUT", "HIGH", `5+ failed logins for ${email || "unknown"} — 120s lockout.`);
      } else if (lock.failures >= 3) {
        lock.lockUntil = Date.now() + 30 * 1000;
        logSecurityEvent("BRUTE_FORCE_LOCKOUT", "WARN", `3 failed logins for ${email || "unknown"} — 30s lockout.`);
      } else {
        logSecurityEvent("LOGIN_FAILED", "WARN", `Failed admin login attempt (${lock.failures}/3 before lockout).`);
      }
      saveLockState(lock);
      renderLockBanner();
      $("admin-login-err").textContent = lock.failures >= 3
        ? "Too many failed attempts. Please wait for the lockout timer."
        : `Invalid email or password (${3 - lock.failures} attempts left before cooldown).`;
      return;
    }

    if (cfg.pinEnabled && cfg.pinHash) {
      if (!pendingPinChallenge) {
        pendingPinChallenge = true;
        $("admin-pin-wrap").hidden = false;
        $("admin-login-pin").focus();
        $("admin-login-err").textContent = "";
        $("admin-login-submit").textContent = "Verify 2FA PIN & Sign in";
        return;
      }
      const pinVal = $("admin-login-pin").value.trim();
      const pinHash = await hashCredential(cfg.email, `pin:${pinVal}`);
      if (!constantTimeEqual(pinHash, cfg.pinHash)) {
        logSecurityEvent("LOGIN_FAILED", "HIGH", "Invalid 2FA Security PIN entered.");
        $("admin-login-err").textContent = "Invalid 6-digit Security PIN.";
        return;
      }
    }

    saveLockState({ failures: 0, lockUntil: 0 });
    writeAdminSession(email);
    stopAdminTimers();
    logSecurityEvent("LOGIN_SUCCESS", "INFO", `Admin authenticated (${email}).`);
    showToast("Signed in as admin 🔒");
    openAdminPanel(targetTab);
  };
}

function openAdminPanel(tab = "overview") {
  if (!isAdminAuthenticated()) {
    openAdminLogin(tab);
    return;
  }
  adminState.tab = tab;
  adminState.editingProductId = null;
  adminState.confirmReset = false;
  renderAdminPanel(true);
}

const INFO_COPY = {
  shipping: {
    title: "Shipping & Delivery",
    body: "Free standard shipping on all orders over $50. Orders ship within 24 hours with carbon-neutral delivery."
  },
  returns: {
    title: "30-Day Free Returns",
    body: "Not your shade? Return or exchange any item within 30 days for free—no questions asked."
  },
  contact: {
    title: "Contact Us",
    body: "Reach our shade specialists 7 days a week by phone or email.",
    html: `<p style="color:var(--ink-2);margin:0">Reach our shade specialists 7 days a week.</p>
      <div class="modal-contact-row">
        <a class="btn btn-pink btn-sm" href="tel:+18005550199">Call +1 (800) 555-0199</a>
        <a class="btn btn-outline btn-sm" href="mailto:hello@pinkglassbeauty.com">Email hello@pinkglassbeauty.com</a>
      </div>`
  },
  story: {
    title: "Our Story",
    body: "Pinkglass was born to make glass-skin glow effortless, vegan, and inclusive for every shade and every night out."
  },
  ingredients: {
    title: "Clean Ingredients",
    body: "100% vegan, cruelty-free, paraben-free, and dermatologist-tested formulas enriched with squalane and peptides."
  },
  careers: {
    title: "Careers",
    body: "Join our beauty & creative team!",
    html: `<p style="color:var(--ink-2);margin:0">Join our beauty &amp; creative team. Send your portfolio to <a class="contact-inline-link" href="mailto:careers@pinkglassbeauty.com">careers@pinkglassbeauty.com</a>.</p>`
  },
  privacy: {
    title: "Privacy Policy",
    body: "Your cart, wishlist, and saved preferences are stored securely in your browser with integrity checks."
  },
  terms: {
    title: "Terms of Service",
    body: "Storefront terms for Pinkglass Beauty. Orders placed in this storefront are simulated and no charges are processed."
  },
  accessibility: {
    title: "Accessibility",
    body: "We design for full keyboard navigation, screen-reader labels, high contrast, and reduced-motion preferences."
  }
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
$("admin-btn").onclick = () => openAdminPanel("overview");
$("footer-admin-link").onclick = () => openAdminPanel("overview");
$("brand-logo").onclick = e => {
  e.preventDefault();
  closeMobileNav();
  window.scrollTo({ top: 0, behavior: "smooth" });
};
$("footer-logo-link").onclick = e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
};
$("mob-shade-btn").onclick = () => {
  closeMobileNav();
  openShadeQuiz();
};
$("mob-saved-btn").onclick = () => {
  closeMobileNav();
  state.savedOnly = true;
  $("saved-filter-btn").setAttribute("aria-pressed", "true");
  renderProducts();
  scrollToSection("shop");
};
$("mob-rewards-btn").onclick = () => {
  closeMobileNav();
  openRewardsModal();
};
$("mob-admin-btn").onclick = () => {
  closeMobileNav();
  openAdminPanel("overview");
};

document.querySelectorAll("[data-info]").forEach(btn => {
  btn.onclick = () => {
    const info = INFO_COPY[btn.dataset.info];
    if (info) {
      const content = info.html || `<p style="color:var(--ink-2);margin:0">${esc(info.body)}</p>`;
      openModal(`<span class="section-eyebrow">PINKGLASS</span><h3 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:0 0 10px">${esc(info.title)}</h3>${content}`, true);
    }
  };
});

document.querySelectorAll(".social-icon").forEach(a => {
  a.onclick = e => {
    e.preventDefault();
    showToast(`Follow @pinkglass on ${a.dataset.social} ✨`);
  };
});

$("promo-form").onsubmit = e => {
  e.preventDefault();
  const code = $("promo-input").value.trim().toUpperCase();
  const fb = $("promo-feedback");
  if (!code) {
    fb.className = "inline-feedback err";
    fb.textContent = "Please enter a promo code.";
    return;
  }
  const match = state.promoCodes.find(c => c.active && c.code === code);
  if (!match) {
    fb.className = "inline-feedback err";
    fb.textContent = `Code "${code}" is invalid or inactive.`;
    showToast("Invalid or inactive promo code");
    return;
  }
  state.appliedPromo = match.code;
  saveState("applied_promo", match.code);
  $("promo-input").value = "";
  renderDrawer();
  $("promo-feedback").className = "inline-feedback ok";
  $("promo-feedback").textContent = `Applied ${match.code} for ${match.percent}% off!`;
  showToast(`Applied ${match.code} (${match.percent}% off) ✨`);
};

$("newsletter-form").onsubmit = e => {
  e.preventDefault();
  const fb = $("newsletter-feedback");
  if ($("newsletter-hp").value.trim()) {
    logSecurityEvent("BOT_BLOCKED", "WARN", "Automated newsletter signup blocked by honeypot.");
    return;
  }
  const email = $("newsletter-email").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fb.className = "inline-feedback err";
    fb.textContent = "Please enter a valid email address.";
    showToast("Please enter a valid email address");
    return;
  }
  if (!state.subscribers.includes(email)) {
    state.subscribers.unshift(email);
    saveState("subs", state.subscribers);
  }
  $("newsletter-email").value = "";
  fb.className = "inline-feedback ok";
  fb.textContent = "Subscribed! Use code GLOW15 for 15% off.";
  showToast("Welcome to Pinkglass! Use code GLOW15 for 15% off ✨");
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
    document.fonts.ready.then(layout).catch(() => { });
  }
}

// Initial Render
if ($("copyright-year")) {
  $("copyright-year").textContent = String(new Date().getFullYear());
}
renderFilterChips();
syncHeaderBadges(false);
renderProducts();
initPillNav();

if (window.location.hash === "#admin") {
  openAdminPanel("overview");
}


/* =========================================================
   Full-Screen Glass Shatter Intro
   ========================================================= */
(function initGlassShatterIntro() {
  const overlay = document.getElementById("glass-intro-overlay");
  const img = document.getElementById("glass-intro-img");
  const canvas = document.getElementById("glass-shatter-canvas");
  if (!overlay || !img || !canvas) return;

  document.body.classList.add("intro-locked");
  let shattered = false;

  function triggerShatter(clientX, clientY) {
    if (shattered) return;
    shattered = true;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    // Prepare offscreen canvas with object-fit: cover rendering of the image
    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = height;
    const offCtx = offscreen.getContext("2d");

    if (img.complete && img.naturalWidth > 0) {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const winRatio = width / height;
      let drawW, drawH, offsetX, offsetY;
      if (winRatio > imgRatio) {
        drawW = width;
        drawH = width / imgRatio;
        offsetX = 0;
        offsetY = (height - drawH) / 2;
      } else {
        drawH = height;
        drawW = height * imgRatio;
        offsetX = (width - drawW) / 2;
        offsetY = 0;
      }
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
    } else {
      offCtx.fillStyle = "#ead7bc";
      offCtx.fillRect(0, 0, width, height);
    }

    const ox = typeof clientX === "number" ? clientX : width / 2;
    const oy = typeof clientY === "number" ? clientY : height / 2;

    // Build radial rings from impact point to screen corners
    const maxDist = Math.hypot(
      Math.max(ox, width - ox),
      Math.max(oy, height - oy)
    ) * 1.15;

    const numRays = 20;
    const ringFractions = [0.06, 0.16, 0.3, 0.48, 0.7, 1.0];
    const rings = [];

    for (let r = 0; r < ringFractions.length; r++) {
      const baseRadius = ringFractions[r] * maxDist;
      const ringPts = [];
      for (let i = 0; i < numRays; i++) {
        const angleJitter = (Math.random() - 0.5) * ((Math.PI * 2) / numRays) * 0.55;
        const angle = (i / numRays) * Math.PI * 2 + angleJitter;
        const radJitter = baseRadius * (0.8 + Math.random() * 0.4);
        ringPts.push({
          x: ox + Math.cos(angle) * radJitter,
          y: oy + Math.sin(angle) * radJitter
        });
      }
      rings.push(ringPts);
    }

    const shards = [];
    function addShard(p1, p2, p3, ringIndex) {
      const cx = (p1.x + p2.x + p3.x) / 3;
      const cy = (p1.y + p2.y + p3.y) / 3;
      const dx = cx - ox;
      const dy = cy - oy;
      const dist = Math.hypot(dx, dy) || 1;
      const speed = (2.5 + Math.random() * 5.5) * (1 + (1 - ringIndex / ringFractions.length) * 1.2);

      shards.push({
        pts: [p1, p2, p3],
        cx,
        cy,
        x: 0,
        y: 0,
        vx: (dx / dist) * speed + (Math.random() - 0.5) * 3,
        vy: (dy / dist) * speed - Math.random() * 2.5,
        rot: 0,
        vRot: (Math.random() - 0.5) * 0.14,
        scale: 1,
        vScale: -0.002 - Math.random() * 0.003,
        alpha: 1,
        delay: ringIndex * 1.5
      });
    }

    // Center fan triangles
    const firstRing = rings[0];
    for (let i = 0; i < numRays; i++) {
      const next = (i + 1) % numRays;
      addShard({ x: ox, y: oy }, firstRing[i], firstRing[next], 0);
    }

    // Ring-to-ring quads split into two triangles
    for (let r = 0; r < rings.length - 1; r++) {
      const curr = rings[r];
      const nextRing = rings[r + 1];
      for (let i = 0; i < numRays; i++) {
        const next = (i + 1) % numRays;
        addShard(curr[i], nextRing[i], nextRing[next], r + 1);
        addShard(curr[i], nextRing[next], curr[next], r + 1);
      }
    }

    overlay.classList.add("shattering");
    document.body.classList.remove("intro-locked");

    let frame = 0;
    const gravity = 0.48;

    function animate() {
      frame++;
      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;
      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        if (s.alpha <= 0.01) continue;
        aliveCount++;

        if (frame > s.delay) {
          s.vy += gravity;
          s.x += s.vx;
          s.y += s.vy;
          s.rot += s.vRot;
          s.scale = Math.max(0.4, s.scale + s.vScale);
          if (frame > 18) {
            s.alpha -= 0.022;
          }
        }

        if (s.alpha <= 0.01) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.translate(s.cx + s.x, s.cy + s.y);
        ctx.rotate(s.rot);
        ctx.scale(s.scale, s.scale);
        ctx.translate(-s.cx, -s.cy);

        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        ctx.lineTo(s.pts[1].x, s.pts[1].y);
        ctx.lineTo(s.pts[2].x, s.pts[2].y);
        ctx.closePath();

        ctx.save();
        ctx.clip();
        ctx.drawImage(offscreen, 0, 0);
        ctx.restore();

        // Crisp glass edge highlight
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.restore();
      }

      if (aliveCount > 0 && frame < 110) {
        requestAnimationFrame(animate);
      } else {
        overlay.remove();
      }
    }

    requestAnimationFrame(animate);
  }

  overlay.addEventListener("click", (e) => {
    triggerShatter(e.clientX, e.clientY);
  });

  overlay.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerShatter();
    }
  });
})();


/* =========================================================
   Basic User Login System
   ========================================================= */
(function initBasicLoginSystem() {
  const USER_KEY = "pinkglass_basic_user";
  const loginBtn = document.getElementById("admin-btn");
  const loginLabel = document.getElementById("login-btn-label");
  const modalEl = document.getElementById("modal");
  if (!loginBtn || !loginLabel || !modalEl) return;

  function getStoredUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveUser(user) {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch { }
  }

  function updateLoginButton() {
    const user = getStoredUser();
    let dashBtn = document.getElementById("admin-dashboard-btn");

    if (user && user.name) {
      loginLabel.textContent = user.name;
      loginBtn.setAttribute("aria-label", `Logged in as ${user.name}`);

      if (user.isAdmin) {
        if (!dashBtn) {
          dashBtn = document.createElement("a");
          dashBtn.id = "admin-dashboard-btn";
          dashBtn.href = "pulse.html";
          dashBtn.className = "admin-btn";
          dashBtn.textContent = "Dashboard";
          loginBtn.insertAdjacentElement("afterend", dashBtn);
        }
      } else if (dashBtn) {
        dashBtn.remove();
      }
    } else {
      loginLabel.textContent = "Login";
      loginBtn.setAttribute("aria-label", "Login");
      if (dashBtn) dashBtn.remove();
    }
  }

  function closeLoginModal() {
    modalEl.hidden = true;
    modalEl.innerHTML = "";
    document.body.style.overflow = "";
  }

  function openLoginModal() {
    const user = getStoredUser();
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";

    if (user) {
      modalEl.innerHTML = `
        <div class="modal-backdrop" data-close-login="true"></div>
        <div class="modal-card" style="max-width:420px;padding:28px;border-radius:20px;background:#fff;position:relative;z-index:2;margin:auto;">
          <button type="button" class="icon-btn" data-close-login="true" aria-label="Close" style="position:absolute;top:14px;right:14px;">✕</button>
          <h2 style="margin:0 0 8px;font-size:22px;">Welcome, ${String(user.name).replace(/[<>&"]/g, "")}</h2>
          <p style="margin:0 0 20px;color:#6f6f7b;font-size:14px;">Signed in as <strong>${String(user.email || user.name).replace(/[<>&"]/g, "")}</strong></p>
          ${user.isAdmin ? '<a href="pulse.html" class="btn btn-primary" style="width:100%;display:block;text-align:center;text-decoration:none;margin-bottom:10px;">Open Dashboard</a>' : ""}
          <button type="button" id="basic-logout-btn" class="btn ${user.isAdmin ? "btn-ghost" : "btn-primary"}" style="width:100%;">Log Out</button>
        </div>
      `;
      modalEl.querySelectorAll("[data-close-login]").forEach((el) => {
        el.addEventListener("click", closeLoginModal);
      });
      const logoutBtn = document.getElementById("basic-logout-btn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          saveUser(null);
          updateLoginButton();
          closeLoginModal();
        });
      }
      return;
    }

    modalEl.innerHTML = `
      <div class="modal-backdrop" data-close-login="true"></div>
      <div class="modal-card" style="max-width:420px;padding:28px;border-radius:20px;background:#fff;position:relative;z-index:2;margin:auto;">
        <button type="button" class="icon-btn" data-close-login="true" aria-label="Close" style="position:absolute;top:14px;right:14px;">✕</button>
        <h2 style="margin:0 0 6px;font-size:22px;">Sign In</h2>
        <p style="margin:0 0 18px;color:#6f6f7b;font-size:14px;">Enter your name and password to continue.</p>
        <form id="basic-login-form" novalidate style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label for="basic-login-name" style="display:block;font-size:13px;font-weight:600;margin-bottom:4px;">Name or Email</label>
            <input id="basic-login-name" type="text" required placeholder="name@email.com" style="width:100%;padding:10px 12px;border:1px solid #eaeaef;border-radius:10px;">
          </div>
          <div>
            <label for="basic-login-pass" style="display:block;font-size:13px;font-weight:600;margin-bottom:4px;">Password</label>
            <input id="basic-login-pass" type="password" required placeholder="Enter password" style="width:100%;padding:10px 12px;border:1px solid #eaeaef;border-radius:10px;">
          </div>
          <p id="basic-login-error" role="alert" style="display:none;margin:0;color:#d11264;font-size:13px;font-weight:600;"></p>
          <button type="submit" class="btn btn-primary" style="width:100%;margin-top:6px;">Login</button>
        </form>
      </div>
    `;

    modalEl.querySelectorAll("[data-close-login]").forEach((el) => {
      el.addEventListener("click", closeLoginModal);
    });

    const form = document.getElementById("basic-login-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("basic-login-name");
        const passInput = document.getElementById("basic-login-pass");
        const errEl = document.getElementById("basic-login-error");
        const rawName = (nameInput ? nameInput.value : "").trim();
        const rawPass = passInput ? passInput.value : "";

        if (!rawName || !rawPass) {
          if (errEl) {
            errEl.textContent = "Please enter both your name/email and password.";
            errEl.style.display = "block";
          }
          return;
        }

        if (rawName.toLowerCase() === "admin@gmail.com") {
          if (rawPass !== "adminpass") {
            if (errEl) {
              errEl.textContent = "Incorrect password for admin account.";
              errEl.style.display = "block";
            }
            return;
          }
          saveUser({ name: "Admin", email: rawName, isAdmin: true });
          updateLoginButton();
          closeLoginModal();
          if (typeof showToast === "function") showToast("Signed in as Admin. Dashboard unlocked!");
          return;
        }

        const displayName = rawName.includes("@") ? rawName.split("@")[0] : rawName;
        saveUser({ name: displayName, email: rawName });
        updateLoginButton();
        closeLoginModal();
        if (typeof showToast === "function") showToast(`Welcome back, ${displayName}!`);
      });
    }
  }

  loginBtn.onclick = openLoginModal;
  const mobAdminBtn = document.getElementById("mob-admin-btn");
  if (mobAdminBtn) {
    mobAdminBtn.onclick = () => {
      const mobNav = document.getElementById("mobile-nav");
      if (mobNav) mobNav.hidden = true;
      openLoginModal();
    };
  }
  const footerDashLink = document.getElementById("footer-admin-link");
  if (footerDashLink) {
    footerDashLink.onclick = () => {
      const user = getStoredUser();
      if (user && user.isAdmin) {
        window.location.href = "pulse.html";
      } else {
        openLoginModal();
      }
    };
  }
  const copyYear = document.getElementById("copyright-year");
  if (copyYear) copyYear.textContent = new Date().getFullYear();

  updateLoginButton();
})();


/* =========================================================
   Admin Panel SQLite Backend Sync
   ========================================================= */
(function initBackendSync() {
  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    return res.json();
  }

  window.PinkglassAPI = {
    async health() {
      return apiFetch("/api/health");
    },
    async getProducts() {
      return apiFetch("/api/products");
    },
    async createProduct(product) {
      return apiFetch("/api/products", { method: "POST", body: JSON.stringify(product) });
    },
    async updateProduct(id, patch) {
      return apiFetch(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(patch) });
    },
    async deleteProduct(id) {
      return apiFetch(`/api/products/${id}`, { method: "DELETE" });
    },
    async getOrders() {
      return apiFetch("/api/orders");
    },
    async createOrder(order) {
      return apiFetch("/api/orders", { method: "POST", body: JSON.stringify(order) });
    },
    async updateOrderStatus(id, status) {
      return apiFetch(`/api/orders/${encodeURIComponent(id)}`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });
    },
    async getSettings() {
      return apiFetch("/api/settings");
    },
    async saveSettings(settings) {
      return apiFetch("/api/settings", { method: "PUT", body: JSON.stringify(settings) });
    }
  };

  // Initial sync with backend if running via server.py
  (async () => {
    try {
      await window.PinkglassAPI.health();
      const [products, orders, settings] = await Promise.all([
        window.PinkglassAPI.getProducts(),
        window.PinkglassAPI.getOrders(),
        window.PinkglassAPI.getSettings()
      ]);

      if (Array.isArray(products) && products.length === 0 && typeof DEFAULT_PRODUCTS !== "undefined") {
        for (const p of DEFAULT_PRODUCTS) {
          await window.PinkglassAPI.createProduct(p);
        }
      } else if (Array.isArray(products) && products.length > 0 && typeof state !== "undefined") {
        const backendById = new Map(products.map((p) => [p.id, p]));
        const merged = (typeof DEFAULT_PRODUCTS !== "undefined" ? DEFAULT_PRODUCTS : []).map((def) => {
          const p = backendById.get(def.id);
          return p ? {
            ...def,
            ...p,
            tags: Array.isArray(p.tags) ? p.tags : def.tags,
            swatches: Array.isArray(p.swatches) ? p.swatches : def.swatches
          } : def;
        });
        // Also append any custom products created in backend that aren't in DEFAULT_PRODUCTS
        const defaultIds = new Set((typeof DEFAULT_PRODUCTS !== "undefined" ? DEFAULT_PRODUCTS : []).map((d) => d.id));
        products.forEach((p) => {
          if (!defaultIds.has(p.id)) {
            merged.push({
              ...p,
              tags: Array.isArray(p.tags) ? p.tags : [p.category || "All"],
              swatches: Array.isArray(p.swatches) ? p.swatches : []
            });
          }
        });
        state.products = merged;
      }

      if (Array.isArray(orders) && orders.length > 0 && typeof state !== "undefined") {
        state.orders = orders;
      }

      if (settings && Object.keys(settings).length > 0 && typeof state !== "undefined") {
        state.settings = { ...state.settings, ...settings };
      }

      if (typeof renderProducts === "function") renderProducts();
    } catch {
      // Running as static files without server.py; localStorage fallback remains active
    }
  })();
})();
