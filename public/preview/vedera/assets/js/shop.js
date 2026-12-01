/* ==========================================================================
   VedEra — Collection page
   Filtering, sorting, paging. State lives in the URL so a filtered view
   can be shared and the back button behaves.
   ========================================================================== */
(() => {
  const { productCard, productSpotlight, esc, initReveal, applyStagger, initRails, initCardTracks } = VE;
  const PAGE = 8;

  /* ---------- Facet definitions ---------- */
  const FEATURES = [
    { id: 'waterproof',       label: 'Waterproof',         test: p => p.tags.includes('waterproof') },
    { id: 'laptop-sleeve',    label: 'Fits a laptop',      test: p => p.tags.includes('laptop-sleeve') },
    { id: 'machine-washable', label: 'Machine washable',   test: p => p.tags.includes('machine-washable') },
    { id: 'lightweight',      label: 'Light weight',       test: p => p.tags.includes('lightweight') },
    { id: 'gift',             label: 'Giftable',           test: p => p.tags.includes('gift') }
  ];
  const PRICES = [
    { id: 'u500',     label: 'Under ₹500',      test: p => p.price < 500 },
    { id: '500-1000', label: '₹500 – ₹1,000',   test: p => p.price >= 500 && p.price <= 1000 },
    { id: '1000-1500',label: '₹1,000 – ₹1,500', test: p => p.price > 1000 && p.price <= 1500 },
    { id: 'o1500',    label: 'Over ₹1,500',     test: p => p.price > 1500 }
  ];
  const COLOURS = [
    { id: 'black', label: 'Black',  hex: '#15181A', test: p => /black|obsidian/i.test(p.colorName) },
    { id: 'green', label: 'Green',  hex: '#4A5A3A', test: p => /green|moss|forest/i.test(p.colorName) },
    { id: 'blue',  label: 'Blue',   hex: '#2B4A6F', test: p => /blue/i.test(p.colorName) },
    { id: 'neutral',label:'Neutral',hex: '#B9B2A4', test: p => /stone|khaki|brass|white/i.test(p.colorName) }
  ];

  /* ---------- State from URL ---------- */
  const url = new URL(location.href);
  const listParam = k => (url.searchParams.get(k) || '').split(',').filter(Boolean);

  const state = {
    collection: url.searchParams.get('c') || null,
    price:      listParam('price'),
    colour:     listParam('colour'),
    feature:    listParam('feature'),
    inStock:    url.searchParams.get('stock') === '1',
    sort:       url.searchParams.get('sort') || 'featured',
    shown:      PAGE
  };

  const syncURL = () => {
    const u = new URL(location.pathname, location.origin);
    if (state.collection)   u.searchParams.set('c', state.collection);
    if (state.price.length) u.searchParams.set('price', state.price.join(','));
    if (state.colour.length)u.searchParams.set('colour', state.colour.join(','));
    if (state.feature.length)u.searchParams.set('feature', state.feature.join(','));
    if (state.inStock)      u.searchParams.set('stock', '1');
    if (state.sort !== 'featured') u.searchParams.set('sort', state.sort);
    history.replaceState(null, '', u.pathname + (u.search || ''));
  };

  /* ---------- Query ---------- */
  const base = () => state.collection ? Catalog.byCollection(state.collection) : Catalog.all();

  const anyOf = (defs, ids, p) => !ids.length || defs.some(d => ids.includes(d.id) && d.test(p));

  const filtered = () => {
    let out = base().filter(p =>
      anyOf(PRICES,   state.price,   p) &&
      anyOf(COLOURS,  state.colour,  p) &&
      (!state.feature.length || state.feature.every(id => FEATURES.find(f => f.id === id)?.test(p))) &&
      (!state.inStock || p.available)
    );

    const featuredOrder = ['ajanta-black-bagpack','military-green-bagpack','falling-sling',
      'laptop-sleeve-black','multi-canvas','tumblers','laptop-sleeve-blue',
      'adventure-bucket-hats','bucket-hats-classy','caps','lapel-pins-tags'];

    const sorters = {
      featured:     (a, b) => featuredOrder.indexOf(a.handle) - featuredOrder.indexOf(b.handle),
      'price-asc':  (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      discount:     (a, b) => Catalog.discount(b) - Catalog.discount(a),
      rating:       (a, b) => (b.rating || 0) - (a.rating || 0) || b.reviewCount - a.reviewCount,
      name:         (a, b) => a.title.localeCompare(b.title)
    };
    /* Live items always rank above "dropping soon" ones, whatever the sort. */
    out.sort((a, b) => (b.available - a.available) || sorters[state.sort](a, b));
    return out;
  };

  /* ---------- Count helper for facet badges ---------- */
  const countIf = test => base().filter(test).length;

  /* ---------- Render: heading ---------- */
  const col = state.collection ? Catalog.collection(state.collection) : null;
  document.getElementById('chead-title').textContent = col ? col.name : 'Shop all';
  document.title = `${col ? col.name : 'Shop all'} — VedEra`;

  document.getElementById('crumbs').innerHTML =
    `<a href="index.html">Home</a><span>/</span>` +
    (col ? `<a href="shop.html">Shop</a><span>/</span><span style="opacity:1;color:var(--ink)">${esc(col.name)}</span>`
         : `<span style="opacity:1;color:var(--ink)">Shop all</span>`);

  /* ---------- Render: filter drawer ---------- */
  const fbody = document.getElementById('fdrawer-body');

  const checkbox = (group, id, label, n, dot) => `
    <label class="fopt">
      <input type="checkbox" data-group="${group}" value="${id}" ${state[group].includes(id) ? 'checked' : ''}>
      <span class="fopt__box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12.5l5 5L20 6.5"/></svg></span>
      ${dot ? `<span class="fopt__dot" style="background:${dot}"></span>` : ''}
      <span>${label}</span>
      <span class="fopt__n">${n}</span>
    </label>`;

  const buildDrawer = () => {
    fbody.innerHTML = `
      <div class="fgroup">
        <h4>Category</h4>
        <label class="fopt">
          <input type="radio" name="col" data-col="" ${!state.collection ? 'checked' : ''}>
          <span class="fopt__box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12.5l5 5L20 6.5"/></svg></span>
          <span>All products</span><span class="fopt__n">${Catalog.all().length}</span>
        </label>
        ${Catalog.collections().map(c => `
          <label class="fopt">
            <input type="radio" name="col" data-col="${c.slug}" ${state.collection === c.slug ? 'checked' : ''}>
            <span class="fopt__box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12.5l5 5L20 6.5"/></svg></span>
            <span>${esc(c.name)}</span><span class="fopt__n">${Catalog.byCollection(c.slug).length}</span>
          </label>`).join('')}
      </div>

      <div class="fgroup">
        <h4>Price</h4>
        ${PRICES.map(p => checkbox('price', p.id, p.label, countIf(p.test))).join('')}
      </div>

      <div class="fgroup">
        <h4>Colour</h4>
        ${COLOURS.map(c => checkbox('colour', c.id, c.label, countIf(c.test), c.hex)).join('')}
      </div>

      <div class="fgroup">
        <h4>Features</h4>
        ${FEATURES.map(f => checkbox('feature', f.id, f.label, countIf(f.test))).join('')}
      </div>

      <div class="fgroup">
        <h4>Availability</h4>
        <label class="fopt">
          <input type="checkbox" id="in-stock" ${state.inStock ? 'checked' : ''}>
          <span class="fopt__box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12.5l5 5L20 6.5"/></svg></span>
          <span>In stock only</span>
          <span class="fopt__n">${base().filter(p => p.available).length}</span>
        </label>
      </div>`;
  };

  /* ---------- Render: grid ---------- */
  const grid     = document.getElementById('grid');
  const emptyEl  = document.getElementById('empty');
  const loadWrap = document.getElementById('load-wrap');
  const loadBtn  = document.getElementById('load-more');

  const activeCount = () =>
    state.price.length + state.colour.length + state.feature.length + (state.inStock ? 1 : 0);

  const renderChips = () => {
    const host = document.getElementById('active-chips');
    const chips = [];
    const push = (group, id, label) => chips.push(
      `<button class="pill chip-x is-active" data-remove-group="${group}" data-remove-id="${id}">
         ${esc(label)}<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
       </button>`);

    state.price.forEach(id => push('price', id, PRICES.find(x => x.id === id)?.label || id));
    state.colour.forEach(id => push('colour', id, COLOURS.find(x => x.id === id)?.label || id));
    state.feature.forEach(id => push('feature', id, FEATURES.find(x => x.id === id)?.label || id));
    if (state.inStock) push('stock', '1', 'In stock');
    if (chips.length > 1) chips.push(`<button class="pill" id="chip-clear">Clear all</button>`);

    host.innerHTML = chips.join('');
    const n = activeCount();
    document.getElementById('filter-n').textContent = n ? `(${n})` : '';
  };

  const render = (append = false) => {
    const items = filtered();
    const slice = items.slice(0, state.shown);

    /* One result in a two-up grid reads as a broken row, so give it the
       full width and room to make its own case. */
    const single = items.length === 1;
    grid.classList.toggle('pgrid--single', single);
    grid.innerHTML = single
      ? productSpotlight(items[0])
      : slice.map(p => productCard(p)).join('');
    grid.classList.toggle('hide', items.length === 0);
    emptyEl.classList.toggle('hide', items.length !== 0);

    const label = `${items.length} ${items.length === 1 ? 'piece' : 'pieces'}`;
    document.getElementById('result-count').textContent = label;
    document.getElementById('chead-count').textContent  = label;
    document.getElementById('apply-n').textContent      = label;

    const more = items.length > slice.length;
    loadWrap.classList.toggle('hide', !more && items.length <= PAGE);
    loadBtn.classList.toggle('hide', !more);
    document.getElementById('load-label').textContent = `Showing ${slice.length} of ${items.length}`;
    document.getElementById('load-prog-i').style.width =
      `${items.length ? (slice.length / items.length) * 100 : 0}%`;

    renderChips();
    applyStagger();
    initReveal();
    initCardTracks();
    if (!append) window.scrollTo({ top: Math.min(window.scrollY, grid.offsetTop - 160), behavior: 'auto' });
  };

  const update = () => { state.shown = PAGE; syncURL(); buildDrawer(); render(); };

  /* ---------- Events ---------- */
  const fdrawer = document.getElementById('fdrawer');
  const openF = () => {
    fdrawer.classList.add('is-open');
    fdrawer.setAttribute('aria-hidden', 'false');
    document.querySelector('.scrim')?.classList.add('is-open');
    document.body.classList.add('no-scroll');
  };
  const closeF = () => {
    fdrawer.classList.remove('is-open');
    fdrawer.setAttribute('aria-hidden', 'true');
    document.querySelector('.scrim')?.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  };
  document.getElementById('open-filters').addEventListener('click', openF);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-close-filters]')) closeF();
    if (e.target.classList.contains('scrim') && fdrawer.classList.contains('is-open')) closeF();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && fdrawer.classList.contains('is-open')) closeF();
  });

  fbody.addEventListener('change', e => {
    const input = e.target;
    if (input.dataset.group) {
      const g = input.dataset.group;
      state[g] = input.checked
        ? [...state[g], input.value]
        : state[g].filter(v => v !== input.value);
      update();
    } else if (input.dataset.col !== undefined) {
      /* Switching collection changes the hero too — rewrite the URL, then reload
         so the page re-renders from a single source of truth. Filters survive. */
      state.collection = input.dataset.col || null;
      state.shown = PAGE;
      syncURL();
      location.reload();
    } else if (input.id === 'in-stock') {
      state.inStock = input.checked;
      update();
    }
  });

  document.getElementById('active-chips').addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-group]');
    if (btn) {
      const g = btn.dataset.removeGroup;
      if (g === 'stock') state.inStock = false;
      else state[g] = state[g].filter(v => v !== btn.dataset.removeId);
      update();
    }
    if (e.target.id === 'chip-clear') clearAll();
  });

  const clearAll = () => {
    state.price = []; state.colour = []; state.feature = []; state.inStock = false;
    update();
  };
  document.getElementById('clear-filters').addEventListener('click', clearAll);
  document.getElementById('reset-empty').addEventListener('click', clearAll);

  const sortSel = document.getElementById('sort');
  sortSel.value = state.sort;
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; update(); });

  loadBtn.addEventListener('click', () => { state.shown += PAGE; render(true); });

  /* Filter bar: fixed to the bottom on phones, sticky under the header above
     that. The shadow logic only means anything in the sticky case. */
  const fbar = document.getElementById('filterbar');
  document.documentElement.classList.add('has-fbar');
  const isBottom = () => matchMedia('(max-width: 760px)').matches;
  window.addEventListener('scroll', () => {
    if (isBottom()) return;
    const headerH = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--header-h'), 10) || 0;
    fbar.classList.toggle('is-stuck', fbar.getBoundingClientRect().top <= headerH + 1);
  }, { passive: true });

  /* ---------- Recently viewed ---------- */
  const recent = Store.recentlySeen();
  if (recent.length >= 2) {
    document.getElementById('recent-sec').classList.remove('hide');
    document.getElementById('recent-rail').innerHTML = recent.map(p => productCard(p)).join('');
    initRails();
    initCardTracks();
  }

  /* ---------- Go ---------- */
  buildDrawer();
  render();
})();
