/* ==========================================================================
   VedEra — UI
   Icons, shared chrome (footer, cart drawer, toasts), components and
   scroll behaviour. Loaded on every page.
   ========================================================================== */

/* ---------- Icons -------------------------------------------------------- */
const ICON = {
  search:   '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  user:     '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.8 3.6-5.6 7-5.6s6.2 1.8 7 5.6"/>',
  bag:      '<path d="M5.5 8h13l1 12h-15z"/><path d="M9 8V6.4A3 3 0 0 1 12 3.4a3 3 0 0 1 3 3V8"/>',
  heart:    '<path d="M12 20s-7-4.4-7-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
  check:    '<path d="M4 12.5l5 5L20 6.5"/>',
  close:    '<path d="M6 6l12 12M18 6L6 18"/>',
  left:     '<path d="M15 5l-7 7 7 7"/>',
  right:    '<path d="M9 5l7 7-7 7"/>',
  arrow:    '<path d="M4 12h15M13 6l6 6-6 6"/>',
  plus:     '<path d="M12 5v14M5 12h14"/>',
  filter:   '<path d="M4 7h16M7 12h10M10 17h4"/>',
  drop:     '<path d="M12 3.5s6 6.4 6 10.3A6 6 0 0 1 6 13.8C6 9.9 12 3.5 12 3.5z"/>',
  laptop:   '<rect x="4" y="5.5" width="16" height="10.5" rx="1.4"/><path d="M2.5 19h19"/>',
  grid:     '<rect x="4" y="4" width="7" height="7" rx="1.2"/><rect x="13" y="4" width="7" height="7" rx="1.2"/><rect x="4" y="13" width="7" height="7" rx="1.2"/><rect x="13" y="13" width="7" height="7" rx="1.2"/>',
  feather:  '<path d="M19.5 4.5c0 7-5 11.5-11.5 11.5H4.5C4.5 9 9 4.5 15.5 4.5z"/><path d="M4 20l8-8"/>',
  shield:   '<path d="M12 3.4l7 2.8v5.1c0 4.4-2.9 7.6-7 9.3-4.1-1.7-7-4.9-7-9.3V6.2z"/>',
  leaf:     '<path d="M20 4C9 4 4 9.3 4 15.4A4.6 4.6 0 0 0 8.6 20C14.7 20 20 15 20 4z"/><path d="M4.8 19.2L13 11"/>',
  gift:     '<rect x="3.5" y="8.5" width="17" height="11.5" rx="1.3"/><path d="M3.5 12.6h17M12 8.5V20"/><path d="M12 8.5S10.4 4 8.2 4a2.1 2.1 0 0 0 0 4.5zM12 8.5S13.6 4 15.8 4a2.1 2.1 0 0 1 0 4.5z"/>',
  truck:    '<path d="M3 7h11v9H3z"/><path d="M14 10.5h4l3 3V16h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/>',
  refresh:  '<path d="M20 11A8 8 0 0 0 6.3 6.3L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 13a8 8 0 0 0 13.7 4.7L20 15.5"/><path d="M20 19.5v-4h-4"/>',
  lock:     '<rect x="5" y="10.5" width="14" height="9.5" rx="1.6"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/>',
  pin:      '<path d="M12 21s6.5-6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.4"/>',
  mail:     '<rect x="3" y="5.5" width="18" height="13" rx="1.6"/><path d="M3.6 6.6L12 13l8.4-6.4"/>',
  insta:    '<rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>',
  fb:       '<path d="M14.5 8.5h2.2V5.4h-2.6c-2.4 0-3.8 1.5-3.8 3.9v1.7H8v3.1h2.3V20h3.3v-5.9h2.4l.4-3.1h-2.8V9.8c0-.9.3-1.3 1-1.3z"/>',
  wa:       '<path d="M4 20l1.2-4A7.6 7.6 0 1 1 8 18.8z"/>',
  package:  '<path d="M12 3.5l8 4v9l-8 4-8-4v-9z"/><path d="M4 7.5l8 4 8-4M12 11.5V20"/>',
  spark:    '<path d="M12 3l1.9 5.4L19.5 10l-5.6 1.6L12 17l-1.9-5.4L4.5 10l5.6-1.6z"/>',
  mountain: '<path d="M3 19l6-11 4 7 2.5-4L21 19z"/>'
};
/* width/height attributes give every inline icon a sane intrinsic size in text
   contexts; any CSS rule on the icon still wins over them. */
const icon = (name, cls = '') =>
  `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ''}</svg>`;

const starSVG = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';
const stars = (rating, max = 5) => {
  const full = Math.round(rating);
  return `<span class="stars" role="img" aria-label="${rating} out of 5">` +
    Array.from({ length: max }, (_, i) =>
      starSVG.replace('<svg', `<svg class="${i < full ? '' : 'off'}"`)).join('') +
    '</span>';
};

