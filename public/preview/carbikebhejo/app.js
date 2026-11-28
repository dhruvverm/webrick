// CarBikeBhejo site · small interactions, no framework
(function () {
  const PHONE = '919625978100'
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]

  // mobile drawer
  const drawer = $('#drawer')
  const openMenu = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('menu-open'); setTimeout(() => $('#drawerClose')?.focus(), 350) }
  const closeMenu = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('menu-open'); $('#burger')?.focus() }
  $('#burger')?.addEventListener('click', openMenu)
  $('#drawerClose')?.addEventListener('click', closeMenu)
  drawer?.addEventListener('click', (e) => { if (e.target === drawer) closeMenu() })
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer?.classList.contains('open')) closeMenu() })
  $$('.dr-nav a').forEach((l) => l.addEventListener('click', () => setTimeout(closeMenu, 120)))
  // swipe right to close
  let sx = null
  drawer?.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX }, { passive: true })
  drawer?.addEventListener('touchend', (e) => { if (sx !== null && e.changedTouches[0].clientX - sx > 70) closeMenu(); sx = null })

  // quote forms → WhatsApp with a prefilled message (works today, no backend needed)
  $$('form[data-quote]').forEach((form) => {
    const fields = $$('.field', form)
    const validate = (field) => {
      const input = $('input, select', field); const err = $('.err', field); if (!input || !err) return true
      let msg = ''
      if (input.required && !input.value.trim()) msg = 'Please fill this in.'
      else if (input.name === 'phone' && !/^[6-9]\d{9}$/.test(input.value.replace(/\D/g, '').slice(-10))) msg = 'Enter a 10-digit Indian mobile number.'
      field.classList.toggle('bad', !!msg); err.textContent = msg; return !msg
    }
    fields.forEach((f) => { const i = $('input', f); i?.addEventListener('blur', () => validate(f)); i?.addEventListener('input', () => { if (f.classList.contains('bad')) validate(f) }) })
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const bad = fields.filter((f) => !validate(f))
      if (bad.length) { $('input', bad[0]).focus(); return }
      const f = Object.fromEntries(new FormData(form).entries())
      const lines = [
        `Hi CarBikeBhejo, I want a quote.`,
        `Vehicle: ${f.vehicle || ''}${f.model ? ' (' + f.model + ')' : ''}`,
        `From: ${f.from || ''}`,
        `To: ${f.to || ''}`,
        f.carrier ? `Carrier: ${f.carrier}` : null,
        f.date ? `Pickup date: ${f.date}` : null,
        `Name: ${f.name || ''}`,
        f.phone ? `Phone: ${f.phone}` : null,
      ].filter(Boolean)
      const btn = $('button[type=submit]', form)
      btn.disabled = true; $('.lbl-txt', btn).hidden = true; $('.lbl-busy', btn).hidden = false
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
      setTimeout(() => { btn.disabled = false; $('.lbl-txt', btn).hidden = false; $('.lbl-busy', btn).hidden = true; $('.ok', form).hidden = false }, 900)
      toast('Opening WhatsApp with your details…')
    })
  })

  // scroll reveal + count-up (respect reduced motion)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }), { rootMargin: '0px 0px -8% 0px' })
    $$('.reveal').forEach((el) => io.observe(el))
    const co = new IntersectionObserver((es) => es.forEach((en) => { if (!en.isIntersecting) return; co.unobserve(en.target); const el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(); const tick = (t) => { const p = Math.min(1, (t - t0) / 1100), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('en-IN') + suf; if (p < 1) requestAnimationFrame(tick) }; requestAnimationFrame(tick) }), { threshold: .4 })
    $$('[data-count]').forEach((el) => co.observe(el))
  } else { $$('.reveal').forEach((el) => el.classList.add('in')) }

  // compact header on scroll
  const header = $('.header')
  let last = 0
  addEventListener('scroll', () => { const y = scrollY; if ((y > 40) !== (last > 40)) header?.classList.toggle('compact', y > 40); last = y }, { passive: true })

  // YouTube Shorts: load the player only when tapped (keeps the page fast)
  $$('.short').forEach((card) => {
    card.querySelector('.short-play')?.addEventListener('click', () => {
      const id = card.dataset.yt
      const f = document.createElement('iframe')
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`
      f.allow = 'autoplay; encrypted-media; picture-in-picture'
      f.allowFullscreen = true
      f.title = card.querySelector('.short-t')?.textContent || 'Customer video'
      card.innerHTML = ''
      card.appendChild(f)
    })
  })

  // reviews: expand long text on phones
  $$('.review .rm').forEach((b) => b.addEventListener('click', () => b.closest('.review').classList.add('open')))

  // charges tabs
  $$('[data-tabs]').forEach((tabs) => {
    const btns = $$('button', tabs)
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.classList.toggle('on', x === b))
      $$('[data-tab]').forEach((p) => { p.hidden = p.dataset.tab !== b.dataset.for })
    }))
  })

  // tracking (demo until the live tracking API is connected)
  const tf = $('#trackForm')
  tf?.addEventListener('submit', (e) => {
    e.preventDefault()
    const n = $('#consign').value.trim()
    const box = $('#trackStatus')
    if (!n) return
    box.style.display = 'block'
    box.innerHTML = `<b>Consignment ${n}</b><p style="margin-top:6px">Live tracking is connected at launch. For a status update right now, message us on WhatsApp with your consignment number and we reply within 15 minutes in working hours.</p><a class="btn btn-wa btn-sm" style="margin-top:12px" target="_blank" href="https://wa.me/${PHONE}?text=${encodeURIComponent('Hi, please share the status of consignment ' + n)}">Ask on WhatsApp</a>`
  })

  // nav highlight: match the current file name exactly
  const cur = (location.pathname.split('/').pop() || 'index.html')
  $$('.nav a, .dr-nav a').forEach((a) => { const f = (a.getAttribute('href') || '').split('/').pop(); if (f === cur) a.classList.add('on') })

  function toast(msg) { const t = $('#toast'); if (!t) return; t.textContent = msg; t.style.display = 'block'; setTimeout(() => (t.style.display = 'none'), 2600) }
})()
