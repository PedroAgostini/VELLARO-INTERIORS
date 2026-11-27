(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dl = window.dataLayer = window.dataLayer || [];
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Attribution: keep UTM and click IDs for the whole visit
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
  const params = new URLSearchParams(location.search);
  keys.forEach(k => {
    const v = params.get(k);
    if (v) { try { sessionStorage.setItem('vl_' + k, v); } catch (e) {} }
  });
  const form = document.getElementById('lp-form');
  if (form) { const ts = document.createElement('input'); ts.type = 'hidden'; ts.name = 'ts'; ts.value = String(Date.now()); form.appendChild(ts); }
  keys.forEach(k => {
    const input = form.querySelector(`[name="${k}"]`);
    let v = params.get(k);
    if (!v) { try { v = sessionStorage.getItem('vl_' + k); } catch (e) {} }
    if (input && v) input.value = v.slice(0, 200);
  });

  // Click tracking for every call, text and CTA
  document.querySelectorAll('[data-track]').forEach(a => {
    a.addEventListener('click', () => dl.push({ event: 'cta_click', cta: a.dataset.track }));
  });

  // Multi-step estimate form
  const steps = [...form.querySelectorAll('.lp-step')];
  const bar = form.querySelector('[data-step-bar]');
  const label = form.querySelector('[data-step-label]');
  const status = form.querySelector('.lp-status');
  let current = 1;
  const showErr = (name, on) => { const e = form.querySelector(`[data-err="${name}"]`); if (e) e.hidden = !on; };

  const go = n => {
    current = n;
    steps.forEach(s => {
      const on = Number(s.dataset.step) === n;
      s.hidden = !on;
      s.classList.toggle('is-active', on);
    });
    bar.style.width = `${(n / steps.length) * 100}%`;
    label.textContent = `Step ${n} of ${steps.length}`;
    const legend = steps[n - 1].querySelector('legend');
    legend.setAttribute('tabindex', '-1');
    legend.focus({ preventScroll: true });
    const card = document.getElementById('estimate');
    const top = card.getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * 0.5) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    dl.push({ event: 'lp_step', step: n });
  };

  const val = name => {
    const el = form.querySelector(`[name="${name}"]:checked`) || form.querySelector(`[name="${name}"]:not([type="radio"])`);
    return el ? el.value.trim() : '';
  };

  const checkStep2 = () => {
    const townOk = val('town').length >= 2;
    const timeOk = !!val('timeline');
    showErr('town', !townOk);
    showErr('timeline', !timeOk);
    form.querySelector('[name="town"]').setAttribute('aria-invalid', townOk ? 'false' : 'true');
    return townOk && timeOk;
  };

  // Step 1: one tap advances
  form.querySelectorAll('[name="service"]').forEach(r => r.addEventListener('change', () => {
    showErr('service', false);
    setTimeout(() => go(2), reduce ? 0 : 220);
  }));

  // Step 2: town plus a timeline chip
  form.querySelectorAll('[name="timeline"]').forEach(r => r.addEventListener('change', () => {
    showErr('timeline', false);
    if (val('town').length >= 2) setTimeout(() => go(3), reduce ? 0 : 220);
  }));
  form.querySelector('[name="town"]').addEventListener('input', () => showErr('town', false));
  form.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => { if (checkStep2()) go(3); }));
  form.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => go(Math.max(1, current - 1))));
  form.querySelector('[name="town"]').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); if (checkStep2()) go(3); }
  });

  // Step 3: submit
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (current !== 3) { if (current === 2 && checkStep2()) go(3); return; }
    const nameOk = val('name').length >= 2;
    const phoneOk = val('phone').replace(/\D/g, '').length >= 10;
    showErr('name', !nameOk); showErr('phone', !phoneOk);
    form.querySelector('[name="name"]').setAttribute('aria-invalid', nameOk ? 'false' : 'true');
    form.querySelector('[name="phone"]').setAttribute('aria-invalid', phoneOk ? 'false' : 'true');
    if (!nameOk) { form.querySelector('[name="name"]').focus(); return; }
    if (!phoneOk) { form.querySelector('[name="phone"]').focus(); return; }

    const btn = form.querySelector('.lp-submit');
    const btnLabel = btn.querySelector('.btn__label');
    btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btnLabel.textContent = 'Sending...';
    status.textContent = '';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.message || 'failed');
      dl.push({ event: 'generate_lead', service: val('service'), timeline: val('timeline') });
      const next = new URL('/lp/thank-you', location.origin);
      next.searchParams.set('service', val('service'));
      setTimeout(() => { location.href = next.toString(); }, 150);
    } catch (err) {
      status.textContent = 'We could not send your request. Please try again, or call or text (978) 417-8542.';
      btn.disabled = false; btn.removeAttribute('aria-busy'); btnLabel.textContent = 'Get my estimate';
    }
  });
})();
