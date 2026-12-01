/* ==========================================================================
   VedEra — Store
   Cart engine: persistence, line maths, coupons, shipping, wishlist.
   Everything is derived; nothing is cached in two places.
   ========================================================================== */

const Store = (() => {
  const KEY       = 'vedera.cart.v1';
  const WISH_KEY  = 'vedera.wish.v1';
  const SEEN_KEY  = 'vedera.seen.v1';
  const COUPON_KEY= 'vedera.coupon.v1';
  const ORDER_KEY = 'vedera.lastorder.v1';

  /* ---- persistence (never throws, even in private mode) ---- */
  const read = (k, fallback) => {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  };
  const write = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ }
  };

  let lines  = read(KEY, []);              // [{handle, qty}]
  let wish   = read(WISH_KEY, []);         // [handle]
  let seen   = read(SEEN_KEY, []);         // [handle] most-recent-first
  let coupon = read(COUPON_KEY, null);     // code string

  const listeners = new Set();
  const emit = () => {
    const snap = summary();
    listeners.forEach(fn => { try { fn(snap); } catch (e) { console.error(e); } });
  };
  const persist = () => { write(KEY, lines); emit(); };

  /* ---- maths ---- */
  const money = n => `${SETTINGS.currency}${Math.round(n).toLocaleString('en-IN')}`;

  /** The multi-buy tier a given quantity of one product earns. */
  const tierFor = qty =>
    (SETTINGS.bundleTiers || []).find(t => qty >= t.min) || null;

  /** Hydrate stored lines against the catalog; drops anything that vanished. */
  const detailed = () => lines.flatMap(l => {
    const p = Catalog.get(l.handle);
    if (!p) return [];
    const qty = Math.max(1, Math.min(99, l.qty | 0));
    const gross = p.price * qty;
    const tier = tierFor(qty);
    const bundleOff = tier ? Math.round(gross * tier.off / 100) : 0;
    return [{
      handle: p.handle,
      product: p,
      qty,
      unit: p.price,
      unitMrp: p.mrp || p.price,
      gross,
      tier,
      bundleOff,
      lineTotal: gross - bundleOff,
      lineMrp: (p.mrp || p.price) * qty
    }];
  });

  const couponDef = () => (coupon && SETTINGS.coupons[coupon]) || null;

  const summary = () => {
    const items      = detailed();
    const count      = items.reduce((n, i) => n + i.qty, 0);
    const gross      = items.reduce((n, i) => n + i.gross, 0);
    const bundleOff  = items.reduce((n, i) => n + i.bundleOff, 0);
    const subtotal   = gross - bundleOff;            // what we actually charge
    const mrpTotal   = items.reduce((n, i) => n + i.lineMrp, 0);
    const mrpSaving  = mrpTotal - gross;             // launch discount off MRP

    const def = couponDef();
    let couponDiscount = 0;
    let couponFreeShip = false;
    let couponValid    = false;

    if (def && subtotal >= def.min) {
      couponValid = true;
      if (def.type === 'percent')  couponDiscount = Math.round(subtotal * def.value / 100);
      if (def.type === 'flat')     couponDiscount = Math.min(def.value, subtotal);
      if (def.type === 'shipping') couponFreeShip = true;
    }

    const afterCoupon = Math.max(0, subtotal - couponDiscount);
    const qualifiesFreeShip = couponFreeShip || afterCoupon >= SETTINGS.freeShippingThreshold;
    const shipping = count === 0 ? 0 : (qualifiesFreeShip ? 0 : SETTINGS.shippingFlat);
    const total    = afterCoupon + shipping;
    const toFree   = Math.max(0, SETTINGS.freeShippingThreshold - afterCoupon);

    return {
      items, count, gross, bundleOff, subtotal, mrpTotal, mrpSaving,
      coupon, couponDef: def, couponValid, couponDiscount, couponFreeShip,
      shipping, total, toFree, qualifiesFreeShip,
      totalSaving: mrpSaving + bundleOff + couponDiscount,
      progress: Math.min(100, SETTINGS.freeShippingThreshold === 0
        ? 100
        : (afterCoupon / SETTINGS.freeShippingThreshold) * 100)
    };
  };

  /* ---- mutations ---- */
  const add = (handle, qty = 1) => {
    const p = Catalog.get(handle);
    if (!p || !p.available) return false;
    const line = lines.find(l => l.handle === handle);
    if (line) line.qty = Math.min(99, line.qty + qty);
    else lines.push({ handle, qty: Math.min(99, Math.max(1, qty)) });
    persist();
    return true;
  };

  const setQty = (handle, qty) => {
    const n = qty | 0;
    if (n <= 0) return remove(handle);
    const line = lines.find(l => l.handle === handle);
    if (!line) return;
    line.qty = Math.min(99, n);
    persist();
  };

  const bump   = (handle, delta) => {
    const line = lines.find(l => l.handle === handle);
    if (line) setQty(handle, line.qty + delta);
  };
  const remove = handle => { lines = lines.filter(l => l.handle !== handle); persist(); };
  const clear  = () => { lines = []; coupon = null; write(COUPON_KEY, null); persist(); };
  const has    = handle => lines.some(l => l.handle === handle);
  const qtyOf  = handle => (lines.find(l => l.handle === handle)?.qty) || 0;

  /* ---- coupons ---- */
  const applyCoupon = code => {
    const c = String(code || '').trim().toUpperCase();
    const def = SETTINGS.coupons[c];
    if (!def) return { ok: false, reason: 'That code is not valid.' };
    const { subtotal } = summary();
    if (subtotal < def.min) {
      return { ok: false, reason: `Add ${money(def.min - subtotal)} more to use ${c}.` };
    }
    coupon = c;
    write(COUPON_KEY, coupon);
    emit();
    return { ok: true, label: def.label };
  };
  const clearCoupon = () => { coupon = null; write(COUPON_KEY, null); emit(); };

  /* ---- wishlist ---- */
  const inWish     = h => wish.includes(h);
  const toggleWish = h => {
    wish = inWish(h) ? wish.filter(x => x !== h) : [...wish, h];
    write(WISH_KEY, wish);
    emit();
    return inWish(h);
  };
  const wishlist = () => wish.map(Catalog.get).filter(Boolean);

  /* ---- recently viewed ---- */
  const markSeen = h => {
    seen = [h, ...seen.filter(x => x !== h)].slice(0, 12);
    write(SEEN_KEY, seen);
  };
  const recentlySeen = (exclude) =>
    seen.filter(h => h !== exclude).map(Catalog.get).filter(Boolean);

  /* ---- orders ---- */
  const placeOrder = details => {
    const s = summary();
    if (!s.count) return null;
    const order = {
      id: 'VE' + Date.now().toString(36).toUpperCase().slice(-7),
      placedAt: new Date().toISOString(),
      items: s.items.map(i => ({
        handle: i.handle, title: i.product.title, qty: i.qty,
        unit: i.unit, lineTotal: i.gross, image: i.product.images[0]
      })),
      subtotal: s.gross, bundleOff: s.bundleOff,
      shipping: s.shipping, discount: s.couponDiscount,
      coupon: s.couponValid ? s.coupon : null,
      total: s.total, saving: s.totalSaving,
      customer: details || {}
    };
    write(ORDER_KEY, order);
    clear();
    return order;
  };
  const lastOrder = () => read(ORDER_KEY, null);

  /* ---- subscription ---- */
  const subscribe = fn => {
    listeners.add(fn);
    fn(summary());
    return () => listeners.delete(fn);
  };

  /* Keep tabs in sync */
  window.addEventListener('storage', e => {
    if (e.key === KEY)      { lines  = read(KEY, []);       emit(); }
    if (e.key === COUPON_KEY){ coupon = read(COUPON_KEY, null); emit(); }
    if (e.key === WISH_KEY) { wish   = read(WISH_KEY, []);  emit(); }
  });

  return {
    add, setQty, bump, remove, clear, has, qtyOf,
    summary, detailed, money,
    applyCoupon, clearCoupon,
    inWish, toggleWish, wishlist,
    markSeen, recentlySeen,
    placeOrder, lastOrder,
    subscribe
  };
})();

window.Store = Store;
window.money = Store.money;
