(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Year
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // No orphans: bind the last two words of multi-word text blocks
  document.querySelectorAll('h1, h2, h3, h4, p, li, figcaption, blockquote, dd, label, .btn').forEach(el => {
    if ((el.textContent.trim().match(/\s+/g) || []).length < 3) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null;
    while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) last = walker.currentNode;
    if (!last) return;
    last.nodeValue = last.nodeValue.replace(/\s+(\S+\s*)$/, ' $1');
  });

  // Nav state
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('mobile-menu');
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    nav.classList.remove('is-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) { closeMenu(); return; }
    toggle.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    nav.classList.add('is-open');
    menu.querySelector('a').focus();
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); }
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  // Services: expanding photo panels
  const panels = [...document.querySelectorAll('.panel')];
  const openPanel = panel => {
    panels.forEach(p => {
      const on = p === panel;
      p.classList.toggle('is-active', on);
      p.querySelector('.panel__btn').setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  };
  const desktop = window.matchMedia('(min-width: 861px)');
  panels.forEach(p => {
    const btn = p.querySelector('.panel__btn');
    btn.addEventListener('click', () => openPanel(p));
    btn.addEventListener('focus', () => openPanel(p));
    p.addEventListener('mouseenter', () => { if (desktop.matches && window.matchMedia('(hover: hover)').matches) openPanel(p); });
  });

  // Work filmstrip: infinite loop, drag, slow auto-advance
  const film = document.querySelector('.film');
  if (film) {
    const originals = [...film.children];
    // Two clone sets (before and after) so the strip can wrap in both directions
    const cloneSet = () => originals.map(li => {
      const c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('img').forEach(i => { i.alt = ''; i.loading = 'eager'; });
      return c;
    });
    cloneSet().reverse().forEach(c => film.prepend(c));
    cloneSet().forEach(c => film.append(c));
    let setWidth = 0;
    const measure = () => {
      const first = film.children[originals.length];
      const firstAfter = film.children[originals.length * 2];
      setWidth = firstAfter.offsetLeft - first.offsetLeft;
    };
    const wrap = () => {
      if (!setWidth) return;
      if (film.scrollLeft < setWidth * 0.5) film.scrollLeft += setWidth;
      else if (film.scrollLeft > setWidth * 1.5) film.scrollLeft -= setWidth;
    };
    const init = () => { measure(); film.scrollLeft = setWidth; };
    if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
    window.addEventListener('resize', () => { const ratio = setWidth ? film.scrollLeft / setWidth : 1; measure(); film.scrollLeft = setWidth * ratio; });
    film.addEventListener('scroll', wrap, { passive: true });

    // Drag with mouse or pen (touch keeps native swipe)
    let dragging = false, startX = 0, startLeft = 0, moved = 0, velocity = 0, lastX = 0, lastT = 0, glide;
    film.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'touch' || ev.button !== 0) return;
      dragging = true; moved = 0; startX = lastX = ev.clientX; startLeft = film.scrollLeft; lastT = performance.now();
      cancelAnimationFrame(glide);
      film.classList.add('is-dragging');
      film.setPointerCapture(ev.pointerId);
    });
    film.addEventListener('pointermove', ev => {
      if (!dragging) return;
      const dx = ev.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      film.scrollLeft = startLeft - dx;
      const before = film.scrollLeft;
      wrap();
      startLeft += film.scrollLeft - before;
      const now = performance.now();
      velocity = (ev.clientX - lastX) / Math.max(1, now - lastT);
      lastX = ev.clientX; lastT = now;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      film.classList.remove('is-dragging');
      if (reduce) return;
      let v = -velocity * 16;
      const step = () => {
        if (Math.abs(v) < 0.4) return;
        film.scrollLeft += v; v *= 0.94; wrap();
        glide = requestAnimationFrame(step);
      };
      glide = requestAnimationFrame(step);
    };
    film.addEventListener('pointerup', endDrag);
    film.addEventListener('pointercancel', endDrag);
    film.addEventListener('click', ev => { if (moved > 6) { ev.preventDefault(); ev.stopPropagation(); } }, true);
    film.addEventListener('dragstart', ev => ev.preventDefault());

    // Slow auto-advance, paused while the visitor is interacting
    let paused = false, autoFrame;
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    film.addEventListener('mouseenter', pause);
    film.addEventListener('mouseleave', resume);
    film.addEventListener('focusin', pause);
    film.addEventListener('focusout', resume);
    film.addEventListener('touchstart', pause, { passive: true });
    film.addEventListener('touchend', () => setTimeout(resume, 2500), { passive: true });
    let visible = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(en => { visible = en[0].isIntersecting; }).observe(film);
    }
    let lastTick = 0, carry = 0;
    const tick = t => {
      const dt = lastTick ? Math.min(64, t - lastTick) : 0;
      lastTick = t;
      if (!paused && !dragging && visible && setWidth) {
        carry += dt * 0.028; // about 28px per second
        const whole = Math.floor(carry);
        if (whole) { film.scrollLeft += whole; carry -= whole; wrap(); }
      }
      autoFrame = requestAnimationFrame(tick);
    };
    if (!reduce) autoFrame = requestAnimationFrame(tick);

    // Arrow buttons
    document.querySelectorAll('.film__btn').forEach(b => {
      b.addEventListener('click', () => {
        const item = film.querySelector('.film__item');
        const stepW = item ? item.getBoundingClientRect().width + 24 : 400;
        film.scrollBy({ left: stepW * Number(b.dataset.dir), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  // Process: scroll progress drives the pinned scene and step copy
  const proc = document.getElementById('process');
  if (proc) {
    const psteps = [...proc.querySelectorAll('.pstep')];
    const bar = proc.querySelector('.process__bar');
    const ticks = [...proc.querySelectorAll('.process__ticks li')];
    let current = 1;
    const update = () => {
      const r = proc.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / total));
      const n = Math.min(psteps.length, Math.floor(p * psteps.length) + 1);
      window.__vellaroProcess = { p, step: n };
      bar.style.transform = `scaleX(${p})`;
      if (n !== current) {
        current = n;
        proc.dataset.step = String(n);
        psteps.forEach(s => s.classList.toggle('is-active', Number(s.dataset.step) === n));
        ticks.forEach((t, i) => { t.classList.toggle('is-done', i < n - 1); t.classList.toggle('is-active', i === n - 1); });
      }
    };
    let ticking = false;
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Areas: tap a town to zoom the map
  const mapFrame = document.getElementById('areas-iframe');
  const areaBtns = [...document.querySelectorAll('.area-btn')];
  const areaReset = document.querySelector('.area-reset');
  const mapStatus = document.getElementById('map-status');
  if (mapFrame && areaBtns.length) {
    const regionSrc = mapFrame.getAttribute('src');
    const showCity = btn => {
      const city = btn.dataset.city;
      mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(city + ', Massachusetts')}&z=12&hl=en&output=embed`;
      areaBtns.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      areaReset.hidden = false;
      const sel = document.getElementById('areas-select');
      if (sel && sel.value !== city) sel.value = city;
      const sv = document.querySelector('.areas-select__value'); if (sv) sv.textContent = city;
      mapStatus.textContent = `Map now shows ${city}, Massachusetts.`;
    };
    areaBtns.forEach(b => b.addEventListener('click', () => showCity(b)));
    // Phones: one native select instead of a strip of buttons
    const areaSelect = document.getElementById('areas-select');
    if (areaSelect) {
      const selValue = document.querySelector('.areas-select__value');
      const paintSelect = () => { selValue.textContent = areaSelect.value || 'Choose from 18 towns'; };
      areaSelect.addEventListener('input', paintSelect);
      areaSelect.addEventListener('change', paintSelect);
      areaSelect.addEventListener('change', () => {
        const btn = areaBtns.find(b => b.dataset.city === areaSelect.value);
        if (btn) showCity(btn); else areaReset.click();
      });
    }
    areaReset.addEventListener('click', () => {
      mapFrame.src = regionSrc;
      areaBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
      areaReset.hidden = true;
      mapStatus.textContent = 'Map now shows the whole service region.';
      const sel = document.getElementById('areas-select');
      if (sel) sel.value = '';
      const sv = document.querySelector('.areas-select__value'); if (sv) sv.textContent = 'Choose from 18 towns';
    });
  }

  // Quote form
  const form = document.getElementById('quote-form');
  if (form) { const ts = document.createElement('input'); ts.type = 'hidden'; ts.name = 'ts'; ts.value = String(Date.now()); form.appendChild(ts); }
  const status = form.querySelector('.form__status');
  const submit = form.querySelector('button[type="submit"]');
  const label = submit.querySelector('.btn__label');
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    phone: v => v.replace(/\D/g, '').length >= 10 || 'Please enter a 10-digit phone number so we can text your quote.',
    email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'This email looks incomplete. Check it or leave it blank.',
    town: v => v.trim().length >= 2 || 'Please enter your town or ZIP so we can confirm the area.',
    service: v => !!v || 'Choose the service closest to your project.'
  };
  const check = field => {
    const rule = rules[field.name];
    if (!rule) return true;
    const res = rule(field.value);
    const err = document.getElementById(`${field.id}-err`);
    if (res === true) {
      field.removeAttribute('aria-invalid');
      if (err) { err.hidden = true; err.textContent = ''; }
      return true;
    }
    field.setAttribute('aria-invalid', 'true');
    if (err) { err.hidden = false; err.textContent = res; }
    return false;
  };
  form.querySelectorAll('input, select').forEach(f => {
    f.addEventListener('blur', () => { if (f.value || f.hasAttribute('aria-invalid')) check(f); });
    f.addEventListener('input', () => { if (f.hasAttribute('aria-invalid')) check(f); });
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input[name], select[name]')].filter(f => rules[f.name]);
    const bad = fields.filter(f => !check(f));
    if (bad.length) {
      status.className = 'form__status is-err';
      status.textContent = bad.length === 1 ? 'One field needs attention.' : `${bad.length} fields need attention.`;
      bad[0].focus();
      return;
    }
    submit.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    label.textContent = 'Sending...';
    status.className = 'form__status';
    status.textContent = '';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.message || 'send failed');
      form.classList.add('is-sent');
      status.className = 'form__status is-ok';
      status.textContent = 'Thank you. Your request is in. Expect a text from Vellaro within 24 hours.';
      status.focus && status.setAttribute('tabindex', '-1');
      status.focus();
    } catch (err) {
      status.className = 'form__status is-err';
      status.textContent = 'We could not send your request. Please try again, or call or text (978) 417-8542.';
    } finally {
      submit.removeAttribute('aria-busy');
      submit.disabled = false;
      label.textContent = 'Send my request';
    }
  });
})();