const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Toasts ------------------------------------------------------- */
const Toast = (() => {
  let host;
  const ensure = () => {
    if (!host) {
      host = document.createElement('div');
      host.className = 'toasts';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      document.body.appendChild(host);
    }
    return host;
  };
  return (message, kind = 'ok') => {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${icon(kind === 'ok' ? 'check' : 'close')}<span>${esc(message)}</span>`;
    ensure().appendChild(el);
    setTimeout(() => {
      el.classList.add('is-out');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }, 2600);
  };
})();

/* ---------- Product card ------------------------------------------------- */
function productCard(p, opts = {}) {
  const off    = Catalog.discount(p);
  const soon   = !!p.comingSoon;
  const slides = p.images.slice(0, 5);
  const wished = Store.inWish(p.handle);
  const href   = `product.html?p=${p.handle}`;

  const priceRow = soon
    ? `<span class="pcard__soon">Launching soon</span>`
    : `<b>${money(p.price)}</b>${p.mrp > p.price ? `<s>${money(p.mrp)}</s>` : ''}` +
      (p.reviewCount
        ? `<span class="sep">|</span><span class="rate">${starSVG}${p.rating.toFixed(1)}</span>`
        : '');

  return `
  <article class="pcard" data-handle="${p.handle}">
    <div class="pcard__frame">
      ${off && !soon ? `<span class="pcard__off">-${off}%</span>` : ''}
      ${soon ? `<span class="pcard__flag">Dropping soon</span>` : ''}

      <button class="pcard__wish ${wished ? 'is-on' : ''}" data-wish="${p.handle}"
              aria-label="${wished ? 'Remove from' : 'Save to'} wishlist" aria-pressed="${wished}">
        ${icon('heart')}
      </button>

      <a class="pcard__media" href="${href}" aria-label="${esc(p.title)}">
        <div class="pcard__track" data-track>
          ${slides.map((src, i) => `
            <img src="${Catalog.cdn(src, 700)}"
                 alt="${i === 0 ? esc(p.title) : ''}" ${i === 0 ? '' : 'aria-hidden="true"'}
                 loading="lazy" decoding="async" draggable="false">`).join('')}
        </div>
      </a>

      ${slides.length > 1 ? `<div class="pcard__dots" data-dots aria-hidden="true">
        ${slides.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('')}
      </div>` : '<div class="pcard__dots"></div>'}
    </div>

    <div class="pcard__body">
      <h3 class="pcard__title"><a href="${href}" title="${esc(p.title)}">${esc(p.title)}</a></h3>
      <div class="pcard__price">${priceRow}</div>
      ${soon
        ? `<button class="pcard__add" data-notify="${p.handle}" aria-label="Notify me about ${esc(p.title)}">
             ${icon('mail')}
           </button>`
        : `<button class="pcard__add" data-add="${p.handle}"
                   aria-label="Add ${esc(p.title)} to bag">
             ${icon('plus')}
           </button>`}
    </div>
  </article>`;
}

/* A lone result gets room to sell instead of sitting in half a grid row. */
function productSpotlight(p) {
  const off    = Catalog.discount(p);
  const save   = Catalog.saving(p);
  const soon   = !!p.comingSoon;
  const slides = p.images.slice(0, 5);
  const wished = Store.inWish(p.handle);
  const href   = `product.html?p=${p.handle}`;
  const low    = p.available && p.stock > 0 && p.stock <= 15;

  return `
  <article class="pspot" data-handle="${p.handle}">
    <div class="pspot__media">
      ${off && !soon ? `<span class="pcard__off">-${off}%</span>` : ''}
      ${soon ? `<span class="pcard__flag">Dropping soon</span>` : ''}
      <button class="pcard__wish ${wished ? 'is-on' : ''}" data-wish="${p.handle}"
              aria-label="${wished ? 'Remove from' : 'Save to'} wishlist" aria-pressed="${wished}">
        ${icon('heart')}
      </button>
      <a class="pcard__media" href="${href}" aria-label="${esc(p.title)}">
        <div class="pcard__track" data-track>
          ${slides.map((src, i) => `
            <img src="${Catalog.cdn(src, 900)}" alt="${i === 0 ? esc(p.title) : ''}"
                 ${i === 0 ? '' : 'aria-hidden="true"'} loading="lazy" draggable="false">`).join('')}
        </div>
      </a>
      ${slides.length > 1 ? `<div class="pcard__dots" data-dots aria-hidden="true">
        ${slides.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('')}
      </div>` : ''}
    </div>

    <div class="pspot__body">
      <p class="eyebrow">${esc(p.eyebrow)}</p>
      <h2 class="d3"><a href="${href}">${esc(p.title)}</a></h2>
      <p class="pspot__sub">${esc(p.subtitle)} · ${esc(p.colorName)}</p>

      ${p.reviewCount ? `<p class="pspot__rate">${stars(p.rating)}
        <span>${p.rating.toFixed(1)} · ${p.reviewCount} verified review${p.reviewCount === 1 ? '' : 's'}</span>
      </p>` : ''}

      <div class="pspot__price">
        ${soon ? `<b>Launching soon</b>` : `
          <b>${money(p.price)}</b>
          ${p.mrp > p.price ? `<s>${money(p.mrp)}</s><span class="save">Save ${money(save)}</span>` : ''}`}
      </div>

      <p class="pspot__copy">${esc(p.short)}</p>

      <ul class="pspot__feats">
        ${p.features.slice(0, 4).map(f => `<li>${icon(f.icon)}<span>${esc(f.title)}</span></li>`).join('')}
      </ul>

      ${low ? `<p class="urgency"><i></i> Only ${p.stock} left · ${p.soldThisWeek} bought this week</p>` : ''}

      <div class="pspot__cta">
        ${soon
          ? `<button class="btn btn--lg" data-notify="${p.handle}">Notify me when it drops</button>`
          : `<button class="btn btn--lg" data-add="${p.handle}">Add to bag — ${money(p.price)}</button>`}
        <a class="btn btn--ghost btn--lg" href="${href}">View full details</a>
      </div>

      <p class="pspot__trust">
        ${icon('truck')}<span>Free shipping over ₹999</span>
        ${icon('refresh')}<span>${SETTINGS.returnDays}-day returns</span>
        ${icon('lock')}<span>COD available</span>
      </p>
    </div>
  </article>`;
}

/* Dash pagination follows the swipe position of each card's image track. */
function initCardTracks(root = document) {
  root.querySelectorAll('[data-track]').forEach(track => {
    if (track.dataset.bound) return;
    track.dataset.bound = '1';
    const dots = track.closest('.pcard__frame')?.querySelector('[data-dots]');
    if (!dots) return;
    const pips = [...dots.children];
    let queued = false;
    const sync = () => {
      queued = false;
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      pips.forEach((d, k) => d.classList.toggle('is-on', k === i));
    };
    track.addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(sync); }
    }, { passive: true });
  });
}

/* ---------- Fly to cart --------------------------------------------------- */
/* Clones the product image and arcs it into the bag icon. Purely decorative:
   the cart is updated by the caller either way. */
function flyToCart(sourceEl) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const img = sourceEl?.closest('.pcard, .buybox, .xrow, main')
                ?.querySelector('.pcard__track img, #gmain-img, .xrow__img img, .gmain img');
  const target = document.querySelector('.hdr [data-open-cart]');
  if (!img || !target || !img.complete || !img.naturalWidth) return;

  const from = img.getBoundingClientRect();
  const to   = target.getBoundingClientRect();
  if (!from.width || !to.width) return;

  const size = Math.min(from.width, 160);
  const ghost = document.createElement('img');
  ghost.src = img.currentSrc || img.src;
  ghost.alt = '';
  ghost.className = 'fly-ghost';
  ghost.style.cssText =
    `left:${from.left + from.width / 2 - size / 2}px;top:${from.top + from.height / 2 - size / 2}px;` +
    `width:${size}px;height:${size}px`;
  document.body.appendChild(ghost);

  const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
  const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
  /* Lift first, then drop into the bag — a straight line reads as a glitch. */
  const lift = Math.min(-90, dy * 0.45);

  const anim = ghost.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '10px' },
    { transform: `translate(${dx * 0.55}px, ${lift}px) scale(.6)`, opacity: .95, offset: .55 },
    { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: .25, borderRadius: '50%' }
  ], { duration: 780, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });

  anim.onfinish = () => {
    ghost.remove();
    target.classList.remove('is-catch');
    void target.offsetWidth;
    target.classList.add('is-catch');
    setTimeout(() => target.classList.remove('is-catch'), 450);
  };
  anim.oncancel = () => ghost.remove();
}

/* ---------- Footer ------------------------------------------------------- */
function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;
  const cols = Catalog.collections().slice(0, 5);
  host.outerHTML = `
  <footer class="ftr grain" id="site-footer">
    <div class="topo" aria-hidden="true"></div>
    <div class="wrap ftr__inner">
      <div class="ftr__grid">
        <div class="ftr__brand">
          <span class="brand__mark">Ved<em>Era</em></span>
          <p>Bags, bottles and small good objects for people who keep going past the trailhead. Crafted according to your style.</p>
          <div class="ftr__social">
            <a href="${SETTINGS.contact.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('insta')}</a>
            <a href="#" aria-label="Facebook">${icon('fb')}</a>
            <a href="mailto:${SETTINGS.contact.email}" aria-label="Email">${icon('mail')}</a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="shop.html">All products</a></li>
            ${cols.map(c => `<li><a href="shop.html?c=${c.slug}">${c.name}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns &amp; exchange</a></li>
            <li><a href="#">Track your order</a></li>
            <li><a href="#">Warranty</a></li>
            <li><a href="#">Size &amp; care guide</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="story.html">Our story</a></li>
            <li><a href="#">Sustainability</a></li>
            <li><a href="#">Stockists</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Reach us</h4>
          <ul>
            <li><a href="mailto:${SETTINGS.contact.email}">${SETTINGS.contact.email}</a></li>
            <li><a href="tel:${SETTINGS.contact.phone.replace(/\s/g, '')}">${SETTINGS.contact.phone}</a></li>
            <li><span style="font-size:.875rem;opacity:.7">Mon–Sat, 10am–7pm IST</span></li>
          </ul>
        </div>
      </div>
      <div class="ftr__bottom">
        <span>© ${new Date().getFullYear()} VedEra. All rights reserved.</span>
        <div class="ftr__pay">
          <span>UPI</span><span>Visa</span><span>Mastercard</span><span>RuPay</span><span>Net banking</span><span>COD</span>
        </div>
      </div>
    </div>
  </footer>`;
}

/* ---------- Cart drawer -------------------------------------------------- */
const Drawer = (() => {
  let el, scrim, bodyEl, footEl, shipEl, lastFocus, freshTimer, lastProgress = 0;

  const mount = () => {
    if (document.getElementById('cart-drawer')) return;
    const frag = document.createElement('div');
    frag.innerHTML = `
      <div class="scrim" data-close-cart></div>
      <aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Your pack" aria-hidden="true">
        <span class="drawer__topo" aria-hidden="true"></span>
        <span class="drawer__grab" aria-hidden="true"></span>
        <header class="drawer__head">
          <div>
            <p class="drawer__eyebrow">Your pack</p>
            <h2 class="drawer__title" data-cart-n>Nothing packed yet</h2>
          </div>
          <button class="drawer__close" data-close-cart aria-label="Close bag">${icon('close')}</button>
        </header>
        <div class="drawer__ship" data-ship></div>
        <div class="drawer__body" data-cart-body></div>
        <div class="drawer__foot" data-cart-foot></div>
      </aside>`;
    document.body.appendChild(frag);
    el     = document.getElementById('cart-drawer');
    scrim  = document.querySelector('.scrim');
    bodyEl = el.querySelector('[data-cart-body]');
    footEl = el.querySelector('[data-cart-foot]');
    shipEl = el.querySelector('[data-ship]');

    document.addEventListener('click', e => {
      if (e.target.closest('[data-close-cart]')) close();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && el.classList.contains('is-open')) close();
    });
  };

  const open = () => {
    mount();
    lastFocus = document.activeElement;
    el.classList.add('is-open', 'is-fresh');
    clearTimeout(freshTimer);
    freshTimer = setTimeout(() => el.classList.remove('is-fresh'), 1100);
    scrim.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    el.querySelector('[data-close-cart]')?.focus();
  };
  const close = () => {
    if (!el) return;
    el.classList.remove('is-open');
    scrim.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    lastFocus?.focus?.();
  };

  /* Up to three in-stock pieces that are not in the pack yet */
  const suggest = (s, n = 3) => {
    const have = new Set(s.items.map(i => i.handle));
    return Catalog.live().filter(p => !have.has(p.handle)).slice(0, n);
  };
  const addOn = p => `
    <div class="kadd">
      <a class="kadd__img" href="product.html?p=${p.handle}" aria-label="${esc(p.title)}">
        <img src="${Catalog.cdn(p.images[0], 160)}" alt="" loading="lazy">
      </a>
      <div class="kadd__info">
        <a href="product.html?p=${p.handle}">${esc(p.title)}</a>
        <span class="tnum">${money(p.price)}</span>
      </div>
      <button class="kadd__btn" data-add="${p.handle}" aria-label="Add ${esc(p.title)} to your pack">Add</button>
    </div>`;

  /* The free-shipping goal drawn as a trail: trailhead on the left, a flag on
     the summit at the threshold, a marker that walks the route as the pack fills. */
  const TRAIL = 'M14 58 C 66 58, 92 30, 142 35 S 222 64, 272 41 S 346 15, 382 20';
  const trail = s => `
    <div class="trail ${s.qualifiesFreeShip ? 'is-summit' : ''}">
      <svg viewBox="0 0 400 78" aria-hidden="true" preserveAspectRatio="none">
        <path class="trail__hills" d="M0 78 L58 44 L96 60 L150 24 L206 62 L252 38 L302 64 L352 30 L400 56 V78Z"/>
        <path class="trail__route" d="${TRAIL}"/>
        <path class="trail__walked" d="${TRAIL}" pathLength="100" style="stroke-dasharray:${lastProgress} 100"/>
        <circle class="trail__start" cx="14" cy="58" r="3.5"/>
        <g class="trail__flag"><path d="M382 20V4"/><path class="trail__pennant" d="M382 4l13 4.5-13 4.5z"/></g>
        <g class="trail__you"><circle r="9"/><circle r="4.5"/></g>
      </svg>
      <p class="trail__msg"><i>${s.qualifiesFreeShip
        ? `<b>Summit reached.</b> Shipping is on us.`
        : `<b>${money(s.toFree)}</b> to go until free shipping`}</i>
        <span class="tnum">${money(SETTINGS.freeShippingThreshold)}</span></p>
    </div>`;
  const walkTrail = s => {
    const walked = shipEl.querySelector('.trail__walked');
    const you = shipEl.querySelector('.trail__you');
    if (!walked || !you) return;
    const len = walked.getTotalLength();
    const at = pct => walked.getPointAtLength(len * pct / 100);
    const from = at(lastProgress), to = at(s.progress);
    you.style.transform = `translate(${from.x}px, ${from.y}px)`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      walked.style.strokeDasharray = `${s.progress} 100`;
      you.style.transform = `translate(${to.x}px, ${to.y}px)`;
    }));
    lastProgress = s.progress;
  };

  const render = s => {
    if (!el) return;
    el.querySelector('[data-cart-n]').textContent =
      s.count ? `${s.count} ${s.count === 1 ? 'piece' : 'pieces'} packed` : 'Nothing packed yet';
    el.classList.toggle('is-empty', !s.count);

    if (!s.count) {
      lastProgress = 0;
      shipEl.innerHTML = '';
      const starters = suggest(s, 2);
      bodyEl.innerHTML = `
        <div class="pack-empty">
          <svg viewBox="0 0 220 120" aria-hidden="true">
            <circle cx="164" cy="34" r="13" class="pack-empty__sun"/>
            <path d="M6 104 L62 44 L88 70 L128 22 L176 82 L196 62 L214 104Z" class="pack-empty__peak"/>
            <path d="M112 42 L128 22 L143 41 L133 37 L127 45 L121 38Z" class="pack-empty__snow"/>
            <path d="M18 112 C 60 98, 84 116, 118 104 S 176 96, 204 110" class="pack-empty__path"/>
          </svg>
          <h3>An empty pack<br>goes nowhere.</h3>
          <p>Start with the 35L daypack that gets the most five-star reviews.</p>
          <a class="btn btn--brass btn--sm" href="shop.html">Shop the range ${icon('arrow')}</a>
        </div>
        ${starters.length ? `<p class="kadds__label">Most packed first</p><div class="kadds kadds--stack">${starters.map(addOn).join('')}</div>` : ''}`;
      footEl.innerHTML = '';
      return;
    }

    shipEl.innerHTML = trail(s);
    walkTrail(s);

    const more = suggest(s, 3);
    bodyEl.innerHTML = s.items.map((i, k) => `
      <article class="ktag" data-line="${i.handle}" style="--i:${k}">
        <a class="ktag__stub" href="product.html?p=${i.handle}" aria-label="${esc(i.product.title)}">
          <img src="${Catalog.cdn(i.product.images[0], 220)}" alt="" loading="lazy">
          <span class="ktag__no tnum">${String(k + 1).padStart(2, '0')}</span>
        </a>
        <div class="ktag__info">
          <button class="ktag__rm" data-rm="${i.handle}" aria-label="Remove ${esc(i.product.title)}">${icon('close')}</button>
          <strong><a href="product.html?p=${i.handle}">${esc(i.product.title)}</a></strong>
          <span class="ktag__meta">${esc(i.product.colorName)}${i.tier ? ` · <em>${esc(i.tier.label)} applied</em>` : ''}</span>
          <div class="ktag__row">
            <div class="qty">
              <button data-dec="${i.handle}" aria-label="Decrease quantity">−</button>
              <span class="tnum">${i.qty}</span>
              <button data-inc="${i.handle}" aria-label="Increase quantity">+</button>
            </div>
            <span class="ktag__price tnum">${i.unitMrp > i.unit ? `<s>${money(i.lineMrp)}</s>` : ''}${money(i.gross)}</span>
          </div>
        </div>
      </article>`).join('') + (more.length ? `
      <p class="kadds__label">Room left in the pack</p>
      <div class="kadds">${more.map(addOn).join('')}</div>` : '');

    footEl.innerHTML = `
      <div class="rcpt">
        ${s.totalSaving > 0 ? `<span class="rcpt__stamp">You save<b class="tnum">${money(s.totalSaving)}</b></span>` : ''}
        <div class="sumrow"><span>Subtotal</span><span class="tnum">${money(s.gross)}</span></div>
        ${s.bundleOff > 0 ? `<div class="sumrow sumrow--save"><span>Multi-buy saving</span><span>− ${money(s.bundleOff)}</span></div>` : ''}
        ${s.couponValid ? `<div class="sumrow sumrow--save"><span>${s.coupon}</span><span>− ${money(s.couponDiscount)}</span></div>` : ''}
        <div class="sumrow"><span>Shipping</span><span>${s.shipping ? money(s.shipping) : 'Free'}</span></div>
        <div class="rcpt__total"><span>Total</span><b class="tnum">${money(s.total)}</b></div>
        <a class="btn btn--brass btn--block btn--lg rcpt__go" href="checkout.html"><span>Checkout</span>${icon('arrow')}</a>
        <p class="rcpt__fine"><a href="cart.html">View full bag</a> · ${SETTINGS.returnDays}-day returns · COD available</p>
      </div>`;
  };

  /* Delegated line controls */
  document.addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const rm  = e.target.closest('[data-rm]');
    if (inc) Store.bump(inc.dataset.inc, 1);
    if (dec) Store.bump(dec.dataset.dec, -1);
    if (rm)  { const p = Catalog.get(rm.dataset.rm); Store.remove(rm.dataset.rm); Toast(`${p ? p.title : 'Item'} removed`); }
  });

  return { open, close, mount, render };
})();

