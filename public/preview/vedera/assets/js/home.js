/* ==========================================================================
   VedEra — Home page
   ========================================================================== */
(() => {
  const { productCard, stars, icon, esc, Toast, initReveal, applyStagger, initRails, initCounters, initCardTracks } = VE;

  /* ---- Category tiles ---- */
  const tiles = document.getElementById('tiles');
  if (tiles) {
    tiles.innerHTML = Catalog.collections().slice(0, 4).map(c => {
      const n = Catalog.byCollection(c.slug).length;
      return `
      <a class="tile" href="shop.html?c=${c.slug}" data-reveal="scale">
        <img src="${c.image}" alt="${esc(c.name)}" loading="lazy">
        <span class="tile__veil"></span>
        <span class="tile__count">${n} ${n === 1 ? 'piece' : 'pieces'}</span>
        <span class="tile__body">
          <h3>${esc(c.name)}</h3>
          <p>${esc(c.tagline)}</p>
          <span class="tile__go">Shop now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h15M13 6l6 6-6 6"/></svg>
          </span>
        </span>
      </a>`;
    }).join('');
  }

  /* ---- Most carried: the same tiles as the collection page ---- */
  const grid = document.getElementById('featured-grid');
  if (grid) {
    const order = ['ajanta-black-bagpack', 'military-green-bagpack', 'falling-sling',
                   'laptop-sleeve-black', 'multi-canvas', 'tumblers'];
    grid.innerHTML = order.map(Catalog.get).filter(Boolean).map(p => productCard(p)).join('');
  }

  /* ---- Review wall ---- */
  const all = Catalog.allReviews();
  const bar = document.getElementById('review-bar');
  if (bar) {
    const avg      = all.reduce((a, r) => a + r.rating, 0) / all.length;
    const fives    = all.filter(r => r.rating === 5).length;
    const verified = all.filter(r => r.verified).length;
    bar.innerHTML = `
      <div class="rwall__cell">
        <b>${avg.toFixed(1)}</b>
        ${stars(avg)}
        <span>Average rating</span>
      </div>
      <div class="rwall__cell"><b>${all.length}</b><span>Reviews so far</span></div>
      <div class="rwall__cell"><b>${Math.round((fives / all.length) * 100)}%</b><span>Rated five stars</span></div>
      <div class="rwall__cell"><b>${Math.round((verified / all.length) * 100)}%</b><span>Verified purchases</span></div>`;
  }

  const rowA = document.getElementById('rrow-a');
  const rowB = document.getElementById('rrow-b');
  if (rowA) {
    const card = r => {
      const p = Catalog.get(r.handle);
      return `
      <article class="rquote">
        ${stars(r.rating)}
        <h4>${esc(r.title)}</h4>
        <p>${esc(r.body)}</p>
        <div class="rquote__by">
          <span class="rquote__av">${esc(r.name.charAt(0).toUpperCase())}</span>
          <span><b>${esc(r.name)}</b>${p ? ` · ${esc(p.title)}` : ''}</span>
          ${r.verified ? `<span class="verified" style="margin-left:auto">${icon('check')} Verified</span>` : ''}
        </div>
      </article>`;
    };
    /* Longest first so each row leads with a review that says something, then
       dealt alternately — splitting down the middle left one row all
       one-liners and the rows visibly different heights. */
    const ranked = [...all].sort((a, b) => b.body.length - a.body.length);
    const setA = ranked.filter((_, i) => i % 2 === 0);
    const setB = ranked.filter((_, i) => i % 2 === 1);
    /* Each row holds its set twice — the loop relies on the copies matching. */
    const fill = (el, set) => {
      const once = set.map(card).join('');
      el.innerHTML = once + once;
      [...el.children].slice(set.length).forEach(c => c.setAttribute('aria-hidden', 'true'));
    };
    fill(rowA, setA);
    if (rowB) fill(rowB, setB);
  }

  /* ---- Feed strip: real posts from @vedera.in, each linking to its post ---- */
  const ugc = document.getElementById('ugc');
  if (ugc) {
    const keys = ['heroRiver', 'slingRiver', 'prayerFlags', 'bottleSky', 'greenChair', 'bottleDeck'];
    ugc.innerHTML = keys.map(k => {
      const s = Catalog.shots[k];
      return `
      <a href="${Catalog.shotPost(k)}" target="_blank" rel="noopener"
         aria-label="${esc(s.caption)} — open on Instagram">
        <img src="${Catalog.shot(k, true)}" alt="${esc(s.alt)}" loading="lazy">
        <span class="ugc__cap">${esc(s.caption)}</span>
      </a>`;
    }).join('');
  }

  /* ---- Trail step progress: fills the line and lights each dot ---- */
  const stepsHost = document.getElementById('trail-steps');
  if (stepsHost) {
    const fill  = stepsHost.querySelector('.steps__line i');
    const steps = [...stepsHost.querySelectorAll('.step')];
    let ticking = false;

    const update = () => {
      const box = stepsHost.getBoundingClientRect();
      const anchor = window.innerHeight * 0.62;
      const pct = Math.max(0, Math.min(1, (anchor - box.top) / box.height));
      if (fill) fill.style.height = `${pct * 100}%`;
      steps.forEach(s => {
        const d = s.querySelector('.step__dot').getBoundingClientRect();
        s.classList.toggle('is-on', d.top + d.height / 2 <= anchor);
      });
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---- Newsletter ---- */
  const form = document.getElementById('news-form');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type=email]');
    const value = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      Toast('Enter a valid email address', 'err');
      input.focus();
      return;
    }
    form.innerHTML = `<p style="font-size:1rem;color:#fff;text-align:center;width:100%">
      Done — use code <b style="color:var(--brass-lt)">TRAIL10</b> at checkout for 10% off.</p>`;
    Toast('Welcome aboard. Code TRAIL10 is yours.');
  });

  /* Re-scan for anything injected after boot */
  applyStagger();
  initReveal();
  initRails();
  initCounters();
  initCardTracks();
})();
