/* ==========================================================================
   SOCKSCULT (DHAKA, BANGLADESH) — COMPLETE E-COMMERCE STOREFRONT ENGINE
   ========================================================================== */

(function () {
  const DATA = window.SC_DATA;
  const appEl = document.getElementById('app');

  // ==================== PERSISTENT STATE ====================
  const STORAGE_KEYS = {
    cart: 'sockscult_cart_v1',
    coupon: 'sockscult_coupon_v1',
    orders: 'sockscult_orders_v1',
    reviews: 'sockscult_reviews_v1',
    user: 'sockscult_user_v1',
    shippingZone: 'sockscult_zone_v1'
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  const state = {
    cart: loadJSON(STORAGE_KEYS.cart, []),
    appliedCoupon: loadJSON(STORAGE_KEYS.coupon, null),
    shippingZone: loadJSON(STORAGE_KEYS.shippingZone, 'dhaka'),
    orders: loadJSON(STORAGE_KEYS.orders, [
      {
        id: 'SC-BD-20261',
        date: '2026-12-06',
        customer: 'Tanvir Ahmed',
        area: 'Dhaka — Banani / Gulshan / Baridhara',
        payment: 'bKash',
        status: 'Out for Delivery (Banani Hub)',
        step: 3,
        total: 1490,
        items: [{ name: 'Premium Organic Bamboo Socks Box (3 Pairs)', qty: 1, price: 1490 }]
      }
    ]),
    reviews: loadJSON(STORAGE_KEYS.reviews, DATA.productReviews),
    user: loadJSON(STORAGE_KEYS.user, null),

    // UI transient state
    heroIndex: 0,
    heroTimer: null,
    carouselOffsets: {},
    reviewSlideOffset: 0,
    filters: {
      gender: 'All',
      size: 'All',
      lengths: [],
      fabrics: [],
      sort: 'default',
      page: 1
    },
    boxSelections: {}, // { productId: qty }
    boxFilter: 'ALL',
    boxGiftWrap: false,
    subConfig: {
      forWho: 'Men',
      pairs: '2 Crew Pairs',
      size: 'Free Size (UK 7-11)',
      designs: 'Random & Unique',
      months: 3
    }
  };

  // ==================== HELPERS ====================
  const fmt = (n) => `৳${Number(n || 0).toLocaleString('en-IN')}`;

  function renderStars(rating, showEmpty = true) {
    const rounded = Math.round(rating || 0);
    let html = '<span class="stars-row" aria-label="Rated ' + (rating || 0) + ' out of 5">';
    for (let i = 1; i <= 5; i++) {
      if (i <= rounded) {
        html += '<span>★</span>';
      } else if (showEmpty) {
        html += '<span class="star-empty">☆</span>';
      }
    }
    html += '</span>';
    return html;
  }

  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }

  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => sum + (item.price + (item.giftWrap ? DATA.brand.giftWrapFee : 0)) * item.qty, 0);
  }

  function getCartDiscount(subtotal) {
    if (!state.appliedCoupon) return 0;
    const c = DATA.brand.coupons[state.appliedCoupon.toLowerCase()];
    if (!c || subtotal < c.minOrder) return 0;
    return Math.round(subtotal * (c.discountPct / 100));
  }

  function getShippingFee(subtotal) {
    if (subtotal === 0 || subtotal >= DATA.brand.freeShippingThreshold) return 0;
    return state.shippingZone === 'dhaka'
      ? DATA.brand.dhakaShippingFee
      : DATA.brand.outsideDhakaShippingFee;
  }

  function syncCartUI() {
    saveJSON(STORAGE_KEYS.cart, state.cart);
    saveJSON(STORAGE_KEYS.coupon, state.appliedCoupon);
    saveJSON(STORAGE_KEYS.shippingZone, state.shippingZone);

    const badge = document.getElementById('headerCartCount');
    if (badge) badge.textContent = getCartCount();
    renderMiniCart();
  }

  function addToCart({ id, name, price, image, variant = '', qty = 1, giftWrap = false, slug = '' }) {
    const key = `${id}__${variant}__${giftWrap ? 'gw' : 'no'}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ key, id, slug, name, price, image, variant, qty, giftWrap });
    }
    syncCartUI();
    showToast(`Added "${name}" to your bag!`);
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    syncCartUI();
    if (location.hash === '#/cart' || location.hash === '#/checkout') renderRoute();
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    syncCartUI();
    if (location.hash === '#/cart' || location.hash === '#/checkout') renderRoute();
  }

  // ==================== MINI-CART DROPDOWN ====================
  function renderMiniCart() {
    const body = document.getElementById('miniCartBody');
    const footer = document.getElementById('miniCartFooter');
    if (!body || !footer) return;

    if (state.cart.length === 0) {
      body.innerHTML = `<p style="text-align:center;color:var(--muted);margin:18px 0;">No products in the bag yet.</p>`;
      footer.innerHTML = `
        <div class="mini-cart-actions">
          <a href="#/shop/funky-socks" class="neo-btn neo-btn-cyan" onclick="SC_APP.closePopups()">explore socks</a>
        </div>`;
      return;
    }

    body.innerHTML = state.cart.map((item) => {
      const unitPrice = item.price + (item.giftWrap ? DATA.brand.giftWrapFee : 0);
      return `
        <div class="mini-cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="mini-cart-item-info">
            <a href="${item.slug ? '#/product/' + item.slug : '#/cart'}" class="mini-cart-item-title" onclick="SC_APP.closePopups()">${item.name}</a>
            ${item.variant ? `<span class="mini-cart-item-meta">${item.variant}</span>` : ''}
            ${item.giftWrap ? `<span class="mini-cart-item-meta">+ Premium Gift Wrap (${fmt(DATA.brand.giftWrapFee)})</span>` : ''}
            <span class="mini-cart-item-price">${item.qty} &times; ${fmt(unitPrice)}</span>
          </div>
          <button class="mini-remove-btn" aria-label="Remove item" onclick="SC_APP.removeFromCart('${item.key}')">&times;</button>
        </div>`;
    }).join('');

    const subtotal = getCartSubtotal();
    footer.innerHTML = `
      <div class="mini-cart-subtotal">
        <span>Subtotal:</span>
        <span>${fmt(subtotal)}</span>
      </div>
      <div class="mini-cart-actions">
        <a href="#/cart" class="neo-btn neo-btn-ice" onclick="SC_APP.closePopups()">view cart</a>
        <a href="#/checkout" class="neo-btn neo-btn-cyan" onclick="SC_APP.closePopups()">place your order</a>
      </div>`;
  }

  // ==================== HOMEPAGE RENDERER (ALL 17 SECTIONS) ====================
  function renderHomeProductCard(p) {
    return `
      <article class="home-product-card">
        <span class="ribbon-diagonal ${p.inStock ? '' : 'stock-out'}">${p.inStock ? 'Sale!' : 'Stock Out'}</span>
        <a href="#/product/${p.slug}" class="card-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="home-card-body">
          <div class="home-card-left">
            <a href="#/product/${p.slug}">
              <h3 class="home-card-title">${p.shortName || p.name}</h3>
            </a>
            ${renderStars(p.rating, true)}
          </div>
          <div class="home-card-prices">
            ${p.compareAtPrice > p.price ? `<span class="price-del">${fmt(p.compareAtPrice)}</span>` : ''}
            <span class="price-ins">${fmt(p.price)}</span>
          </div>
        </div>
      </article>`;
  }

  function renderProductCarouselSection(id, title, linkText, linkHref, products) {
    return `
      <section class="carousel-section">
        <div class="container">
          <div class="section-header-bar">
            <h2 class="display-title">${title}</h2>
            <a href="${linkHref}" class="shop-all-link">${linkText} &rarr;</a>
          </div>
          <div class="product-carousel-wrap" data-carousel="${id}">
            <button class="carousel-nav-btn carousel-nav-prev" onclick="SC_APP.slideCarousel('${id}', -1)" aria-label="Previous">&#8249;</button>
            <div class="product-carousel-viewport">
              <div class="product-carousel-track" id="track-${id}">
                ${products.map(renderHomeProductCard).join('')}
              </div>
            </div>
            <button class="carousel-nav-btn carousel-nav-next" onclick="SC_APP.slideCarousel('${id}', 1)" aria-label="Next">&#8250;</button>
          </div>
        </div>
      </section>`;
  }

  function renderHome() {
    document.title = 'Funky Socks, Premium Performance & Luxury Socks | Buy Socks Online in Bangladesh - SocksCult';
    const funky = DATA.products.filter((p) => p.collection === 'SC FUN');
    const perf = DATA.products.filter((p) => p.collection === 'SC FIT');
    const luxe = DATA.products.filter((p) => p.collection === 'SC LUXE');

    appEl.innerHTML = `
      <!-- 1. HERO SLIDER -->
      <section class="hero-slider" id="heroSlider">
        <div class="hero-track" id="heroTrack">
          ${DATA.heroSlides.map((s) => `
            <div class="hero-slide" style="background-image:url('${s.image}')">
              <div class="container hero-content-wrap">
                <div class="hero-copy">
                  <h2>${s.title}</h2>
                  <p>${s.subtitle}</p>
                  <a href="${s.ctaLink}" class="pill-outline-btn">${s.ctaText}</a>
                </div>
              </div>
            </div>`).join('')}
        </div>
        <button class="slider-arrow slider-prev" onclick="SC_APP.moveHero(-1)" aria-label="Previous slide">&#8249;</button>
        <button class="slider-arrow slider-next" onclick="SC_APP.moveHero(1)" aria-label="Next slide">&#8250;</button>
        <div class="hero-dots" id="heroDots">
          ${DATA.heroSlides.map((_, idx) => `<button class="hero-dot ${idx === 0 ? 'active' : ''}" onclick="SC_APP.goHero(${idx})" aria-label="Slide ${idx + 1}"></button>`).join('')}
        </div>
      </section>

      <!-- 2 & 3. GENDER + PROGRAM 2-COLUMN BANNERS -->
      <section class="banners-section">
        <div class="container">
          <div class="two-col-banners">
            <a href="#/shop/mens-socks" class="promo-banner-card">
              <img src="assets/images/cat-mens.jpg" alt="Men's Socks Dhaka" />
              <div class="promo-banner-content">
                <h3>MEN'S SOCKS</h3>
                <span class="pill-outline-btn">socks for him</span>
              </div>
            </a>
            <a href="#/shop/womens-socks" class="promo-banner-card">
              <img src="assets/images/cat-womens.jpg" alt="Women's Socks Dhaka" />
              <div class="promo-banner-content">
                <h3>WOMEN'S SOCKS</h3>
                <span class="pill-outline-btn">socks for her</span>
              </div>
            </a>
          </div>
          <div class="two-col-banners">
            <a href="#/build-gift-box" class="promo-banner-card">
              <img src="assets/images/cat-gift-box.jpg" alt="SocksCult Gift Boxes" />
              <div class="promo-banner-content">
                <h3>GIFT BOXES</h3>
                <span class="pill-outline-btn">shop gift boxes</span>
              </div>
            </a>
            <a href="#/sock-scribe" class="promo-banner-card">
              <img src="assets/images/cat-sock-scribe.jpg" alt="Sock-Scribe Monthly Subscription" />
              <div class="promo-banner-content">
                <h3>SOCK-SCRIBE!</h3>
                <span class="pill-outline-btn">subscribe!</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- 4. BRAND INTRO NEO-BRUTALIST CARD (H1) -->
      <section class="brand-intro-section">
        <div class="container">
          <div class="brand-intro-card">
            <h1 class="display-title">FUNKY SOCKS, PREMIUM PERFORMANCE &amp; LUXURY SOCKS BY SOCKSCULT!</h1>
            <p>
              <strong>SocksCult</strong> — Dhaka’s design-led premium socks house creating thoughtfully engineered socks for style, tropical breathability, and performance. Every pair unites world-class fibres, fine-gauge knitting, and fearless character.
            </p>
            <p>
              Explore <a href="#/shop/funky-socks" class="inline-link">SC FUN</a> for funky socks with bold woven colors,
              <a href="#/shop/performance-socks" class="inline-link">SC FIT</a> for athletic &amp; compression socks built for movement, and
              <a href="#/shop/luxury-socks" class="inline-link">SC LUXE</a> for 240-needle Egyptian Giza 45 &amp; organic MOSO bamboo luxury.
            </p>
            <a href="#/our-story" class="neo-btn neo-btn-cyan">our story</a>
          </div>
        </div>
      </section>

      <!-- 5. ZERO COMPROMISE SUSTAINABILITY BANNER WITH TORN WAVE -->
      <section class="zero-compromise-section">
        <div class="container zero-grid">
          <div class="zero-copy">
            <h2>ZERO COMPROMISE SOCKS!</h2>
            <p>From 100% recyclable FSC paper sleeves and plastic-free Dhaka courier boxes to certified organic MOSO bamboo &amp; combed cotton yarns — we knit socks that feel good on your feet and tread lighter on Bangladesh.</p>
            <a href="#/sustainability" class="neo-btn">our approach</a>
          </div>
          <div class="zero-visual">
            <img src="assets/images/cat-gift-box.jpg" alt="Sustainable SocksCult Packaging" />
          </div>
        </div>
        <svg class="torn-wave-bottom" viewBox="0 0 1440 54" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,16 C120,48 240,4 380,26 C520,48 640,8 780,28 C920,46 1060,6 1200,28 C1310,44 1390,22 1440,14 L1440,54 L0,54 Z" fill="#F6F6F6"></path>
        </svg>
      </section>

      <!-- 6, 7, 8. THREE HOMEPAGE PRODUCT CAROUSELS -->
      ${renderProductCarouselSection('funky', 'FUNKY SOCKS', 'shop all funky socks', '#/shop/funky-socks', funky)}
      ${renderProductCarouselSection('perf', 'PERFORMANCE SOCKS', 'shop all performance socks', '#/shop/performance-socks', perf)}
      ${renderProductCarouselSection('luxe', 'LUXURY SOCKS', 'shop all luxury socks', '#/shop/luxury-socks', luxe)}

      <!-- 9. BESTSELLERS 4-COLUMN GRID -->
      <section class="bestsellers-section">
        <div class="container">
          <h2 class="display-title section-center-title">BESTSELLERS</h2>
          <div class="bestsellers-grid">
            <a href="#/shop/dress-socks" class="bestseller-tile">
              <img src="assets/images/prod-luxe-egyptian.jpg" alt="Executive Dress Socks" />
              <span>executive socks</span>
            </a>
            <a href="#/shop/bamboo-socks" class="bestseller-tile">
              <img src="assets/images/prod-bamboo-green.jpg" alt="Organic Bamboo Socks" />
              <span>bamboo socks</span>
            </a>
            <a href="#/shop/retro-socks" class="bestseller-tile">
              <img src="assets/images/prod-athletic-crimson.jpg" alt="Vintage Retro Socks" />
              <span>vintage socks</span>
            </a>
            <a href="#/shop/compression-socks" class="bestseller-tile">
              <img src="assets/images/prod-compression-knee.jpg" alt="Graduated Compression Socks" />
              <span>compression socks</span>
            </a>
          </div>
        </div>
      </section>

      <!-- 10. FEATURE SPLIT BLOCK 1: BAMBOO BLISS -->
      <section class="spotlight-section">
        <div class="container">
          <div class="spotlight-card">
            <div class="spotlight-visual">
              <span class="callout-burst cb-tl">non-binding cuff</span>
              <span class="callout-burst cb-tr">5x softer fabric</span>
              <img src="assets/images/prod-bamboo-green.jpg" alt="Bamboo Bliss Organic MOSO Bamboo Sock" />
              <span class="callout-burst cb-bl">seamless toe</span>
              <span class="callout-burst cb-br">anti-odor weave</span>
            </div>
            <div class="spotlight-copy">
              <span class="spotlight-eyebrow">SC LUXE SIGNATURE</span>
              <h2 class="display-title">BAMBOO BLISS: PREMIUM ORGANIC MOSO BAMBOO SOCKS</h2>
              <p>Crafted from certified organic MOSO bamboo yarn, these socks deliver cashmere-like softness, natural lustre, and breathable freshness built specifically for Dhaka’s humid days. When only the finest bamboo will do, it has to be MOSO.</p>
              <a href="#/product/bamboo-bliss-organic-moso-bamboo-socks" class="neo-btn neo-btn-forest">shop bamboo socks</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 11. FEATURE SPLIT BLOCK 2: PREDATRS ATHLETIC -->
      <section class="spotlight-section">
        <div class="container">
          <div class="spotlight-card reverse">
            <div class="spotlight-visual">
              <span class="callout-burst cyan-burst cb-tl">stay-up cuff</span>
              <span class="callout-burst cyan-burst cb-tr">mesh ventilation</span>
              <img src="assets/images/prod-athletic-blue.jpg" alt="Predatrs Engineered Athletic Performance Sock" />
              <span class="callout-burst cyan-burst cb-bl">L/R contour toe</span>
              <span class="callout-burst cyan-burst cb-br">360° arch support</span>
            </div>
            <div class="spotlight-copy">
              <span class="spotlight-eyebrow cyan-eye">SC FIT ENGINEERED</span>
              <h2 class="display-title">PREDATRS: ENGINEERED SOCKS FOR ACTIVE FEET</h2>
              <p>Performance-tested athletic socks designed for Hatirjheel runs, turf football, gym sessions, cycling, and non-stop urban movement — with targeted arch compression, breathable mesh, and high-impact heel cushioning.</p>
              <a href="#/product/predatrs-athletic-performance-socks" class="neo-btn neo-btn-cyan">shop athletic socks</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 12. WHAT SC BUYERS SAY (FEATURED REVIEW + 7-SLIDE CAROUSEL) -->
      <section class="testimonials-section">
        <div class="container">
          <h2 class="display-title section-center-title">WHAT SC BUYERS SAY...</h2>
          <div class="featured-review-grid">
            <div class="featured-quote-card">
              <div class="smiley-stars" aria-label="5 out of 5 stars">😊 😊 😊 😊 😊</div>
              <blockquote>“SocksCult Donut &amp; Coffee print socks are as refreshing as my morning Banani brew. Super comfy, soft, and the ultimate conversation starter.”</blockquote>
              <div class="featured-quote-author">— Samira N., Banani, Dhaka</div>
              <div>
                <a href="#/product/donut-and-coffee-socks" class="neo-btn">shop d&amp;c socks</a>
              </div>
            </div>
            <div class="featured-review-photo">
              <img src="assets/images/prod-donut-coffee.jpg" alt="SocksCult Donut and Coffee Unisex Crew Socks" />
            </div>
          </div>

          <div class="review-slider-wrap">
            <button class="carousel-nav-btn carousel-nav-prev" onclick="SC_APP.slideReviews(-1)" aria-label="Previous review">&#8249;</button>
            <div class="review-slider-viewport">
              <div class="review-slider-track" id="reviewSliderTrack">
                ${DATA.testimonials.map((t) => `
                  <article class="review-mini-card">
                    <div>
                      <h4>“${t.title}”</h4>
                      <p>${t.quote}</p>
                    </div>
                    <div class="review-mini-author">${t.author} &middot; ${t.city}</div>
                  </article>`).join('')}
              </div>
            </div>
            <button class="carousel-nav-btn carousel-nav-next" onclick="SC_APP.slideReviews(1)" aria-label="Next review">&#8250;</button>
          </div>
        </div>
      </section>

      <!-- 13. SEO EDITORIAL COPY + PROGRAMS + HOMEPAGE FAQS -->
      <section class="editorial-faq-section">
        <div class="container">
          <div class="editorial-card">
            <div class="editorial-grid">
              <div class="editorial-block">
                <h3>Buy Premium Socks Online in Bangladesh</h3>
                <p>SocksCult is Dhaka’s premier online sock shop built for people who expect more from an everyday essential. Whether you’re stepping into a Gulshan boardroom, training at dawn, or unwinding at a Banani café, your socks deserve real craftsmanship.</p>
                <p>We deliver same-day &amp; next-day across Dhaka Metro and 2–4 days to all 64 districts across Bangladesh with bKash, Nagad, SSLCommerz &amp; Cash on Delivery.</p>
              </div>
              <div class="editorial-block">
                <h3>Three Collections. Three Ways to Wear SocksCult.</h3>
                <p><strong>SC FUN</strong> celebrates colour, creativity, and Dhaka wit through 200-needle jacquard funky socks. <strong>SC FIT</strong> engineers technical support for running, turf sports, yoga, and recovery. <strong>SC LUXE</strong> pairs rare Egyptian Giza 45 cotton, organic MOSO bamboo, and Merino wool on ultra-fine 240-needle cylinders.</p>
              </div>
            </div>
            <div class="editorial-three-cols">
              <div class="program-mini-box">
                <h4>GIFT OF SOCKS</h4>
                <p>Curated magnetic keepsake boxes &amp; custom 3+ pair gift boxes for Eid, birthdays, anniversaries, and corporate gifting.</p>
                <a href="#/build-gift-box" class="neo-btn neo-btn-cyan">shop gift boxes</a>
              </div>
              <div class="program-mini-box">
                <h4>SOCK-SCRIBE!</h4>
                <p>Fresh surprise socks delivered to your Dhaka or Bangladesh doorstep every month — zero effort, maximum style.</p>
                <a href="#/sock-scribe" class="neo-btn neo-btn-cyan">explore sock-scribe!</a>
              </div>
              <div class="program-mini-box">
                <h4>CUSTOM BRANDED SOCKS</h4>
                <p>Turn your company logo, university crest, or event theme into knitted custom socks starting from 50 pairs.</p>
                <a href="#/custom-socks" class="neo-btn neo-btn-cyan">explore custom socks</a>
              </div>
            </div>
          </div>

          <h2 class="display-title section-center-title">FREQUENTLY ASKED QUESTIONS</h2>
          <div class="faq-list">
            ${DATA.faqs.map((f, idx) => `
              <div class="faq-item ${idx === 0 ? 'open' : ''}">
                <button class="faq-question" onclick="this.parentElement.classList.toggle('open')">
                  <span>${f.q}</span>
                  <span class="faq-plus">+</span>
                </button>
                <div class="faq-answer">${f.a}</div>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 14. FEATURED IN PRESS GRID -->
      <section class="press-section">
        <div class="container">
          <h2 class="display-title section-center-title">FEATURED IN</h2>
          <div class="press-grid">
            ${DATA.pressLogos.map((p) => `
              <div class="press-card">
                <div class="press-circle">
                  <span class="press-abbr">${p.abbr}</span>
                  <span class="press-sub">${p.sub}</span>
                </div>
                <span class="press-name">${p.name}</span>
              </div>`).join('')}
          </div>
        </div>
      </section>
    `;

    state.heroIndex = 0;
    state.carouselOffsets = {};
    state.reviewSlideOffset = 0;
    startHeroAutoplay();
  }

  function startHeroAutoplay() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => moveHero(1), 6200);
  }

  function goHero(idx) {
    const total = DATA.heroSlides.length;
    state.heroIndex = ((idx % total) + total) % total;
    const track = document.getElementById('heroTrack');
    if (track) track.style.transform = `translateX(-${state.heroIndex * 100}%)`;
    document.querySelectorAll('#heroDots .hero-dot').forEach((d, i) => {
      d.classList.toggle('active', i === state.heroIndex);
    });
  }

  function moveHero(delta) {
    goHero(state.heroIndex + delta);
  }

  function slideCarousel(id, delta) {
    const track = document.getElementById(`track-${id}`);
    if (!track) return;
    const cards = track.children.length;
    const visible = window.innerWidth <= 560 ? 1 : window.innerWidth <= 880 ? 2 : window.innerWidth <= 1080 ? 3 : 4;
    const maxOffset = Math.max(0, cards - visible);
    const curr = state.carouselOffsets[id] || 0;
    const next = Math.min(maxOffset, Math.max(0, curr + delta));
    state.carouselOffsets[id] = next;
    const cardWidth = track.children[0].getBoundingClientRect().width + 22;
    track.style.transform = `translateX(-${next * cardWidth}px)`;
  }

  function slideReviews(delta) {
    const track = document.getElementById('reviewSliderTrack');
    if (!track) return;
    const visible = window.innerWidth <= 560 ? 1 : window.innerWidth <= 880 ? 2 : 3;
    const maxOffset = Math.max(0, DATA.testimonials.length - visible);
    state.reviewSlideOffset = Math.min(maxOffset, Math.max(0, state.reviewSlideOffset + delta));
    const cardW = track.children[0].getBoundingClientRect().width + 21;
    track.style.transform = `translateX(-${state.reviewSlideOffset * cardW}px)`;
  }

  // ==================== COLLECTION / CATEGORY PAGE ====================
  function getCollectionProducts(slug, searchQuery = '') {
    let list = [...DATA.products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.description.toLowerCase().includes(q)
      );
    } else if (slug && slug !== 'all') {
      const filtered = list.filter((p) =>
        p.category === slug ||
        p.tags.includes(slug) ||
        p.collection.toLowerCase().replace(' ', '-') === slug
      );
      if (filtered.length > 0) list = filtered;
    }

    // Apply Drawer Filters
    const f = state.filters;
    if (f.gender !== 'All') {
      list = list.filter((p) => p.gender === f.gender || (f.gender !== 'Kids' && p.gender === 'Unisex'));
    }
    if (f.size !== 'All') {
      list = list.filter((p) => p.size === f.size);
    }
    if (f.lengths.length > 0) {
      list = list.filter((p) => f.lengths.includes(p.length));
    }
    if (f.fabrics.length > 0) {
      list = list.filter((p) => f.fabrics.includes(p.fabric));
    }

    // Sort
    if (f.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (f.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (f.sort === 'popularity') list.sort((a, b) => b.popularity - a.popularity);
    else if (f.sort === 'ratings') list.sort((a, b) => b.rating - a.rating);

    return list;
  }

  function renderFilterDrawer(currentSlug) {
    const body = document.getElementById('filterDrawerBody');
    if (!body) return;
    const f = state.filters;
    const genders = ['All', 'Men', 'Unisex', 'Women', 'Kids'];
    const sizes = ['All', 'Free Size (UK 7-11)', 'Small (UK 5-9)'];
    const lengths = ['Ankle Length', 'Crew Length', 'Knee Length', 'No Show', 'Quarter Length'];
    const fabrics = ['Combed Cotton', 'Organic Bamboo', 'Egyptian Cotton', 'Mercerized Cotton', 'Merino Wool', 'Nylon Blend'];

    body.innerHTML = `
      <div class="filter-group">
        <h4>shop for</h4>
        ${genders.map((g) => `
          <label class="filter-option">
            <input type="radio" name="fltGender" value="${g}" ${f.gender === g ? 'checked' : ''} onchange="SC_APP.setFilter('gender','${g}','${currentSlug}')" />
            <span>${g}</span>
          </label>`).join('')}
      </div>
      <div class="filter-group">
        <h4>shop by size</h4>
        ${sizes.map((s) => `
          <label class="filter-option">
            <input type="radio" name="fltSize" value="${s}" ${f.size === s ? 'checked' : ''} onchange="SC_APP.setFilter('size','${s}','${currentSlug}')" />
            <span>${s}</span>
          </label>`).join('')}
      </div>
      <div class="filter-group">
        <h4>shop by length</h4>
        ${lengths.map((l) => `
          <label class="filter-option">
            <input type="checkbox" ${f.lengths.includes(l) ? 'checked' : ''} onchange="SC_APP.toggleArrayFilter('lengths','${l}','${currentSlug}')" />
            <span>${l}</span>
          </label>`).join('')}
      </div>
      <div class="filter-group">
        <h4>shop by fabric</h4>
        ${fabrics.map((fb) => `
          <label class="filter-option">
            <input type="checkbox" ${f.fabrics.includes(fb) ? 'checked' : ''} onchange="SC_APP.toggleArrayFilter('fabrics','${fb}','${currentSlug}')" />
            <span>${fb}</span>
          </label>`).join('')}
      </div>
      <div style="display:flex;gap:10px;">
        <button class="neo-btn neo-btn-cyan" style="flex:1" onclick="SC_APP.closeFilterDrawer()">Apply Filters</button>
        <button class="neo-btn" onclick="SC_APP.resetFilters('${currentSlug}')">Reset</button>
      </div>`;
  }

  function renderCollection(slug, searchQuery = '') {
    const meta = DATA.collections[slug] || {
      title: searchQuery ? `SEARCH: "${searchQuery.toUpperCase()}"` : slug.replace(/-/g, ' ').toUpperCase(),
      eyebrow: 'SOCKSCULT DHAKA COLLECTION',
      heroImage: 'assets/images/hero-funky.jpg',
      intro: 'Handpicked SocksCult pairs knitted for Dhaka’s pace — free delivery across Bangladesh on orders ৳999+.',
      themes: DATA.collections.all.themes
    };

    document.title = `${meta.title} | SocksCult Bangladesh`;
    const items = getCollectionProducts(slug, searchQuery);
    const perPage = 8;
    const totalPages = Math.max(1, Math.ceil(items.length / perPage));
    state.filters.page = Math.min(state.filters.page, totalPages);
    const paged = items.slice((state.filters.page - 1) * perPage, state.filters.page * perPage);

    const activeChips = [];
    if (state.filters.gender !== 'All') activeChips.push({ k: 'gender', v: state.filters.gender });
    if (state.filters.size !== 'All') activeChips.push({ k: 'size', v: state.filters.size });
    state.filters.lengths.forEach((v) => activeChips.push({ k: 'lengths', v }));
    state.filters.fabrics.forEach((v) => activeChips.push({ k: 'fabrics', v }));

    appEl.innerHTML = `
      <div class="container">
        <div class="collection-hero">
          <div class="collection-hero-left">
            <span>${meta.eyebrow}</span>
            <h1>${meta.title}</h1>
          </div>
          <div class="collection-hero-right">
            <img src="${meta.heroImage}" alt="${meta.title}" />
          </div>
        </div>

        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">home</a> &raquo; <a href="#/shop/all">buy premium socks online</a> &raquo; <strong>${meta.title.toLowerCase()}</strong>
        </nav>

        <div class="collection-intro-box">
          <p style="margin:0;">${meta.intro}</p>
          <div class="theme-pills-row">
            <span style="font-size:0.8rem;font-weight:700;align-self:center;color:var(--muted);">SHOP BY THEME:</span>
            ${meta.themes.map((t) => `<a href="${t.route}" class="theme-pill">${t.label}</a>`).join('')}
          </div>
        </div>

        <div class="archive-toolbar">
          <div class="toolbar-left">
            <button class="pill-cyan-btn" onclick="SC_APP.openFilterDrawer('${slug}')">
              <span>&#9776;</span> filters
            </button>
            ${activeChips.map((c) => `
              <span class="active-filter-chip">${c.v} <button onclick="SC_APP.removeFilterChip('${c.k}','${c.v}','${slug}')">&times;</button></span>`).join('')}
            ${activeChips.length ? `<button class="gift-sample-link" onclick="SC_APP.resetFilters('${slug}')">clear all</button>` : ''}
            <span style="font-size:0.86rem;color:var(--muted);">Showing ${items.length} ${items.length === 1 ? 'pair' : 'pairs'}</span>
          </div>
          <select class="sort-select" aria-label="Sort products" onchange="SC_APP.setSort(this.value,'${slug}')">
            <option value="default" ${state.filters.sort === 'default' ? 'selected' : ''}>sort by</option>
            <option value="price-asc" ${state.filters.sort === 'price-asc' ? 'selected' : ''}>price low to high</option>
            <option value="price-desc" ${state.filters.sort === 'price-desc' ? 'selected' : ''}>price high to low</option>
            <option value="popularity" ${state.filters.sort === 'popularity' ? 'selected' : ''}>popularity</option>
            <option value="ratings" ${state.filters.sort === 'ratings' ? 'selected' : ''}>ratings</option>
          </select>
        </div>

        ${paged.length === 0 ? `
          <div class="brand-intro-card" style="margin-bottom:44px;">
            <h2 class="display-title-sm" style="margin-bottom:10px;">NO MATCHING SOCKS FOUND</h2>
            <p>Try clearing one of your filters or browse our full Dhaka lineup!</p>
            <button class="neo-btn neo-btn-cyan" onclick="SC_APP.resetFilters('${slug}')">reset filters</button>
          </div>
        ` : `
          <div class="archive-grid">
            ${paged.map((p) => `
              <article class="archive-card">
                <span class="sale-circle-badge ${p.inStock ? '' : 'out-badge'}">${p.inStock ? 'sale!' : 'stock out'}</span>
                <div>
                  <a href="#/product/${p.slug}" class="card-img-wrap">
                    <img src="${p.image}" alt="${p.name}" loading="lazy" />
                  </a>
                  <a href="#/product/${p.slug}">
                    <h3 class="archive-card-title">${p.name}</h3>
                  </a>
                  ${p.reviewCount > 0 ? renderStars(p.rating, false) : ''}
                  <div class="archive-price-row">
                    ${p.compareAtPrice > p.price ? `<span class="price-del">${fmt(p.compareAtPrice)}</span>` : ''}
                    <span class="price-ins">${fmt(p.price)}</span>
                  </div>
                </div>
                ${!p.inStock
                  ? `<button class="archive-add-btn" disabled>Out of Stock</button>`
                  : p.variants
                    ? `<a href="#/product/${p.slug}" class="archive-add-btn">Select options</a>`
                    : `<button class="archive-add-btn" onclick="SC_APP.quickAdd('${p.id}')">Add to cart</button>`}
              </article>`).join('')}
          </div>
        `}

        ${totalPages > 1 ? `
          <div style="display:flex;justify-content:center;gap:8px;margin-bottom:44px;">
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => `
              <button class="neo-btn ${pg === state.filters.page ? 'neo-btn-cyan' : ''}" style="padding:8px 16px;" onclick="SC_APP.setPage(${pg},'${slug}')">${pg}</button>`).join('')}
          </div>` : ''}
      </div>
    `;
    renderFilterDrawer(slug);
  }

  // ==================== PRODUCT DETAIL PAGE (PDP) ====================
  function renderPDP(slug) {
    const product = DATA.products.find((p) => p.slug === slug) || DATA.products[0];
    document.title = `${product.name} | SocksCult Dhaka`;
    let activeImg = product.image;
    let activeVariant = product.variants ? product.variants[0].name : '';

    const productRevs = state.reviews.filter((r) => r.productId === product.id);
    const displayRevs = productRevs.length > 0 ? productRevs : state.reviews.slice(0, 3);
    const avgScore = displayRevs.length
      ? (displayRevs.reduce((s, r) => s + r.rating, 0) / displayRevs.length).toFixed(2)
      : '5.00';

    appEl.innerHTML = `
      <section class="pdp-section">
        <div class="container">
          <nav class="breadcrumbs">
            <a href="#/">home</a> &raquo;
            <a href="#/shop/${product.category}">${product.category.replace('-', ' ')}</a> &raquo;
            <strong>${product.shortName.toLowerCase()}</strong>
          </nav>

          <div class="pdp-top-grid">
            <!-- Left Column: Gallery + Zoom -->
            <div>
              <div class="pdp-main-card">
                <span class="ribbon-diagonal ${product.inStock ? '' : 'stock-out'}">${product.inStock ? 'Sale!' : 'Stock Out'}</span>
                <button class="pdp-zoom-btn" id="pdpZoomBtn" title="View full-screen image gallery" aria-label="Zoom product image">&#128269;</button>
                <img id="pdpMainImg" src="${activeImg}" alt="${product.name}" />
              </div>
              <div class="pdp-thumbs" id="pdpThumbs">
                ${product.gallery.map((g, i) => `
                  <button class="pdp-thumb ${i === 0 ? 'active' : ''}" onclick="SC_APP.setPdpImg('${g}', this)">
                    <img src="${g}" alt="${product.name} view ${i + 1}" />
                  </button>`).join('')}
              </div>
            </div>

            <!-- Right Column: Details, Swatches, Gift Wrap, Buy, Offers, Accordions -->
            <div>
              <div class="pdp-eyebrow">${product.collection} &middot; ${product.length}</div>
              <h1 class="display-title pdp-title">${product.name}</h1>

              <div class="pdp-rating-row">
                ${renderStars(Number(avgScore), true)}
                <a href="javascript:void(0)" onclick="document.getElementById('pdpReviews').scrollIntoView({behavior:'smooth'})" style="color:var(--cyan-dark);text-decoration:underline;">
                  (${displayRevs.length} customer reviews)
                </a>
              </div>

              <div class="pdp-price-bar">
                ${product.compareAtPrice > product.price ? `<span class="pdp-price-del">${fmt(product.compareAtPrice)}</span>` : ''}
                <span class="pdp-price-ins">${fmt(product.price)}</span>
                <span class="pdp-tax-note">Inclusive of VAT &amp; taxes</span>
              </div>

              <div class="pdp-info-box">
                <p>${product.description}</p>
                <ul class="pdp-specs-list">
                  <li><strong>Size &amp; Length:</strong> ${product.size} &middot; ${product.length}</li>
                  <li><strong>Material Composition:</strong> ${product.composition}</li>
                  <li><strong>Wash Care:</strong> ${product.washCare}</li>
                </ul>
              </div>

              ${product.variants ? `
                <div class="pdp-swatches-wrap">
                  <div class="pdp-swatch-label">Colour: <span id="pdpSelectedColor" style="color:var(--cyan-dark);">${activeVariant}</span></div>
                  <div class="pdp-swatches">
                    ${product.variants.map((v, i) => `
                      <button class="swatch-circle ${i === 0 ? 'active' : ''}" title="${v.name}" onclick="SC_APP.selectPdpVariant('${v.name}', '${v.image}', this)">
                        <img src="${v.image}" alt="${v.name}" />
                      </button>`).join('')}
                  </div>
                </div>` : ''}

              <div class="gift-wrap-box">
                <label class="gift-wrap-check">
                  <input type="checkbox" id="pdpGiftWrap" />
                  <span>Add Premium Gift Wrap for ${fmt(DATA.brand.giftWrapFee)} (add personal note on checkout)</span>
                </label>
                <button class="gift-sample-link" onclick="SC_APP.openGiftWrapModal()">View Gift Wrap Samples</button>
              </div>

              <div class="pdp-buy-row">
                <div class="qty-pill">
                  <button type="button" onclick="SC_APP.stepPdpQty(-1)">&minus;</button>
                  <input type="number" id="pdpQty" value="1" min="1" max="20" readonly />
                  <button type="button" onclick="SC_APP.stepPdpQty(1)">+</button>
                </div>
                <button class="pdp-add-btn" id="pdpAddBtn" ${!product.inStock ? 'disabled' : ''}>
                  ${product.inStock ? 'add to cart' : 'currently out of stock'}
                </button>
              </div>
              <div id="pdpPostAdd" style="margin-bottom:14px;display:none;">
                <span style="color:var(--forest);font-weight:700;">&#10003; Added to your bag!</span>
                <a href="#/cart" style="margin-left:10px;color:var(--cyan-dark);text-decoration:underline;font-weight:700;">view cart &rarr;</a>
              </div>

              <div class="pdp-dark-badges">
                <span class="dark-pill-badge">${product.gender.toLowerCase()} &amp; ${product.size.toLowerCase()}</span>
                <span class="dark-pill-badge">${product.fabric.toLowerCase()}</span>
              </div>

              <ul class="pdp-offers-list">
                ${product.bulkTiered ? `<li><span class="offer-dot">%</span><span><strong>Bundle &amp; Save:</strong> Buy 2 get 5% off &middot; Buy 3 get 10% off &middot; Buy 5+ get 20% off!</span></li>` : ''}
                <li><span class="offer-dot">&#128666;</span><span><strong>Free shipping across Bangladesh</strong> on orders ${fmt(DATA.brand.freeShippingThreshold)}!</span></li>
                <li><span class="offer-dot">&#127991;</span><span>Flat <strong>10% off on ৳1,499+</strong> — use code <strong>"cult"</strong> at cart!</span></li>
                <li><span class="offer-dot">&#127873;</span><span>Free SocksCult keepsake gift box on orders <strong>৳1,299+</strong>!</span></li>
                <li><span class="offer-dot">&#9889;</span><span>Same-day dispatch from <strong>Banani, Dhaka</strong> &middot; 24/7 WhatsApp support</span></li>
              </ul>

              <div class="pdp-feature-grid">
                ${product.features.map((ft) => `
                  <div class="pdp-feature-cell">
                    <span>&#10022;</span>
                    ${ft}
                  </div>`).join('')}
              </div>

              <div class="pdp-accordions">
                <div class="pill-acc-item open">
                  <button class="pill-acc-btn" onclick="this.parentElement.classList.toggle('open')">
                    <span>product description</span><span>+</span>
                  </button>
                  <div class="pill-acc-body">${product.description} Engineered with precision heel-and-toe reinforcement so your socks keep their shape wash after wash.</div>
                </div>
                <div class="pill-acc-item">
                  <button class="pill-acc-btn" onclick="this.parentElement.classList.toggle('open')">
                    <span>shipping &amp; delivery (bangladesh)</span><span>+</span>
                  </button>
                  <div class="pill-acc-body">Inside Dhaka Metro: 24–48 hrs (৳70, FREE on ৳999+). Outside Dhaka (all 64 districts): 2–4 business days (৳120, FREE on ৳999+). Cash on Delivery, bKash, Nagad &amp; SSLCommerz accepted.</div>
                </div>
                <div class="pill-acc-item">
                  <button class="pill-acc-btn" onclick="this.parentElement.classList.toggle('open')">
                    <span>packaging</span><span>+</span>
                  </button>
                  <div class="pill-acc-body">Delivered in 100% plastic-free, recyclable SocksCult kraft &amp; cyan protective sleeves — ready to wear or gift straight out of the parcel.</div>
                </div>
              </div>
            </div>
          </div>

          <!-- CUSTOMER REVIEWS SECTION -->
          <div class="reviews-panel" id="pdpReviews">
            <h2 class="display-title" style="font-size:1.65rem;margin-bottom:20px;">CUSTOMER REVIEWS</h2>
            <div class="reviews-summary-top">
              <div class="score-big-box">
                <div class="score-big-num">${avgScore}</div>
                <div style="margin:6px 0;">${renderStars(Number(avgScore), true)}</div>
                <small>Based on ${displayRevs.length} reviews</small>
              </div>
              <div class="rating-bars">
                ${[5, 4, 3, 2, 1].map((star) => {
                  const cnt = displayRevs.filter((r) => r.rating === star).length;
                  const pct = displayRevs.length ? Math.round((cnt / displayRevs.length) * 100) : 0;
                  return `
                    <div class="rating-bar-row">
                      <span>${star} ★</span>
                      <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${pct}%"></div></div>
                      <span>${cnt}</span>
                    </div>`;
                }).join('')}
              </div>
              <button class="neo-btn neo-btn-cyan" onclick="document.getElementById('writeRevForm').style.display='block'">write a review</button>
            </div>

            <form id="writeRevForm" style="display:none;background:var(--cyan-ice);border:1.5px solid var(--black);border-radius:12px;padding:18px;margin-bottom:22px;">
              <h4 style="margin:0 0 12px;">Share your SocksCult experience</h4>
              <div class="form-grid">
                <div class="form-field"><label>Your Name</label><input type="text" id="revAuthor" required placeholder="e.g., Farhana R." /></div>
                <div class="form-field"><label>City / Area</label><input type="text" id="revCity" required placeholder="e.g., Dhanmondi, Dhaka" /></div>
                <div class="form-field"><label>Rating</label>
                  <select id="revRating"><option value="5">5 Stars — Obsessed!</option><option value="4">4 Stars — Great</option><option value="3">3 Stars — Good</option></select>
                </div>
                <div class="form-field"><label>Headline</label><input type="text" id="revTitle" required placeholder="e.g., Crazy comfortable!" /></div>
                <div class="form-field full"><label>Review</label><textarea id="revBody" rows="3" required placeholder="Tell Dhaka what you loved about this pair..."></textarea></div>
              </div>
              <button type="submit" class="neo-btn neo-btn-cyan">submit review</button>
            </form>

            <div class="review-filter-pills">
              <button class="rev-pill active" onclick="SC_APP.filterReviews('all','${product.id}',this)">All stars (${displayRevs.length})</button>
              <button class="rev-pill" onclick="SC_APP.filterReviews('verified','${product.id}',this)">Verified (${displayRevs.filter((r) => r.verified).length})</button>
              <button class="rev-pill" onclick="SC_APP.filterReviews('images','${product.id}',this)">With images (${displayRevs.filter((r) => r.hasImage).length})</button>
            </div>

            <div class="review-cards-list" id="pdpReviewsList">
              ${renderReviewEntries(displayRevs)}
            </div>
          </div>
        </div>
      </section>
    `;

    // Wire PDP interactions
    document.getElementById('pdpZoomBtn').onclick = () => {
      openLightbox(document.getElementById('pdpMainImg').src, product.name);
    };

    document.getElementById('pdpAddBtn').onclick = () => {
      if (!product.inStock) return;
      const qty = parseInt(document.getElementById('pdpQty').value, 10) || 1;
      const giftWrap = document.getElementById('pdpGiftWrap').checked;
      const chosenColor = document.getElementById('pdpSelectedColor')?.textContent || '';
      const img = document.getElementById('pdpMainImg').src;
      addToCart({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: img,
        variant: chosenColor,
        qty,
        giftWrap
      });
      const post = document.getElementById('pdpPostAdd');
      if (post) post.style.display = 'block';
    };

    document.getElementById('writeRevForm').onsubmit = (e) => {
      e.preventDefault();
      const newRev = {
        id: 'r_' + Date.now(),
        productId: product.id,
        author: document.getElementById('revAuthor').value.trim(),
        city: document.getElementById('revCity').value.trim(),
        rating: parseInt(document.getElementById('revRating').value, 10),
        verified: true,
        hasImage: false,
        date: 'Just now',
        title: document.getElementById('revTitle').value.trim(),
        body: document.getElementById('revBody').value.trim()
      };
      state.reviews.unshift(newRev);
      saveJSON(STORAGE_KEYS.reviews, state.reviews);
      showToast('Thank you! Your review has been published.');
      renderPDP(product.slug);
    };
  }

  function renderReviewEntries(revs) {
    if (!revs.length) return `<p style="color:var(--muted);">No reviews match this filter yet.</p>`;
    return revs.map((r) => `
      <div class="review-entry">
        <div class="review-entry-head">
          <div>
            <strong>${r.author}</strong> <span style="color:var(--muted);font-size:0.84rem;">&middot; ${r.city}</span>
            ${r.verified ? `<span class="verified-tag">&#10003; Verified Buyer</span>` : ''}
          </div>
          <span style="font-size:0.8rem;color:var(--muted);">${r.date}</span>
        </div>
        <div style="margin-bottom:6px;">${renderStars(r.rating, true)} <strong style="margin-left:8px;">${r.title}</strong></div>
        <p style="margin:0;font-size:0.9rem;">${r.body}</p>
      </div>`).join('');
  }

  // ==================== BUILD YOUR OWN SOCKS BOX ====================
  function renderBuildGiftBox() {
    document.title = 'Build Your Own Socks Box (Min 3 Pairs) | SocksCult Dhaka';
    const selectable = DATA.products.filter((p) => p.category !== 'gift-boxes' && p.category !== 'kids-socks');
    const filtered = state.boxFilter === 'ALL'
      ? selectable
      : selectable.filter((p) => p.collection === state.boxFilter);

    const totalPairs = Object.values(state.boxSelections).reduce((s, q) => s + q, 0);
    let rawTotal = 0;
    Object.entries(state.boxSelections).forEach(([pid, qty]) => {
      const pr = DATA.products.find((x) => x.id === pid);
      if (pr) rawTotal += pr.price * qty;
    });
    const bundleDiscount = totalPairs >= 3 ? Math.round(rawTotal * 0.15) : 0;
    const finalTotal = rawTotal - bundleDiscount + (state.boxGiftWrap ? DATA.brand.giftWrapFee : 0);

    appEl.innerHTML = `
      <div class="container">
        <div class="box-builder-hero">
          <div>
            <span class="pdp-eyebrow">CUSTOM CURATED IN DHAKA</span>
            <h1 class="display-title" style="font-size:clamp(1.9rem,3.6vw,2.8rem);margin-bottom:12px;">BUILD YOUR OWN SOCKS BOX!</h1>
            <p style="margin:0 0 14px;">Pick any <strong>3 or more pairs</strong> across SC FUN, SC FIT, and SC LUXE. We’ll pack them in our signature magnetic SocksCult keepsake box with an automatic <strong>15% bundle discount</strong>!</p>
            <div class="theme-pills-row">
              ${['ALL', 'SC FUN', 'SC FIT', 'SC LUXE'].map((tab) => `
                <button class="rev-pill ${state.boxFilter === tab ? 'active' : ''}" onclick="SC_APP.setBoxFilter('${tab}')">${tab === 'ALL' ? 'All Collections' : tab}</button>`).join('')}
            </div>
          </div>
          <div>
            <img src="assets/images/cat-gift-box.jpg" alt="Custom SocksCult Gift Box" style="border-radius:14px;border:1.8px solid var(--black);box-shadow:var(--shadow-neo);" />
          </div>
        </div>

        <div class="box-builder-grid">
          ${filtered.map((p) => {
            const qty = state.boxSelections[p.id] || 0;
            return `
              <div class="box-sock-card ${qty > 0 ? 'selected' : ''}">
                <div>
                  <img src="${p.image}" alt="${p.name}" />
                  <span style="font-size:0.72rem;font-weight:700;color:var(--cyan-dark);">${p.collection}</span>
                  <h4 style="margin:4px 0;font-size:0.88rem;">${p.shortName}</h4>
                  <div style="font-weight:700;color:var(--black);">${fmt(p.price)}</div>
                </div>
                ${p.inStock ? `
                  <div class="box-stepper">
                    <button type="button" onclick="SC_APP.stepBoxItem('${p.id}', -1)">&minus;</button>
                    <strong>${qty}</strong>
                    <button type="button" onclick="SC_APP.stepBoxItem('${p.id}', 1)">+</button>
                  </div>
                ` : `<span style="margin-top:10px;font-size:0.78rem;color:var(--danger);font-weight:700;">Out of Stock</span>`}
              </div>`;
          }).join('')}
        </div>
      </div>

      <!-- Sticky Bottom Box Summary Bar -->
      <div class="box-sticky-bar">
        <div class="container box-sticky-inner">
          <div>
            <strong style="font-size:1.05rem;">Total: ${fmt(finalTotal)} (${totalPairs} ${totalPairs === 1 ? 'pair' : 'pairs'})</strong>
            ${bundleDiscount > 0
              ? `<span style="margin-left:8px;color:var(--forest);font-size:0.85rem;font-weight:700;">15% Box Savings: -${fmt(bundleDiscount)}!</span>`
              : `<div style="font-size:0.82rem;color:var(--danger);font-weight:700;">Select at least ${Math.max(0, 3 - totalPairs)} more pair(s) to unlock your Custom Gift Box &amp; 15% off!</div>`}
          </div>
          <label class="gift-wrap-check" style="font-size:0.85rem;">
            <input type="checkbox" ${state.boxGiftWrap ? 'checked' : ''} onchange="SC_APP.toggleBoxGiftWrap(this.checked)" />
            <span>+ Premium Ribbon Wrap (${fmt(DATA.brand.giftWrapFee)})</span>
          </label>
          <button class="neo-btn neo-btn-cyan" ${totalPairs < 3 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''} onclick="SC_APP.addCustomBoxToCart()">
            add custom box to cart
          </button>
        </div>
      </div>
    `;
  }

  // ==================== SOCK-SCRIBE! SUBSCRIPTION ====================
  function renderSockScribe() {
    document.title = 'Sock-Scribe! Monthly Socks Subscription in Bangladesh | SocksCult';
    appEl.innerHTML = `
      <div class="container">
        <div class="sub-hero-card">
          <div>
            <span class="pdp-eyebrow">MONTHLY SURPRISE DROPS IN DHAKA &amp; BD</span>
            <h1 class="display-title" style="font-size:clamp(2rem,3.8vw,3rem);margin-bottom:14px;">SOCK-SCRIBE!</h1>
            <p style="font-size:1.02rem;margin:0 0 18px;">Fresh socks shouldn’t require another reminder on your to-do list. Subscribe once and receive 2 curated, never-repeated SocksCult pairs delivered straight to your Dhaka or Bangladesh doorstep every single month.</p>
            <p style="font-size:0.92rem;color:var(--muted);margin:0 0 22px;">Starting at just <strong>৳890/month</strong> with FREE nationwide delivery &amp; up to 20% savings on annual plans.</p>
            <button class="neo-btn neo-btn-cyan" onclick="SC_APP.openSubModal()">start your subscription!</button>
          </div>
          <div>
            <img src="assets/images/cat-sock-scribe.jpg" alt="Sock-Scribe Monthly Box" style="border-radius:14px;border:1.8px solid var(--black);box-shadow:var(--shadow-neo);" />
          </div>
        </div>

        <h2 class="display-title section-center-title">HOW SOCK-SCRIBE WORKS</h2>
        <div class="sub-steps-grid">
          <div class="sub-step-card">
            <div class="sub-step-num">1</div>
            <h3 class="display-title-sm" style="margin-bottom:8px;">PICK YOUR VIBE</h3>
            <p style="margin:0;font-size:0.9rem;">Choose Men, Women or Unisex, select Crew or Ankle pairs, and pick Random Funky or Bamboo &amp; Dress themes.</p>
          </div>
          <div class="sub-step-card">
            <div class="sub-step-num">2</div>
            <h3 class="display-title-sm" style="margin-bottom:8px;">SELECT PLAN</h3>
            <p style="margin:0;font-size:0.9rem;">Go flexible with 3 months, save 10% on 6 months, or unlock maximum 20% savings on a 12-month cult pass.</p>
          </div>
          <div class="sub-step-card">
            <div class="sub-step-num">3</div>
            <h3 class="display-title-sm" style="margin-bottom:8px;">UNBOX MONTHLY JOY</h3>
            <p style="margin:0;font-size:0.9rem;">Dispatched on the 1st of every month from our Banani studio — zero shipping fee, zero repeat designs!</p>
          </div>
        </div>

        <div style="text-align:center;margin-bottom:48px;">
          <button class="neo-btn neo-btn-black" onclick="SC_APP.openSubModal()">configure your sock-scribe box now</button>
        </div>
      </div>
    `;
  }

  function renderSubModalBody() {
    const body = document.getElementById('subModalBody');
    if (!body) return;
    const c = state.subConfig;
    const baseMonthly = 890;
    const discountMap = { 3: 0, 6: 0.10, 12: 0.20 };
    const total = Math.round(baseMonthly * c.months * (1 - discountMap[c.months]));

    body.innerHTML = `
      <div class="sub-config-group">
        <span class="sub-config-label">1. FOR</span>
        <div class="sub-choice-grid">
          ${[['Men', '👞'], ['Women', '👟'], ['Unisex', '✨']].map(([val, ic]) => `
            <button type="button" class="sub-choice-btn ${c.forWho === val ? 'active' : ''}" onclick="SC_APP.setSub('forWho','${val}')">
              <span>${ic}</span>${val}
            </button>`).join('')}
        </div>
      </div>

      <div class="sub-config-group">
        <span class="sub-config-label">2. CHOOSE PAIRS (PER MONTH)</span>
        <div class="sub-choice-grid">
          ${[['2 Crew Pairs', '🧦🧦'], ['Crew + Ankle', '🧦👟'], ['2 Ankle Pairs', '👟👟']].map(([val, ic]) => `
            <button type="button" class="sub-choice-btn ${c.pairs === val ? 'active' : ''}" onclick="SC_APP.setSub('pairs','${val}')">
              <span>${ic}</span>${val}
            </button>`).join('')}
        </div>
      </div>

      <div class="sub-config-group">
        <span class="sub-config-label">3. SIZE &amp; DESIGNS</span>
        <div class="sub-choice-grid" style="grid-template-columns:1fr 1fr;">
          ${['Free Size (UK 7-11)', 'Small (UK 5-9)'].map((val) => `
            <button type="button" class="sub-choice-btn ${c.size === val ? 'active' : ''}" onclick="SC_APP.setSub('size','${val}')">${val}</button>`).join('')}
        </div>
        <div class="sub-choice-grid" style="margin-top:10px;">
          ${['Random & Unique', 'Funky SC FUN', 'Bamboo & Dress'].map((val) => `
            <button type="button" class="sub-choice-btn ${c.designs === val ? 'active' : ''}" onclick="SC_APP.setSub('designs','${val}')">${val}</button>`).join('')}
        </div>
      </div>

      <div class="sub-config-group">
        <span class="sub-config-label">4. CHOOSE PLAN (FREE DELIVERY ACROSS BD)</span>
        <div class="sub-choice-grid">
          ${[
            [3, '3 Months', '6 Pairs Total'],
            [6, '6 Months', 'Save 10% • 12 Pairs'],
            [12, '12 Months', 'Save 20% • 24 Pairs']
          ].map(([m, label, sub]) => `
            <button type="button" class="sub-choice-btn ${c.months === m ? 'active' : ''}" onclick="SC_APP.setSub('months',${m})">
              <strong>${label}</strong>
              <small>${sub}</small>
            </button>`).join('')}
        </div>
      </div>

      <div class="sub-total-bar">
        <div>
          <span style="font-size:0.78rem;font-weight:700;display:block;">YOUR SUBSCRIPTION TOTAL</span>
          <strong style="font-size:1.5rem;font-family:var(--font-display);">${fmt(total)}</strong>
        </div>
        <button type="button" class="neo-btn" onclick="SC_APP.addSubscriptionToCart(${total})">add subscription to cart</button>
      </div>
    `;
  }

  // ==================== FULL CART PAGE ====================
  function renderCartPage() {
    document.title = 'Shopping Cart | SocksCult Dhaka';
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount(subtotal);
    const shipping = getShippingFee(subtotal);
    const total = Math.max(0, subtotal - discount + shipping);

    appEl.innerHTML = `
      <div class="container" style="padding-top:10px;">
        <div class="promo-banner-strip">
          &#127881; Flat <strong>10% OFF</strong> on orders ৳1,499+ — use coupon code <strong>"cult"</strong> &nbsp;|&nbsp; Free shipping across Bangladesh on <strong>৳999+</strong>!
        </div>

        <h1 class="display-title" style="font-size:2.1rem;margin-bottom:20px;">YOUR SOCKS BAG</h1>

        ${state.cart.length === 0 ? `
          <div class="brand-intro-card" style="margin-bottom:50px;">
            <h2 class="display-title-sm" style="margin-bottom:10px;">YOUR BAG IS CURRENTLY EMPTY</h2>
            <p>Ready to upgrade your sock drawer? Explore Dhaka’s boldest funky, athletic, and luxury pairs.</p>
            <a href="#/shop/funky-socks" class="neo-btn neo-btn-cyan">return to shop</a>
          </div>
        ` : `
          <div class="cart-layout">
            <div class="cart-table-card">
              ${state.cart.map((item) => {
                const unitPrice = item.price + (item.giftWrap ? DATA.brand.giftWrapFee : 0);
                return `
                  <div class="cart-row">
                    <button class="mini-remove-btn" onclick="SC_APP.removeFromCart('${item.key}')" aria-label="Remove">&times;</button>
                    <img src="${item.image}" alt="${item.name}" />
                    <div>
                      <a href="${item.slug ? '#/product/' + item.slug : '#/build-gift-box'}" style="font-weight:700;color:var(--black);">${item.name}</a>
                      ${item.variant ? `<div style="font-size:0.8rem;color:var(--muted);">${item.variant}</div>` : ''}
                      ${item.giftWrap ? `<div style="font-size:0.78rem;color:var(--forest);font-weight:700;">+ Premium Gift Wrap (${fmt(DATA.brand.giftWrapFee)})</div>` : ''}
                      <div style="font-size:0.84rem;color:var(--cyan-dark);font-weight:700;">${fmt(unitPrice)} each</div>
                    </div>
                    <div class="qty-pill" style="transform:scale(0.88);">
                      <button onclick="SC_APP.updateCartQty('${item.key}', -1)">&minus;</button>
                      <input type="text" value="${item.qty}" readonly />
                      <button onclick="SC_APP.updateCartQty('${item.key}', 1)">+</button>
                    </div>
                    <strong style="text-align:right;">${fmt(unitPrice * item.qty)}</strong>
                  </div>`;
              }).join('')}

              <form class="coupon-box-cyan" id="cartCouponForm">
                <input type="text" id="cartCouponInput" value="${state.appliedCoupon || ''}" placeholder="Coupon code (try: cult or dhaka15)" />
                <button type="submit" class="neo-btn">apply coupon</button>
              </form>
              <div id="couponFeedback" style="margin-top:8px;font-size:0.85rem;font-weight:700;color:var(--forest);">
                ${state.appliedCoupon && discount > 0 ? `✓ Coupon "${state.appliedCoupon.toUpperCase()}" applied! Saving ${fmt(discount)}.` : ''}
              </div>
            </div>

            <div class="cart-summary-card">
              <h2 class="display-title-sm" style="margin-bottom:14px;">CART TOTAL</h2>
              <div class="summary-line"><span>Subtotal</span><strong>${fmt(subtotal)}</strong></div>
              ${discount > 0 ? `<div class="summary-line" style="color:var(--forest);"><span>Coupon (${state.appliedCoupon.toUpperCase()})</span><strong>-${fmt(discount)}</strong></div>` : ''}
              <div class="summary-line" style="flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;">
                  <span>Shipment</span>
                  <strong>${shipping === 0 ? '<span style="color:var(--forest);">FREE!</span>' : fmt(shipping)}</strong>
                </div>
                <div style="font-size:0.82rem;display:flex;flex-direction:column;gap:5px;">
                  <label><input type="radio" name="shipZone" value="dhaka" ${state.shippingZone === 'dhaka' ? 'checked' : ''} onchange="SC_APP.setZone('dhaka')" /> Inside Dhaka Metro (${fmt(DATA.brand.dhakaShippingFee)} / Free on ৳999+)</label>
                  <label><input type="radio" name="shipZone" value="outside" ${state.shippingZone === 'outside' ? 'checked' : ''} onchange="SC_APP.setZone('outside')" /> Outside Dhaka — 64 Districts (${fmt(DATA.brand.outsideDhakaShippingFee)} / Free on ৳999+)</label>
                </div>
              </div>
              <div class="summary-line summary-total">
                <span>Total <small style="font-size:0.75rem;color:var(--muted);">(incl. VAT)</small></span>
                <span style="color:var(--cyan-dark);">${fmt(total)}</span>
              </div>
              <a href="#/checkout" class="neo-btn neo-btn-cyan" style="width:100%;margin-top:14px;">proceed to checkout</a>
              <a href="#/shop/all" class="neo-btn" style="width:100%;margin-top:10px;">continue shopping</a>
            </div>
          </div>
        `}
      </div>
    `;

    const cForm = document.getElementById('cartCouponForm');
    if (cForm) {
      cForm.onsubmit = (e) => {
        e.preventDefault();
        const code = document.getElementById('cartCouponInput').value.trim().toLowerCase();
        const c = DATA.brand.coupons[code];
        if (!c) {
          showToast('Invalid coupon code. Try "cult" or "dhaka15"!');
          return;
        }
        if (subtotal < c.minOrder) {
          showToast(`Code "${c.code}" needs minimum order ${fmt(c.minOrder)}!`);
          return;
        }
        state.appliedCoupon = c.code;
        syncCartUI();
        showToast(`Coupon ${c.code} applied!`);
        renderCartPage();
      };
    }
  }

  // ==================== CHECKOUT PAGE (BANGLADESH LOCALIZED) ====================
  function renderCheckout() {
    document.title = 'Checkout | SocksCult Dhaka, Bangladesh';
    if (state.cart.length === 0) {
      location.hash = '#/cart';
      return;
    }

    const subtotal = getCartSubtotal();
    const discount = getCartDiscount(subtotal);
    const shipping = getShippingFee(subtotal);
    const total = Math.max(0, subtotal - discount + shipping);
    let selectedPayment = 'bKash';

    appEl.innerHTML = `
      <div class="container" style="padding:26px 20px 54px;">
        <h1 class="display-title" style="font-size:2rem;margin-bottom:20px;">DHAKA &amp; BANGLADESH CHECKOUT</h1>
        <form id="checkoutForm" class="cart-layout">
          <div class="checkout-card">
            <h3 class="display-title-sm" style="margin-bottom:14px;">1. DELIVERY DETAILS</h3>
            <div class="form-grid">
              <div class="form-field"><label>Full Name *</label><input type="text" id="chkName" required placeholder="e.g., Nafisa Rahman" value="${state.user ? state.user.name : ''}" /></div>
              <div class="form-field"><label>Bangladesh Mobile *</label><input type="tel" id="chkPhone" required placeholder="+880 17XX-XXXXXX" /></div>
              <div class="form-field"><label>Email Address *</label><input type="email" id="chkEmail" required placeholder="you@example.com" value="${state.user ? state.user.email : ''}" /></div>
              <div class="form-field"><label>Delivery Zone / District *</label>
                <select id="chkArea" onchange="SC_APP.setZone(this.value.startsWith('Dhaka') ? 'dhaka' : 'outside')">
                  ${DATA.bdLocations.map((loc) => `<option value="${loc}">${loc}</option>`).join('')}
                </select>
              </div>
              <div class="form-field full"><label>Full Street Address (House, Road, Block / Apartment) *</label><input type="text" id="chkAddress" required placeholder="e.g., House 18, Road 11, Block F, Banani, Dhaka 1213" /></div>
              <div class="form-field full"><label>Personal Gift Note / Delivery Instructions (Optional)</label><textarea id="chkNote" rows="2" placeholder="Add a personal greeting card message or gate call instructions..."></textarea></div>
            </div>

            <h3 class="display-title-sm" style="margin:18px 0 8px;">2. PAYMENT METHOD</h3>
            <div class="payment-method-grid" id="payMethods">
              ${[
                ['bKash', 'bKash Instant Pay'],
                ['Nagad', 'Nagad Wallet'],
                ['SSLCommerz', 'SSLCommerz (Visa / MasterCard / Amex)'],
                ['Cash on Delivery', 'Cash on Delivery (BD)']
              ].map(([val, label], idx) => `
                <label class="pay-method-option ${idx === 0 ? 'active' : ''}">
                  <input type="radio" name="payMethod" value="${val}" ${idx === 0 ? 'checked' : ''} />
                  <span>${label}</span>
                </label>`).join('')}
            </div>

            <button type="submit" class="neo-btn neo-btn-cyan" style="width:100%;padding:14px;font-size:1.02rem;">
              confirm &amp; place order (${fmt(total)})
            </button>
          </div>

          <div class="cart-summary-card">
            <h3 class="display-title-sm" style="margin-bottom:14px;">ORDER SUMMARY</h3>
            ${state.cart.map((item) => {
              const unit = item.price + (item.giftWrap ? DATA.brand.giftWrapFee : 0);
              return `
                <div class="summary-line">
                  <span style="max-width:70%;">${item.name} &times; ${item.qty}${item.variant ? ` (${item.variant})` : ''}</span>
                  <strong>${fmt(unit * item.qty)}</strong>
                </div>`;
            }).join('')}
            <div class="summary-line"><span>Subtotal</span><strong>${fmt(subtotal)}</strong></div>
            ${discount > 0 ? `<div class="summary-line" style="color:var(--forest);"><span>Promo (${state.appliedCoupon})</span><strong>-${fmt(discount)}</strong></div>` : ''}
            <div class="summary-line"><span>Shipping</span><strong>${shipping === 0 ? 'FREE' : fmt(shipping)}</strong></div>
            <div class="summary-line summary-total"><span>Total Payable</span><span style="color:var(--cyan-dark);">${fmt(total)}</span></div>
          </div>
        </form>
      </div>
    `;

    document.querySelectorAll('#payMethods .pay-method-option').forEach((opt) => {
      opt.onclick = () => {
        document.querySelectorAll('#payMethods .pay-method-option').forEach((o) => o.classList.remove('active'));
        opt.classList.add('active');
        selectedPayment = opt.querySelector('input').value;
      };
    });

    document.getElementById('checkoutForm').onsubmit = (e) => {
      e.preventDefault();
      const orderId = 'SC-BD-' + Math.floor(10000 + Math.random() * 89999);
      const order = {
        id: orderId,
        date: new Date().toISOString().slice(0, 10),
        customer: document.getElementById('chkName').value.trim(),
        area: document.getElementById('chkArea').value,
        payment: selectedPayment,
        status: 'Order Confirmed — Packing at Banani Studio',
        step: 1,
        total,
        items: state.cart.map((i) => ({ name: i.name, qty: i.qty, price: i.price }))
      };
      state.orders.unshift(order);
      saveJSON(STORAGE_KEYS.orders, state.orders);
      state.cart = [];
      state.appliedCoupon = null;
      syncCartUI();

      appEl.innerHTML = `
        <div class="container" style="padding:46px 20px;">
          <div class="brand-intro-card">
            <div style="font-size:3rem;margin-bottom:8px;">🎉</div>
            <h1 class="display-title" style="margin-bottom:10px;">ORDER CONFIRMED!</h1>
            <p>Dhonnobad, <strong>${order.customer}</strong>! Your SocksCult parcel is queued for dispatch from our Banani, Dhaka studio.</p>
            <div style="background:var(--cyan-ice);border:1.6px solid var(--black);border-radius:10px;padding:16px;margin:18px auto;max-width:480px;text-align:left;">
              <div><strong>Order ID:</strong> ${order.id}</div>
              <div><strong>Delivery Area:</strong> ${order.area}</div>
              <div><strong>Payment Method:</strong> ${order.payment}</div>
              <div><strong>Total Paid / Due:</strong> ${fmt(order.total)}</div>
            </div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <a href="#/track-order" class="neo-btn neo-btn-cyan">track this order</a>
              <a href="#/" class="neo-btn">back to home</a>
            </div>
          </div>
        </div>`;
    };
  }

  // ==================== CUSTOM / CORPORATE SOCKS (2-STEP B2B ENQUIRY) ====================
  function renderCustomSocks() {
    document.title = 'Custom Branded & Corporate Bulk Socks in Dhaka | SocksCult';
    appEl.innerHTML = `
      <div class="container" style="padding-bottom:52px;">
        <div class="collection-hero">
          <div class="collection-hero-left">
            <span>DHAKA B2B &amp; CORPORATE STUDIO</span>
            <h1>CUSTOM SOCKS</h1>
          </div>
          <div class="collection-hero-right">
            <img src="assets/images/cat-gift-box.jpg" alt="Custom Branded Corporate Socks Dhaka" />
          </div>
        </div>

        <div class="brand-intro-card" style="margin:26px auto 30px;">
          <h2 class="display-title" style="font-size:1.7rem;margin-bottom:10px;">TURN YOUR LOGO INTO KNITTED ART</h2>
          <p>Trusted by Dhaka tech startups, banks, universities, marathons, and wedding planners. Minimum order just <strong>50 pairs</strong> with free digital mockups in 24 hours, Pantone-matched yarn dyeing, and bespoke gift sleeves.</p>
        </div>

        <div class="checkout-card" style="max-width:760px;margin:0 auto;">
          <h3 class="display-title-sm" style="margin-bottom:16px;">REQUEST FREE CUSTOM MOCKUP &amp; QUOTE</h3>
          <form id="customBulkForm">
            <div class="form-grid">
              <div class="form-field"><label>Your Name *</label><input type="text" required placeholder="e.g., Zarin Tasnim" /></div>
              <div class="form-field"><label>Company / Organization *</label><input type="text" required placeholder="e.g., Pathao / bKash / NSU Club" /></div>
              <div class="form-field"><label>Work Email *</label><input type="email" required placeholder="name@company.com.bd" /></div>
              <div class="form-field"><label>Phone / WhatsApp *</label><input type="tel" required placeholder="+880 17XX-XXXXXX" /></div>
              <div class="form-field"><label>Estimated Quantity</label>
                <select><option>50 – 100 Pairs</option><option>100 – 300 Pairs</option><option>300 – 1,000 Pairs</option><option>1,000+ Pairs</option></select>
              </div>
              <div class="form-field"><label>Preferred Sock Type</label>
                <select><option>SC FUN — Combed Cotton Crew</option><option>SC LUXE — Organic MOSO Bamboo</option><option>SC FIT — Athletic / Marathon</option><option>Custom Gift Box Set</option></select>
              </div>
              <div class="form-field full"><label>Design Brief / Brand Colors / Deadline</label><textarea rows="3" placeholder="Tell us your brand colors, event date, or custom packaging ideas..."></textarea></div>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
              <button type="submit" class="neo-btn neo-btn-cyan">submit bulk enquiry</button>
              <button type="button" class="neo-btn" onclick="SC_APP.openWhatsApp()">chat on WhatsApp (+880 1711-009842)</button>
            </div>
          </form>
        </div>
      </div>
    `;

    document.getElementById('customBulkForm').onsubmit = (e) => {
      e.preventDefault();
      showToast('Enquiry received! Our Banani B2B designer will send mockups within 24 hours.');
      e.target.reset();
    };
  }

  // ==================== TRACK ORDER ====================
  function renderTrackOrder() {
    document.title = 'Track Your Order | SocksCult Bangladesh';
    const latestId = state.orders[0]?.id || 'SC-BD-20261';
    appEl.innerHTML = `
      <div class="container" style="padding:32px 20px 56px;">
        <div class="checkout-card" style="max-width:680px;margin:0 auto;">
          <h1 class="display-title" style="font-size:1.9rem;margin-bottom:10px;">TRACK YOUR SOCKSCULT ORDER</h1>
          <p style="margin:0 0 18px;color:var(--muted);">Enter your SocksCult Order ID (try your latest order: <strong>${latestId}</strong>)</p>
          <form id="trackForm" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:22px;">
            <input type="text" id="trackInput" value="${latestId}" style="flex:1;padding:11px 14px;border:1.6px solid var(--black);border-radius:8px;font-weight:700;" />
            <button type="submit" class="neo-btn neo-btn-cyan">track parcel</button>
          </form>
          <div id="trackResult"></div>
        </div>
      </div>
    `;

    const showResult = (id) => {
      const ord = state.orders.find((o) => o.id.toLowerCase() === id.toLowerCase());
      const box = document.getElementById('trackResult');
      if (!ord) {
        box.innerHTML = `<p style="color:var(--danger);font-weight:700;">No order found with ID "${id}". Check your SMS/email confirmation or message us on WhatsApp.</p>`;
        return;
      }
      const stages = ['Order Confirmed', 'Knitted & Packed (Banani)', 'Out for Delivery', 'Delivered'];
      box.innerHTML = `
        <div style="background:var(--cyan-ice);border:1.5px solid var(--black);border-radius:12px;padding:18px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <strong>Order #${ord.id}</strong>
            <span class="verified-tag">${ord.status}</span>
          </div>
          <div style="font-size:0.88rem;margin-bottom:14px;">
            Customer: <strong>${ord.customer}</strong> &middot; Area: <strong>${ord.area}</strong> &middot; Total: <strong>${fmt(ord.total)}</strong> (${ord.payment})
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
            ${stages.map((st, idx) => `
              <div style="padding:10px 8px;border-radius:8px;border:1.4px solid var(--black);background:${idx < ord.step ? 'var(--cyan)' : '#FFF'};text-align:center;font-size:0.75rem;font-weight:700;">
                ${idx < ord.step ? '✓ ' : ''}${st}
              </div>`).join('')}
          </div>
        </div>`;
    };

    showResult(latestId);
    document.getElementById('trackForm').onsubmit = (e) => {
      e.preventDefault();
      showResult(document.getElementById('trackInput').value.trim());
    };
  }

  // ==================== ACCOUNT, OUR STORY, SUSTAINABILITY & STATIC PAGES ====================
  function renderAccount() {
    document.title = 'My Account | SocksCult Dhaka';
    appEl.innerHTML = `
      <div class="container" style="padding:32px 20px 56px;">
        <div class="cart-layout">
          <div class="checkout-card">
            <h1 class="display-title" style="font-size:1.8rem;margin-bottom:12px;">MY SOCKSCULT ACCOUNT</h1>
            ${state.user ? `
              <p>Welcome back, <strong>${state.user.name}</strong> (${state.user.email})!</p>
              <button class="neo-btn" onclick="SC_APP.logoutUser()">sign out</button>
            ` : `
              <p style="color:var(--muted);">Sign in to manage your Sock-Scribe subscriptions, Dhaka addresses, and order history.</p>
              <form id="loginForm">
                <div class="form-field"><label>Full Name</label><input type="text" id="accName" required placeholder="e.g., Tanvir Ahmed" /></div>
                <div class="form-field"><label>Email</label><input type="email" id="accEmail" required placeholder="you@dhaka.com" /></div>
                <button type="submit" class="neo-btn neo-btn-cyan">sign in / create account</button>
              </form>
            `}
          </div>
          <div class="checkout-card">
            <h3 class="display-title-sm" style="margin-bottom:12px;">RECENT ORDERS</h3>
            ${state.orders.map((o) => `
              <div style="border-bottom:1px solid #EEE;padding:10px 0;">
                <div style="display:flex;justify-content:space-between;"><strong>${o.id}</strong><span>${fmt(o.total)}</span></div>
                <div style="font-size:0.82rem;color:var(--muted);">${o.date} &middot; ${o.status}</div>
              </div>`).join('')}
            <a href="#/track-order" class="neo-btn neo-btn-ice" style="margin-top:14px;">track an order</a>
          </div>
        </div>
      </div>`;

    const lf = document.getElementById('loginForm');
    if (lf) {
      lf.onsubmit = (e) => {
        e.preventDefault();
        state.user = {
          name: document.getElementById('accName').value.trim(),
          email: document.getElementById('accEmail').value.trim()
        };
        saveJSON(STORAGE_KEYS.user, state.user);
        showToast(`Welcome to the Cult, ${state.user.name}!`);
        renderAccount();
      };
    }
  }

  function renderStoryOrInfo(route) {
    const pages = {
      'our-story': {
        title: 'OUR STORY — BORN IN DHAKA',
        eyebrow: 'ABOUT SOCKSCULT',
        img: 'assets/images/hero-funky.jpg',
        body: `<p>SocksCult was born in Banani, Dhaka with a rebellious conviction: life in Bangladesh is far too colorful for boring, sweaty, single-season socks.</p>
               <p>Combining Bangladesh’s deep textile heritage with ultra-fine 200-needle jacquard and 240-needle luxury knitting technology, we engineered three distinct collections — <strong>SC FUN</strong>, <strong>SC FIT</strong>, and <strong>SC LUXE</strong> — tailored specifically for tropical breathability, bold individuality, and boardroom polish.</p>`
      },
      'sustainability': {
        title: 'ZERO COMPROMISE SUSTAINABILITY',
        eyebrow: 'OUR APPROACH',
        img: 'assets/images/cat-gift-box.jpg',
        body: `<p>Sustainability isn’t a buzzword at SocksCult — it’s knitted into every pair. Our organic MOSO bamboo thrives without synthetic pesticides and absorbs 5x more carbon than traditional crops.</p>
               <p>Every online order dispatched from our Dhaka studio ships in 100% plastic-free, FSC-certified kraft boxes and biodegradable paper belly bands.</p>`
      },
      'shipping': {
        title: 'SHIPPING & DELIVERY ACROSS BANGLADESH',
        eyebrow: 'DHAKA & 64 DISTRICTS',
        img: 'assets/images/hero-performance.jpg',
        body: `<p><strong>FREE SHIPPING</strong> on all orders <strong>৳999 and above</strong> anywhere in Bangladesh!</p>
               <ul><li><strong>Inside Dhaka Metro:</strong> ৳70 flat rate &middot; 24–48 hour express delivery (same-day dispatch for orders placed before 2 PM).</li>
               <li><strong>Outside Dhaka (64 Districts):</strong> ৳120 flat rate &middot; 2–4 business days via Steadfast / Pathao / RedX courier.</li></ul>`
      },
      'returns': {
        title: '100% HAPPINESS RETURNS & EXCHANGES',
        eyebrow: 'HASSLE-FREE POLICY',
        img: 'assets/images/hero-luxury.jpg',
        body: `<p>Not thrilled with your pair? Unworn socks with original sleeve tags can be exchanged or refunded within <strong>7 days of delivery</strong> across Bangladesh. Simply ping our Banani WhatsApp desk (+880 1711-009842) with your Order ID.</p>`
      },
      'reviews': {
        title: 'WHAT BANGLADESH SAYS ABOUT SOCKSCULT',
        eyebrow: 'VERIFIED CULT REVIEWS',
        img: 'assets/images/prod-donut-coffee.jpg',
        body: DATA.testimonials.map((t) => `<div style="border-bottom:1px solid #EEE;padding:12px 0;"><strong>“${t.title}”</strong> — ${t.quote} <br/><small style="color:var(--muted);">${t.author}, ${t.city}</small></div>`).join('')
      },
      'faq': {
        title: 'SOCK-OLOGY & FAQS',
        eyebrow: 'HELP CENTER',
        img: 'assets/images/cat-sock-scribe.jpg',
        body: DATA.faqs.map((f) => `<div style="margin-bottom:14px;"><strong>${f.q}</strong><p style="margin:4px 0 0;">${f.a}</p></div>`).join('')
      },
      'privacy': {
        title: 'PRIVACY POLICY',
        eyebrow: 'LEGAL',
        img: 'assets/images/hero-luxury.jpg',
        body: `<p>SocksCult Bangladesh respects your privacy. Payment transactions via bKash, Nagad, and SSLCommerz are encrypted end-to-end and we never sell or share customer contact data with third-party marketers.</p>`
      },
      'terms': {
        title: 'TERMS & CONDITIONS',
        eyebrow: 'LEGAL',
        img: 'assets/images/hero-luxury.jpg',
        body: `<p>All prices listed on SocksCult are in Bangladeshi Taka (৳ BDT) inclusive of applicable VAT. Promo codes cannot be stacked with automatic Custom Gift Box bundle discounts.</p>`
      }
    };
    const p = pages[route] || pages['our-story'];
    document.title = `${p.title} | SocksCult Dhaka`;
    appEl.innerHTML = `
      <div class="container" style="padding-bottom:54px;">
        <div class="collection-hero">
          <div class="collection-hero-left"><span>${p.eyebrow}</span><h1>${p.title}</h1></div>
          <div class="collection-hero-right"><img src="${p.img}" alt="${p.title}" /></div>
        </div>
        <div class="editorial-card" style="max-width:860px;margin:24px auto;">
          ${p.body}
          <div style="margin-top:22px;"><a href="#/shop/all" class="neo-btn neo-btn-cyan">explore the collection</a></div>
        </div>
      </div>`;
  }

  // ==================== ROUTER ====================
  const routeHistory = [];
  let navigatingBack = false;

  function renderRoute() {
    clearInterval(state.heroTimer);
    closeAllPopups();
    const rawHash = location.hash || '#/';
    if (navigatingBack) {
      navigatingBack = false;
    } else if (routeHistory[routeHistory.length - 1] !== rawHash) {
      routeHistory.push(rawHash);
    }
    const [pathPart, queryPart] = rawHash.replace(/^#\/?/, '').split('?');
    const segments = pathPart.split('/').filter(Boolean);
    document.body.classList.toggle('has-sticky-bar', segments[0] === 'build-gift-box');

    // Highlight active nav item
    document.querySelectorAll('.nav-link').forEach((l) => {
      const key = l.dataset.nav;
      l.classList.toggle('active', segments.includes(key) || (segments[0] === 'shop' && segments[1] === key));
    });

    if (segments.length === 0) {
      renderHome();
    } else if (segments[0] === 'shop') {
      const slug = segments[1] || 'all';
      renderCollection(slug);
    } else if (segments[0] === 'search') {
      const params = new URLSearchParams(queryPart || '');
      renderCollection('all', params.get('q') || '');
    } else if (segments[0] === 'product' && segments[1]) {
      renderPDP(segments[1]);
    } else if (segments[0] === 'build-gift-box') {
      renderBuildGiftBox();
    } else if (segments[0] === 'sock-scribe') {
      renderSockScribe();
    } else if (segments[0] === 'custom-socks') {
      renderCustomSocks();
    } else if (segments[0] === 'cart') {
      renderCartPage();
    } else if (segments[0] === 'checkout') {
      renderCheckout();
    } else if (segments[0] === 'track-order') {
      renderTrackOrder();
    } else if (segments[0] === 'account') {
      renderAccount();
    } else {
      renderStoryOrInfo(segments[0]);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== GLOBAL POPUPS, SEARCH, LIGHTBOX, WHATSAPP ====================
  function setOverlayState(id, isOpen) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('open', isOpen);
    el.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  }

  function closeAllPopups() {
    ['searchPopup', 'miniCartPopup', 'mobileDrawer', 'filterDrawer', 'subModal', 'giftWrapModal', 'lightboxModal'].forEach((id) => {
      setOverlayState(id, false);
    });
    document.getElementById('mobileDrawerBackdrop')?.classList.remove('open');
    document.getElementById('filterBackdrop')?.classList.remove('open');
  }

  function openLightbox(src, caption) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxCaption').textContent = caption || '';
    setOverlayState('lightboxModal', true);
  }

  function bindGlobalUI() {
    // Top-left Back button
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
      backBtn.onclick = () => {
        if (routeHistory.length > 1) {
          routeHistory.pop();
          navigatingBack = true;
          window.history.back();
        } else if (location.hash && location.hash !== '#/' && location.hash !== '#') {
          location.hash = '#/';
        } else if (window.history.length > 1) {
          window.history.back();
        }
      };
    }

    // Search toggle
    const searchBtn = document.getElementById('searchToggleBtn');
    const searchPopup = document.getElementById('searchPopup');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    searchBtn.onclick = (e) => {
      e.stopPropagation();
      setOverlayState('miniCartPopup', false);
      const willOpen = !searchPopup.classList.contains('open');
      setOverlayState('searchPopup', willOpen);
      if (willOpen) searchInput.focus();
    };
    document.getElementById('searchCloseBtn').onclick = () => setOverlayState('searchPopup', false);

    searchInput.oninput = () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) { searchResults.innerHTML = ''; return; }
      const matches = DATA.products.filter((p) =>
        p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q) || p.collection.toLowerCase().includes(q)
      ).slice(0, 5);
      searchResults.innerHTML = matches.length
        ? matches.map((m) => `
            <a href="#/product/${m.slug}" class="search-result-row" onclick="SC_APP.closePopups()">
              <img src="${m.image}" alt="${m.name}" />
              <div class="search-result-meta"><strong>${m.name}</strong><span>${fmt(m.price)}</span></div>
            </a>`).join('')
        : `<p style="font-size:0.84rem;color:var(--muted);margin:6px;">No socks match "${q}".</p>`;
    };

    document.getElementById('searchForm').onsubmit = (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (q) {
        setOverlayState('searchPopup', false);
        location.hash = `#/search?q=${encodeURIComponent(q)}`;
      }
    };

    // Mini-Cart toggle
    const cartBtn = document.getElementById('cartToggleBtn');
    const miniCart = document.getElementById('miniCartPopup');
    cartBtn.onclick = (e) => {
      e.stopPropagation();
      setOverlayState('searchPopup', false);
      setOverlayState('miniCartPopup', !miniCart.classList.contains('open'));
    };
    document.getElementById('miniCartCloseBtn').onclick = () => setOverlayState('miniCartPopup', false);

    // Mobile drawer
    const openMobile = () => {
      setOverlayState('mobileDrawer', true);
      document.getElementById('mobileDrawerBackdrop').classList.add('open');
    };
    const closeMobile = () => {
      setOverlayState('mobileDrawer', false);
      document.getElementById('mobileDrawerBackdrop').classList.remove('open');
    };
    document.getElementById('mobileMenuBtn').onclick = openMobile;
    document.getElementById('mobileDrawerClose').onclick = closeMobile;
    document.getElementById('mobileDrawerBackdrop').onclick = closeMobile;
    document.querySelectorAll('.mobile-drawer-links a').forEach((a) => a.addEventListener('click', closeMobile));

    // Filter drawer backdrop & close
    document.getElementById('filterDrawerClose').onclick = () => SC_APP.closeFilterDrawer();
    document.getElementById('filterBackdrop').onclick = () => SC_APP.closeFilterDrawer();

    // Modals close
    ['lightboxModal', 'giftWrapModal', 'subModal'].forEach((id) => {
      const m = document.getElementById(id);
      m.onclick = (e) => { if (e.target === m) setOverlayState(id, false); };
    });
    document.getElementById('lightboxClose').onclick = () => setOverlayState('lightboxModal', false);
    document.getElementById('giftWrapClose').onclick = () => setOverlayState('giftWrapModal', false);
    document.getElementById('giftWrapConfirmBtn').onclick = () => setOverlayState('giftWrapModal', false);
    document.getElementById('subModalClose').onclick = () => setOverlayState('subModal', false);

    // Newsletter
    document.getElementById('newsletterForm').onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      document.getElementById('newsletterMsg').textContent = `Welcome to the Sockletter, ${email}! Use code "CULT" for 10% off ৳1,499+.`;
      showToast('Subscribed to SocksCult Sockletter!');
      e.target.reset();
    };

    // WhatsApp Dhaka Help Widget
    const waPop = document.getElementById('waChatPopover');
    const waReplies = document.getElementById('waReplyArea');
    document.getElementById('waToggleBtn').onclick = () => setOverlayState('waChatPopover', !waPop.classList.contains('open'));
    document.getElementById('waCloseBtn').onclick = () => setOverlayState('waChatPopover', false);
    document.querySelectorAll('.js-open-whatsapp').forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      setOverlayState('waChatPopover', true);
    }));

    const waAnswers = {
      track: 'You can track any order instantly at our Track Order page — or share your SC-BD Order ID here!',
      delivery: 'Inside Dhaka Metro: 24–48 hrs (৳70, FREE on ৳999+). Outside Dhaka (64 districts): 2–4 days (৳120, FREE on ৳999+).',
      bulk: 'We knit custom branded socks from 50+ pairs with free 24h digital mockups! Visit Custom Socks or WhatsApp +880 1711-009842.',
      coupon: 'Use code "CULT" for 10% off on ৳1,499+, or "DHAKA15" for 15% off on ৳1,999+! 🎉'
    };

    document.querySelectorAll('.wa-chip').forEach((chip) => {
      chip.onclick = () => {
        const key = chip.dataset.wa;
        waReplies.innerHTML += `<div class="wa-bubble user-msg">${chip.textContent}</div><div class="wa-bubble">${waAnswers[key]}</div>`;
      };
    });

    document.getElementById('waForm').onsubmit = (e) => {
      e.preventDefault();
      const inp = document.getElementById('waInput');
      const txt = inp.value.trim();
      if (!txt) return;
      waReplies.innerHTML += `<div class="wa-bubble user-msg">${txt}</div><div class="wa-bubble">Thanks! A Banani studio specialist will reply shortly on WhatsApp (+880 1711-009842). Meanwhile use code <strong>CULT</strong> for 10% off!</div>`;
      inp.value = '';
    };

    // Click outside closes search & mini-cart
    document.addEventListener('click', (e) => {
      if (!searchPopup.contains(e.target) && !searchBtn.contains(e.target)) setOverlayState('searchPopup', false);
      if (!miniCart.contains(e.target) && !cartBtn.contains(e.target)) setOverlayState('miniCartPopup', false);
    });
  }

  // ==================== PUBLIC CONTROLLER API ====================
  window.SC_APP = {
    moveHero,
    goHero,
    slideCarousel,
    slideReviews,
    closePopups: closeAllPopups,
    removeFromCart,
    updateCartQty,
    quickAdd(productId) {
      const p = DATA.products.find((x) => x.id === productId);
      if (!p || !p.inStock) return;
      addToCart({ id: p.id, slug: p.slug, name: p.name, price: p.price, image: p.image, qty: 1 });
    },
    openFilterDrawer(slug) {
      renderFilterDrawer(slug);
      setOverlayState('filterDrawer', true);
      document.getElementById('filterBackdrop').classList.add('open');
    },
    closeFilterDrawer() {
      setOverlayState('filterDrawer', false);
      document.getElementById('filterBackdrop').classList.remove('open');
    },
    setFilter(key, val, slug) {
      state.filters[key] = val;
      state.filters.page = 1;
      renderCollection(slug);
    },
    toggleArrayFilter(key, val, slug) {
      const arr = state.filters[key];
      const idx = arr.indexOf(val);
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(val);
      state.filters.page = 1;
      renderCollection(slug);
    },
    removeFilterChip(key, val, slug) {
      if (Array.isArray(state.filters[key])) {
        state.filters[key] = state.filters[key].filter((x) => x !== val);
      } else {
        state.filters[key] = 'All';
      }
      renderCollection(slug);
    },
    resetFilters(slug) {
      state.filters = { gender: 'All', size: 'All', lengths: [], fabrics: [], sort: 'default', page: 1 };
      renderCollection(slug);
    },
    setSort(val, slug) {
      state.filters.sort = val;
      renderCollection(slug);
    },
    setPage(pg, slug) {
      state.filters.page = pg;
      renderCollection(slug);
      window.scrollTo({ top: 280, behavior: 'smooth' });
    },
    setPdpImg(src, btn) {
      document.getElementById('pdpMainImg').src = src;
      document.querySelectorAll('#pdpThumbs .pdp-thumb').forEach((b) => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
    },
    selectPdpVariant(name, img, btn) {
      document.getElementById('pdpSelectedColor').textContent = name;
      document.getElementById('pdpMainImg').src = img;
      document.querySelectorAll('.swatch-circle').forEach((b) => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
    },
    stepPdpQty(delta) {
      const el = document.getElementById('pdpQty');
      el.value = Math.max(1, Math.min(20, (parseInt(el.value, 10) || 1) + delta));
    },
    openGiftWrapModal() {
      setOverlayState('giftWrapModal', true);
    },
    filterReviews(mode, productId, btn) {
      document.querySelectorAll('.rev-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const base = state.reviews.filter((r) => r.productId === productId);
      const list = base.length ? base : state.reviews.slice(0, 3);
      const out = mode === 'verified' ? list.filter((r) => r.verified) : mode === 'images' ? list.filter((r) => r.hasImage) : list;
      document.getElementById('pdpReviewsList').innerHTML = renderReviewEntries(out);
    },
    setBoxFilter(tab) {
      state.boxFilter = tab;
      renderBuildGiftBox();
    },
    stepBoxItem(pid, delta) {
      const next = Math.max(0, (state.boxSelections[pid] || 0) + delta);
      if (next === 0) delete state.boxSelections[pid];
      else state.boxSelections[pid] = next;
      renderBuildGiftBox();
    },
    toggleBoxGiftWrap(val) {
      state.boxGiftWrap = val;
      renderBuildGiftBox();
    },
    addCustomBoxToCart() {
      const entries = Object.entries(state.boxSelections);
      const totalPairs = entries.reduce((s, [, q]) => s + q, 0);
      if (totalPairs < 3) return;
      let raw = 0;
      const summary = entries.map(([pid, q]) => {
        const p = DATA.products.find((x) => x.id === pid);
        raw += p.price * q;
        return `${q}× ${p.shortName}`;
      }).join(', ');
      const discountedPrice = Math.round(raw * 0.85);
      addToCart({
        id: 'custom-box-' + Date.now(),
        name: `Custom SocksCult Gift Box (${totalPairs} Pairs)`,
        price: discountedPrice,
        image: 'assets/images/cat-gift-box.jpg',
        variant: summary,
        qty: 1,
        giftWrap: state.boxGiftWrap
      });
      state.boxSelections = {};
      state.boxGiftWrap = false;
      location.hash = '#/cart';
    },
    openSubModal() {
      renderSubModalBody();
      setOverlayState('subModal', true);
    },
    setSub(key, val) {
      state.subConfig[key] = val;
      renderSubModalBody();
    },
    addSubscriptionToCart(totalPrice) {
      const c = state.subConfig;
      addToCart({
        id: `sock-scribe-${c.months}m-${Date.now()}`,
        name: `Sock-Scribe! ${c.months}-Month Subscription`,
        price: totalPrice,
        image: 'assets/images/cat-sock-scribe.jpg',
        variant: `${c.forWho} • ${c.pairs} • ${c.designs} (${c.size})`,
        qty: 1
      });
      setOverlayState('subModal', false);
      location.hash = '#/cart';
    },
    setZone(z) {
      state.shippingZone = z;
      syncCartUI();
      if (location.hash === '#/cart') renderCartPage();
      else if (location.hash === '#/checkout') renderCheckout();
    },
    logoutUser() {
      state.user = null;
      saveJSON(STORAGE_KEYS.user, null);
      showToast('Signed out.');
      renderAccount();
    },
    openWhatsApp() {
      document.getElementById('waChatPopover').classList.add('open');
    }
  };

  // ==================== BOOT ====================
  bindGlobalUI();
  syncCartUI();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
