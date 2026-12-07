/* LAMMA UI preview — static demo data + interactions (mirrors the Shopify theme) */
(() => {
  const W = '#8A5634', D = '#4A2C1B', G = '#D4AF37', L = '#B98A5E';
  const svg = (inner, bg) => `<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><defs><radialGradient id="g${bg}" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#fffaf1"/><stop offset="1" stop-color="${bg}"/></radialGradient></defs><rect width="200" height="250" fill="url(#g${bg})"/><ellipse cx="100" cy="214" rx="62" ry="7" fill="${D}" opacity=".12"/>${inner}</svg>`;
  const art = {
    lantern: `<circle cx="100" cy="34" r="7" fill="none" stroke="${G}" stroke-width="3"/><path d="M78 62 100 42l22 20Z" fill="${D}"/><rect x="70" y="62" width="60" height="8" rx="2" fill="${W}"/><path d="M72 70h56l-4 110H76Z" fill="${W}"/><g stroke="${G}" stroke-width="2" fill="none"><path d="M100 82l14 16-14 16-14-16Z"/><path d="M100 122l14 16-14 16-14-16Z"/><path d="M100 102v40"/></g><rect x="66" y="180" width="68" height="10" rx="2" fill="${D}"/><rect x="74" y="190" width="52" height="18" rx="3" fill="${W}"/><circle cx="100" cy="118" r="5" fill="${G}" opacity=".8"/>`,
    rehl: `<path d="M56 205 128 70" stroke="${W}" stroke-width="16" stroke-linecap="round"/><path d="M144 205 72 70" stroke="${L}" stroke-width="16" stroke-linecap="round"/><path d="M60 118 Q100 136 140 118 L140 112 Q100 128 60 112Z" fill="${D}"/><path d="M64 112 Q100 96 100 120 Q100 96 136 112" fill="#f3e6cf" stroke="${D}" stroke-width="2"/><g fill="none" stroke="${G}" stroke-width="1.6"><path d="M92 150l8-9 8 9-8 9Z"/></g><circle cx="100" cy="150" r="2" fill="${G}"/>`,
    burner: `<path d="M86 40c-8 10 8 14 0 24M100 30c-9 12 9 16 0 28M114 40c-8 10 8 14 0 24" stroke="${L}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M76 92q24-28 48 0Z" fill="${D}"/><circle cx="100" cy="66" r="5" fill="${G}"/><rect x="72" y="92" width="56" height="34" rx="4" fill="${W}"/><g stroke="${G}" stroke-width="2" fill="none"><path d="M86 109h28M100 98v22"/></g><path d="M80 126h40l-10 40H90Z" fill="${D}"/><rect x="66" y="166" width="68" height="12" rx="3" fill="${W}"/><rect x="74" y="178" width="52" height="26" rx="3" fill="${L}"/>`,
    tray: `<ellipse cx="100" cy="160" rx="82" ry="30" fill="${D}"/><ellipse cx="100" cy="152" rx="82" ry="30" fill="${W}"/><ellipse cx="100" cy="150" rx="70" ry="23" fill="${L}"/><path d="M18 150q-8-14 6-20M182 150q8-14-6-20" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/><g><rect x="58" y="122" width="22" height="24" rx="4" fill="#fff8ea"/><rect x="88" y="116" width="24" height="28" rx="4" fill="#fff8ea"/><rect x="120" y="122" width="22" height="24" rx="4" fill="#fff8ea"/><path d="M58 128h22M88 122h24M120 128h22" stroke="${G}" stroke-width="2"/></g>`,
    cups: `<rect x="96" y="54" width="8" height="140" rx="3" fill="${W}"/><path d="M60 204h80l-8-12H68Z" fill="${D}"/><g stroke="${W}" stroke-width="6" stroke-linecap="round"><path d="M100 84 66 96M100 84l34 12M100 130l-34 12M100 130l34 12"/></g><g fill="#fff8ea" stroke="${G}" stroke-width="2"><path d="M54 98h24l-3 18H57Z"/><path d="M122 98h24l-3 18h-18Z"/><path d="M54 144h24l-3 18H57Z"/><path d="M122 144h24l-3 18h-18Z"/></g><circle cx="100" cy="50" r="6" fill="${G}"/>`,
    calendar: `<rect x="46" y="40" width="108" height="164" rx="8" fill="${W}"/><path d="M106 70a18 18 0 1 0 0 30 14 14 0 1 1 0-30Z" fill="${G}"/><g fill="#fff8ea">${Array.from({length:30},(_,i)=>`<rect x="${58+(i%6)*15}" y="${112+Math.floor(i/6)*16}" width="10" height="10" rx="2" ${i<11?`fill="${G}"`:''}/>`).join('')}</g><rect x="40" y="200" width="120" height="10" rx="3" fill="${D}"/>`,
    dates: `<ellipse cx="100" cy="176" rx="78" ry="22" fill="${D}"/><ellipse cx="100" cy="168" rx="78" ry="22" fill="${W}"/><g><ellipse cx="62" cy="150" rx="24" ry="9" fill="${L}"/><ellipse cx="100" cy="142" rx="24" ry="9" fill="${L}"/><ellipse cx="138" cy="150" rx="24" ry="9" fill="${L}"/></g><g fill="#5b2f17"><ellipse cx="56" cy="144" rx="7" ry="4"/><ellipse cx="68" cy="146" rx="7" ry="4"/><ellipse cx="94" cy="136" rx="7" ry="4"/><ellipse cx="106" cy="138" rx="7" ry="4"/></g><g fill="#e8d3a8"><circle cx="134" cy="145" r="4"/><circle cx="143" cy="147" r="4"/><circle cx="138" cy="141" r="4"/></g><path d="M100 120v-30" stroke="${W}" stroke-width="5"/><circle cx="100" cy="86" r="7" fill="${G}"/>`,
    water: `<rect x="60" y="70" width="80" height="128" rx="6" fill="none" stroke="${W}" stroke-width="8"/><path d="M84 92h32v10l6 10v70a6 6 0 0 1-6 6H84a6 6 0 0 1-6-6v-70l6-10Z" fill="#dfeaf0" stroke="${D}" stroke-width="2"/><rect x="88" y="80" width="24" height="12" rx="2" fill="${G}"/><path d="M78 140h44" stroke="#a9c6d4" stroke-width="10" opacity=".6"/><rect x="52" y="198" width="96" height="10" rx="3" fill="${D}"/><g stroke="${G}" stroke-width="2" fill="none"><path d="M64 78l8 8M136 78l-8 8"/></g>`
  };
  const P = [
    { id: 1, t: 'الفانوس الخشبي', s: 'إضاءة دافية بنقشة مشربية', p: 1250, c: 1450, a: 'lantern', bg: '#E8D5B5', tag: 'الأكثر طلباً', stock: 6 },
    { id: 2, t: 'حامل المصحف', s: 'يتفك في ثواني ويتخزن مسطّح', p: 950, a: 'rehl', bg: '#EADCC4' },
    { id: 3, t: 'المبخرة', s: 'قاعدة معالجة ضد الحرارة', p: 780, a: 'burner', bg: '#E3CFAF', isNew: true },
    { id: 4, t: 'صينية التقديم', s: 'بمقابض معدنية مطعّمة', p: 1100, a: 'tray', bg: '#EFE2CB' },
    { id: 5, t: 'حامل فناجين القهوة', s: 'يشيل ٤ فناجين', p: 690, a: 'cups', bg: '#E6D3B3', isNew: true },
    { id: 6, t: 'تقويم رمضان', s: '٣٠ يوم للعيلة كلها', p: 850, a: 'calendar', bg: '#EADCC4' },
    { id: 7, t: 'طقم التمر والمكسرات', s: '٣ أطباق في قاعدة واحدة', p: 1350, c: 1600, a: 'dates', bg: '#E8D5B5' },
    { id: 8, t: 'حامل المياه', s: 'لسفرة الإفطار', p: 720, a: 'water', bg: '#EFE2CB' }
  ];
  const money = n => `${n.toLocaleString('en-US')} ج.م`;
  const img = (pr, bg) => svg(art[pr.a], bg || pr.bg);
  const icon = id => `<svg class="icon"><use href="#i-${id}"/></svg>`;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Cards */
  const card = (pr) => {
    const pct = pr.c ? Math.round((pr.c - pr.p) * 100 / pr.c) : 0;
    return `<article class="card">
      <div class="card__media">${img(pr)}
        <div class="card__badges">${pct ? `<span class="badge badge--sale">−${pct}%</span>` : ''}${pr.isNew ? '<span class="badge badge--gold">جديد</span>' : ''}${pr.tag ? `<span class="badge">${pr.tag}</span>` : ''}</div>
        <div class="card__quick"><button class="btn btn--sm" data-add="${pr.id}">${icon('plus')}<span>إضافة سريعة</span></button></div>
      </div>
      <div class="card__body">
        <div class="card__rating"><span class="stars">${icon('star').repeat(5)}</span><span>4.9 (${20 + pr.id * 7})</span></div>
        <h3 class="card__title"><a href="#product" data-open-product="${pr.id}">${pr.t}</a></h3>
        <p class="card__sub">${pr.s}</p>
        <div class="price${pr.c ? ' price--on-sale' : ''}"><span class="price__current">${money(pr.p)}</span>${pr.c ? `<s class="price__compare">${money(pr.c)}</s>` : ''}</div>
      </div></article>`;
  };
  $$('[data-grid]').forEach(g => { const n = +g.dataset.grid || 8; g.innerHTML = P.slice(0, n).map(card).join(''); });
  $$('[data-grid-related]').forEach(g => { g.innerHTML = [P[3], P[1], P[6], P[4]].map(card).join(''); });
  $$('[data-tile-art]').forEach(t => { t.insertAdjacentHTML('afterbegin', img(P[+t.dataset.tileArt], '#c9a77c')); });

  /* Product view */
  let current = P[0];
  const renderProduct = (pr) => {
    current = pr;
    const slides = [pr.bg, '#d9c09a', '#efe4d0', '#c9a77c'];
    $('[data-gallery-track]').innerHTML = slides.map((bg, i) => `<div class="gallery__slide" data-slide="${i}">${img(pr, bg)}</div>`).join('');
    $('[data-thumbs]').innerHTML = slides.map((bg, i) => `<button class="gallery__thumb" data-thumb="${i}" aria-current="${i === 0}">${img(pr, bg)}</button>`).join('');
    $('[data-dots]').innerHTML = slides.map((_, i) => `<button data-dot="${i}" aria-current="${i === 0}" aria-label="${i + 1}"></button>`).join('');
    $$('[data-p-title]').forEach(e => e.textContent = pr.t);
    $('[data-p-short]').textContent = pr.s + ' — خشب MDF معالج بعزل وقشرة خارجية، وتطعيمات معدنية بتدّيها لمعة هادية. بتوصلك مفكوكة في علبة صغيرة وتتركب بالإيد في دقايق.';
    const pct = pr.c ? Math.round((pr.c - pr.p) * 100 / pr.c) : 0;
    const priceHtml = (lg) => `<div class="price${pr.c ? ' price--on-sale' : ''}${lg ? ' price--lg' : ''}"><span class="price__current">${money(pr.p)}</span>${pr.c ? `<s class="price__compare">${money(pr.c)}</s>${lg ? `<span class="price__save">وفّر ${money(pr.c - pr.p)} · ${pct}%</span>` : ''}` : ''}</div>`;
    $('[data-p-price]').innerHTML = priceHtml(true);
    $('[data-sticky-price]').innerHTML = priceHtml(false);
    $('[data-sticky-img]').innerHTML = img(pr);
    const st = pr.stock || 0;
    $('[data-p-stock]').innerHTML = st && st < 9
      ? `<p class="stock stock--low"><span class="stock__dot"></span>باقي ${st} قطع بس<span class="stock__bar"><i style="width:${st * 12}%"></i></span></p>`
      : `<p class="stock"><span class="stock__dot"></span>متوفر وجاهز للشحن</p>`;
    $('[data-p-badge]').innerHTML = (pct ? `<span class="badge badge--sale">خصم</span>` : '') + '<span class="badge badge--gold">المجموعة الرمضانية</span>';
    $$('[data-add-current]').forEach(b => b.dataset.add = pr.id);
  };
  renderProduct(P[0]);

  document.addEventListener('click', e => {
    const op = e.target.closest('[data-open-product]');
    if (op) { renderProduct(P.find(p => p.id === +op.dataset.openProduct)); }
    const th = e.target.closest('[data-thumb],[data-dot]');
    if (th) {
      const i = +(th.dataset.thumb ?? th.dataset.dot), track = $('[data-gallery-track]'), s = $(`[data-slide="${i}"]`, track);
      track.scrollBy({ left: s.getBoundingClientRect().left - track.getBoundingClientRect().left, behavior: 'smooth' });
      $$('[data-thumb]').forEach(t => t.setAttribute('aria-current', t.dataset.thumb == i));
      $$('[data-dot]').forEach(t => t.setAttribute('aria-current', t.dataset.dot == i));
    }
  });
  $$('.option__values input').forEach(inp => inp.addEventListener('change', () => {
    const lg = inp.closest('.option').querySelector('[data-option-value]'); if (lg) lg.textContent = inp.value;
  }));

  /* Views (#home / #product) */
  const route = () => {
    const v = location.hash === '#product' ? 'product' : 'home';
    $$('[data-view]').forEach(el => el.hidden = el.dataset.view !== v);
    $$('[data-nav]').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === v));
    if (location.hash === '#product' || location.hash === '#home' || !location.hash) window.scrollTo(0, 0);
    else { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: 'smooth' })); }
    if (typeof close === 'function') close();
    stickyCheck();
    observeReveal();
  };
  window.addEventListener('hashchange', route);

  /* Drawers */
  const overlay = $('[data-overlay]');
  const open = id => { $$('.drawer.is-open').forEach(d => d.classList.remove('is-open')); $('#' + id).classList.add('is-open'); overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add('is-visible')); document.body.classList.add('no-scroll'); };
  const close = () => { $$('.drawer.is-open').forEach(d => d.classList.remove('is-open')); overlay.classList.remove('is-visible'); setTimeout(() => overlay.hidden = true, 300); document.body.classList.remove('no-scroll'); };
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open); }
    if (e.target.closest('[data-close]') || e.target === overlay) close();
    const s = e.target.closest('[data-toggle-search]'); if (s) { const d = $('[data-search-drop]'); d.hidden = !d.hidden; if (!d.hidden) $('input', d).focus(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  /* Cart */
  const THRESHOLD = 1500;
  let cart = [];
  const renderCart = () => {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const total = cart.reduce((a, l) => a + l.q * l.p.p, 0);
    $$('[data-cart-count]').forEach(c => { c.textContent = count; c.hidden = !count; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    $('[data-cart-n]').textContent = count ? `(${count})` : '';
    const body = $('[data-cart-body]'), foot = $('[data-cart-foot]');
    if (!count) {
      body.innerHTML = `<div class="cart-empty"><img src="lamma-mark-brown.png" alt="" width="70" height="172"><p class="h3">سلتك فاضية لسه</p><p style="color:var(--c-text-soft)">ابدأ بالمجموعة الرمضانية — قطع بتتفك وتتركب وتتلم.</p><a href="#home" class="btn" data-close>تسوّق الآن</a></div>`;
      foot.hidden = true; return;
    }
    const left = THRESHOLD - total, pct = Math.min(100, total * 100 / THRESHOLD);
    const inCart = cart.map(l => l.p.id);
    const ups = P.filter(p => !inCart.includes(p.id)).slice(0, 4);
    body.innerHTML = `
      <div class="ship-bar${left <= 0 ? ' is-unlocked' : ''}"><p class="ship-bar__text">${icon('truck')}${left > 0 ? `فاضلك ${money(left)} وتاخد الشحن مجاناً` : 'مبروك! الشحن عليك مجاناً 🎉'}</p><div class="ship-bar__track"><div class="ship-bar__fill" style="width:${pct}%"></div></div></div>
      ${cart.map((l, i) => `<div class="line"><div class="line__media">${img(l.p)}</div><div>
        <div class="line__top"><div><p class="line__title">${l.p.t}</p><p class="line__variant">${l.v || 'خشب طبيعي'}</p></div><p class="line__price">${money(l.p.p * l.q)}${l.p.c ? `<s>${money(l.p.c * l.q)}</s>` : ''}</p></div>
        <div class="line__bottom"><div class="qty qty--sm"><button data-q="${i}" data-d="-1" aria-label="تقليل">${icon('minus')}</button><input value="${l.q}" readonly aria-label="الكمية"><button data-q="${i}" data-d="1" aria-label="زيادة">${icon('plus')}</button></div><button class="line__remove" data-rm="${i}">حذف</button></div>
      </div></div>`).join('')}
      <div class="upsell"><p class="upsell__title">كمّل اللمّة</p><div class="upsell__list">${ups.map(p => `<div class="upsell__item"><div style="width:60px;height:60px;border-radius:10px;overflow:hidden;flex:none">${img(p)}</div><div class="upsell__info"><p class="upsell__name">${p.t}</p><div class="price"><span class="price__current">${money(p.p)}</span></div></div><button class="btn btn--sm btn--outline" data-add="${p.id}" data-silent>أضف</button></div>`).join('')}</div></div>
      <div class="cart-note"><label for="note">${icon('gift')} رسالة إهداء (اختياري)</label><textarea id="note" placeholder="اكتب رسالة نطبعها على كارت الهدية"></textarea></div>`;
    $('[data-cart-total]').textContent = money(total);
    foot.hidden = false;
  };
  const add = (id, openDrawer = true) => {
    const p = P.find(x => x.id === +id);
    const v = location.hash === '#product' ? ($('.option__values input:checked')?.value) : null;
    const q = location.hash === '#product' && openDrawer ? (+$('[data-main-qty]').value || 1) : 1;
    const ex = cart.find(l => l.p.id === p.id); ex ? ex.q += q : cart.push({ p, q, v });
    renderCart();
    if (openDrawer) open('cart-drawer');
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) {
      e.preventDefault();
      a.classList.add('is-loading');
      setTimeout(() => { a.classList.remove('is-loading'); add(a.dataset.add, !a.hasAttribute('data-silent')); }, 450);
    }
    const q = e.target.closest('[data-q]'); if (q) { const l = cart[+q.dataset.q]; l.q = Math.max(0, l.q + +q.dataset.d); cart = cart.filter(x => x.q); renderCart(); }
    const r = e.target.closest('[data-rm]'); if (r) { cart.splice(+r.dataset.rm, 1); renderCart(); }
    const qm = e.target.closest('[data-qty-minus],[data-qty-plus]');
    if (qm) { const inp = qm.parentElement.querySelector('input'); inp.value = Math.max(1, +inp.value + (qm.hasAttribute('data-qty-plus') ? 1 : -1)); }
  });
  renderCart();

  /* Header, announcement, countdown, reveal, sticky ATC */
  const header = $('[data-header]');
  addEventListener('scroll', () => { header.classList.toggle('is-scrolled', scrollY > 10); stickyCheck(); }, { passive: true });
  const items = $$('.announcement__item'); let ai = 0;
  if (items.length > 1) setInterval(() => { items[ai].classList.remove('is-active'); ai = (ai + 1) % items.length; items[ai].classList.add('is-active'); }, 4000);
  const end = new Date('2027-02-08T00:00:00+02:00').getTime();
  const tick = () => { let s = Math.max(0, (end - Date.now()) / 1000 | 0); const d = s / 86400 | 0; s -= d * 86400; const h = s / 3600 | 0; s -= h * 3600; const m = s / 60 | 0; s -= m * 60;
    const set = (k, v) => $$(`[data-cd="${k}"]`).forEach(n => n.textContent = String(v).padStart(2, '0')); set('d', d); set('h', h); set('m', m); set('s', s); };
  if (document.querySelector('[data-cd]')) { tick(); setInterval(tick, 1000); }
  function stickyCheck() {
    const bar = $('[data-sticky-atc]'), atc = $('[data-atc]');
    const show = location.hash === '#product' && atc.getBoundingClientRect().bottom < 0;
    bar.classList.toggle('is-visible', show); document.body.classList.toggle('has-sticky-atc', show);
  }
  let io;
  function observeReveal() {
    if (!('IntersectionObserver' in window)) { $$('.reveal,.reveal-stagger').forEach(e => e.classList.add('is-in')); return; }
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    $$('.reveal:not(.is-in),.reveal-stagger:not(.is-in)').forEach(e => io.observe(e));
  }
  route();
})();
