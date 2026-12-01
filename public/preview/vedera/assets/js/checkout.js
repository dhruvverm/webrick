/* ==========================================================================
   VedEra — Checkout
   Three states: empty bag, the form, the confirmation.
   No payment is taken here — "Place order" records the order locally and
   clears the bag, so the whole flow can be exercised end to end.
   ========================================================================== */
(() => {
  const { icon, esc, Toast } = VE;
  const root = document.getElementById('checkout-root');

  let pay = 'upi';
  let placed = null;
  let finishing = false;   // set while the order is being written, so clearing
                           // the bag cannot flash the empty state at us

  const PAY = [
    { id: 'upi',  title: 'UPI',              note: 'GPay, PhonePe, Paytm — pay in one tap' },
    { id: 'card', title: 'Card',             note: 'Visa, Mastercard, RuPay' },
    { id: 'nb',   title: 'Net banking',      note: 'All major Indian banks' },
    { id: 'cod',  title: 'Cash on delivery', note: 'Pay the courier when it arrives' }
  ];

  /* ---------- Order summary panel (shared by form + confirmation) ---------- */
  const summaryPanel = s => `
    <div class="summary">
      <div class="panel">
        <h3>Your order</h3>
        <div class="flow" style="--flow:14px">
          ${s.items.map(i => `
            <div style="display:grid;grid-template-columns:56px 1fr auto;gap:13px;align-items:center">
              <div class="cartline__img" style="aspect-ratio:1">
                <img src="${Catalog.cdn(i.product.images[0], 160)}" alt="" loading="lazy">
              </div>
              <div style="min-width:0">
                <div style="font-size:.875rem;font-weight:600">${esc(i.product.title)}</div>
                <div style="font-size:.75rem;color:var(--ink-50)">Qty ${i.qty} · ${esc(i.product.colorName)}</div>
              </div>
              <b class="tnum" style="font-size:.875rem">${money(i.gross)}</b>
            </div>`).join('')}
        </div>

        <hr class="hr" style="margin:20px 0">

        <div class="flow" style="--flow:10px">
          <div class="sumrow"><span>Subtotal</span><b class="tnum">${money(s.gross)}</b></div>
          ${s.mrpSaving > 0 ? `<div class="sumrow sumrow--save"><span>Launch discount</span><span>− ${money(s.mrpSaving)}</span></div>` : ''}
          ${s.bundleOff > 0 ? `<div class="sumrow sumrow--save"><span>Multi-buy saving</span><span>− ${money(s.bundleOff)}</span></div>` : ''}
          ${s.couponValid ? `<div class="sumrow sumrow--save"><span>Code ${esc(s.coupon)}</span><span>− ${money(s.couponDiscount)}</span></div>` : ''}
          <div class="sumrow"><span>Shipping</span>
            <span>${s.shipping ? money(s.shipping) : '<b style="color:var(--success)">Free</b>'}</span></div>
          <div class="sumrow sumrow--total"><span>Total</span><b class="tnum">${money(s.total)}</b></div>
        </div>

        ${s.couponValid ? '' : `
          <div class="coupon" style="margin-top:18px">
            <input id="co-coupon" placeholder="Discount code" aria-label="Discount code">
            <button class="btn btn--ghost btn--sm" id="co-coupon-go">Apply</button>
          </div>
          <p class="coupon-hint" style="margin-top:9px">First order? Use <b>TRAIL10</b>.</p>`}
        <p id="co-coupon-msg" style="font-size:.8125rem;margin-top:9px"></p>

        <div class="assure" style="border-bottom:0;margin-top:14px">
          <div>${icon('refresh')}<span>${SETTINGS.returnDays}-day returns, pickup arranged by us</span></div>
          <div>${icon('lock')}<span>Your details are only used for this delivery</span></div>
        </div>
      </div>
    </div>`;

  /* ---------- The form ---------- */
  const formView = s => `
    <div class="section-head" style="margin-bottom:26px">
      <div class="section-head__text">
        <p class="eyebrow">Last step</p>
        <h1 class="d2" style="margin-top:12px">Checkout</h1>
      </div>
      <a class="link-u" href="cart.html">Back to bag</a>
    </div>

    <div class="cartpage">
      <form id="co-form" novalidate>
        <div class="panel">
          <h3>Contact</h3>
          <div class="flow" style="--flow:16px">
            <div class="field">
              <label for="f-email">Email</label>
              <input id="f-email" name="email" type="email" placeholder="you@example.com" required autocomplete="email">
            </div>
            <div class="field">
              <label for="f-phone">Phone</label>
              <input id="f-phone" name="phone" type="tel" inputmode="numeric" maxlength="10"
                     placeholder="10-digit mobile" required autocomplete="tel-national">
            </div>
          </div>
        </div>

        <div class="panel">
          <h3>Shipping address</h3>
          <div class="flow" style="--flow:16px">
            <div class="grid-2">
              <div class="field">
                <label for="f-first">First name</label>
                <input id="f-first" name="first" required autocomplete="given-name" placeholder="First name">
              </div>
              <div class="field">
                <label for="f-last">Last name</label>
                <input id="f-last" name="last" required autocomplete="family-name" placeholder="Last name">
              </div>
            </div>
            <div class="field">
              <label for="f-addr">Address</label>
              <input id="f-addr" name="addr" required autocomplete="street-address" placeholder="Flat, building, street">
            </div>
            <div class="field">
              <label for="f-land">Landmark <span style="opacity:.5;text-transform:none;letter-spacing:0">(optional)</span></label>
              <input id="f-land" name="landmark" placeholder="Near…">
            </div>
            <div class="grid-2">
              <div class="field">
                <label for="f-city">City</label>
                <input id="f-city" name="city" required autocomplete="address-level2" placeholder="City">
              </div>
              <div class="field">
                <label for="f-pin">Pincode</label>
                <input id="f-pin" name="pin" inputmode="numeric" maxlength="6" required
                       autocomplete="postal-code" placeholder="6 digits">
              </div>
            </div>
            <div class="field">
              <label for="f-state">State</label>
              <select id="f-state" name="state" required>
                <option value="">Choose a state</option>
                ${['Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana',
                   'Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra',
                   'Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand',
                   'West Bengal'].map(x => `<option>${x}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <div class="panel">
          <h3>Payment</h3>
          <div class="flow" style="--flow:10px">
            ${PAY.map(o => `
              <label class="payopt ${o.id === pay ? 'is-active' : ''}" data-pay="${o.id}">
                <span class="bundle__radio"></span>
                <span class="bundle__t">
                  <strong>${o.title}</strong>
                  <span>${o.note}</span>
                </span>
                ${o.id === 'cod' ? '<span class="pill" style="pointer-events:none">Popular</span>' : ''}
              </label>`).join('')}
          </div>
          <p style="font-size:.75rem;color:var(--ink-50);margin-top:14px">
            This is a demonstration checkout — no card details are collected and no payment is taken.
          </p>
        </div>

        <button class="btn btn--lg btn--block" type="submit" id="place">
          Place order — <span class="tnum">${money(s.total)}</span>
        </button>
        <p class="center" style="font-size:.75rem;color:var(--ink-50);margin-top:12px">
          By placing the order you agree to our terms and returns policy.
        </p>
      </form>

      ${summaryPanel(s)}
    </div>`;

  /* ---------- Confirmation ---------- */
  const doneView = o => `
    <div class="success-wrap">
      <div class="success-ring">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 12.5l5 5L20 6.5"/>
        </svg>
      </div>
      <p class="eyebrow no-rule">Order ${esc(o.id)}</p>
      <h1 class="d2">Packed and on its way.</h1>
      <p class="lede" style="margin-inline:auto;text-align:center">
        Thanks${o.customer.first ? `, ${esc(o.customer.first)}` : ''}. We have emailed the receipt to
        <b>${esc(o.customer.email || 'your inbox')}</b>. Dispatch happens within 24–48 hours and you will
        get a tracking link the moment it leaves the warehouse.
      </p>

      <div class="panel" style="max-width:560px;width:100%;text-align:left;margin-top:14px">
        <div class="flow" style="--flow:13px">
          ${o.items.map(i => `
            <div style="display:grid;grid-template-columns:52px 1fr auto;gap:13px;align-items:center">
              <div class="cartline__img" style="aspect-ratio:1">
                <img src="${Catalog.cdn(i.image, 150)}" alt="" loading="lazy">
              </div>
              <div><div style="font-size:.875rem;font-weight:600">${esc(i.title)}</div>
                   <div style="font-size:.75rem;color:var(--ink-50)">Qty ${i.qty}</div></div>
              <b class="tnum" style="font-size:.875rem">${money(i.lineTotal)}</b>
            </div>`).join('')}
          <hr class="hr">
          <div class="sumrow"><span>Subtotal</span><b class="tnum">${money(o.subtotal)}</b></div>
          ${o.bundleOff ? `<div class="sumrow sumrow--save"><span>Multi-buy saving</span><span>− ${money(o.bundleOff)}</span></div>` : ''}
          ${o.discount ? `<div class="sumrow sumrow--save"><span>Code ${esc(o.coupon)}</span><span>− ${money(o.discount)}</span></div>` : ''}
          <div class="sumrow"><span>Shipping</span><span>${o.shipping ? money(o.shipping) : 'Free'}</span></div>
          <div class="sumrow sumrow--total"><span>Paid</span><b class="tnum">${money(o.total)}</b></div>
          ${o.saving ? `<p style="font-size:.8125rem;color:var(--success);font-weight:600">You saved ${money(o.saving)}</p>` : ''}
        </div>
        ${o.customer.addr ? `
        <hr class="hr" style="margin:20px 0">
        <p style="font-size:.6875rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-50);margin-bottom:8px">Shipping to</p>
        <p style="font-size:.875rem;color:var(--ink-70);line-height:1.6">
          ${esc(o.customer.first || '')} ${esc(o.customer.last || '')}<br>
          ${esc(o.customer.addr)}${o.customer.landmark ? `, ${esc(o.customer.landmark)}` : ''}<br>
          ${esc(o.customer.city || '')} ${esc(o.customer.pin || '')}, ${esc(o.customer.state || '')}<br>
          ${esc(o.customer.phone || '')}
        </p>` : ''}
      </div>

      <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:10px">
        <a class="btn" href="shop.html">Keep shopping</a>
        <a class="btn btn--ghost" href="index.html">Back home</a>
      </div>
    </div>`;

  /* ---------- Empty ---------- */
  const emptyView = () => `
    <div class="panel" style="max-width:620px;margin-inline:auto">
      <div class="cart-empty">
        ${icon('bag')}
        <h2 class="d3">Nothing to check out</h2>
        <p>Your bag is empty. Pick something up first and we will meet you back here.</p>
        <a class="btn" href="shop.html">Shop the range</a>
      </div>
    </div>`;

  /* ---------- Validation ---------- */
  const rules = {
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address.',
    phone: v => /^[6-9]\d{9}$/.test(v) || 'Enter a valid 10-digit Indian mobile number.',
    first: v => v.trim().length > 0 || 'First name is required.',
    last:  v => v.trim().length > 0 || 'Last name is required.',
    addr:  v => v.trim().length > 4 || 'Enter your full address.',
    city:  v => v.trim().length > 0 || 'City is required.',
    pin:   v => /^\d{6}$/.test(v) || 'Pincode must be 6 digits.',
    state: v => v.trim().length > 0 || 'Choose your state.'
  };

  const validate = form => {
    const data = {};
    let firstBad = null;
    for (const [name, rule] of Object.entries(rules)) {
      const el = form.elements[name];
      const value = (el.value || '').trim();
      const res = rule(value);
      const wrap = el.closest('.field');
      wrap.querySelector('.field-err')?.remove();
      if (res !== true) {
        el.style.borderColor = 'var(--sale)';
        const msg = document.createElement('span');
        msg.className = 'field-err';
        msg.style.cssText = 'font-size:.75rem;color:var(--sale)';
        msg.textContent = res;
        wrap.appendChild(msg);
        if (!firstBad) firstBad = el;
      } else {
        el.style.borderColor = '';
        data[name] = value;
      }
    }
    if (firstBad) {
      firstBad.focus();
      firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return null;
    }
    data.landmark = (form.elements.landmark.value || '').trim();
    data.payment = PAY.find(o => o.id === pay).title;
    return data;
  };

  /* ---------- Render ---------- */
  const render = s => {
    if (placed) { root.innerHTML = doneView(placed); return; }
    if (finishing) return;
    if (!s.count) { root.innerHTML = emptyView(); return; }

    root.innerHTML = formView(s);

    /* Payment selection */
    root.querySelectorAll('[data-pay]').forEach(el => {
      el.addEventListener('click', () => {
        pay = el.dataset.pay;
        root.querySelectorAll('[data-pay]').forEach(x => x.classList.toggle('is-active', x === el));
      });
    });

    /* Coupon */
    document.getElementById('co-coupon-go')?.addEventListener('click', () => {
      const input = document.getElementById('co-coupon');
      const msg = document.getElementById('co-coupon-msg');
      const res = Store.applyCoupon(input.value);
      if (res.ok) Toast(`Code applied — ${res.label}`);
      else { msg.textContent = res.reason; msg.style.color = 'var(--sale)'; }
    });

    /* Submit */
    const form = document.getElementById('co-form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = validate(form);
      if (!data) { Toast('Check the highlighted fields', 'err'); return; }

      const btn = document.getElementById('place');
      btn.disabled = true;
      btn.textContent = 'Placing your order…';

      /* Give the button a beat so the state change is visible */
      finishing = true;
      setTimeout(() => {
        placed = Store.placeOrder(data);   // clears the bag, which re-renders us
        finishing = false;
        if (placed) {
          root.innerHTML = doneView(placed);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          Toast(`Order ${placed.id} confirmed`);
        }
      }, 650);
    });
  };

  Store.subscribe(render);
})();
