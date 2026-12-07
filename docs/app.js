/* LAMMA UI preview — sample data and interactions (mirrors the Shopify theme) */
(() => {
  const P = [
    { id: 1, t: 'الفانوس الخشبي', s: 'إضاءة دافية بنقشة مشربية.', p: 1250, c: 1450, a: 'lantern', ph: ['1765878108610-1797ff4d5fef', '1779599790541-2f50889661ed', '1612176894219-8493bf9b9b1c', '1501275578-61eff411d8bf'], bg: '#EDE2D0', flag: 'الأكثر طلباً', stock: 6 },
    { id: 2, t: 'حامل المصحف', s: 'يتفك في ثواني ويتخزن مسطّح.', p: 950, a: 'rehl', ph: ['1587617425953-9075d28b8c46', '1542816417-0983c9c9ad53', '1580220810949-e7ddee6a4954', '1679493419304-05a18073dc6a'], bg: '#EAE0CF' },
    { id: 3, t: 'المبخرة', s: 'قاعدة معالجة ضد الحرارة.', p: 780, a: 'burner', ph: ['1639390167093-9c62311fe84d', '1617954095840-0427f79be4cf', '1792187907220-9c8ed3fcec46', '1769791650175-6858ef4780bb'], bg: '#E8DCC8', flag: 'جديد' },
    { id: 4, t: 'صينية التقديم', s: 'بمقابض معدنية مطعّمة.', p: 1100, a: 'tray', ph: ['1663489319505-a745a2429698', '1773314863076-835e0bdbe3ea', '1679493419304-05a18073dc6a', '1648288718348-4b6d53755716'], bg: '#EFE6D7' },
    { id: 5, t: 'حامل الفناجين', s: 'يشيل ٤ فناجين قهوة.', p: 690, a: 'cups', ph: ['1774529233247-d3f34ed11994', '1773106287475-6a7c1b3e1e13', '1769791650175-6858ef4780bb', '1774791500971-ddaafd214520'], bg: '#EAE0CF', flag: 'جديد' },
    { id: 6, t: 'تقويم رمضان', s: '٣٠ يوم للعيلة كلها.', p: 850, a: 'calendar', ph: ['1792187761442-290ad0fae397', '1771180616267-51e6673c1d1e', '1780744973119-efad58730706', '1766191738720-bae2f75e273f'], bg: '#EDE2D0' },
    { id: 7, t: 'طقم التمر', s: '٣ أطباق في قاعدة واحدة.', p: 1350, c: 1600, a: 'dates', ph: ['1648288718348-4b6d53755716', '1771231591559-d19c89ad118a', '1629738601425-494c3d6ba3e2', '1774791500971-ddaafd214520'], bg: '#E8DCC8' },
    { id: 8, t: 'حامل المياه', s: 'لسفرة الإفطار.', p: 720, a: 'water', ph: ['1792187907220-9c8ed3fcec46', '1792187761442-290ad0fae397', '1663489319505-a745a2429698', '1773314863076-835e0bdbe3ea'], bg: '#EFE6D7' }
  ];
  const R = { 1: [4.9, 48], 2: [4.8, 31], 3: [4.9, 22], 4: [4.8, 27], 5: [5.0, 14], 6: [4.7, 19], 7: [4.9, 36], 8: [4.8, 12] };
  const PAIRS = { 1: [7, 3], 2: [3, 1], 3: [2, 1], 4: [7, 5], 5: [4, 7], 6: [1, 7], 7: [4, 5], 8: [4, 7] };
  const BUNDLE_MIN = 3, BUNDLE_OFF = .10;
  const CAT = { 1: 'light', 6: 'light', 2: 'calm', 3: 'calm', 4: 'table', 5: 'table', 7: 'table', 8: 'table' };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => `${n.toLocaleString('en-US')} ج.م`;
  const icon = id => `<svg class="icon"><use href="#i-${id}"/></svg>`;
  const stars = () => `<span class="stars">${icon('star').repeat(5)}</span>`;
  const byId = id => P.find(p => p.id === +id);

  /* Delivery window: 2 to 5 working days, Friday off */
  const fmt = d => d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
  const workdays = n => { const d = new Date(); let k = 0; while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 5) k++; } return d; };
  const etaFrom = workdays(2), etaTo = workdays(5);
  const etaLong = `اطلب النهارده، يوصلك بين ${fmt(etaFrom)} و${fmt(etaTo)}`;
  const etaShort = `يوصلك قبل ${fmt(etaTo)}`;

  /* Announcement bar: rotate messages, count down to Ramadan */
  const daysLeft = Math.ceil((new Date('2027-02-08T00:00:00+02:00') - Date.now()) / 864e5);
  if (daysLeft > 0) $('[data-days]').textContent = daysLeft; else $('[data-ramadan]').remove();
  const barItems = $$('[data-bar] p'); let bi = 0;
  setInterval(() => { barItems[bi].classList.remove('is-on'); bi = (bi + 1) % barItems.length; barItems[bi].classList.add('is-on'); }, 4500);
  /* Photos: Unsplash (free licence), served from their CDN */
  const src = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
  const WIDTHS = [240, 400, 600, 900, 1200, 1600];
  const SIZES = { 120: '60px', 160: '80px', 200: '80px', 400: '(max-width: 899px) 34vw, 16vw', 700: '(max-width: 599px) 50vw, (max-width: 899px) 50vw, 25vw', 1000: '(max-width: 899px) 100vw, 50vw', 1200: '(max-width: 899px) 100vw, 50vw' };
  const photo = (id, w = 700, alt = '', eager = false) => `<img class="ph" onload="this.classList.add('is-in')" src="${src(id, Math.min(w, 900))}" srcset="${WIDTHS.filter(x => x <= w * 2).map(x => `${src(id, x)} ${x}w`).join(', ')}" sizes="${SIZES[w] || '50vw'}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const img = (pr, i = 0, w = 700) => photo(pr.ph[i], w, pr.t);

  $('[data-stage]').innerHTML = photo('1612176894219-8493bf9b9b1c', 1200, 'فانوس رمضان مضيء', true);

  /* Cards */
  const priceHtml = pr => `<span>${money(pr.p)}</span>${pr.c ? `<s>${money(pr.c)}</s>` : ''}`;
  const card = pr => {
    const off = pr.c ? Math.round((pr.c - pr.p) * 100 / pr.c) : 0;
    return `<article class="card">
    <div class="card__img">${img(pr)}<span class="card__alt">${img(pr, 1)}</span>${pr.flag ? `<span class="card__flag">${pr.flag}</span>` : ''}${off && !pr.flag ? `<span class="card__off num">−${off}%</span>` : ''}<button class="btn card__add" data-add="${pr.id}">أضف للسلة</button><button class="card__plus" data-add="${pr.id}" aria-label="أضف ${pr.t} للسلة">${icon('plus')}</button></div>
    <div class="card__info"><h3 class="card__name"><a href="#product" data-product="${pr.id}">${pr.t}</a></h3><p class="card__rate">${stars()}<span class="num">${R[pr.id][0].toFixed(1)}</span><span class="num">(${R[pr.id][1]})</span></p><p class="price${pr.c ? ' price--sale' : ''}">${priceHtml(pr)}</p></div>
  </article>`;
  };
  const renderGrid = (f = 'all') => {
    $('[data-grid]').innerHTML = P.filter(p => f === 'all' || CAT[p.id] === f).map(card).join('');
    $$('.chips [data-filter]').forEach(c => c.setAttribute('aria-selected', c.dataset.filter === f));
  };
  renderGrid();

  /* Product view */
  let current = P[0];
  const slides = pr => pr.ph;
  const showSlide = i => {
    $('[data-main]').innerHTML = img(current, i, 1000);
    $$('[data-thumb]').forEach(t => t.setAttribute('aria-current', t.dataset.thumb == i));
  };
  const renderProduct = pr => {
    current = pr;
    $('[data-thumbs]').innerHTML = slides(pr).map((_, i) => `<button data-thumb="${i}" aria-label="صورة ${i + 1}">${img(pr, i, 160)}</button>`).join('');
    showSlide(0);
    $$('[data-name]').forEach(e => e.textContent = pr.t);
    const save = pr.c ? pr.c - pr.p : 0;
    $('[data-price]').innerHTML = `<span>${money(pr.p)}</span>${pr.c ? `<s>${money(pr.c)}</s><em>وفّر ${money(save)}</em>` : ''}`;
    $('[data-sticky-price]').textContent = money(pr.p);
    $('[data-desc]').textContent = `${pr.s} خشب MDF معالج بلمسة معدن هادية، بيوصلك مفكوك في علبة صغيرة ويتركب بالإيد في دقايق.`;
    const low = $('[data-low]');
    low.hidden = !pr.stock;
    if (pr.stock) low.textContent = `باقي ${pr.stock} قطع بس من الدفعة دي`;
    $('[data-related]').innerHTML = P.filter(p => p.id !== pr.id).slice(0, 4).map(card).join('');
    $$('[data-rate]').forEach(e => e.textContent = R[pr.id][0].toFixed(1));
    $$('[data-rate-count]').forEach(e => e.textContent = `· ${R[pr.id][1]} تقييم`);
    $('[data-eta]').textContent = etaLong;
    renderPair();
    $('[data-qty]').value = 1;
  };
  /* Frequently bought together */
  let pairOn = {};
  function renderPair() {
    const ids = [current.id, ...PAIRS[current.id]];
    ids.forEach(id => { if (!(id in pairOn)) pairOn[id] = true; });
    const picked = ids.filter(id => id === current.id || pairOn[id]);
    const total = picked.reduce((a, id) => a + byId(id).p, 0);
    $('[data-pair]').innerHTML = `<p class="pair__title">بيتطلبوا مع بعض</p><ul>${ids.map(id => { const pr = byId(id); const me = id === current.id;
      return `<li><label><input type="checkbox" data-pair-id="${id}" ${me || pairOn[id] ? 'checked' : ''} ${me ? 'disabled' : ''}><span class="pair__img">${img(pr, 0, 120)}</span><span class="pair__name">${me ? 'القطعة دي: ' : ''}${pr.t}</span><span class="num">${money(pr.p)}</span></label></li>`; }).join('')}</ul>
      <div class="pair__foot"><span>الإجمالي <b class="num">${money(total)}</b></span><button class="btn btn--line" data-pair-add>أضف ${picked.length === 1 ? 'القطعة' : `الـ${picked.length} قطع`} للسلة</button></div>`;
  }
  document.addEventListener('change', e => { const c = e.target.closest('[data-pair-id]'); if (c) { pairOn[c.dataset.pairId] = c.checked; renderPair(); } });
  renderProduct(P[0]);

  $$('input[name="wood"]').forEach(r => r.addEventListener('change', () => { $('[data-swatch-name]').textContent = r.value; }));

  /* Reviews (sample copy until real reviews are in) */
  const Q = [
    ['«التشطيب أحسن من الصور، والفانوس اتركب في دقيقتين. بعد العيد اتلم في علبته.»', 'منى — القاهرة'],
    ['«أول مرة أشتري ديكور رمضان ومايبقاش عبء بعد الشهر. شكله راقي جداً على السفرة.»', 'أحمد — الإسكندرية'],
    ['«التغليف محترم والتوصيل كان في معاده. جبت الطقم هدية وفرح بيه جداً.»', 'سارة — المنصورة']
  ];
  let qi = 0, qt;
  const dots = $('[data-dots]');
  dots.innerHTML = Q.map((_, i) => `<button data-q="${i}" aria-label="${i + 1}"></button>`).join('');
  const showQuote = i => {
    qi = i;
    const bq = $('[data-quote-text]');
    bq.style.opacity = 0;
    setTimeout(() => { bq.textContent = Q[i][0]; $('[data-quote-name]').textContent = Q[i][1]; bq.style.opacity = 1; }, 250);
    $$('button', dots).forEach(b => b.setAttribute('aria-current', b.dataset.q == i));
    clearInterval(qt); qt = setInterval(() => showQuote((qi + 1) % Q.length), 7000);
  };
  $('[data-quote-text]').textContent = Q[0][0]; $('[data-quote-name]').textContent = Q[0][1];
  showQuote(0);

  /* Search */
  const qIn = $('[data-q-input]'), qRes = $('[data-q-res]'), qHint = $('[data-q-hint]');
  const norm = t => t.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652]/g, '').toLowerCase();
  const runSearch = () => {
    const q = norm(qIn.value.trim());
    const list = q ? P.filter(p => norm(p.t + ' ' + p.s).includes(q)) : [1, 7, 3].map(byId);
    qHint.textContent = q ? (list.length ? `${list.length} نتيجة` : 'مفيش نتايج — جرّب «فانوس» أو «تمر»') : 'الأكثر بحثاً';
    qRes.innerHTML = list.map(p => `<a href="#product" class="sres" data-product="${p.id}" data-close><span class="sres__img">${img(p, 0, 160)}</span><span class="sres__name">${p.t}</span><span class="num sres__price">${money(p.p)}</span></a>`).join('');
  };
  qIn.addEventListener('input', runSearch); runSearch();

  /* Drawers */
  const scrim = $('[data-scrim]');
  const openD = id => { closeD(); $('#' + id).classList.add('is-on'); scrim.classList.add('is-on'); document.body.classList.add('lock'); if (id === 'search') setTimeout(() => qIn.focus(), 250); };
  const closeD = () => { $$('.drawer.is-on').forEach(d => d.classList.remove('is-on')); scrim.classList.remove('is-on'); document.body.classList.remove('lock'); };

  /* Toast */
  const toast = msg => { const t = $('[data-toast]'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('is-on'), 2600); };


  /* Home section photos */
  const tilePh = { dates: '1773314863076-835e0bdbe3ea', lantern: '1639918065925-eb39272edda2', rehl: '1542816417-0983c9c9ad53' };
  $$('[data-tile]').forEach(t => { t.innerHTML = photo(tilePh[t.dataset.tile], 700); });
  $('[data-spot-img]').innerHTML = photo('1779599790541-2f50889661ed', 1000, 'الفانوس الخشبي');
  $('[data-gift-img]').innerHTML = photo('1734779203587-3cac80ff3a8c', 1000, 'هدايا مغلّفة');
  $('[data-ugc]').innerHTML = ['1766191738720-bae2f75e273f', '1639918063455-65e676f2ca60', '1771180616267-51e6673c1d1e', '1629738601425-494c3d6ba3e2', '1769791650175-6858ef4780bb', '1501275578-61eff411d8bf'].map(id => `<a href="#" aria-label="صورة من Instagram">${photo(id, 400)}</a>`).join('');
  $('[data-news]').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('شكراً! هنبعتلك أول ما يكون فيه جديد'); });

  /* Cart */
  const THRESHOLD = 1500;
  let cart = [], wrap = false;
  const totals = () => {
    const sub = cart.reduce((a, l) => a + l.q * l.p.p, 0);
    const was = cart.reduce((a, l) => a + l.q * (l.p.c || l.p.p), 0);
    const distinct = new Set(cart.map(l => l.p.id)).size;
    const off = distinct >= BUNDLE_MIN ? Math.round(sub * BUNDLE_OFF) : 0;
    return { sub, off, total: sub - off, saved: was - sub + off, distinct, count: cart.reduce((a, l) => a + l.q, 0) };
  };
  const renderCart = () => {
    const t = totals();
    $$('[data-count]').forEach(c => { if (c.textContent !== `(${t.count})`) { c.textContent = `(${t.count})`; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } });
    const body = $('[data-cart]'), foot = $('[data-cart-foot]');
    if (!t.count) {
      body.innerHTML = `<div class="empty"><img src="lamma-mark-brown.png" alt="" width="37" height="90"><p>سلتك فاضية لسه.</p><a href="#shop" class="btn" data-close>تسوّق المجموعة</a></div>`;
      foot.hidden = true; return;
    }
    const left = THRESHOLD - t.total, pct = Math.min(100, t.total * 100 / THRESHOLD);
    const nudge = t.distinct === BUNDLE_MIN - 1 ? `<p class="nudge">ضيف قطعة كمان وخد خصم ١٠٪ على السلة كلها</p>` : t.off ? `<p class="nudge nudge--ok">خصم الطقم ١٠٪ اتطبّق</p>` : '';
    const ups = P.filter(p => !cart.some(l => l.p.id === p.id)).slice(0, 2);
    body.innerHTML = `<div class="ship"><p>${left > 0 ? `فاضلك <span class="num">${money(left)}</span> على الشحن المجاني` : 'الشحن عليك مجاناً'}</p><div class="ship__track"><div class="ship__fill" style="width:${pct}%"></div></div></div>${nudge}` +
      cart.map((l, i) => `<div class="line"><div class="line__img">${img(l.p, 0, 200)}</div><div>
        <div class="line__top"><span>${l.p.t}</span><span class="num line__price">${money(l.p.p * l.q)}${l.p.c ? `<s>${money(l.p.c * l.q)}</s>` : ''}</span></div>
        <p class="line__sub">خشب ${l.v}</p>
        <div class="line__bottom"><div class="qty qty--sm"><button data-line="${i}" data-d="-1" aria-label="تقليل">${icon('minus')}</button><input value="${l.q}" readonly aria-label="الكمية"><button data-line="${i}" data-d="1" aria-label="زيادة">${icon('plus')}</button></div><button class="line__rm" data-rm="${i}">إزالة</button></div>
      </div></div>`).join('') +
      (ups.length ? `<div class="ups"><p class="ups__title">تكمّل اللمّة</p>${ups.map(p => `<div class="ups__item"><span class="ups__img">${img(p, 0, 120)}</span><span class="ups__name">${p.t}<span class="num">${money(p.p)}</span></span><button class="ups__add" data-add="${p.id}" aria-label="أضف ${p.t}">${icon('plus')}</button></div>`).join('')}</div>` : '') +
      `<label class="wrapopt"><input type="checkbox" data-wrap ${wrap ? 'checked' : ''}><span>غلّفها هدية مع كارت إهداء <em>مجاناً</em></span></label>`;
    $('[data-sums]').innerHTML = `${t.off ? `<p><span>المجموع</span><span class="num">${money(t.sub)}</span></p><p class="sums__off"><span>خصم الطقم ١٠٪</span><span class="num">−${money(t.off)}</span></p>` : ''}${t.saved > 0 ? `<p class="sums__saved"><span>إنت وفّرت</span><span class="num">${money(t.saved)}</span></p>` : ''}`;
    $('[data-sums]').hidden = !t.off && !(t.saved > 0);
    $('[data-total]').textContent = money(t.total);
    $('[data-eta-short]').textContent = etaShort;
    foot.hidden = false;
  };
  document.addEventListener('change', e => { if (e.target.matches('[data-wrap]')) wrap = e.target.checked; });
  const put = (pr, q = 1, v = 'طبيعي') => { const ex = cart.find(l => l.p.id === pr.id && l.v === v); ex ? ex.q += q : cart.push({ p: pr, q, v }); };
  const add = (pr, q = 1) => {
    const v = location.hash === '#product' && pr === current ? $('input[name="wood"]:checked').value : 'طبيعي';
    put(pr, q, v); renderCart(); openD('cart');
  };

  /* Build-your-set bundle */
  const BUNDLE = [1, 7, 4, 5, 3, 2];
  const bundleOn = new Set([1, 7, 4]);
  const renderBundle = () => {
    $('[data-bundle]').innerHTML = BUNDLE.map(id => { const pr = byId(id); const on = bundleOn.has(id);
      return `<li><label class="bitem${on ? ' is-on' : ''}"><input type="checkbox" data-bid="${id}" ${on ? 'checked' : ''}><span class="bitem__img">${img(pr, 0, 400)}<span class="bitem__tick">${icon('plus')}</span></span><span class="bitem__name">${pr.t}</span><span class="num bitem__price">${money(pr.p)}</span></label></li>`; }).join('');
    const sub = [...bundleOn].reduce((a, id) => a + byId(id).p, 0);
    const ok = bundleOn.size >= BUNDLE_MIN, total = ok ? Math.round(sub * (1 - BUNDLE_OFF)) : sub;
    $('[data-bundle-count]').textContent = `${bundleOn.size} قطع مختارة`;
    $('[data-bundle-was]').textContent = ok ? money(sub) : '';
    $('[data-bundle-total]').textContent = money(total);
    $('[data-bundle-hint]').textContent = ok ? `وفّرت ${money(sub - total)}` : `اختار ${BUNDLE_MIN - bundleOn.size} كمان عشان الخصم`;
    $('[data-bundle-add]').disabled = !bundleOn.size;
  };
  document.addEventListener('change', e => { const b = e.target.closest('[data-bid]'); if (b) { b.checked ? bundleOn.add(+b.dataset.bid) : bundleOn.delete(+b.dataset.bid); renderBundle(); } });
  renderBundle();
  renderCart();

  document.addEventListener('click', e => {
    const t = e.target;
    const o = t.closest('[data-open]'); if (o) { e.preventDefault(); openD(o.dataset.open); return; }
    if (t.closest('[data-close]') || t === scrim) closeD();
    const fl = t.closest('[data-filter]'); if (fl) { renderGrid(fl.dataset.filter); if (fl.classList.contains('tile')) { e.preventDefault(); $('#shop').scrollIntoView({ behavior: 'smooth' }); } }
    const pl = t.closest('[data-product]'); if (pl) { pairOn = {}; renderProduct(byId(pl.dataset.product)); }
    const a = t.closest('[data-add]'); if (a) { e.preventDefault(); add(P.find(p => p.id === +a.dataset.add)); }
    if (t.closest('[data-add-current]')) add(current, Math.max(1, +$('[data-qty]').value || 1));
    const st = t.closest('[data-step]'); if (st) { const q = $('[data-qty]'); q.value = Math.max(1, (+q.value || 1) + +st.dataset.step); }
    const th = t.closest('[data-thumb]'); if (th) showSlide(+th.dataset.thumb);
    const qd = t.closest('[data-q]'); if (qd) showQuote(+qd.dataset.q);
    const ln = t.closest('[data-line]'); if (ln) { const l = cart[+ln.dataset.line]; l.q += +ln.dataset.d; cart = cart.filter(x => x.q > 0); renderCart(); }
    const rm = t.closest('[data-rm]'); if (rm) { cart.splice(+rm.dataset.rm, 1); renderCart(); }
    if (t.closest('[data-bundle-add]')) { bundleOn.forEach(id => put(byId(id))); renderCart(); openD('cart'); }
    if (t.closest('[data-pair-add]')) { [current.id, ...PAIRS[current.id]].filter(id => id === current.id || pairOn[id]).forEach(id => put(byId(id), 1, id === current.id ? $('input[name="wood"]:checked').value : 'طبيعي')); renderCart(); openD('cart'); }
    if (t.closest('[data-checkout]')) toast('دي نسخة عرض للتصميم — الدفع هيشتغل على Shopify');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(); });

  /* Header border + sticky add to cart */
  const header = $('[data-header]'), sticky = $('[data-sticky]'), atc = $('[data-atc]');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 8);
    const on = location.hash === '#product' && atc.getBoundingClientRect().bottom < 0;
    sticky.classList.toggle('is-on', on); document.body.classList.toggle('sticky-on', on);
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* Views: #product shows the product page; any other hash is the home page */
  const route = () => {
    const h = location.hash, v = h === '#product' ? 'product' : 'home';
    $$('[data-view]').forEach(el => el.hidden = el.dataset.view !== v);
    closeD();
    if (!h || h === '#home' || h === '#product') scrollTo(0, 0);
    else { const el = document.getElementById(h.slice(1)); if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' })); }
    onScroll();
  };
  addEventListener('hashchange', route);
  route();
})();
