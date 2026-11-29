/* ==========================================================================
   KOPI KENANGAN — TAHAP 5: FULL-STACK SPA + DASHBOARD KASIR (#/admin)
   ========================================================================== */

const API_BASE = 'http://localhost:3000/api';

const KEYS = {
  CART: 'kk_cart',
  ORDERS: 'kk_orders',
  FAVS: 'kk_favs',
  PROFILE: 'kk_profile',
  PROMO: 'kk_promo'
};

const CAT_ICONS = {
  'All': '☕',
  'Hot Coffee': '🔥',
  'Iced Coffee': '🧊',
  'Frappuccino': '🥤',
  'Desserts': '🥐',
  'Tea': '🍵',
  'Coffee': '☕',
  'Non-Coffee': '🥛'
};

const CAT_LABELS = {
  'hot': 'Hot Coffee',
  'iced': 'Iced Coffee',
  'frappuccino': 'Frappuccino',
  'tea': 'Tea',
  'dessert': 'Desserts',
  'desserts': 'Desserts'
};

const FALLBACK_MENU = [
  { id: 'cappuccino',        name: 'Cappuccino',        category: 'Hot Coffee',  price: 25000, rating: 4.5, popular: true,  best: false, image: 'img/menu/cappucino.jpg',          desc: 'Aroma wangi, pas diminum saat dingin.' },
  { id: 'americano',         name: 'Americano',         category: 'Hot Coffee',  price: 25000, rating: 4.4, popular: false, best: false, image: 'img/menu/americano.jpg',          desc: 'Nikmat saat cuaca dingin.' },
  { id: 'espresso',          name: 'Espresso',          category: 'Hot Coffee',  price: 25000, rating: 4.3, popular: false, best: false, image: 'img/menu/espresso.jpg',           desc: 'Teman setia saat mengerjakan tugas.' },
  { id: 'caramel-macchiato', name: 'Caramel Macchiato', category: 'Hot Coffee',  price: 32000, rating: 4.8, popular: false, best: true,  image: 'img/menu/caramel-macchiato.png',  desc: 'Espresso, susu, dan saus karamel yang manis.' },
  { id: 'hazelnut-latte',    name: 'Hazelnut Latte',    category: 'Hot Coffee',  price: 30000, rating: 4.7, popular: false, best: true,  image: 'img/menu/hazelnut-latte.png',     desc: 'Latte lembut dengan aroma kacang hazelnut.' },
  { id: 'iced-latte',        name: 'Iced Latte',        category: 'Iced Coffee', price: 28000, rating: 4.6, popular: true,  best: false, image: 'img/menu/iced-latte.png',         desc: 'Segar, creamy, cocok untuk siang yang panas.' },
  { id: 'es-kopi-susu',      name: 'Es Kopi Susu',      category: 'Iced Coffee', price: 22000, rating: 4.7, popular: true,  best: true,  image: 'img/menu/es-kopi-susu.png',       desc: 'Kopi susu gula aren, favorit semua orang.' },
  { id: 'mocha-frappuccino', name: 'Mocha Frappuccino', category: 'Frappuccino', price: 35000, rating: 4.5, popular: true,  best: false, image: 'img/menu/mocha-frappuccino.png',  desc: 'Cokelat dan kopi diblender dingin, ditambah whipped cream.' },
  { id: 'matcha',            name: 'Matcha',            category: 'Tea',         price: 20000, rating: 4.5, popular: true,  best: false, image: 'img/menu/matcha.jpg',             desc: 'Matcha pilihan saat mood sedang tidak baik-baik saja.' },
  { id: 'lemon-tea',         name: 'Lemon Tea',         category: 'Tea',         price: 18000, rating: 4.2, popular: false, best: false, image: 'img/menu/lemon-tea.png',          desc: 'Teh segar dengan perasan lemon.' },
  { id: 'tiramisu',          name: 'Tiramisu',          category: 'Desserts',    price: 30000, rating: 4.6, popular: false, best: false, image: 'img/menu/tiramisu.png',           desc: 'Kue lembut dengan lapisan kopi dan krim mascarpone.' },
  { id: 'croissant',         name: 'Croissant',         category: 'Desserts',    price: 22000, rating: 4.4, popular: false, best: false, image: 'img/menu/croissant.png',          desc: 'Renyah di luar, lembut di dalam. Teman kopi pagi.' }
];

const savedProf = JSON.parse(localStorage.getItem(KEYS.PROFILE));

const state = {
  menu: [],
  cart: JSON.parse(localStorage.getItem(KEYS.CART)) || [],
  orders: JSON.parse(localStorage.getItem(KEYS.ORDERS)) || [],
  favs: JSON.parse(localStorage.getItem(KEYS.FAVS)) || ['es-kopi-susu'],
  // null berarti belum masuk / belum ada profil tersimpan
  profile: savedProf && savedProf.name ? savedProf : null,
  promo: JSON.parse(localStorage.getItem(KEYS.PROMO)) || false,
  serverOnline: false,
  adminAuth: sessionStorage.getItem('kk_admin_auth') === 'true',
  adminOrders: [],
  cat: 'All',
  search: '',
  sort: 'popular'
};

let heroTimer = null;
let typedObj = null;

function save() {
  localStorage.setItem(KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(state.orders));
  localStorage.setItem(KEYS.FAVS, JSON.stringify(state.favs));
  localStorage.setItem(KEYS.PROMO, JSON.stringify(state.promo));
  if (state.profile) {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(state.profile));
  } else {
    localStorage.removeItem(KEYS.PROFILE);
  }
}

