/* ==========================================================================
   VedEra — Search
   Live, weighted search over the catalogue. The query lives in the URL so a
   search can be shared, bookmarked and reached with the back button.
   ========================================================================== */
(() => {
  const { productCard, esc, initReveal, applyStagger, initCardTracks } = VE;

  const input     = document.getElementById('sinput');
  const form      = document.getElementById('sform');
  const clearBtn  = document.getElementById('sclear');
  const meta      = document.getElementById('smeta');
  const idle      = document.getElementById('sidle');
  const grid      = document.getElementById('sgrid');
  const none      = document.getElementById('snone');
  const noneQ     = document.getElementById('snone-q');
  const results   = document.getElementById('sresults');
  const matchWrap = document.getElementById('smatched-wrap');
  const matched   = document.getElementById('smatched');

  const RECENT_KEY = 'vedera.recent-search.v1';
  const POPULAR = ['Backpack', 'Waterproof', 'Laptop sleeve', 'Sling', 'Bottle', 'Under ₹1000', 'Machine washable'];

  /* ---------- recent searches ---------- */
  const readRecent = () => {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch { return []; }
  };
  const pushRecent = q => {
    if (!q || q.length < 2) return;
    try {
      const next = [q, ...readRecent().filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch { /* storage blocked */ }
  };
  const clearRecent = () => {
    try { localStorage.removeItem(RECENT_KEY); } catch {}
    renderIdle();
  };

  /* ---------- index ---------- */
  /* Each product is flattened once into weighted fields, so typing stays cheap. */
  const INDEX = Catalog.all().map(p => {
    const col = Catalog.collection(p.collection);
    return {
      p,
      strong: [p.title, p.subtitle].join(' ').toLowerCase(),
      medium: [p.eyebrow, col ? col.name : '', col ? col.tagline : '', p.colorName, p.badge || '']
                .join(' ').toLowerCase(),
      weak:   [p.short, (p.tags || []).join(' '), Object.values(p.specs || {}).join(' '),
               (p.features || []).map(f => f.title).join(' ')].join(' ').toLowerCase()
    };
  });

  const PRICE_WORDS = [
    { re: /under\s*₹?\s*500/i,  test: p => p.price < 500 },
    { re: /under\s*₹?\s*1000/i, test: p => p.price < 1000 },
    { re: /under\s*₹?\s*1500/i, test: p => p.price < 1500 },
    { re: /\bsale\b|\boffer\b|\bdiscount\b/i, test: p => Catalog.discount(p) > 0 }
  ];

  const score = (entry, terms) => {
    let s = 0;
    for (const t of terms) {
      if (entry.strong.startsWith(t)) s += 12;
      else if (entry.strong.includes(t)) s += 8;
      else if (entry.medium.includes(t)) s += 4;
      else if (entry.weak.includes(t)) s += 2;
      else return 0;                       // every term has to land somewhere
    }
    if (entry.p.available) s += 1;         // live products edge out the unreleased
    return s;
  };

  const search = raw => {
    let q = raw.trim().toLowerCase();
    if (!q) return [];

    /* Price and sale phrases are filters, not words to look for — "under ₹1000"
       appears in no product text, so matching it as a term finds nothing. */
    const filters = [];
    for (const w of PRICE_WORDS) {
      if (w.re.test(q)) { filters.push(w.test); q = q.replace(w.re, ' '); }
    }
    const pool = INDEX.filter(e => filters.every(f => f(e.p)));
    const terms = q.split(/\s+/).filter(Boolean);

    /* A bare shortcut ("sale", "under ₹1000") leaves nothing to rank by text. */
    if (!terms.length) {
      return filters.length
        ? pool.map(e => e.p)
            .sort((a, b) => (b.available - a.available) || Catalog.discount(b) - Catalog.discount(a))
        : [];
    }

    return pool
      .map(e => ({ p: e.p, s: score(e, terms) }))
      .filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s || a.p.price - b.p.price)
      .map(x => x.p);
  };

  const searchCollections = raw => {
    const q = raw.trim().toLowerCase();
    if (!q) return [];
    return Catalog.collections().filter(c =>
      `${c.name} ${c.tagline} ${c.blurb}`.toLowerCase().includes(q));
  };

  /* ---------- views ---------- */
  const chip = (label, kind = 'q') =>
    `<button class="pill" data-${kind}="${esc(label)}">${esc(label)}</button>`;

  function renderIdle() {
    const recent = readRecent();
    const wrap = document.getElementById('srecent-wrap');
    wrap.classList.toggle('hide', recent.length === 0);
    document.getElementById('srecent').innerHTML = recent.map(r => chip(r)).join('');
    document.getElementById('spopular').innerHTML = POPULAR.map(r => chip(r)).join('');
    document.getElementById('scols').innerHTML = Catalog.collections().map(c => {
      const n = Catalog.byCollection(c.slug).length;
      return `
      <a class="scol" href="shop.html?c=${c.slug}">
        <img src="${c.image}" alt="" loading="lazy">
        <span>
          <b>${esc(c.name)}</b>
          <em>${n} ${n === 1 ? 'piece' : 'pieces'}</em>
        </span>
      </a>`;
    }).join('');
  }

  function render(raw, { remember = false } = {}) {
    const q = raw.trim();
    clearBtn.classList.toggle('hide', !q);

    /* No query: back to the browse state. */
    if (!q) {
      idle.classList.remove('hide');
      results.classList.add('hide');
      matchWrap.classList.add('hide');
      meta.textContent = '';
      document.title = 'Search — VedEra';
      renderIdle();
      return;
    }

    const hits = search(q);
    const cols = searchCollections(q);

    idle.classList.add('hide');
    results.classList.remove('hide');

    matchWrap.classList.toggle('hide', cols.length === 0);
    matched.innerHTML = cols.map(c =>
      `<a class="pill" href="shop.html?c=${c.slug}">${esc(c.name)}</a>`).join('');

    grid.innerHTML = hits.map(p => productCard(p)).join('');
    grid.classList.toggle('hide', hits.length === 0);
    none.classList.toggle('hide', hits.length > 0);
    noneQ.textContent = `“${q}”`;
    document.getElementById('snone-chips').innerHTML = POPULAR.slice(0, 5).map(r => chip(r)).join('');

    meta.textContent = hits.length
      ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'} for “${q}”`
      : `Nothing found for “${q}”`;
    document.title = `${q} — Search — VedEra`;

    if (remember && hits.length) pushRecent(q);
    applyStagger();
    initReveal();
    initCardTracks();
  }

  /* ---------- url ---------- */
  const setURL = (q, replace = true) => {
    const u = new URL(location.pathname, location.origin);
    if (q.trim()) u.searchParams.set('q', q.trim());
    const next = u.pathname + (u.search || '');
    if (replace) history.replaceState({ q }, '', next);
    else history.pushState({ q }, '', next);
  };

  /* ---------- events ---------- */
  let debounce = 0;
  input.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      render(input.value);
      setURL(input.value);
    }, 160);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearTimeout(debounce);
    input.blur();                      /* lets the on-screen keyboard close */
    render(input.value, { remember: true });
    setURL(input.value, false);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    render('');
    setURL('');
    input.focus();
  });

  document.getElementById('sclear-recent').addEventListener('click', clearRecent);

  /* Any suggestion chip runs that search. */
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-q]');
    if (!c) return;
    input.value = c.dataset.q;
    render(input.value, { remember: true });
    setURL(input.value, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('popstate', () => {
    const q = new URL(location.href).searchParams.get('q') || '';
    input.value = q;
    render(q);
  });

  /* ---------- go ---------- */
  const initial = new URL(location.href).searchParams.get('q') || '';
  input.value = initial;
  render(initial);
  /* Focus on desktop only — autofocus on a phone throws up the keyboard and
     hides the suggestions the idle state exists to show. */
  if (matchMedia('(hover: hover) and (min-width: 761px)').matches) input.focus();
})();
