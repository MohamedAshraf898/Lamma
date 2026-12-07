/* LAMMA theme — vanilla JS, no dependencies */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = window.LAMMA || { routes: {}, strings: {} };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Toast ---------------- */
  let toastTimer;
  const toast = (msg) => {
    const el = $('[data-toast]');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  };

  /* ---------------- Drawers ---------------- */
  const overlay = $('[data-overlay]');
  let lastFocus = null;
  const openDrawer = (id) => {
    const d = document.getElementById(id);
    if (!d) return;
    lastFocus = document.activeElement;
    $$('[data-drawer].is-open').forEach(closeDrawerEl);
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    $$(`[aria-controls="${id}"]`).forEach(b => b.setAttribute('aria-expanded', 'true'));
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-visible'));
    document.body.classList.add('no-scroll');
    setTimeout(() => d.focus({ preventScroll: true }), 50);
  };
  const closeDrawerEl = (d) => {
    d.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
    $$(`[aria-controls="${d.id}"]`).forEach(b => b.setAttribute('aria-expanded', 'false'));
  };
  const closeDrawers = () => {
    $$('[data-drawer].is-open').forEach(closeDrawerEl);
    overlay.classList.remove('is-visible');
    setTimeout(() => { overlay.hidden = true; }, 300);
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open]');
    if (opener) {
      // Cart link only opens drawer on cart-less pages
      if (opener.dataset.open === 'cart-drawer' && document.body.classList.contains('template-cart')) return;
      e.preventDefault();
      openDrawer(opener.dataset.open);
      return;
    }
    if (e.target.closest('[data-close]') || e.target === overlay) closeDrawers();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawers(); });

  /* ---------------- Header ---------------- */
  const header = $('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  $$('[data-toggle-search]').forEach(btn => btn.addEventListener('click', () => {
    const drop = $('[data-search-drop]');
    drop.hidden = !drop.hidden;
    if (!drop.hidden) $('input[type="search"]', drop).focus();
  }));

  /* ---------------- Announcement rotator ---------------- */
  $$('[data-announcement]').forEach(bar => {
    const items = $$('.announcement__item', bar);
    if (items.length < 2 || reduceMotion) return;
    let i = 0;
    setInterval(() => {
      items[i].classList.remove('is-active');
      i = (i + 1) % items.length;
      items[i].classList.add('is-active');
    }, parseInt(bar.dataset.interval, 10) || 4000);
  });

  /* ---------------- Reveal on scroll ---------------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal, .reveal-stagger').forEach(el => io.observe(el));
  } else {
    $$('.reveal, .reveal-stagger').forEach(el => el.classList.add('is-in'));
  }

  /* ---------------- Countdown ---------------- */
  $$('[data-countdown]').forEach(el => {
    const end = new Date(el.dataset.countdown).getTime();
    if (isNaN(end)) return;
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      const set = (k, v) => { const n = $(`[data-cd="${k}"]`, el); if (n) n.textContent = pad(v); };
      set('d', d); set('h', h); set('m', m); set('s', s);
      if (end - Date.now() <= 0) { el.closest('[data-countdown-wrap]')?.setAttribute('hidden', ''); clearInterval(t); }
    };
    tick();
    const t = setInterval(tick, 1000);
  });

  /* ---------------- Quantity inputs ---------------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-minus], [data-qty-plus]');
    if (!btn) return;
    const input = $('input', btn.closest('[data-qty]'));
    const min = parseInt(input.min || '0', 10);
    const v = parseInt(input.value || '1', 10) + (btn.hasAttribute('data-qty-plus') ? 1 : -1);
    input.value = Math.max(min, v);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* ---------------- Cart ---------------- */
  const cartSections = 'cart-drawer';
  const renderCart = (sections) => {
    if (!sections) return;
    const html = sections['cart-drawer'];
    if (html) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const fresh = $('#cart-drawer', doc);
      const current = $('#cart-drawer');
      if (fresh && current) {
        const wasOpen = current.classList.contains('is-open');
        current.innerHTML = fresh.innerHTML;
        if (wasOpen) current.classList.add('is-open');
      }
    }
  };
  const updateCount = (count) => {
    $$('[data-cart-count]').forEach(el => {
      el.textContent = count;
      el.hidden = count === 0;
      el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    });
  };
  const fetchCartCount = () => fetch(`${L.routes.cart}.js`).then(r => r.json()).then(c => updateCount(c.item_count));

  const addToCart = async (form, button) => {
    button?.classList.add('is-loading');
    const fd = new FormData(form);
    fd.append('sections', cartSections);
    fd.append('sections_url', window.location.pathname);
    try {
      const res = await fetch(`${L.routes.cartAdd}.js`, { method: 'POST', headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }, body: fd });
      const data = await res.json();
      if (!res.ok || data.status) throw new Error(data.description || data.message || L.strings.error);
      renderCart(data.sections);
      await fetchCartCount();
      if (document.body.classList.contains('template-cart')) { window.location.reload(); return; }
      openDrawer('cart-drawer');
    } catch (err) {
      toast(err.message || L.strings.error);
    } finally {
      button?.classList.remove('is-loading');
    }
  };

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-quick-add], [data-product-form]');
    if (!form) return;
    e.preventDefault();
    addToCart(form, e.submitter || $('[type="submit"]', form));
  });

  const changeLine = async (line, quantity) => {
    const drawer = $('#cart-drawer');
    drawer?.style.setProperty('opacity', '.6');
    try {
      const res = await fetch(`${L.routes.cartChange}.js`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ line, quantity, sections: cartSections, sections_url: window.location.pathname })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.description || L.strings.error);
      if (document.body.classList.contains('template-cart')) { window.location.reload(); return; }
      renderCart(data.sections);
      updateCount(data.item_count);
    } catch (err) {
      toast(err.message);
    } finally {
      drawer?.style.removeProperty('opacity');
    }
  };
  let qtyTimer;
  document.addEventListener('change', (e) => {
    const input = e.target.closest('[data-line-qty]');
    if (input) {
      clearTimeout(qtyTimer);
      qtyTimer = setTimeout(() => changeLine(parseInt(input.dataset.lineQty, 10), parseInt(input.value, 10) || 0), 350);
    }
  });
  document.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-line-remove]');
    if (rm) { e.preventDefault(); changeLine(parseInt(rm.dataset.lineRemove, 10), 0); }
  });
  let noteTimer;
  document.addEventListener('input', (e) => {
    const note = e.target.closest('[data-cart-note]');
    if (!note) return;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => fetch(`${L.routes.cartUpdate}.js`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ note: note.value })
    }), 500);
  });

  /* ---------------- Product page ---------------- */
  $$('[data-product]').forEach(root => {
    const variants = JSON.parse($('[data-variants]', root)?.textContent || '[]');
    const form = $('[data-product-form]', root);
    const idInput = form && $('input[name="id"]', form);
    const atc = $('[data-atc]', root);
    const stickyAtc = $('[data-sticky-atc-btn]');
    const sectionId = root.dataset.sectionId;
    const productUrl = root.dataset.url;

    const selectedOptions = () => $$('[data-option]', root).map(fs => $('input:checked', fs)?.value);

    const setButton = (btn, variant) => {
      if (!btn) return;
      const label = $('[data-atc-label]', btn) || btn;
      if (!variant) { btn.disabled = true; label.textContent = L.strings.unavailable; }
      else if (!variant.available) { btn.disabled = true; label.textContent = L.strings.soldOut; }
      else { btn.disabled = false; label.textContent = L.strings.addToCart; }
    };

    const markUnavailable = () => {
      const sel = selectedOptions();
      $$('[data-option]', root).forEach((fs, idx) => {
        $$('input', fs).forEach(inp => {
          const test = sel.slice(); test[idx] = inp.value;
          const match = variants.find(v => v.options.every((o, i) => o === test[i]));
          inp.classList.toggle('is-unavailable', !match || !match.available);
        });
      });
    };

    const onChange = async () => {
      const sel = selectedOptions();
      const variant = variants.find(v => v.options.every((o, i) => o === sel[i]));
      $$('[data-option]', root).forEach((fs, i) => { const s = $('[data-option-value]', fs); if (s) s.textContent = sel[i]; });
      markUnavailable();
      setButton(atc, variant);
      setButton(stickyAtc, variant);
      if (!variant) return;
      idInput.value = variant.id;
      const sticky = $('[data-sticky-variant]'); if (sticky) sticky.value = variant.id;
      history.replaceState({}, '', `${productUrl}?variant=${variant.id}`);
      if (variant.featured_media) {
        const slide = $(`[data-media-id="${variant.featured_media.id}"]`, root);
        if (slide) goToSlide(root, slide);
      }
      try {
        const html = await fetch(`${productUrl}?variant=${variant.id}&section_id=${sectionId}`).then(r => r.text());
        const doc = new DOMParser().parseFromString(html, 'text/html');
        $$('[data-swap]', root).forEach(el => {
          const fresh = $(`[data-swap="${el.dataset.swap}"]`, doc);
          if (fresh) el.innerHTML = fresh.innerHTML;
        });
        const sp = $('[data-swap="price"]', root); const sticky = $('[data-sticky-price]');
        if (sp && sticky) sticky.innerHTML = sp.innerHTML;
      } catch (_) { /* non-blocking */ }
    };
    $$('[data-option] input', root).forEach(inp => inp.addEventListener('change', onChange));
    if (variants.length > 1) markUnavailable();

    /* Gallery */
    const track = $('[data-gallery-track]', root);
    if (track) {
      const slides = $$('[data-media-id]', track);
      const thumbs = $$('[data-thumb]', root);
      const dots = $$('[data-dot]', root);
      const setCurrent = (i) => {
        thumbs.forEach((t, j) => t.setAttribute('aria-current', i === j));
        dots.forEach((d, j) => d.setAttribute('aria-current', i === j));
      };
      thumbs.forEach((t, i) => t.addEventListener('click', () => goToSlide(root, slides[i])));
      dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(root, slides[i])));
      if ('IntersectionObserver' in window) {
        const gio = new IntersectionObserver(es => es.forEach(en => {
          if (en.isIntersecting && en.intersectionRatio > .6) setCurrent(slides.indexOf(en.target));
        }), { root: track, threshold: [.6] });
        slides.forEach(s => gio.observe(s));
      }
    }

    /* Sticky add-to-cart */
    const bar = $('[data-sticky-atc]');
    if (bar && atc && 'IntersectionObserver' in window) {
      const sio = new IntersectionObserver(([en]) => {
        const show = !en.isIntersecting && en.boundingClientRect.top < 0;
        bar.classList.toggle('is-visible', show);
        document.body.classList.toggle('has-sticky-atc', show);
      });
      sio.observe(atc);
    }
  });

  function goToSlide(root, slide) {
    const track = $('[data-gallery-track]', root);
    if (!track || !slide) return;
    const dx = slide.getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollBy({ left: dx, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  /* ---------------- Collection: sort + filters ---------------- */
  $$('[data-sort]').forEach(sel => sel.addEventListener('change', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('sort_by', sel.value);
    url.searchParams.delete('page');
    window.location.href = url.toString();
  }));
  $$('[data-filter-form]').forEach(form => {
    if (window.matchMedia('(min-width: 990px)').matches) {
      form.addEventListener('change', () => form.requestSubmit());
    }
  });

  /* ---------------- Newsletter success scroll ---------------- */
  const ok = $('.form-success');
  if (ok) ok.scrollIntoView({ block: 'center' });
})();
