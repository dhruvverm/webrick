/* ==========================================================================
   VedEra — Product page
   Gallery, buy box, bundle tiers, delivery check, accordions, reviews.
   ========================================================================== */
(() => {
  const { productCard, stars, icon, esc, Toast, Drawer, flyToCart, initReveal, applyStagger,
          initRails, initAccordions, initCardTracks } = VE;

  const starSmall = '<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';

  const handle = new URL(location.href).searchParams.get('p');
  const p = Catalog.get(handle) || Catalog.get('ajanta-black-bagpack');
  if (!p) return;

  Store.markSeen(p.handle);

  const off    = Catalog.discount(p);
  const saving = Catalog.saving(p);
  const soon   = !!p.comingSoon;
  const col    = Catalog.collection(p.collection);
  const reviews = Catalog.reviewsFor(p.handle);

  document.title = `${p.title} — VedEra`;
  document.querySelector('meta[name=description]')
    ?.setAttribute('content', p.short.slice(0, 160));

  /* ---------- Breadcrumb ---------- */
  document.getElementById('crumbs').innerHTML = `
    <a href="index.html">Home</a><span>/</span>
    <a href="shop.html">Shop</a><span>/</span>
    <a href="shop.html?c=${p.collection}">${esc(col?.name || '')}</a><span>/</span>
    <span style="opacity:1;color:var(--ink)">${esc(p.title)}</span>`;

  /* ---------- Bundle tiers ---------- */
  const TIERS = [
    { qty: 1, off: 0,  label: 'Just the one',      note: 'Standard price' },
    { qty: 2, off: 10, label: 'Buy 2',             note: 'Save 10% — one to gift', flag: 'Most picked' },
    { qty: 3, off: 15, label: 'Buy 3',             note: 'Save 15% — the full kit' }
  ];
  let tier = 0;
  let qty  = 1;

  const tierPrice = t => Math.round(p.price * t.qty * (1 - t.off / 100));

  /* ---------- Buy box + gallery ---------- */
  const pdp = document.getElementById('pdp');
  const sibs = (p.siblings || []).map(Catalog.get).filter(Boolean);
  const wished = Store.inWish(p.handle);
  const lowStock = p.available && p.stock > 0 && p.stock <= 15;

  pdp.innerHTML = `
    <!-- Gallery -->
    <div class="gallery">
      <div class="gallery__thumbs" id="thumbs">
        ${p.images.map((src, i) => `
          <button class="gthumb ${i === 0 ? 'is-active' : ''}" data-i="${i}" aria-label="View image ${i + 1}">
            <img src="${Catalog.cdn(src, 200)}" alt="" loading="lazy">
          </button>`).join('')}
      </div>
      <figure class="gmain" id="gmain">
        <img id="gmain-img" src="${Catalog.cdn(p.images[0], 1200)}" alt="${esc(p.title)}" fetchpriority="high">
        <figcaption class="gmain__hint" id="gmain-hint">Hover to zoom · click to expand</figcaption>
        ${p.images.length > 1 ? `<span class="gmain__count" id="gmain-count" aria-hidden="true">1 / ${p.images.length}</span>` : ''}
      </figure>
    </div>

    <!-- Buy box -->
    <div class="buybox">
      <div class="buybox__head">
        <p class="eyebrow">${esc(p.eyebrow)}</p>
        <h1>${esc(p.title)}</h1>
        <p class="buybox__sub">${esc(p.subtitle)} · ${esc(p.colorName)}</p>
        ${reviews.length ? `<p class="rate-link">${stars(p.rating)}
          <span>${p.rating.toFixed(1)}</span>
          <a href="#reviews"><u>${reviews.length} verified review${reviews.length === 1 ? '' : 's'}</u></a>
        </p>` : ''}
      </div>

      <div>
        <div class="priceblk">
          ${soon ? `<b>Launching soon</b>` : `
            <b class="tnum">${money(p.price)}</b>
            ${p.mrp > p.price ? `<s class="tnum">${money(p.mrp)}</s>
              <span class="save">Save ${money(saving)} · ${off}%</span>` : ''}`}
        </div>
        <p class="price-note">Inclusive of all taxes${soon ? '' : ' · Free shipping over ₹999'}</p>
      </div>

      <p class="lede" style="font-size:.9375rem">${esc(p.short)}</p>

      ${sibs.length ? `
      <div class="optrow">
        <p class="optrow__label">Colour: <b>${esc(p.colorName)}</b></p>
        <div class="colorlist">
          <span class="colorchip is-active"><i style="background:${p.colorHex}"></i>${esc(p.colorName)}</span>
          ${sibs.map(s => `<a class="colorchip" href="product.html?p=${s.handle}">
            <i style="background:${s.colorHex}"></i>${esc(s.colorName)}</a>`).join('')}
        </div>
      </div>` : ''}

      ${soon ? '' : `
      <div class="optrow">
        <p class="optrow__label">Choose your pack</p>
        <div class="bundles" id="bundles">
          ${TIERS.map((t, i) => `
            <div class="bundle ${i === 0 ? 'is-active' : ''}" data-tier="${i}" role="button" tabindex="0">
              ${t.flag ? `<span class="bundle__flag">${t.flag}</span>` : ''}
              <span class="bundle__radio"></span>
              <span class="bundle__t">
                <strong>${t.label}</strong>
                <span>${t.note}</span>
              </span>
              <span class="bundle__p">
                <b class="tnum">${money(tierPrice(t))}</b>
                ${t.off ? `<s class="tnum">${money(p.price * t.qty)}</s>` : ''}
              </span>
            </div>`).join('')}
        </div>
      </div>

      ${lowStock ? `
      <div>
        <p class="urgency"><i></i> Only ${p.stock} left in this colour · ${p.soldThisWeek} bought this week</p>
        <div class="stockbar"><i style="width:${Math.min(100, (p.stock / 30) * 100)}%"></i></div>
      </div>` : ''}

      <div class="atc-row">
        <div class="qty qty--lg">
          <button id="q-dec" aria-label="Decrease quantity">−</button>
          <span class="tnum" id="q-val">1</span>
          <button id="q-inc" aria-label="Increase quantity">+</button>
        </div>
        <button class="btn btn--lg btn--block" id="atc">Add to bag — <span id="atc-price">${money(p.price)}</span></button>
      </div>
      <button class="btn btn--brass btn--lg btn--block" id="buy-now">Buy it now</button>
      <button class="btn btn--ghost btn--block btn--sm" data-wish="${p.handle}" id="wish-btn">
        ${wished ? 'Saved to wishlist ♥' : 'Save to wishlist'}
      </button>`}

      ${soon ? `<button class="btn btn--lg btn--block" data-notify="${p.handle}">Notify me when it drops</button>` : ''}

      <div class="assure">
        <div>${icon('truck')}<span><b>Free shipping over ₹999.</b> Dispatched in 24–48 hours from our Delhi warehouse.</span></div>
        <div>${icon('refresh')}<span><b>${SETTINGS.returnDays}-day easy returns.</b> Not right for you? Send it back, no questions.</span></div>
        <div>${icon('shield')}<span><b>Quality guarantee.</b> Manufacturing defects replaced, no argument.</span></div>
        <div>${icon('lock')}<span><b>COD available.</b> Pay cash when it reaches your door.</span></div>
      </div>

      <div>
        <p class="optrow__label" style="margin-bottom:10px">Check delivery</p>
        <div class="pincode">
          <input id="pin" inputmode="numeric" maxlength="6" placeholder="6-digit pincode" aria-label="Pincode">
          <button class="btn btn--ghost btn--sm" id="pin-go">Check</button>
        </div>
        <div id="pin-out"></div>
      </div>
    </div>`;

  /* ---------- Gallery behaviour ---------- */
  const gmain = document.getElementById('gmain');
  const gimg  = document.getElementById('gmain-img');
  const thumbs = [...document.querySelectorAll('.gthumb')];
  let current = 0;

  const gcount = document.getElementById('gmain-count');
  const thumbRail = document.getElementById('thumbs');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const many = p.images.length > 1;

  /* Keep the thumbnail strip and the "2 / 5" counter in step with the image */
  const syncUI = () => {
    thumbs.forEach((t, k) => t.classList.toggle('is-active', k === current));
    if (gcount) gcount.textContent = `${current + 1} / ${p.images.length}`;
    const t = thumbs[current];
    if (t && thumbRail.scrollWidth > thumbRail.clientWidth) {
      thumbRail.scrollTo({ left: t.offsetLeft - (thumbRail.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
    }
  };

  /* dir: 1 = next (slides in from the right), -1 = previous, 0 = cross-fade */
  let swapTimer = null;
  const show = (i, dir = 0) => {
    current = (i + p.images.length) % p.images.length;
    syncUI();
    const src = Catalog.cdn(p.images[current], 1200);
    clearTimeout(swapTimer);
    gimg.style.transition = 'transform .2s ease, opacity .2s ease';
    gimg.style.opacity = '0';
    if (dir) gimg.style.transform = `translateX(${-dir * 28}%)`;
    const next = new Image();
    next.src = src;
    const place = () => {
      gimg.src = src;
      gimg.style.transition = 'none';
      if (dir) gimg.style.transform = `translateX(${dir * 28}%)`;
      void gimg.offsetWidth;                       // commit the start position
      gimg.style.transition = 'transform .3s cubic-bezier(.2,.7,.2,1), opacity .3s ease';
      gimg.style.transform = dir ? 'translateX(0)' : '';
      gimg.style.opacity = '1';
      swapTimer = setTimeout(() => { gimg.style.transition = ''; gimg.style.transform = ''; }, 340);
    };
    const wait = new Promise(r => setTimeout(r, dir ? 190 : 0));
    const loaded = new Promise(r => { next.onload = r; next.onerror = r; });
    Promise.all([wait, loaded]).then(() => { if (Catalog.cdn(p.images[current], 1200) === src) place(); });
  };
  thumbs.forEach(t => {
    t.addEventListener('click', () => show(+t.dataset.i));
    if (canHover) t.addEventListener('mouseenter', () => show(+t.dataset.i));
  });

  /* Hover zoom follows the pointer — mouse only. On a phone a tap fires
     mouseenter too, which left the photo stuck zoomed in. */
  if (canHover) {
    gmain.addEventListener('mousemove', e => {
      const r = gmain.getBoundingClientRect();
      gimg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });
    gmain.addEventListener('mouseenter', () => gmain.classList.add('is-zoom'));
    gmain.addEventListener('mouseleave', () => { gmain.classList.remove('is-zoom'); gimg.style.transformOrigin = 'center'; });
  } else {
    const hint = document.getElementById('gmain-hint');
    if (hint) hint.textContent = many ? 'Swipe · tap to expand' : 'Tap to expand';
  }

  /* Touch swipe: the photo follows the finger, then slides to the next/previous.
     Returns true from the handler set when a swipe just happened, so the tap
     that ends it does not also open the lightbox. */
  let swipedAt = 0;
  const addSwipe = (el, onMove, onEnd) => {
    let sx = 0, sy = 0, dx = 0, lock = null, on = false;
    el.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) { on = false; return; }
      on = true; lock = null; dx = 0;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (!on) return;
      dx = e.touches[0].clientX - sx;
      const dy = e.touches[0].clientY - sy;
      if (!lock && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (lock === 'x') { if (e.cancelable) e.preventDefault(); onMove(dx); }
    }, { passive: false });
    const end = () => {
      if (!on) return;
      on = false;
      const go = lock === 'x' && Math.abs(dx) > Math.min(60, el.clientWidth * .16);
      if (lock === 'x') swipedAt = Date.now();
      onEnd(go ? (dx < 0 ? 1 : -1) : 0);
    };
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
  };
  if (many) {
    addSwipe(gmain,
      dx => { clearTimeout(swapTimer); gimg.style.transition = 'none'; gimg.style.transform = `translateX(${dx}px)`; },
      dir => {
        if (dir) return show(current + dir, dir);
        gimg.style.transition = 'transform .25s ease';
        gimg.style.transform = 'translateX(0)';
        swapTimer = setTimeout(() => { gimg.style.transition = ''; gimg.style.transform = ''; }, 270);
      });
  }

  /* Lightbox */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const openLB = () => {
    lbImg.src = Catalog.cdn(p.images[current], 1800);
    lbImg.alt = p.title;
    lbImg.hidden = false;
    lb.classList.add('is-open');
    document.body.classList.add('no-scroll');
  };
  const closeLB = () => { lb.classList.remove('is-open'); document.body.classList.remove('no-scroll'); };
  gmain.addEventListener('click', () => { if (Date.now() - swipedAt > 400) openLB(); });
  lb.addEventListener('click', e => {
    if (e.target.closest('[data-lb-close]') || e.target === lb) return closeLB();
    if (e.target.closest('[data-lb-prev]')) { show(current - 1); lbImg.src = Catalog.cdn(p.images[current], 1800); }
    if (e.target.closest('[data-lb-next]')) { show(current + 1); lbImg.src = Catalog.cdn(p.images[current], 1800); }
  });
  if (many) {
    /* The same swipe inside the full-screen view */
    addSwipe(lb,
      dx => { lbImg.style.transition = 'none'; lbImg.style.transform = `translateX(${dx}px)`; },
      dir => {
        lbImg.style.transition = 'transform .25s ease';
        lbImg.style.transform = '';
        if (dir) { show(current + dir); lbImg.src = Catalog.cdn(p.images[current], 1800); }
      });
  }
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft')  { show(current - 1); lbImg.src = Catalog.cdn(p.images[current], 1800); }
    if (e.key === 'ArrowRight') { show(current + 1); lbImg.src = Catalog.cdn(p.images[current], 1800); }
  });

  /* ---------- Buy box behaviour ---------- */
  if (!soon) {
    const qVal     = document.getElementById('q-val');
    const atcPrice = document.getElementById('atc-price');
    const bundles  = [...document.querySelectorAll('.bundle')];

    const effectiveQty   = () => TIERS[tier].qty * qty;
    const effectiveTotal = () => tierPrice(TIERS[tier]) * qty;

    const sync = () => {
      qVal.textContent = qty;
      atcPrice.textContent = money(effectiveTotal());
      bundles.forEach((b, i) => b.classList.toggle('is-active', i === tier));
      updateSticky();
    };

    document.getElementById('q-inc').addEventListener('click', () => { qty = Math.min(10, qty + 1); sync(); });
    document.getElementById('q-dec').addEventListener('click', () => { qty = Math.max(1, qty - 1); sync(); });

    bundles.forEach(b => {
      const pick = () => { tier = +b.dataset.tier; sync(); };
      b.addEventListener('click', pick);
      b.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    const addToBag = (from) => {
      const n = effectiveQty();
      Store.add(p.handle, n);
      flyToCart(from || document.getElementById('gmain'));
      Toast(`${n} × ${p.title} added to bag`);
      return n;
    };
    document.getElementById('atc').addEventListener('click', () => { addToBag(); });
    document.getElementById('buy-now').addEventListener('click', () => {
      addToBag();
      location.href = 'checkout.html';
    });

    /* Wishlist label mirrors the global toggle */
    const wishBtn = document.getElementById('wish-btn');
    Store.subscribe(() => {
      wishBtn.textContent = Store.inWish(p.handle) ? 'Saved to wishlist ♥' : 'Save to wishlist';
    });

    sync();
  }

  /* ---------- Delivery check ---------- */
  const pinOut = document.getElementById('pin-out');
  const checkPin = () => {
    const v = document.getElementById('pin').value.trim();
    if (!/^\d{6}$/.test(v)) {
      pinOut.className = 'pincode__out bad';
      pinOut.innerHTML = `${icon('close')}<span>Enter a valid 6-digit pincode.</span>`;
      return;
    }
    /* Deterministic estimate so the same pincode always gives the same answer */
    const days = 2 + (v.split('').reduce((a, c) => a + (+c), 0) % 4);
    const date = new Date(Date.now() + days * 864e5);
    const when = date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    pinOut.className = 'pincode__out ok';
    pinOut.innerHTML = `${icon('check')}<span>Delivers by <b>${when}</b> · COD available on this pincode.</span>`;
  };
  document.getElementById('pin-go')?.addEventListener('click', checkPin);
  document.getElementById('pin')?.addEventListener('keydown', e => { if (e.key === 'Enter') checkPin(); });

  /* ---------- Feature row ---------- */
  document.getElementById('featrow').innerHTML = p.features.map(f => `
    <div class="feat" data-reveal>
      <span class="feat__ico">${icon(f.icon)}</span>
      <h4>${esc(f.title)}</h4>
      <p>${esc(f.text)}</p>
    </div>`).join('');

  /* ---------- Detail image ---------- */
  const dimg = document.getElementById('detail-img');
  dimg.src = Catalog.cdn(p.images[Math.min(2, p.images.length - 1)], 1000);
  dimg.alt = `${p.title} detail`;

  /* ---------- Accordions ---------- */
  const accItem = (title, html, open = false) => `
    <div class="acc__item ${open ? 'is-open' : ''}">
      <button class="acc__btn" aria-expanded="${open}">${title}<span class="acc__ico"></span></button>
      <div class="acc__panel"><div class="acc__inner"><div>${html}</div></div></div>
    </div>`;

  document.getElementById('acc').innerHTML =
    accItem('Description', `<p>${esc(p.story)}</p>`, true) +
    accItem('Specifications',
      `<table class="spec-table"><tbody>${Object.entries(p.specs)
        .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`) +
    accItem('Features',
      `<ul class="bullets">${p.features.map(f => `<li><span><b>${esc(f.title)}.</b> ${esc(f.text)}</span></li>`).join('')}</ul>`) +
    accItem('Shipping &amp; returns',
      `<p><b>Shipping.</b> Free on orders over ₹999, otherwise ₹79 flat. Dispatched within 24–48 hours,
        delivered in 2–6 days depending on your pincode.</p>
       <p><b>Returns.</b> ${SETTINGS.returnDays} days from delivery, in original condition with tags.
        We arrange the pickup.</p>
       <p><b>Cash on delivery.</b> Available across most serviceable pincodes.</p>`) +
    accItem('Care',
      `<p>${esc(p.specs['Care'] || 'Spot clean with a damp cloth and air dry. Do not tumble dry or iron.')}
        Store it somewhere dry with the compartments empty so the shape holds.</p>`);
  initAccordions();

  /* ---------- Cross-sell ---------- */
  const xsellPicks = Catalog.live()
    .filter(x => x.handle !== p.handle && !p.siblings.includes(x.handle))
    .sort((a, b) => a.price - b.price)
    .slice(0, 3);

  document.getElementById('xsell').innerHTML = xsellPicks.map(x => `
    <div class="xrow">
      <a class="xrow__img" href="product.html?p=${x.handle}" aria-label="${esc(x.title)}">
        <img src="${Catalog.cdn(x.images[0], 200)}" alt="" loading="lazy">
      </a>
      <div class="xrow__t">
        <strong><a href="product.html?p=${x.handle}">${esc(x.title)}</a></strong>
        <span><b>${money(x.price)}</b>${x.mrp > x.price ? `<s>${money(x.mrp)}</s>` : ''}</span>
      </div>
      <button class="btn btn--ghost btn--sm" data-add="${x.handle}">Add</button>
    </div>`).join('');

  /* ---------- Reviews ---------- */
  const revBlock = document.getElementById('rev-block');
  if (reviews.length) {
    const counts = [5, 4, 3, 2, 1].map(n => reviews.filter(r => r.rating === n).length);
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    /* Topics people actually mention, counted off the review text itself. */
    const TOPICS = [
      ['Quality', /qualit|premium|sturd|tagda/i],
      ['Waterproof', /waterproof|rain|barish/i],
      ['Spacious', /spacious|roomy|compact|fit/i],
      ['Design', /design|stylish|look/i],
      ['Delivery', /deliver|shipping|received/i],
      ['Value', /worth|price|value/i]
    ].filter(([, re]) => reviews.some(r => re.test(r.body + ' ' + r.title)));

    let filter = 0;   // 0 = all, else the star value
    let sort = 'recent';

    const render = () => {
      let list = filter ? reviews.filter(r => r.rating === filter) : reviews.slice();
      if (sort === 'high') list.sort((a, b) => b.rating - a.rating);
      if (sort === 'low')  list.sort((a, b) => a.rating - b.rating);

      document.getElementById('rlist').innerHTML = list.length ? list.map((r, i) => `
        <article class="ritem" data-reveal style="--d:${Math.min(i, 6) * 50}ms">
          <div class="ritem__top">
            <span class="ritem__av">${esc(r.name.charAt(0).toUpperCase())}</span>
            <span class="ritem__who">
              <b>${esc(r.name)}</b>
              <span>${r.verified ? `<span class="verified">${icon('check')} Verified buyer</span>` : 'Customer'}</span>
            </span>
            <span class="ritem__date">${esc(r.date)}</span>
          </div>
          <div class="ritem__stars">${stars(r.rating)}</div>
          <h4>${esc(r.title)}</h4>
          <p>${esc(r.body)}</p>
          <div class="ritem__foot">
            <small>Was this helpful?</small>
            <button class="rhelp" data-help>${icon('check')} Yes</button>
            <button class="rhelp" data-help>No</button>
          </div>
        </article>`).join('')
        : `<p class="rempty">No ${filter}-star reviews yet.</p>`;

      document.getElementById('rlist-n').textContent =
        `${list.length} of ${reviews.length} review${reviews.length === 1 ? '' : 's'}`;
      document.querySelectorAll('.rbar').forEach(b =>
        b.classList.toggle('is-active', +b.dataset.star === filter));
      VE.initReveal(document.getElementById('rlist'));
    };

    revBlock.innerHTML = `
      <div class="reviews">
        <aside class="rsum" data-reveal="fade">
          <div class="rsum__score"><b>${avg.toFixed(1)}</b><span>/ 5</span></div>
          <div class="rsum__stars">${stars(avg)}</div>
          <p class="rsum__count">Based on ${reviews.length} verified review${reviews.length === 1 ? '' : 's'}</p>

          <div class="rbars">
            ${[5, 4, 3, 2, 1].map((n, i) => `
              <button class="rbar" data-star="${n}">
                <span class="rbar__n">${n} ${starSmall}</span>
                <span class="rbar__track">
                  <span class="rbar__fill" data-w="${reviews.length ? (counts[i] / reviews.length) * 100 : 0}"></span>
                </span>
                <span class="rbar__c">${counts[i]}</span>
              </button>`).join('')}
          </div>

          ${TOPICS.length ? `<p class="optrow__label" style="margin-bottom:9px">What people mention</p>
            <div class="rsum__tags">${TOPICS.map(([t]) => `<span>${t}</span>`).join('')}</div>` : ''}

          <button class="btn btn--ghost btn--block btn--sm" id="write-review">Write a review</button>
        </aside>

        <div>
          <div class="rlist__head">
            <span class="rlist__n" id="rlist-n"></span>
            <label class="sr-only" for="rsort">Sort reviews</label>
            <select class="sel" id="rsort">
              <option value="recent">Most recent</option>
              <option value="high">Highest rated</option>
              <option value="low">Lowest rated</option>
            </select>
          </div>
          <div class="rlist" id="rlist"></div>
        </div>
      </div>`;

    render();

    /* Clicking a distribution bar filters; clicking it again clears. */
    revBlock.querySelectorAll('.rbar').forEach(b => b.addEventListener('click', () => {
      const n = +b.dataset.star;
      filter = (filter === n) ? 0 : n;
      render();
    }));
    document.getElementById('rsort').addEventListener('change', e => { sort = e.target.value; render(); });
    document.getElementById('write-review').addEventListener('click', () =>
      Toast('Review form coming soon — we will email you after delivery'));
    revBlock.addEventListener('click', e => {
      const h = e.target.closest('[data-help]');
      if (!h) return;
      h.closest('.ritem__foot').querySelectorAll('.rhelp').forEach(x => x.classList.remove('is-on'));
      h.classList.add('is-on');
    });

    /* Fill the bars once they scroll in */
    const bars = revBlock.querySelectorAll('.rbar__fill');
    const io = new IntersectionObserver((es, obs) => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        revBlock.querySelectorAll('.rbar__fill').forEach(b => { b.style.width = `${b.dataset.w}%`; });
        obs.disconnect();
      });
    }, { threshold: .3 });
    if (bars.length) io.observe(bars[0]);
  } else {
    revBlock.innerHTML = `
      <div class="empty-state" style="padding:40px 20px">
        ${icon('spark')}
        <h3 class="d4">No reviews yet</h3>
        <p class="muted">This one has not shipped to anyone yet. Be the first to tell us how it holds up.</p>
      </div>`;
  }

  /* ---------- Also like ---------- */
  const also = Catalog.all()
    .filter(x => x.handle !== p.handle)
    .sort((a, b) => (b.collection === p.collection) - (a.collection === p.collection) || b.available - a.available)
    .slice(0, 7);
  document.getElementById('also-rail').innerHTML = also.map(x => productCard(x)).join('');

  /* ---------- Sticky buy bar ---------- */
  const sticky = document.getElementById('stickybuy');
  sticky.innerHTML = soon ? `
    <div class="stickybuy__t">
      <strong>${esc(p.title)}</strong>
      <span class="muted" style="font-weight:400;font-size:.75rem">Launching soon</span>
    </div>
    <button class="btn btn--sm" data-notify="${p.handle}">Notify me</button>` : `
    <div class="stickybuy__t">
      <strong>${esc(p.title)}</strong>
      <span id="sticky-price">${money(p.price)}${p.mrp > p.price ? `<s>${money(p.mrp)}</s>` : ''}</span>
    </div>
    <button class="btn btn--sm" id="sticky-add">Add to bag</button>`;

  function updateSticky() {
    const el = document.getElementById('sticky-price');
    if (!el) return;
    const total = TIERS[tier].qty * qty * p.price * (1 - TIERS[tier].off / 100);
    const n = TIERS[tier].qty * qty;
    el.innerHTML = `${money(total)}${n > 1 ? ` <span class="muted" style="font-weight:400">for ${n}</span>` : ''}`;
  }

  document.getElementById('sticky-add')?.addEventListener('click', () => {
    Store.add(p.handle, TIERS[tier].qty * qty);
    flyToCart(document.getElementById('gmain'));
    Toast(`${p.title} added to bag`);
  });

  /* Show the bar once the main Add-to-bag scrolls out of view */
  const atcEl = document.getElementById('atc') || document.querySelector('[data-notify]');
  if (atcEl) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => sticky.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0));
    }, { threshold: 0 });
    io.observe(atcEl);
  }

  /* ---------- Final passes ---------- */
  applyStagger();
  initReveal();
  initRails();
  initCardTracks();
})();
