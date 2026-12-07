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
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => `${n.toLocaleString('en-US')} ج.م`;
  const icon = id => `<svg class="icon"><use href="#i-${id}"/></svg>`;
  /* Photos: Unsplash (free licence), served from their CDN */
  const src = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
  const photo = (id, w = 700, alt = '', eager = false) => `<img class="ph" src="${src(id, w)}" srcset="${src(id, Math.round(w / 2))} ${Math.round(w / 2)}w, ${src(id, w)} ${w}w, ${src(id, w * 2)} ${w * 2}w" sizes="(max-width: 899px) 100vw, 50vw" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const img = (pr, i = 0, w = 700) => photo(pr.ph[i], w, pr.t);

  $('[data-stage]').innerHTML = photo('1612176894219-8493bf9b9b1c', 1200, 'فانوس رمضان مضيء', true);

  /* Cards */
  const priceHtml = pr => `<span>${money(pr.p)}</span>${pr.c ? `<s>${money(pr.c)}</s>` : ''}`;
  const card = pr => `<article class="card">
    <div class="card__img">${img(pr)}${pr.flag ? `<span class="card__flag">${pr.flag}</span>` : ''}<button class="btn card__add" data-add="${pr.id}">أضف للسلة</button></div>
    <div class="card__info"><h3 class="card__name"><a href="#product" data-product="${pr.id}">${pr.t}</a></h3><p class="price${pr.c ? ' price--sale' : ''}">${priceHtml(pr)}</p></div>
  </article>`;
  $('[data-grid]').innerHTML = P.map(card).join('');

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
    $('[data-qty]').value = 1;
  };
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

  /* Drawers */
  const scrim = $('[data-scrim]');
  const openD = id => { closeD(); $('#' + id).classList.add('is-on'); scrim.classList.add('is-on'); document.body.classList.add('lock'); };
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
  let cart = [];
  const renderCart = () => {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const total = cart.reduce((a, l) => a + l.q * l.p.p, 0);
    $$('[data-count]').forEach(c => c.textContent = `(${count})`);
    const body = $('[data-cart]'), foot = $('[data-cart-foot]');
    if (!count) {
      body.innerHTML = `<div class="empty"><img src="lamma-mark-brown.png" alt="" width="37" height="90"><p>سلتك فاضية لسه.</p><a href="#shop" class="btn" data-close>تسوّق المجموعة</a></div>`;
      foot.hidden = true; return;
    }
    const left = THRESHOLD - total, pct = Math.min(100, total * 100 / THRESHOLD);
    body.innerHTML = `<div class="ship"><p>${left > 0 ? `فاضلك <span class="num">${money(left)}</span> على الشحن المجاني` : 'الشحن عليك مجاناً'}</p><div class="ship__track"><div class="ship__fill" style="width:${pct}%"></div></div></div>` +
      cart.map((l, i) => `<div class="line"><div class="line__img">${img(l.p, 0, 200)}</div><div>
        <div class="line__top"><span>${l.p.t}</span><span class="num">${money(l.p.p * l.q)}</span></div>
        <p class="line__sub">خشب ${l.v}</p>
        <div class="line__bottom"><div class="qty qty--sm"><button data-line="${i}" data-d="-1" aria-label="تقليل">${icon('minus')}</button><input value="${l.q}" readonly aria-label="الكمية"><button data-line="${i}" data-d="1" aria-label="زيادة">${icon('plus')}</button></div><button class="line__rm" data-rm="${i}">إزالة</button></div>
      </div></div>`).join('');
    $('[data-total]').textContent = money(total);
    foot.hidden = false;
  };
  const add = (pr, q = 1) => {
    const v = location.hash === '#product' && pr === current ? $('input[name="wood"]:checked').value : 'طبيعي';
    const ex = cart.find(l => l.p.id === pr.id && l.v === v);
    ex ? ex.q += q : cart.push({ p: pr, q, v });
    renderCart(); openD('cart');
  };
  renderCart();

  document.addEventListener('click', e => {
    const t = e.target;
    const o = t.closest('[data-open]'); if (o) { e.preventDefault(); openD(o.dataset.open); return; }
    if (t.closest('[data-close]') || t === scrim) closeD();
    const pl = t.closest('[data-product]'); if (pl) renderProduct(P.find(p => p.id === +pl.dataset.product));
    const a = t.closest('[data-add]'); if (a) { e.preventDefault(); add(P.find(p => p.id === +a.dataset.add)); }
    if (t.closest('[data-add-current]')) add(current, Math.max(1, +$('[data-qty]').value || 1));
    const st = t.closest('[data-step]'); if (st) { const q = $('[data-qty]'); q.value = Math.max(1, (+q.value || 1) + +st.dataset.step); }
    const th = t.closest('[data-thumb]'); if (th) showSlide(+th.dataset.thumb);
    const qd = t.closest('[data-q]'); if (qd) showQuote(+qd.dataset.q);
    const ln = t.closest('[data-line]'); if (ln) { const l = cart[+ln.dataset.line]; l.q += +ln.dataset.d; cart = cart.filter(x => x.q > 0); renderCart(); }
    const rm = t.closest('[data-rm]'); if (rm) { cart.splice(+rm.dataset.rm, 1); renderCart(); }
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