/* ---------- Side menu ---------------------------------------------------- */
const SideMenu = (() => {
  let el, scrim, btn, lastFocus;

  const build = () => {
    if (document.getElementById('side-menu')) return;
    const cols = Catalog.collections();
    const host = document.createElement('div');
    host.innerHTML = `
      <div class="menu-scrim" data-close-menu></div>
      <aside class="smenu" id="side-menu" role="dialog" aria-modal="true"
             aria-label="Menu" aria-hidden="true">
        <header class="smenu__head">
          <a class="brand" href="index.html" aria-label="VedEra home">
            <span class="brand__mark">Ved<em>Era</em></span>
            <span class="brand__sub">Trail Supply</span>
          </a>
          <button class="icon-btn" data-close-menu aria-label="Close menu">${icon('close')}</button>
        </header>

        <div class="smenu__body">
          <nav class="smenu__main" aria-label="Main">
            <a href="shop.html"><span>Shop all</span>${icon('right')}</a>
            <a href="search.html"><span>Search</span>${icon('right')}</a>
            <a href="story.html"><span>Our story</span>${icon('right')}</a>
          </nav>

          <p class="smenu__label">Collections</p>
          <nav class="smenu__cols" aria-label="Collections">
            ${cols.map(c => {
              const n = Catalog.byCollection(c.slug).length;
              return `<a href="shop.html?c=${c.slug}">
                <img src="${c.image}" alt="" loading="lazy">
                <span class="smenu__cols-t">
                  <b>${esc(c.name)}</b>
                  <em>${n} ${n === 1 ? 'piece' : 'pieces'}</em>
                </span>
                ${icon('right')}
              </a>`;
            }).join('')}
          </nav>

          <p class="smenu__label">Your account</p>
          <nav class="smenu__mini" aria-label="Account">
            <a href="cart.html">${icon('bag')}<span>Your bag</span><b data-cart-count-menu>0</b></a>
            <a href="#">${icon('heart')}<span>Wishlist</span></a>
            <a href="#">${icon('package')}<span>Track an order</span></a>
            <a href="#">${icon('refresh')}<span>Returns</span></a>
          </nav>
        </div>

        <footer class="smenu__foot">
          <div class="smenu__offer">
            ${icon('spark')}<span><b>10% off your first order</b> with code TRAIL10</span>
          </div>
          <div class="smenu__contact">
            <a href="mailto:${SETTINGS.contact.email}">${SETTINGS.contact.email}</a>
            <a href="tel:${SETTINGS.contact.phone.replace(/\s/g, '')}">${SETTINGS.contact.phone}</a>
          </div>
          <div class="smenu__social">
            <a href="${SETTINGS.contact.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('insta')}</a>
            <a href="#" aria-label="Facebook">${icon('fb')}</a>
            <a href="mailto:${SETTINGS.contact.email}" aria-label="Email">${icon('mail')}</a>
          </div>
        </footer>
      </aside>`;
    document.body.appendChild(host);
    el    = document.getElementById('side-menu');
    scrim = document.querySelector('.menu-scrim');

    el.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('click', e => { if (e.target.closest('[data-close-menu]')) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && el.classList.contains('is-open')) close();
    });
    /* Trap focus inside the panel while it is open */
    el.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = [...el.querySelectorAll('a[href],button:not([disabled])')]
        .filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  };

  const open = () => {
    build();
    lastFocus = document.activeElement;
    el.classList.add('is-open');
    scrim.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    btn?.classList.add('is-open');
    btn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    el.querySelector('[data-close-menu]')?.focus();
  };
  const close = () => {
    if (!el) return;
    el.classList.remove('is-open');
    scrim.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    btn?.classList.remove('is-open');
    btn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    lastFocus?.focus?.();
  };
  const toggle = () => (el && el.classList.contains('is-open') ? close() : open());
  const bind = b => { btn = b; };

  return { open, close, toggle, build, bind };
})();