function showConfirm({ title = 'Konfirmasi', message = 'Apakah kamu yakin?', okText = 'Ya, Lanjutkan', danger = true } = {}) {
  return new Promise((resolve) => {
    const modal = document.getElementById('confirm-modal');
    const titleEl = document.getElementById('confirm-title');
    const msgEl = document.getElementById('confirm-message');
    const okBtn = document.getElementById('confirm-ok-btn');
    const cancelBtn = document.getElementById('confirm-cancel-btn');

    if (!modal) {
      resolve(window.confirm(message));
      return;
    }

    titleEl.textContent = title;
    msgEl.textContent = message;
    okBtn.textContent = okText;
    okBtn.classList.toggle('btn-danger-solid', danger);

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('open'));
    if (window.feather) feather.replace();

    const cleanup = (result) => {
      modal.classList.remove('open');
      setTimeout(() => { modal.hidden = true; }, 200);
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      modal.onclick = null;
      resolve(result);
    };

    okBtn.onclick = () => cleanup(true);
    cancelBtn.onclick = () => cleanup(false);
    modal.onclick = (e) => {
      if (e.target === modal) cleanup(false);
    };
  });
}

function rp(n) {
  return 'Rp' + Number(n || 0).toLocaleString('id-ID');
}

function toast(msg) {
  const el = document.getElementById('toast');
  const txt = document.getElementById('toast-msg');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.style.display = 'flex';
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.display = 'none'; }, 2500);
}

// ==========================================================================
// 1. FETCH DATA DARI SERVER NODE.JS (DENGAN FALLBACK LOKAL)
// ==========================================================================
async function fetchMenu() {
  let rawList = [];

  try {
    const res = await fetch(`${API_BASE}/menu`);
    if (!res.ok) throw new Error('Server offline');
    rawList = await res.json();
    state.serverOnline = true;
  } catch {
    state.serverOnline = false;
    try {
      const resLocal = await fetch(`menu.json?v=${Date.now()}`);
      const data = await resLocal.json();
      rawList = Array.isArray(data) ? data : (data.menu || data.items || []);
    } catch {
      rawList = FALLBACK_MENU;
    }
  }

  state.menu = rawList.map((m, idx) => {
    const rawCat = String(m.cat || m.category || m.kategori || 'hot').trim().toLowerCase();
    const normalizedCat = CAT_LABELS[rawCat] || (m.category || m.cat || 'Hot Coffee');

    return {
      id: String(m.id ?? m.slug ?? `m-${idx + 1}`),
      name: m.name || m.nama || 'Menu Kopi',
      category: normalizedCat,
      price: Number(m.price || m.harga || 20000),
      rating: Number(m.rating || (4.6 + (idx % 4) * 0.1).toFixed(1)),
      popular: Boolean(m.popular ?? idx < 4),
      best: Boolean(m.best ?? m.bestSelling ?? idx % 2 === 0),
      image: m.img || m.image || m.gambar || '',
      desc: m.desc || m.deskripsi || 'Cita rasa khas Kopi Kenangan.'
    };
  });
}

async function syncOrdersFromServer() {
  if (!state.serverOnline || !state.profile?.email) return;
  try {
    const res = await fetch(`${API_BASE}/orders?email=${encodeURIComponent(state.profile.email)}`);
    if (res.ok) {
      state.orders = await res.json();
      save();
    }
  } catch {
    // Tetap gunakan data lokal jika gagal
  }
}

// ==========================================================================
// 2. SINKRONISASI IKON PROFIL DI NAVBAR
// ==========================================================================
function syncProfileBadge() {
  const navBtn = document.getElementById('nav-profile-btn');
  const bnIcon = document.getElementById('bn-profile-icon');

  if (state.profile && state.profile.name) {
    const initial = state.profile.name.trim().charAt(0).toUpperCase();

    if (navBtn) {
      navBtn.innerHTML = `<span class="nav-avatar-pill" title="${state.profile.name}">${initial}</span>`;
    }
    if (bnIcon) {
      bnIcon.innerHTML = `<span class="bn-avatar-pill">${initial}</span>`;
    }
  } else {
    if (navBtn) navBtn.innerHTML = `<i data-feather="user"></i>`;
    if (bnIcon) bnIcon.innerHTML = `<i data-feather="user"></i>`;
    if (window.feather) feather.replace();
  }
}

// ==========================================================================
// 3. KERANJANG, FAVORIT & PROMO
// ==========================================================================
function getQty(id) {
  const found = state.cart.find(c => c.id === String(id));
  return found ? found.qty : 0;
}

function setCartQty(id, delta) {
  const item = state.menu.find(m => m.id === String(id));
  if (!item) return;

  const idx = state.cart.findIndex(c => c.id === item.id);
  if (idx === -1 && delta > 0) {
    state.cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
    toast(`${item.name} masuk keranjang ☕`);
  } else if (idx > -1) {
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  }
  save();
  syncCartUI();
  renderRoute(false);
}

function toggleFav(id) {
  const key = String(id);
  const idx = state.favs.indexOf(key);
  if (idx > -1) {
    state.favs.splice(idx, 1);
    toast('Dihapus dari favorit');
  } else {
    state.favs.push(key);
    toast('Disimpan ke favorit ♥');
  }
  save();
  renderRoute(false);
}

function applyPromoCode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (code === 'PROMO2025') {
    state.promo = true;
    save();
    syncCartUI();
    renderRoute(false);
    toast('Kode PROMO2025 aktif! Diskon 20%.');
    return true;
  }
  toast('Kode tidak valid. Coba PROMO2025.');
  return false;
}

function getTotals() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = state.promo ? Math.round(sub * 0.2) : 0;
  return { count, sub, disc, total: sub - disc };
}

