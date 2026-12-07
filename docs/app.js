/* LAMMA UI preview — sample data and interactions (mirrors the Shopify theme) */
(() => {
  const W = '#8A5634', D = '#4A2C1B', G = '#C9A23A', L = '#B98A5E';
  const art = {
    lantern: `<circle cx="100" cy="34" r="7" fill="none" stroke="${G}" stroke-width="2.5"/><path d="M78 62 100 42l22 20Z" fill="${D}"/><rect x="70" y="62" width="60" height="8" rx="1" fill="${W}"/><path d="M72 70h56l-4 110H76Z" fill="${W}"/><g stroke="${G}" stroke-width="1.6" fill="none"><path d="M100 82l14 16-14 16-14-16Z"/><path d="M100 122l14 16-14 16-14-16Z"/><path d="M100 102v40"/></g><rect x="66" y="180" width="68" height="10" rx="1" fill="${D}"/><rect x="74" y="190" width="52" height="18" rx="1" fill="${W}"/><circle cx="100" cy="118" r="5" fill="${G}" opacity=".8"/>`,
    rehl: `<path d="M56 205 128 70" stroke="${W}" stroke-width="14" stroke-linecap="round"/><path d="M144 205 72 70" stroke="${L}" stroke-width="14" stroke-linecap="round"/><path d="M60 118 Q100 136 140 118 L140 112 Q100 128 60 112Z" fill="${D}"/><path d="M64 112 Q100 96 100 120 Q100 96 136 112" fill="#f6ecdc" stroke="${D}" stroke-width="1.5"/><path d="M92 150l8-9 8 9-8 9Z" fill="none" stroke="${G}" stroke-width="1.4"/>`,
    burner: `<path d="M86 40c-8 10 8 14 0 24M100 30c-9 12 9 16 0 28M114 40c-8 10 8 14 0 24" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/><path d="M76 92q24-28 48 0Z" fill="${D}"/><circle cx="100" cy="66" r="4" fill="${G}"/><rect x="72" y="92" width="56" height="34" rx="1" fill="${W}"/><path d="M86 109h28M100 98v22" stroke="${G}" stroke-width="1.6"/><path d="M80 126h40l-10 40H90Z" fill="${D}"/><rect x="66" y="166" width="68" height="12" rx="1" fill="${W}"/><rect x="74" y="178" width="52" height="26" rx="1" fill="${L}"/>`,
    tray: `<ellipse cx="100" cy="160" rx="82" ry="30" fill="${D}"/><ellipse cx="100" cy="152" rx="82" ry="30" fill="${W}"/><ellipse cx="100" cy="150" rx="70" ry="23" fill="${L}"/><path d="M18 150q-8-14 6-20M182 150q8-14-6-20" stroke="${G}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="58" y="122" width="22" height="24" rx="3" fill="#fbf4e8"/><rect x="88" y="116" width="24" height="28" rx="3" fill="#fbf4e8"/><rect x="120" y="122" width="22" height="24" rx="3" fill="#fbf4e8"/>`,
    cups: `<rect x="96" y="54" width="8" height="140" rx="1" fill="${W}"/><path d="M60 204h80l-8-12H68Z" fill="${D}"/><g stroke="${W}" stroke-width="5" stroke-linecap="round"><path d="M100 84 66 96M100 84l34 12M100 130l-34 12M100 130l34 12"/></g><g fill="#fbf4e8" stroke="${G}" stroke-width="1.4"><path d="M54 98h24l-3 18H57Z"/><path d="M122 98h24l-3 18h-18Z"/><path d="M54 144h24l-3 18H57Z"/><path d="M122 144h24l-3 18h-18Z"/></g><circle cx="100" cy="50" r="5" fill="${G}"/>`,
    calendar: `<rect x="46" y="40" width="108" height="164" rx="2" fill="${W}"/><path d="M106 70a18 18 0 1 0 0 30 14 14 0 1 1 0-30Z" fill="${G}"/><g fill="#fbf4e8">${Array.from({ length: 30 }, (_, i) => `<rect x="${58 + (i % 6) * 15}" y="${112 + Math.floor(i / 6) * 16}" width="10" height="10" rx="1" ${i < 11 ? `fill="${G}"` : ''}/>`).join('')}</g><rect x="40" y="200" width="120" height="10" rx="1" fill="${D}"/>`,
    dates: `<ellipse cx="100" cy="176" rx="78" ry="22" fill="${D}"/><ellipse cx="100" cy="168" rx="78" ry="22" fill="${W}"/><ellipse cx="62" cy="150" rx="24" ry="9" fill="${L}"/><ellipse cx="100" cy="142" rx="24" ry="9" fill="${L}"/><ellipse cx="138" cy="150" rx="24" ry="9" fill="${L}"/><g fill="#5b2f17"><ellipse cx="56" cy="144" rx="7" ry="4"/><ellipse cx="68" cy="146" rx="7" ry="4"/><ellipse cx="94" cy="136" rx="7" ry="4"/><ellipse cx="106" cy="138" rx="7" ry="4"/></g><g fill="#e8d3a8"><circle cx="134" cy="145" r="4"/><circle cx="143" cy="147" r="4"/><circle cx="138" cy="141" r="4"/></g><path d="M100 120v-30" stroke="${W}" stroke-width="4"/><circle cx="100" cy="86" r="6" fill="${G}"/>`,
    water: `<rect x="60" y="70" width="80" height="128" rx="2" fill="none" stroke="${W}" stroke-width="7"/><path d="M84 92h32v10l6 10v70a6 6 0 0 1-6 6H84a6 6 0 0 1-6-6v-70l6-10Z" fill="#e4ecef" stroke="${D}" stroke-width="1.5"/><rect x="88" y="80" width="24" height="12" rx="1" fill="${G}"/><rect x="52" y="198" width="96" height="10" rx="1" fill="${D}"/>`
  };
  const P = [
    { id: 1, t: 'الفانوس الخشبي', s: 'إضاءة دافية بنقشة مشربية.', p: 1250, c: 1450, a: 'lantern', bg: '#EDE2D0', flag: 'الأكثر طلباً', stock: 6 },
    { id: 2, t: 'حامل المصحف', s: 'يتفك في ثواني ويتخزن مسطّح.', p: 950, a: 'rehl', bg: '#EAE0CF' },
    { id: 3, t: 'المبخرة', s: 'قاعدة معالجة ضد الحرارة.', p: 780, a: 'burner', bg: '#E8DCC8', flag: 'جديد' },
    { id: 4, t: 'صينية التقديم', s: 'بمقابض معدنية مطعّمة.', p: 1100, a: 'tray', bg: '#EFE6D7' },
    { id: 5, t: 'حامل الفناجين', s: 'يشيل ٤ فناجين قهوة.', p: 690, a: 'cups', bg: '#EAE0CF', flag: 'جديد' },
    { id: 6, t: 'تقويم رمضان', s: '٣٠ يوم للعيلة كلها.', p: 850, a: 'calendar', bg: '#EDE2D0' },
    { id: 7, t: 'طقم التمر', s: '٣ أطباق في قاعدة واحدة.', p: 1350, c: 1600, a: 'dates', bg: '#E8DCC8' },
    { id: 8, t: 'حامل المياه', s: 'لسفرة الإفطار.', p: 720, a: 'water', bg: '#EFE6D7' }
  ];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => `${n.toLocaleString('en-US')} ج.م`;
  const icon = id => `<svg class="icon"><use href="#i-${id}"/></svg>`;
  const img = (pr, bg = pr.bg) => `<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="200" height="250" fill="${bg}"/><ellipse cx="100" cy="214" rx="58" ry="5" fill="${D}" opacity=".1"/><g transform="translate(20 22) scale(.8)">${art[pr.a]}</g></svg>`;

  /* Hero: one object, a quiet arch behind it */
  $('[data-stage]').innerHTML = `<svg data-stage-svg viewBox="-260 -50 720 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="-400" y="-100" width="1000" height="600" fill="#EDE2D0"/>
    <g class="stage__obj">
      <path d="M40 260V110a60 60 0 0 1 120 0v150" fill="#E5D6BE"/>
      <path d="M52 260V112a48 48 0 0 1 96 0v148" fill="none" stroke="#D8C5A6" stroke-width=".8"/>
      <ellipse cx="100" cy="214" rx="46" ry="4" fill="${D}" opacity=".12"/>
      ${art.lantern}
    </g></svg>`;

  const fitStage = () => $('[data-stage-svg]').setAttribute('viewBox', innerWidth < 900 ? '-50 10 300 276' : '-260 -50 720 420');
  fitStage(); addEventListener('resize', fitStage);

  /* Cards */
  const priceHtml = pr => `<span>${money(pr.p)}</span>${pr.c ? `<s>${money(pr.c)}</s>` : ''}`;
  const card = pr => `<article class="card">
    <div class="card__img">${img(pr)}${pr.flag ? `<span class="card__flag">${pr.flag}</span>` : ''}<button class="btn card__add" data-add="${pr.id}">أضف للسلة</button></div>
    <div class="card__info"><h3 class="card__name"><a href="#product" data-product="${pr.id}">${pr.t}</a></h3><p class="price${pr.c ? ' price--sale' : ''}">${priceHtml(pr)}</p></div>
  </article>`;
  $('[data-grid]').innerHTML = P.map(card).join('');

  /* Product view */
  let current = P[0];
  const slides = pr => [pr.bg, '#E3D3B8', '#F3ECE0', '#DCC9AA'];
  const showSlide = i => {
    const bg = slides(current)[i];
    $('[data-main]').innerHTML = img(current, bg);
    $$('[data-thumb]').forEach(t => t.setAttribute('aria-current', t.dataset.thumb == i));
  };
  const renderProduct = pr => {
    current = pr;
    $('[data-thumbs]').innerHTML = slides(pr).map((bg, i) => `<button data-thumb="${i}" aria-label="صورة ${i + 1}">${img(pr, bg)}</button>`).join('');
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


  /* Home section art */
  const byArt = a => P.find(p => p.a === a);
  $$('[data-tile]').forEach(t => { t.innerHTML = img(byArt(t.dataset.tile), '#E6D8C1'); });
  $('[data-spot-img]').innerHTML = `<svg viewBox="-20 0 240 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="-40" width="300" height="250" fill="#EDE2D0"/><circle cx="100" cy="120" r="92" fill="#F4EBDD"/><ellipse cx="100" cy="212" rx="46" ry="4" fill="${D}" opacity=".12"/>${art.lantern}</svg>`;
  $('[data-gift-img]').innerHTML = `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="300" height="300" fill="#6A3F25"/><circle cx="150" cy="150" r="104" fill="#74472B"/><ellipse cx="150" cy="232" rx="78" ry="6" fill="#2A1A10" opacity=".3"/><rect x="82" y="128" width="136" height="104" fill="#EDE2D0"/><rect x="74" y="108" width="152" height="26" fill="#F7F2EA"/><rect x="142" y="108" width="16" height="124" fill="${G}"/><path d="M150 108c-26-30-50-14-36-2 8 7 24 4 36 2Zm0 0c26-30 50-14 36-2-8 7-24 4-36 2Z" fill="none" stroke="${G}" stroke-width="4"/><rect x="172" y="170" width="34" height="22" fill="#F7F2EA" transform="rotate(-8 189 181)"/><path d="M178 178h20M178 184h14" stroke="#B98A5E" stroke-width="1.5" transform="rotate(-8 189 181)"/></svg>`;
  const ugcBg = ['#E6D8C1', '#3A2518', '#EFE6D7', '#D9C6A6', '#4A2C1B', '#EDE2D0'];
  $('[data-ugc]').innerHTML = ['lantern', 'tray', 'dates', 'burner', 'cups', 'calendar'].map((a, i) => `<a href="#" aria-label="صورة من Instagram">${img(byArt(a), ugcBg[i])}</a>`).join('');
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
      cart.map((l, i) => `<div class="line"><div class="line__img">${img(l.p)}</div><div>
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
