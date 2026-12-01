/* ==========================================================================
   VedEra — Cart page
   Full-page view of the same cart the drawer shows; both read Store.
   ========================================================================== */
(() => {
  const { icon, esc, Toast } = VE;
  const root = document.getElementById('cart-root');

  const lines = s => s.items.map(i => `
    <div class="cartline">
      <a class="cartline__img" href="product.html?p=${i.handle}" aria-label="${esc(i.product.title)}">
        <img src="${Catalog.cdn(i.product.images[0], 300)}" alt="" loading="lazy">
      </a>
      <div class="cartline__mid">
        <strong><a href="product.html?p=${i.handle}">${esc(i.product.title)}</a></strong>
        <span class="meta">${esc(i.product.subtitle)} · ${esc(i.product.colorName)}</span>
        <span class="meta">${money(i.unit)} each${i.unitMrp > i.unit ? ` · <s>${money(i.unitMrp)}</s>` : ''}</span>
        ${i.tier ? `<span class="meta" style="color:var(--success);font-weight:600">${esc(i.tier.label)} applied</span>` : ''}
        ${i.product.stock && i.qty >= i.product.stock
          ? `<span class="meta" style="color:var(--sale)">Only ${i.product.stock} in stock</span>` : ''}
        <div class="qty" style="margin-top:6px">
          <button data-dec="${i.handle}" aria-label="Decrease quantity">−</button>
          <span class="tnum">${i.qty}</span>
          <button data-inc="${i.handle}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cartline__end">
        <b class="tnum" style="font-size:1.05rem">${money(i.gross)}</b>
        <button class="cline__rm" data-rm="${i.handle}">Remove</button>
      </div>
    </div>`).join('');

  const summary = s => `
    <div class="summary">
      <div class="panel">
        <h3>Order summary</h3>

        <div class="flow" style="--flow:11px">
          <div class="sumrow"><span>Subtotal (${s.count} item${s.count === 1 ? '' : 's'})</span><b class="tnum">${money(s.gross)}</b></div>
          ${s.mrpSaving > 0 ? `<div class="sumrow sumrow--save"><span>Launch discount</span><span>− ${money(s.mrpSaving)}</span></div>` : ''}
          ${s.bundleOff > 0 ? `<div class="sumrow sumrow--save"><span>Multi-buy saving</span><span>− ${money(s.bundleOff)}</span></div>` : ''}
          ${s.couponValid ? `<div class="sumrow sumrow--save"><span>Code ${esc(s.coupon)}</span><span>− ${money(s.couponDiscount)}</span></div>` : ''}
          <div class="sumrow">
            <span>Shipping</span>
            <span>${s.shipping ? money(s.shipping) : '<b style="color:var(--success)">Free</b>'}</span>
          </div>
          <div class="sumrow sumrow--total"><span>Total</span><b class="tnum">${money(s.total)}</b></div>
          ${s.totalSaving > 0 ? `<p class="center" style="font-size:.8125rem;color:var(--success);font-weight:600">
            You are saving ${money(s.totalSaving)} on this order</p>` : ''}
        </div>

        <div style="margin-top:20px">
          ${s.qualifiesFreeShip
            ? `<p style="font-size:.8125rem;color:var(--success);display:flex;gap:8px;align-items:center">
                 ${icon('truck')} Free shipping unlocked.</p>`
            : `<p style="font-size:.8125rem;color:var(--ink-70);margin-bottom:9px">
                 Add <b>${money(s.toFree)}</b> more for free shipping.</p>
               <div class="ship-track"><div class="ship-fill" style="width:${s.progress}%"></div></div>`}
        </div>

        <div style="margin-top:22px">
          ${s.couponValid
            ? `<div class="coupon-tag">
                 ${icon('check')} ${esc(s.coupon)} — ${esc(s.couponDef.label)}
                 <button id="coupon-clear" aria-label="Remove code">${icon('close')}</button>
               </div>`
            : `<div class="coupon">
                 <input id="coupon-input" placeholder="Discount code" aria-label="Discount code" value="${esc(s.coupon || '')}">
                 <button class="btn btn--ghost btn--sm" id="coupon-go">Apply</button>
               </div>
               <p class="coupon-hint" style="margin-top:9px">First order? Use <b>TRAIL10</b> for 10% off.</p>`}
          <p id="coupon-msg" style="font-size:.8125rem;margin-top:9px"></p>
        </div>

        <a class="btn btn--lg btn--block" href="checkout.html" style="margin-top:22px">Proceed to checkout</a>
        <p class="center" style="font-size:.75rem;color:var(--ink-50);margin-top:12px">
          ${SETTINGS.returnDays}-day returns · COD available · Secure checkout
        </p>
      </div>

      <div class="panel">
        <div class="assure" style="border:0;padding:0">
          <div>${icon('truck')}<span><b>Dispatch in 24–48 hours</b> from our Delhi warehouse.</span></div>
          <div>${icon('refresh')}<span><b>${SETTINGS.returnDays}-day returns.</b> We arrange the pickup.</span></div>
          <div>${icon('lock')}<span><b>Pay how you like.</b> UPI, cards, net banking or cash on delivery.</span></div>
        </div>
      </div>
    </div>`;

  const empty = () => `
    <div class="panel">
      <div class="cart-empty">
        ${icon('bag')}
        <h2 class="d3">Your bag is empty</h2>
        <p>Nothing packed yet. The 35L Ajanta is where most people start — it is the one
           nearly every five-star review is about.</p>
        <div style="display:flex;gap:11px;flex-wrap:wrap;justify-content:center;margin-top:6px">
          <a class="btn" href="shop.html?c=backpacks">Shop backpacks</a>
          <a class="btn btn--ghost" href="shop.html">See everything</a>
        </div>
      </div>
    </div>`;

  const render = s => {
    root.innerHTML = s.count === 0
      ? empty()
      : `<div class="cartpage">
           <div><div class="panel">${lines(s)}</div></div>
           ${summary(s)}
         </div>`;

    /* Coupon controls are re-created on every render, so bind each time */
    document.getElementById('coupon-go')?.addEventListener('click', applyCoupon);
    document.getElementById('coupon-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); applyCoupon(); }
    });
    document.getElementById('coupon-clear')?.addEventListener('click', () => {
      Store.clearCoupon();
      Toast('Discount code removed');
    });

    /* Cross-sell: things not already in the bag */
    const inBag = new Set(s.items.map(i => i.handle));
    const picks = Catalog.live().filter(p => !inBag.has(p.handle)).sort((a, b) => a.price - b.price).slice(0, 3);
    const sec = document.getElementById('xsell-sec');
    sec.classList.toggle('hide', s.count === 0 || picks.length === 0);
    document.getElementById('cart-xsell').innerHTML = picks.map(x => `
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
  };

  function applyCoupon() {
    const input = document.getElementById('coupon-input');
    const msg   = document.getElementById('coupon-msg');
    const res   = Store.applyCoupon(input.value);
    if (res.ok) {
      Toast(`Code applied — ${res.label}`);
    } else {
      msg.textContent = res.reason;
      msg.style.color = 'var(--sale)';
      input.focus();
    }
  }

  Store.subscribe(render);
})();