function syncCartUI() {
  const { count, sub, disc, total } = getTotals();

  const badge = document.getElementById('nav-cart-badge');
  if (badge) {
    badge.textContent = count;
    badge.hidden = count === 0;
  }

  const bar = document.getElementById('cart-bar');
  const info = document.getElementById('cart-info');
  if (bar && info) {
    bar.hidden = count === 0;
    info.textContent = `${count} item • ${rp(total)}`;
  }

  const box = document.getElementById('order-summary');
  if (!box) return;

  if (state.cart.length === 0) {
    box.innerHTML = `<p class="empty">Keranjang masih kosong. <a href="#/menu" onclick="closeDrawer()">Pilih menu</a></p>`;
    return;
  }

  box.innerHTML = `
    ${state.cart.map(i => `
      <div class="row-item">
        <span>${i.qty}x ${i.name}</span>
        <span>${rp(i.price * i.qty)}</span>
      </div>
    `).join('')}
    <div class="row-item sub">
      <span>Subtotal</span>
      <span>${rp(sub)}</span>
    </div>
    ${state.promo ? `
      <div class="row-item disc">
        <span>Diskon PROMO2025 (20%)</span>
        <span>-${rp(disc)}</span>
      </div>
    ` : ''}
    <div class="total">
      <span>Total</span>
      <span>${rp(total)}</span>
    </div>
  `;
}

function openDrawer() {
  const nama = document.getElementById('nama');
  const email = document.getElementById('email');
  const cat = document.getElementById('catatan');
  if (state.profile) {
    if (nama) nama.value = state.profile.name || '';
    if (email) email.value = state.profile.email || '';
    if (cat && !cat.value) cat.value = state.profile.note || '';
  }

  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
}

function closeDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
}

// ==========================================================================
// 4. KOMPONEN KARTU MENU
// ==========================================================================
function cardHTML(m) {
  const qty = getQty(m.id);
  const isFav = state.favs.includes(m.id);
  const imgPart = m.image
    ? `<img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.outerHTML='<div class=\\'ph\\'>☕</div>'" />`
    : `<div class="ph">☕</div>`;

  return `
    <div class="m-card ${qty > 0 ? 'in-cart' : ''}">
      <button type="button" class="fav-btn" aria-pressed="${isFav}" onclick="toggleFav('${m.id}')" aria-label="Favorit ${m.name}">♥</button>
      ${imgPart}
      <span class="rating">${m.rating}</span>
      <h3>${m.name}</h3>
      <p class="desc">${m.desc}</p>
      <span class="price">${rp(m.price)}</span>
      <button type="button" class="add-btn" onclick="setCartQty('${m.id}', 1)">Tambah</button>
      <div class="stepper">
        <button type="button" onclick="setCartQty('${m.id}', -1)" aria-label="Kurangi">−</button>
        <span class="qty">${qty}</span>
        <button type="button" onclick="setCartQty('${m.id}', 1)" aria-label="Tambah">+</button>
      </div>
    </div>
  `;
}

// ==========================================================================
// 5. HALAMAN SPA (#/home, #/menu, #/orders, #/favorites, #/profile, #/admin)
// ==========================================================================
function greetingText() {
  const h = new Date().getHours();
  const sapa = h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 19 ? 'Selamat sore' : 'Selamat malam';
  return state.profile?.name ? `${sapa}, ${state.profile.name} ☕` : `${sapa} ☕`;
}