/* ---------- Header ------------------------------------------------------- */
function initHeader() {
  const hdr = document.querySelector('.hdr');
  if (!hdr) return;
  const isOver = hdr.classList.contains('is-over');
  let last = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-stuck', y > 8);
    if (isOver) hdr.classList.toggle('is-over', y < window.innerHeight * 0.55);
    /* Hide on scroll down, reveal on scroll up — only past the fold */
    if (y > 320) hdr.classList.toggle('is-hidden', y > last + 4);
    else hdr.classList.remove('is-hidden');
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById('menu-btn');
  if (burger) {
    SideMenu.build();
    SideMenu.bind(burger);
    burger.addEventListener('click', SideMenu.toggle);
  }

  document.querySelectorAll('[data-open-cart]:not([data-add]):not([data-notify])')
    .forEach(b => b.addEventListener('click', e => { e.preventDefault(); Drawer.open(); }));
}

/* ---------- Scroll reveal ------------------------------------------------ */
function initReveal(root = document) {
  const els = [...root.querySelectorAll('[data-reveal]:not(.is-in)')];
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      obs.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(el => io.observe(el));

  /* Safety net. An observer can miss a target whose intersection area is zero
     (clipped, collapsed, inside a transformed ancestor). Nothing may ever stay
     invisible because of an effect, so sweep on scroll until the list empties. */
  let pending = els;
  let queued = false;
  const sweep = () => {
    queued = false;
    pending = pending.filter(el => {
      if (el.classList.contains('is-in')) return false;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94 && r.bottom > -40) {
        el.classList.add('is-in');
        io.unobserve(el);
        return false;
      }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
  };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(sweep); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  requestAnimationFrame(sweep);
}

/* Stagger helper: data-stagger="80" on a parent sets --d on reveal children */
function applyStagger(root = document) {
  root.querySelectorAll('[data-stagger]').forEach(parent => {
    const step = parseInt(parent.dataset.stagger, 10) || 70;
    [...parent.children].forEach((child, i) => {
      if (child.hasAttribute('data-reveal')) child.style.setProperty('--d', `${i * step}ms`);
    });
  });
}

/* ---------- Parallax ----------------------------------------------------- */
function initParallax() {
  const layers = [...document.querySelectorAll('[data-parallax]')];
  if (!layers.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ticking = false;

  const frame = () => {
    const vh = window.innerHeight;
    layers.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      const box = el.getBoundingClientRect();
      if (box.bottom < -200 || box.top > vh + 200) return;
      const mid = box.top + box.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${(-mid * speed).toFixed(2)}px, 0)`;
    });
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
}

/* ---------- Counters ----------------------------------------------------- */
function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const run = el => {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.countDec | 0);
    const suffix = el.dataset.countSuffix || '';
    const dur = 1300;
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = (target * eased).toFixed(dec) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((es, obs) => {
    es.forEach(e => { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

/* ---------- Auto-scrolling rail ------------------------------------------
   A seamless marquee built on a real scroll container, so it drifts on its own
   but can still be swiped. The content is rendered twice; when the scroll
   position passes one full copy it jumps back by exactly that distance, which
   is invisible because the pixels there are identical.
   ------------------------------------------------------------------------ */
function initAutoRail(root = document) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  root.querySelectorAll('[data-auto-rail]').forEach(row => {
    if (row.dataset.railBound) return;
    row.dataset.railBound = '1';

    const dir   = parseFloat(row.dataset.dir) || 1;     // 1 = leftwards, -1 = rightwards
    const speed = parseFloat(row.dataset.speed) || 0.35; // px per frame
    let paused = false, visible = false, raf = 0, resumeTimer = 0;

    /* Exact distance of one copy: the gap means scrollWidth/2 is a few px out,
       and that error shows up as a stutter on every loop. */
    const period = () => {
      const kids = row.children;
      const n = kids.length / 2;
      return (n >= 1 && kids[n])
        ? kids[n].offsetLeft - kids[0].offsetLeft
        : row.scrollWidth / 2;
    };

    const step = () => {
      raf = 0;
      if (!paused && !reduce.matches && row.scrollWidth > row.clientWidth) {
        const p = period();
        if (p > 0) {
          let x = row.scrollLeft + speed * dir;
          if (x >= p) x -= p;
          else if (x <= 0) x += p;
          row.scrollLeft = x;
        }
      }
      if (visible) raf = requestAnimationFrame(step);
    };
    const start = () => { if (!raf && visible) raf = requestAnimationFrame(step); };
    const stop  = () => { cancelAnimationFrame(raf); raf = 0; };

    const pause  = () => { clearTimeout(resumeTimer); paused = true; };
    const resume = (delay = 0) => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { paused = false; }, delay);
    };

    /* Pause on hover only where hovering is a real thing. On a touch screen
       pointerenter fires on tap and pointerleave may never follow, which would
       park the marquee for good. */
    if (matchMedia('(hover: hover)').matches) {
      row.addEventListener('pointerenter', pause);
      row.addEventListener('pointerleave', () => resume());
    }
    row.addEventListener('focusin', pause);
    row.addEventListener('focusout', () => resume());
    /* A swipe takes over; drifting picks up again a moment after letting go. */
    row.addEventListener('pointerdown', pause);
    ['pointerup', 'pointercancel', 'touchend'].forEach(ev =>
      row.addEventListener(ev, () => resume(1600), { passive: true }));

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    /* Only animate while on screen. */
    new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0 }).observe(row);

    /* A rightward row needs somewhere to travel from. */
    requestAnimationFrame(() => { if (dir < 0) row.scrollLeft = period(); });
  });
}

/* ---------- Horizontal rails --------------------------------------------- */
function initRails() {
  document.querySelectorAll('.rail').forEach(rail => {
    const wrap = rail.closest('.rail-wrap');
    const prev = wrap?.querySelector('[data-rail-prev]');
    const next = wrap?.querySelector('[data-rail-next]');
    const step = () => Math.max(240, rail.clientWidth * 0.76);

    const sync = () => {
      if (!prev || !next) return;
      prev.disabled = rail.scrollLeft < 8;
      next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
    };
    prev?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
    rail.addEventListener('scroll', sync, { passive: true });
    sync();

    /* Drag to scroll */
    let down = false, startX = 0, startLeft = 0, moved = 0;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return;
      down = true; moved = 0;
      startX = e.clientX; startLeft = rail.scrollLeft;
      rail.setPointerCapture(e.pointerId);
    });
    rail.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { rail.classList.add('is-dragging'); moved = Math.abs(dx); }
      rail.scrollLeft = startLeft - dx;
    });
    const up = () => { down = false; setTimeout(() => rail.classList.remove('is-dragging'), 40); };
    rail.addEventListener('pointerup', up);
    rail.addEventListener('pointercancel', up);
    rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  });
}

/* ---------- Accordions --------------------------------------------------- */
function initAccordions(root = document) {
  root.querySelectorAll('.acc__btn').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc__item');
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
}

/* ---------- Global catalog actions (add / wish / notify) ----------------- */
function initCatalogActions() {
  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      const handle = addBtn.dataset.add;
      const qty = parseInt(addBtn.dataset.qty || '1', 10);
      const p = Catalog.get(handle);
      if (!Store.add(handle, qty)) { Toast('That item is not available yet', 'err'); return; }

      flyToCart(addBtn);

      /* Icon buttons flash a tick; text buttons swap their label. */
      if (addBtn.classList.contains('pcard__add')) {
        addBtn.classList.add('is-done');
        const markup = addBtn.innerHTML;
        addBtn.innerHTML = icon('check');
        setTimeout(() => { addBtn.classList.remove('is-done'); addBtn.innerHTML = markup; }, 1400);
      } else {
        addBtn.classList.add('is-done');
        const original = addBtn.textContent;
        addBtn.textContent = 'Added \u2713';
        setTimeout(() => { addBtn.classList.remove('is-done'); addBtn.textContent = original; }, 1500);
      }

      Toast(`${p.title} added to bag`);
      if (addBtn.dataset.openCart === 'true') Drawer.open();
      return;
    }

    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      e.preventDefault();
      e.stopPropagation();
      const on = Store.toggleWish(wishBtn.dataset.wish);
      wishBtn.classList.toggle('is-on', on);
      wishBtn.setAttribute('aria-pressed', String(on));
      Toast(on ? 'Saved to wishlist' : 'Removed from wishlist');
      return;
    }

    const notifyBtn = e.target.closest('[data-notify]');
    if (notifyBtn) {
      e.preventDefault();
      e.stopPropagation();
      notifyBtn.classList.add('is-done');
      if (notifyBtn.classList.contains('pcard__add')) notifyBtn.innerHTML = icon('check');
      else notifyBtn.textContent = 'We will tell you \u2713';
      Toast('You are on the list for this drop');
    }
  });
}

/* ---------- Cart badge --------------------------------------------------- */
function initCartBadge() {
  let prev = null;
  Store.subscribe(s => {
    document.querySelectorAll('[data-cart-count-menu]').forEach(el => {
      el.textContent = s.count;
      el.style.display = s.count ? '' : 'none';
    });
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = s.count;
      el.classList.toggle('is-on', s.count > 0);
      if (prev !== null && s.count > prev) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      }
    });
    Drawer.render(s);
    prev = s.count;
  });
}

/* ---------- Boot --------------------------------------------------------- */
function boot() {
  renderFooter();
  Drawer.mount();
  initHeader();
  initCartBadge();
  initCatalogActions();
  applyStagger();
  initReveal();
  initParallax();
  initCounters();
  initRails();
  initAccordions();
  initCardTracks();
  initAutoRail();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

window.VE = { productCard, productSpotlight, stars, icon, esc, Toast, Drawer, SideMenu, flyToCart,
              initReveal, applyStagger, initRails, initAccordions, initCounters, initCardTracks, initAutoRail };