function pageHome() {
  const defaultCats = ['Hot Coffee', 'Iced Coffee', 'Frappuccino', 'Desserts', 'Tea'];
  const dbCats = [...new Set(state.menu.map(m => m.category))];
  const cats = dbCats.length > 1 ? dbCats : defaultCats;
  const popular = state.menu.filter(m => m.popular).slice(0, 4);
  const best = state.menu.filter(m => m.best).slice(0, 3);

  return `
    <section class="hero" id="home">
      <div class="parallax-bg" id="parallax-bg" style="background-image: url(img/header-bg.jpg);"></div>
      <div class="content" style="position:relative;z-index:2;">
        <p class="greeting" id="greeting">${greetingText()}</p>

        <div class="hero-carousel" id="hero-carousel" role="region" aria-roledescription="carousel" aria-label="Promo Kopi Kenangan">
          <div class="hero-slides">
            <div class="hero-slide active">
              <h1>Mari nikmati secangkir <span class="typing">Kopi.</span></h1>
              <a href="#/menu" class="cta">Beli Sekarang</a>
            </div>
            <div class="hero-slide" aria-hidden="true">
              <h2>Diskon 20% untuk pesanan pertama</h2>
              <p>Pakai kode <strong>PROMO2025</strong>, potongan langsung masuk ke total pesananmu.</p>
              <button type="button" class="cta" onclick="applyPromoCode('PROMO2025')">Pakai kode</button>
            </div>
            <div class="hero-slide" aria-hidden="true">
              <h2>Es Kopi Susu, favorit semua orang</h2>
              <p>Kopi susu gula aren yang manis pas. Hanya Rp22.000.</p>
              <button type="button" class="cta" onclick="setCartQty('es-kopi-susu', 1)">Tambah ke pesanan</button>
            </div>
          </div>
          <div class="hero-controls">
            <button type="button" class="hero-arrow" data-dir="-1" aria-label="Slide sebelumnya">‹</button>
            <div class="hero-dots" role="group" aria-label="Pilih slide"></div>
            <button type="button" class="hero-arrow" data-dir="1" aria-label="Slide berikutnya">›</button>
          </div>
        </div>
      </div>
    </section>

    <section class="menu" style="padding-bottom: 2rem;">
      <div class="menu-wrap">
        <div class="block-head">
          <h3>Kategori Menu</h3>
          <a href="#/menu" class="result-count" onclick="state.cat='All'">Lihat semua →</a>
        </div>
        <div class="cat-row">
          ${cats.map(c => `
            <button type="button" class="cat" onclick="jumpCategory('${c}')">
              <span class="cat-ico">${CAT_ICONS[c] || '☕'}</span>
              <span>${c}</span>
            </button>
          `).join('')}
        </div>

        <div class="block-head">
          <h3>Popular Drinks</h3>
          <a href="#/menu" class="result-count">Lihat semua →</a>
        </div>
        <div class="h-scroll">
          ${popular.map(cardHTML).join('')}
        </div>

        <div class="promo-banner">
          <div>
            <h3>Diskon 20% untuk pesanan pertama</h3>
            <p>Pakai kode <strong>PROMO2025</strong> dan potongan langsung masuk ke total pesanan.</p>
          </div>
          <button type="button" class="btn" ${state.promo ? 'disabled' : ''} onclick="applyPromoCode('PROMO2025')">
            ${state.promo ? 'Kode Aktif ✓' : 'Pakai kode'}
          </button>
        </div>

        <div class="block-head">
          <h3>Best Selling</h3>
          <a href="#/menu" class="result-count">Lihat semua →</a>
        </div>
        <div class="best-list">
          ${best.map(m => {
            const q = getQty(m.id);
            return `
              <div class="best-item">
                <img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.outerHTML='<div class=\\'ph\\'>☕</div>'" />
                <div class="info">
                  <h4>${m.name}</h4>
                  <span class="rating">${m.rating}</span>
                </div>
                <span class="price">${rp(m.price)}</span>
                <button type="button" class="plus-btn" onclick="setCartQty('${m.id}', 1)" aria-label="Tambah ${m.name}">
                  +
                  <span class="bs-qty" ${q === 0 ? 'hidden' : ''}>${q}</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section id="about" class="about">
      <svg class="wave-separator" viewBox="0 0 1440 60" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#fff7ed"/></svg>
      <h2><span>Tentang</span> Kami</h2>
      <div class="row">
        <div class="about-img">
          <img src="img/Tentang-Kami.jpg" alt="Secangkir kopi latte art di meja kayu" loading="lazy" />
        </div>
        <div class="content">
          <h3>Kami menyajikan kopi dengan selera anda</h3>
          <p><span class="highlight">Kopi Kenangan</span> hadir untuk memberikan pengalaman ngopi terbaik dengan cita rasa khas dan tempat yang nyaman di Dago, Bandung.</p>
          <p>Kami percaya bahwa kopi bukan hanya minuman, tapi budaya dan cara hidup.</p>
        </div>
      </div>
    </section>

    <svg class="wave-separator" viewBox="0 0 1440 60" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0,30 C360,0 1080,60 1440,30 L1440,60 L0,60 Z" fill="#f3e7d9"/></svg>

    <div class="stats">
      <div class="stat-box">
        <h3><span class="count" data-count="100">100</span>+</h3>
        <p>Pelanggan Mingguan</p>
      </div>
      <div class="stat-box">
        <h3><span class="count" data-count="3">3</span></h3>
        <p>Cabang</p>
      </div>
    </div>

    <section id="contact" class="contact">
      <h2><span>Lokasi</span> Kami</h2>
      <p>Kunjungi kedai kami di Dago, Bandung atau klik keranjang untuk memesan!</p>
      <div class="row">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15844.547128358852!2d107.60609677484501!3d-6.874210086379872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6e377527b53%3A0x169893af9fabeb!2sDago%2C%20Kecamatan%20Coblong%2C%20Kota%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1751776238468!5m2!1sid!2sid"
          title="Lokasi Kopi Kenangan di Dago, Bandung"
          allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="maps"></iframe>
      </div>
    </section>
  `;
}

function pageMenu() {
  const cats = ['All', ...new Set(state.menu.map(m => m.category))];
  let list = state.menu.filter(m => {
    const okCat = state.cat === 'All' || m.category === state.cat;
    const q = state.search.toLowerCase();
    const okQ = m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);

  return `
    <section class="menu spa-top-space">
      <h2><span>Menu</span> Kami</h2>
      <p>Hallo pecinta kopi, silahkan pilih menu sesuai selera anda.</p>

      <div class="menu-wrap">
        <div class="menu-tools">
          <input type="search" id="menu-search" value="${state.search}" placeholder="Cari menu..." aria-label="Cari menu" oninput="onSearchMenu(this.value)" />
          <select id="menu-sort" aria-label="Urutkan menu" onchange="onSortMenu(this.value)">
            <option value="popular" ${state.sort === 'popular' ? 'selected' : ''}>Terpopuler</option>
            <option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>Rating tertinggi</option>
            <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>Harga termurah</option>
            <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>Harga termahal</option>
          </select>
        </div>

        <div class="cat-row" role="group" aria-label="Kategori menu">
          ${cats.map(c => `
            <button type="button" class="cat ${state.cat === c ? 'active' : ''}" onclick="setCat('${c}')">
              <span class="cat-ico">${CAT_ICONS[c] || '☕'}</span>
              <span>${c}</span>
            </button>
          `).join('')}
        </div>

        <div class="block-head">
          <h3>${state.cat === 'All' ? 'Semua Menu' : state.cat}</h3>
          <span class="result-count">${list.length} menu</span>
        </div>

        ${list.length === 0
          ? `<p class="menu-empty">Menu tidak ditemukan 😢</p>`
          : `<div class="menu-grid">${list.map(cardHTML).join('')}</div>`}
      </div>
    </section>
  `;
}

function pageOrders() {
  return `
    <section class="orders spa-top-space" style="padding-bottom: 5rem;">
      <h2><span>Riwayat</span> Pesanan</h2>
      <p class="orders-sub">
        ${state.serverOnline
          ? 'Terhubung ke Server Database Kopi Kenangan ✓'
          : 'Mode Lokal Browser (Nyalakan server Node.js untuk sinkronisasi database)'}
      </p>

      ${state.orders.length === 0 ? `
        <div class="spa-empty-card">
          <p>Belum ada riwayat pesanan.</p>
          <a href="#/menu" class="btn">Mulai Pesan Kopi</a>
        </div>
      ` : `
        <div class="orders-list">
          ${state.orders.map((o, idx) => `
            <div class="order-card">
              <div class="oc-head">
                <strong>${o.id ? `${o.id} • ` : ''}${o.date}</strong>
                <span class="oc-total">${rp(o.total)}</span>
              </div>
              <ul class="oc-items">
                ${o.items.map(i => `<li>${i.qty}x ${i.name} — ${rp(i.price * i.qty)}</li>`).join('')}
              </ul>
              <span class="oc-meta">Pemesan: ${o.customer} • Status: ${o.status || 'Tersimpan'}</span>
              ${o.note ? `<span class="oc-note">Catatan: ${o.note}</span>` : ''}
              <div class="oc-actions">
                <button type="button" class="btn" onclick="reorder(${idx})">Pesan Lagi</button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="orders-foot">
          <button type="button" class="btn-ghost" onclick="clearOrders()">Hapus riwayat lokal</button>
        </div>
      `}
    </section>
  `;
}

function pageFavorites() {
  const favList = state.menu.filter(m => state.favs.includes(m.id));
  return `
    <section class="menu spa-top-space">
      <h2><span>Menu</span> Favorit</h2>
      <p>Kumpulan kopi favorit pilihanmu.</p>
      <div class="menu-wrap">
        ${favList.length === 0 ? `
          <div class="spa-empty-card">
            <p>Belum ada menu favorit. Tekan ikon ♥ pada kartu menu untuk menyimpannya.</p>
            <a href="#/menu" class="btn">Jelajahi Menu</a>
          </div>
        ` : `
          <div class="menu-grid">${favList.map(cardHTML).join('')}</div>
        `}
      </div>
    </section>
  `;
}

function pageProfile() {
  if (state.profile && state.profile.name) {
    const initial = state.profile.name.trim().charAt(0).toUpperCase();
    return `
      <section class="contact spa-top-space">
        <h2><span>Profil</span> Saya</h2>
        <p>Akun aktif tersimpan. Data ini otomatis terisi saat checkout.</p>

        <div class="row" style="max-width: 580px;">
          <div class="profile-active-card">
            <div class="profile-avatar-circle">${initial}</div>
            <h3>${state.profile.name}</h3>
            <p class="profile-email-text">${state.profile.email}</p>

            ${state.profile.note ? `
              <div class="profile-note-pill">Catatan default: <strong>${state.profile.note}</strong></div>
            ` : ''}

            <div class="profile-summary-bar">
              <span>Total Pesanan: <strong>${state.orders.length}</strong></span>
              <span>Menu Favorit: <strong>${state.favs.length}</strong></span>
            </div>

            <div class="profile-action-row">
              <a href="#/orders" class="btn">Lihat Riwayat</a>
              <button type="button" class="btn-ghost btn-logout" onclick="logoutProfile()">Keluar Akun</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="contact spa-top-space">
      <h2><span>Profil</span> Saya</h2>
      <p>Buat profil pelanggan agar data pesananmu tersimpan otomatis.</p>

      <div class="row" style="max-width: 580px;">
        <form id="profile-create-form" onsubmit="saveProfileForm(event)" style="width:100%;">
          <div class="profile-summary-bar">
            <span>Total Pesanan: <strong>${state.orders.length}</strong></span>
            <span>Menu Favorit: <strong>${state.favs.length}</strong></span>
          </div>

          <div class="input-group">
            <i data-feather="user"></i>
            <input type="text" id="prof-nama" placeholder="Nama Lengkap" required />
          </div>
          <div class="input-group">
            <i data-feather="mail"></i>
            <input type="email" id="prof-email" placeholder="Email Anda" required />
          </div>
          <div class="note">
            <label for="prof-note">Catatan Default (Opsional)</label>
            <textarea id="prof-note" rows="2" placeholder="Contoh: less sugar, tanpa es"></textarea>
          </div>
          <div class="button-group">
            <button type="submit" class="btn">Simpan Profil</button>
          </div>
        </form>
      </div>
    </section>
  `;
}

// ==========================================================================
// 6. DASHBOARD KASIR / ADMIN (#/admin) — TAHAP 5
// ==========================================================================
function pageAdmin() {
  if (!state.adminAuth) {
    return `
      <section class="contact spa-top-space">
        <h2><span>Portal</span> Kasir</h2>
        <p>Masukkan PIN Kasir untuk mengelola pesanan masuk dan katalog menu.</p>
        <div class="row" style="max-width: 420px;">
          <form onsubmit="handleAdminLogin(event)" style="width:100%;">
            <div class="input-group">
              <i data-feather="lock"></i>
              <input type="password" id="admin-pin-input" placeholder="PIN Kasir (Default: 1234)" required />
            </div>
            <div class="button-group">
              <button type="submit" class="btn" style="width:100%;">Masuk Dashboard</button>
            </div>
          </form>
        </div>
      </section>
    `;
  }

  const orderList = state.adminOrders.length > 0 ? state.adminOrders : state.orders;
  const totalOmzet = orderList
    .filter(o => o.status !== 'Dibatalkan')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  return `
    <section class="orders spa-top-space" style="padding-bottom: 5rem;">
      <h2><span>Dashboard</span> Kasir</h2>
      <p class="orders-sub">
        ${state.serverOnline ? 'Terhubung ke MySQL Server ✓' : 'Mode Lokal (Nyalakan server Node.js untuk sinkronisasi penuh)'}
        • <button type="button" class="link-btn" onclick="logoutAdmin()">Keluar Kasir</button>
      </p>

      <!-- Ringkasan Harian -->
      <div class="stats" style="background: transparent; padding-bottom: 1.5rem;">
        <div class="stat-box">
          <h3>${orderList.length}</h3>
          <p>Total Pesanan</p>
        </div>
        <div class="stat-box">
          <h3>${rp(totalOmzet)}</h3>
          <p>Total Omzet</p>
        </div>
        <div class="stat-box">
          <h3>${state.menu.length}</h3>
          <p>Varian Menu</p>
        </div>
      </div>

      <!-- 1. ANTRIAN PESANAN MASUK -->
      <div class="menu-wrap">
        <div class="block-head">
          <h3>Pesanan Masuk</h3>
          <button type="button" class="btn-ghost" onclick="loadAdminOrders(true)">Refresh</button>
        </div>

        ${orderList.length === 0 ? `
          <div class="spa-empty-card"><p>Belum ada pesanan masuk.</p></div>
        ` : `
          <div class="orders-list">
            ${orderList.map(o => `
              <div class="order-card">
                <div class="oc-head">
                  <strong>${o.id || 'LOKAL'} • ${o.customer}</strong>
                  <span class="oc-total">${rp(o.total)}</span>
                </div>
                <small style="color:var(--muted);">${o.date}</small>
                <ul class="oc-items">
                  ${o.items.map(i => `<li>${i.qty}x ${i.name} — ${rp(i.price * i.qty)}</li>`).join('')}
                </ul>
                ${o.note ? `<span class="oc-note">Catatan: ${o.note}</span>` : ''}
                <div class="admin-status-row">
                  <label>Status:</label>
                  <select onchange="updateOrderStatus('${o.id}', this.value)">
                    ${['Menunggu Konfirmasi', 'Sedang Dibuat', 'Siap Diambil', 'Selesai', 'Dibatalkan'].map(st => `
                      <option value="${st}" ${(o.status || 'Menunggu Konfirmasi') === st ? 'selected' : ''}>${st}</option>
                    `).join('')}
                  </select>
                </div>
              </div>
            `).join('')}
          </div>
        `}

        <!-- 2. TAMBAH MENU BARU -->
        <div class="block-head" style="margin-top: 3rem;">
          <h3>Tambah Menu Baru</h3>
        </div>
        <form class="admin-add-form" onsubmit="handleAddMenu(event)">
          <input type="text" id="new-m-name" placeholder="Nama Menu (misal: Matcha Latte)" required />
          <select id="new-m-cat">
            <option value="Hot Coffee">Hot Coffee</option>
            <option value="Iced Coffee">Iced Coffee</option>
            <option value="Frappuccino">Frappuccino</option>
            <option value="Tea">Tea</option>
            <option value="Desserts">Desserts</option>
          </select>
          <input type="number" id="new-m-price" placeholder="Harga (misal: 26000)" min="1000" required />
          <input type="text" id="new-m-img" placeholder="Path gambar (img/menu/...)" value="img/menu/matcha.jpg" />
          <input type="text" id="new-m-desc" placeholder="Deskripsi singkat menu" required />
          <label class="admin-check"><input type="checkbox" id="new-m-pop" /> Popular</label>
          <label class="admin-check"><input type="checkbox" id="new-m-best" /> Best Selling</label>
          <button type="submit" class="btn">Simpan Menu</button>
        </form>

        <!-- 3. KELOLA DAFTAR MENU -->
        <div class="block-head" style="margin-top: 2.5rem;">
          <h3>Kelola Daftar Menu (${state.menu.length})</h3>
        </div>
        <div class="best-list">
          ${state.menu.map(m => `
            <div class="best-item">
              <img src="${m.image}" alt="${m.name}" onerror="this.outerHTML='<div class=\\'ph\\'>☕</div>'" />
              <div class="info">
                <h4>${m.name} <small style="color:var(--muted);font-weight:400;">(${m.category})</small></h4>
                <span class="rating">${m.rating} • ${m.popular ? 'Popular' : ''} ${m.best ? '• Best' : ''}</span>
              </div>
              <span class="price">${rp(m.price)}</span>
              <button type="button" class="btn-ghost btn-logout" onclick="handleDeleteMenu('${m.id}', '${m.name}')">Hapus</button>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ==========================================================================
// 7. AKSI INTERAKTIF VIEW, PROFIL & ADMIN
// ==========================================================================
function jumpCategory(cat) {
  state.cat = cat;
  window.location.hash = '#/menu';
}

function setCat(cat) {
  state.cat = cat;
  renderRoute(false);
}

function onSearchMenu(val) {
  state.search = val;
  renderRoute(false);
}

function onSortMenu(val) {
  state.sort = val;
  renderRoute(false);
}

function reorder(index) {
  const order = state.orders[index];
  if (!order) return;
  order.items.forEach(item => {
    const existing = state.cart.find(c => c.id === item.id);
    if (existing) existing.qty += item.qty;
    else state.cart.push({ ...item });
  });
  save();
  syncCartUI();
  openDrawer();
  toast('Pesanan dimasukkan ke keranjang!');
}

async function clearOrders() {
  const ok = await showConfirm({
    title: 'Hapus Riwayat Pesanan?',
    message: 'Semua catatan riwayat pesanan di browser ini akan dihapus permanen.',
    okText: 'Hapus Semua',
    danger: true
  });
  if (!ok) return;

  state.orders = [];
  save();
  renderRoute(false);
  toast('Riwayat pesanan dihapus');
}

async function saveProfileForm(e) {
  e.preventDefault();
  const form = e.target;
  const name = document.getElementById('prof-nama').value.trim();
  const email = document.getElementById('prof-email').value.trim();
  const note = document.getElementById('prof-note').value.trim();

  if (!name || !email) return;

  if (state.serverOnline) {
    try {
      await fetch(`${API_BASE}/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, note })
      });
    } catch {
      // Tetap lanjut simpan ke localStorage
    }
  }

  state.profile = { name, email, note };
  form.reset();
  save();
  syncProfileBadge();
  await syncOrdersFromServer();
  renderRoute(true);
  toast(`Profil ${name} berhasil disimpan!`);
}

async function logoutProfile() {
  const ok = await showConfirm({
    title: 'Keluar dari Akun?',
    message: 'Data sesi di perangkat ini akan dibersihkan dan form akan kembali kosong untuk akun baru.',
    okText: 'Keluar Akun',
    danger: true
  });
  if (!ok) return;

  state.profile = null;
  save();
  syncProfileBadge();

  const namaDrawer = document.getElementById('nama');
  const emailDrawer = document.getElementById('email');
  const catDrawer = document.getElementById('catatan');
  if (namaDrawer) namaDrawer.value = '';
  if (emailDrawer) emailDrawer.value = '';
  if (catDrawer) catDrawer.value = '';

  renderRoute(true);
  toast('Berhasil keluar dari akun');
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const pin = document.getElementById('admin-pin-input').value.trim();

  if (state.serverOnline) {
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin })
      });
      if (!res.ok) {
        toast('PIN Kasir salah!');
        return;
      }
    } catch {
      if (pin !== '1234') return toast('PIN Kasir salah!');
    }
  } else if (pin !== '1234') {
    toast('PIN Kasir salah! (Default: 1234)');
    return;
  }

  state.adminAuth = true;
  sessionStorage.setItem('kk_admin_auth', 'true');
  await loadAdminOrders();
  renderRoute(true);
  toast('Selamat datang di Dashboard Kasir ☕');
}

function logoutAdmin() {
  state.adminAuth = false;
  sessionStorage.removeItem('kk_admin_auth');
  renderRoute(true);
  toast('Keluar dari mode Kasir');
}

async function loadAdminOrders(notify = false) {
  if (!state.serverOnline) return;
  try {
    const res = await fetch(`${API_BASE}/orders`);
    if (res.ok) {
      state.adminOrders = await res.json();
      if (currentRoute() === '/admin') renderRoute(false);
      if (notify) toast('Data pesanan diperbarui');
    }
  } catch {
    // Abaikan jika offline
  }
}

async function updateOrderStatus(orderId, newStatus) {
  if (state.serverOnline && orderId) {
    try {
      await fetch(`${API_BASE}/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch {
      // Fallback lokal
    }
  }

  const targetAdmin = state.adminOrders.find(o => o.id === orderId);
  if (targetAdmin) targetAdmin.status = newStatus;
  const targetLocal = state.orders.find(o => o.id === orderId);
  if (targetLocal) {
    targetLocal.status = newStatus;
    save();
  }
  toast(`Status ${orderId} diubah ke "${newStatus}"`);
}

async function handleAddMenu(e) {
  e.preventDefault();
  const payload = {
    name: document.getElementById('new-m-name').value.trim(),
    category: document.getElementById('new-m-cat').value,
    price: Number(document.getElementById('new-m-price').value),
    image: document.getElementById('new-m-img').value.trim() || 'img/header-bg.jpg',
    desc: document.getElementById('new-m-desc').value.trim(),
    popular: document.getElementById('new-m-pop').checked,
    best: document.getElementById('new-m-best').checked
  };

  if (state.serverOnline) {
    try {
      const res = await fetch(`${API_BASE}/menu`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Gagal menambah menu ke DB');
      await fetchMenu();
    } catch (err) {
      toast(err.message);
      return;
    }
  } else {
    state.menu.push({
      id: payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: 4.8,
      ...payload
    });
  }

  e.target.reset();
  renderRoute(false);
  toast(`Menu "${payload.name}" berhasil ditambahkan!`);
}

async function handleDeleteMenu(id, name) {
  const ok = await showConfirm({
    title: `Hapus ${name}?`,
    message: 'Menu ini akan dihapus dari katalog pelanggan.',
    okText: 'Hapus Menu',
    danger: true
  });
  if (!ok) return;

  if (state.serverOnline) {
    try {
      await fetch(`${API_BASE}/menu/${encodeURIComponent(id)}`, { method: 'DELETE' });
      await fetchMenu();
    } catch {
      toast('Gagal menghapus menu di server');
      return;
    }
  } else {
    state.menu = state.menu.filter(m => m.id !== id);
  }

  renderRoute(false);
  toast(`Menu "${name}" dihapus`);
}

// ==========================================================================
// 8. ROUTER & TRANSISI HALAMAN
// ==========================================================================
const ROUTES = ['/home', '/menu', '/orders', '/favorites', '/profile', '/admin'];

function currentRoute() {
  const r = window.location.hash.replace('#', '');
  return ROUTES.includes(r) ? r : '/home';
}

function initHomeFeatures() {
  if (typedObj) {
    typedObj.destroy();
    typedObj = null;
  }
  if (document.querySelector('.typing') && window.Typed) {
    typedObj = new Typed('.typing', {
      strings: ['Kopi.', 'Kenangan.', 'Kebahagiaan.'],
      typeSpeed: 80,
      backSpeed: 50,
      loop: true
    });
  }

  clearInterval(heroTimer);
  const carousel = document.getElementById('hero-carousel');
  if (carousel) {
    const slides = carousel.querySelectorAll('.hero-slide');
    const dotsBox = carousel.querySelector('.hero-dots');
    let activeIdx = 0;

    if (dotsBox) {
      dotsBox.innerHTML = Array.from(slides).map((_, i) =>
        `<button type="button" class="dot ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`
      ).join('');
    }

    const goSlide = (n) => {
      activeIdx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.toggle('active', i === activeIdx);
        s.setAttribute('aria-hidden', i !== activeIdx);
      });
      dotsBox?.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    };

    carousel.querySelectorAll('.hero-arrow').forEach(btn => {
      btn.onclick = () => goSlide(activeIdx + Number(btn.dataset.dir));
    });
    dotsBox?.querySelectorAll('.dot').forEach(d => {
      d.onclick = () => goSlide(Number(d.dataset.i));
    });

    heroTimer = setInterval(() => goSlide(activeIdx + 1), 5000);
  }
}

function renderRoute(animate = true) {
  const view = document.getElementById('app-view');
  if (!view) return;

  const route = currentRoute();
  document.querySelectorAll('[data-route]').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-route') === route);
  });

  // Tampilkan kotak voucher rahasia HANYA di #/home
  const promoBox = document.querySelector('footer .newsletter-content');
  const footerEl = document.querySelector('footer');
  if (promoBox && footerEl) {
    const isHome = route === '/home';
    promoBox.hidden = !isHome;
    footerEl.classList.toggle('footer-compact', !isHome);
  }

  let html = '';
  if (route === '/menu') html = pageMenu();
  else if (route === '/orders') html = pageOrders();
  else if (route === '/favorites') html = pageFavorites();
  else if (route === '/profile') html = pageProfile();
  else if (route === '/admin') html = pageAdmin();
  else html = pageHome();

  if (animate) {
    view.classList.remove('spa-fade');
    void view.offsetWidth;
    view.innerHTML = html;
    view.classList.add('spa-fade');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    view.innerHTML = html;
  }

  if (route === '/home') initHomeFeatures();
  if (route === '/admin' && state.adminAuth) loadAdminOrders();
  if (window.feather) feather.replace();
  syncProfileBadge();
}

// ==========================================================================
// 9. CUACA BANDUNG & INIT APP
// ==========================================================================
async function initWeather() {
  const el = document.getElementById('weather-widget');
  if (!el) return;
  try {
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-6.9175&longitude=107.6191&current_weather=true');
    const data = await res.json();
    const temp = Math.round(data.current_weather.temperature);
    el.innerHTML = `<span style="font-size:1.7rem;">⛅</span><div><strong>Bandung</strong><br />${temp}°C • Cocok ngopi</div>`;
  } catch {
    el.innerHTML = `<span style="font-size:1.7rem;">☕</span><div><strong>Dago, Bandung</strong><br />08.00 – 22.00</div>`;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await fetchMenu();
  await syncOrdersFromServer();

  if (!window.location.hash) {
    window.location.hash = '#/home';
  }

  syncCartUI();
  syncProfileBadge();
  renderRoute(true);
  initWeather();

  window.addEventListener('hashchange', () => renderRoute(true));

  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  document.getElementById('search-button')?.addEventListener('click', (e) => {
    e.preventDefault();
    searchForm?.classList.toggle('active');
    searchInput?.focus();
  });

  searchInput?.addEventListener('input', (e) => {
    state.search = e.target.value;
    if (currentRoute() !== '/menu') window.location.hash = '#/menu';
    else renderRoute(false);
  });

  document.getElementById('shopping-cart-button')?.addEventListener('click', (e) => {
    e.preventDefault();
    openDrawer();
  });
  document.getElementById('cart-bar-open')?.addEventListener('click', openDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeDrawer);
  document.getElementById('cart-overlay')?.addEventListener('click', closeDrawer);

  document.getElementById('voucher-btn')?.addEventListener('click', () => {
    applyPromoCode(document.getElementById('voucher-input')?.value);
  });

  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (applyPromoCode(document.getElementById('news-kode')?.value)) {
      document.getElementById('news-kode').value = '';
    }
  });

  // Checkout ke Server Node.js + WhatsApp
  document.getElementById('form-wa')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      toast('Keranjang masih kosong!');
      return;
    }

    const customer = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const note = document.getElementById('catatan').value.trim();
    const { sub, disc, total } = getTotals();

    let savedOrder = {
      id: 'KK-' + Date.now().toString().slice(-6),
      date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      customer,
      email,
      note,
      items: [...state.cart],
      total,
      status: 'Tersimpan Lokal'
    };

    if (state.serverOnline) {
      try {
        const res = await fetch(`${API_BASE}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer,
            email,
            note,
            items: state.cart,
            subtotal: sub,
            discount: disc,
            total
          })
        });
        if (res.ok) savedOrder = await res.json();
      } catch {
        // Fallback ke objek lokal
      }
    }

    state.orders.unshift(savedOrder);

    if (!state.profile) {
      state.profile = { name: customer, email, note };
      syncProfileBadge();
    }

    const lines = state.cart.map(i => `- ${i.qty}x ${i.name} (${rp(i.price * i.qty)})`).join('%0A');
    const waMsg = `Halo Kopi Kenangan!%0AKode Pesanan: *${savedOrder.id}*%0ASaya *${encodeURIComponent(customer)}* ingin memesan:%0A${lines}%0A%0ATotal: *${rp(total)}*${note ? `%0ACatatan: ${encodeURIComponent(note)}` : ''}`;

    state.cart = [];
    state.promo = false;
    save();
    syncCartUI();
    closeDrawer();
    toast(`Pesanan ${savedOrder.id} berhasil disimpan!`);
    window.location.hash = '#/orders';

    window.open(`https://wa.me/6281382770650?text=${waMsg}`, '_blank', 'noopener');
  });

  document.querySelector('.wa-close')?.addEventListener('click', () => {
    document.getElementById('wa-bubble')?.classList.add('hide');
  });
});