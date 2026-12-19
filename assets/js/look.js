/* ==========================================================================
   زرار / BUTTON — look.js
   سكرول واحد بيقسّم الطقم لقطعه. القطعة بتدخل من تحت بنفس آلية السنيكرز،
   ولما تعدّي بتصغر وتقوم من مكانها، واللي بعدها بياخد مكانها.
   مفيش سحب من الإصبع: بنقرا مكان السكرول بس.
   ========================================================================== */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var BAGKEY = 'button-bag-v1';

  function prod(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function money(p) { return (!p || p.price == null || !KHET.prices) ? KHET.priceLabel : p.price + ' ج.م'; }

  /* القطعة الأساسية اللي ليها نفس الاسم (الألوان المولّدة بتاخد مواصفاتها منها) */
  function baseOf(p) {
    if (!p) return null;
    for (var i = 0; i < PRODUCTS.length; i++) {
      var q = PRODUCTS[i];
      if (q.cat === p.cat && q.name === p.name && q.sw !== 1) return q;
    }
    return p;
  }
  var HX = '<svg class="hx" width="34" height="38" viewBox="0 0 34 38" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="17,1.8 32.4,10 32.4,28 17,36.2 1.6,28 1.6,10"/></svg>';
  function icn(k) {
    var o = '<svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    if (k === 'fabric') return o + '<path d="M3 8c2.4 0 2.4 2 4.8 2S10.2 8 12.6 8s2.4 2 4.8 2S19.8 8 22 8"/><path d="M3 13.4c2.4 0 2.4 2 4.8 2s2.4-2 4.8-2 2.4 2 4.8 2 2.4-2 4.6-2"/><path d="M3 18.4h18"/></svg>';
    if (k === 'fit')    return o + '<path d="M4 12h16"/><path d="M7 9l-3 3 3 3"/><path d="M17 9l3 3-3 3"/></svg>';
    if (k === 'neck')   return o + '<path d="M8.4 4c0 4 1.6 6 3.6 6s3.6-2 3.6-6"/><path d="M4.4 20c0-5.6 3.4-9.4 7.6-9.4s7.6 3.8 7.6 9.4"/></svg>';
    if (k === 'waist')  return o + '<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M9 9v6M15 9v6"/></svg>';
    if (k === 'pocket') return o + '<path d="M6 5h12v7.5a6 6 0 01-12 0z"/><path d="M6 9.4h12"/></svg>';
    if (k === 'size')   return o + '<path d="M3 9h18v6H3z"/><path d="M7.5 9v3M12 9v3M16.5 9v3"/></svg>';
    if (k === 'sole')   return o + '<path d="M3 15.5c3.4-3.6 8-5.2 12-3.6 2.6 1 4 2.3 6 5.6"/><path d="M3 19h18"/></svg>';
    if (k === 'upper')  return o + '<circle cx="12" cy="12" r="7.2" stroke-dasharray="1.4 2.6"/></svg>';
    return o + '<path d="M6 5.5l11 4.2-11 4.3 11 4.2"/></svg>';
  }
  function specsOf(pid) {
    var p = prod(pid); if (!p) return null;
    if (p.cat === 'shoes') return (typeof SHOE_SPECS !== 'undefined') ? SHOE_SPECS : null;
    var b = baseOf(p);
    return (b && b.specs && b.specs.length) ? b.specs : null;
  }
  function descOf(pid) {
    var p = prod(pid); if (!p) return '';
    if (p.cat === 'shoes') {
      for (var i = 0; i < SHOES.length; i++) if (SHOES[i].id === pid) return SHOES[i].desc || '';
    }
    return p.desc || p.short || '';
  }
  function buildChips(pid) {
    var box = $('chips'); if (!box) return;
    var sp = specsOf(pid);
    if (!sp || !sp.length) { box.innerHTML = ''; return; }
    box.innerHTML = sp.map(function (x) {
      return '<span class="skchip"><span class="hexw">' + HX + icn(x.icon) + '</span><span class="sctx"><b>' + x.t + '</b><i>' + x.s + '</i></span></span>';
    }).join('');
  }
  function setDesc(txt) {
    var el = $('lndesc'); if (!el) return;
    el.textContent = txt || '';
  }

  /* القصّات الشفافة — الخلفية البيضا اتشالت عشان القطعة تقعد على أي لون */
  var PIECE = {
    'top-black': 'assets/img/piece-top-black.webp',
    'top-clay': 'assets/img/piece-top-clay.webp',
    'top-sand': 'assets/img/piece-top-sand.webp',
    'top-teal': 'assets/img/piece-top-teal.webp',
    'tee-black': 'assets/img/piece-tee-black.webp',
    'tee-clay': 'assets/img/piece-tee-clay.webp',
    'tee-sand': 'assets/img/piece-tee-sand.webp',
    'tee-teal': 'assets/img/piece-tee-teal.webp',
    'tee-white': 'assets/img/p-tee-white.jpg',
    'jeans-blue': 'assets/img/piece-jeans-blue.webp',
    'jeans-black': 'assets/img/piece-jeans-black.webp',
    'jeans-sand': 'assets/img/piece-jeans-sand.webp',
    'jeans-teal': 'assets/img/piece-jeans-teal.webp',
    'pants-black': 'assets/img/piece-pants-black.webp?v=2',
    'pants-teal': 'assets/img/piece-pants-teal.webp',
    'pants-sand': 'assets/img/piece-pants-sand.webp',
    'pants-clay': 'assets/img/piece-pants-clay.webp',
    'sneaker-white': 'assets/img/sn-white-hero.webp'
  };
  function latinOf(id) {
    if (LAT[id]) return LAT[id];
    var head = String(id).split('-')[0];
    return ({ tee: 'TEE', top: 'SLEEVE', pants: 'PANTS', jeans: 'JEANS' })[head] || 'PIECE';
  }
  var CW_OF = { 'أسود': 'ink', 'أبيض': 'paper', 'أزرق': 'indigo', 'تركواز': 'teal', 'رملي': 'sand', 'طوب': 'clay' };
  var LAT = { 'top-black': 'SLEEVE', 'tee-black': 'TEE', 'tee-white': 'TEE', 'jeans-blue': 'JEANS', 'pants-black': 'PANTS', 'pants-teal': 'PANTS', 'sneaker-white': 'ORIGIN' };
  var PAL_OF_SHOE = { 'sneaker-white': 'paper', 'sn-black': 'ink', 'sn-teal': 'teal', 'sn-rust': 'clay', 'sn-sand': 'sand' };

  /* ---------- نسخ الألوان لكل قطعة ---------- */
  var SHOEVAR = SHOES.map(function (s) {
    return { id: s.id, colour: s.colour, img: s.hero, cw: PAL_OF_SHOE[s.id] || 'paper', price: (prod(s.id) || {}).price, name: 'سنيكرز ' + s.name, sub: s.colour, latin: s.latin, desc: s.desc || '' };
  });
  function variantsOf(st) {
    if (st.shoe) return SHOEVAR;
    var base = prod(st.pid);
    if (!base) return null;
    var same = PRODUCTS.filter(function (q) { return q.cat === base.cat && q.name === base.name && q.story !== false; });
    return same.map(function (q) {
      return { id: q.id, colour: q.colour, img: PIECE[q.id] || q.images[0], cw: CW_OF[q.colour] || 'paper', price: q.price, name: q.name, sub: q.colour, latin: q.latin || latinOf(q.id), desc: q.desc || q.short || '' };
    });
  }

  /* ---------- الحالة ---------- */
  var stages = [], layers = [], N = 0, cur = -1, varBtns = [];
  var story = null, stick = null, stack = null, ghost = null, rail = null, prog = null, hint = null;

  function stageFor(pid) {
    var p = prod(pid); if (!p) return null;
    return { kind: 'piece', name: p.name, sub: p.colour, latin: p.latin || LAT[p.id] || latinOf(p.id),
      cw: CW_OF[p.colour] || 'paper', img: PIECE[p.id] || p.images[0],
      price: p.price, priceLabel: 'السعر', desc: p.desc || p.short || '', det: 'product.html?id=' + p.id,
      detText: 'التفاصيل', addText: 'ضيف للسلة', pid: p.id, shoe: p.cat === 'shoes' };
  }

  /* opts = { pins:[productIds], name, fig? }  — من غير fig مفيش مرحلة شخصية */
  function mount(opts) {
    story = $('story'); stick = $('stick'); stack = $('stack');
    pick = $('pick'); aPrev = $('lprev'); aNext = $('lnext'); heroEl = $('hero');
    /* الأسهم بتتحط هنا لأن العناصر بتتقرا جوه mount مش قبلها */
    if (aPrev && !aPrev.dataset.wired) {
      aPrev.dataset.wired = '1';
      aPrev.addEventListener('click', function () {
        var st = stages[cur];
        if (st && st.vars && st.vcur > 0) pickVar(st.vcur - 1, -1);   /* سهم اليمين */
      });
    }
    if (aNext && !aNext.dataset.wired) {
      aNext.dataset.wired = '1';
      aNext.addEventListener('click', function () {
        var st = stages[cur];
        if (st && st.vars && st.vcur < st.vars.length - 1) pickVar(st.vcur + 1, 1);  /* سهم الشمال */
      });
    }
    ghost = $('ghost'); rail = $('rail'); prog = $('lprog'); hint = $('lhint');
    if (!story) return;
    opts = opts || {};
    /* مسرح اللوك: بياخد ارتفاع صورة الموديل نفسها */
    if (heroEl) heroEl.classList.toggle('figstage', !!opts.fig);
    var pins = opts.pins || [];
    stages = [];
    if (opts.fig) {
      var total = 0;
      pins.forEach(function (pid) { var p = prod(pid); if (p && p.price) total += p.price; });
      stages.push({ kind: 'look', name: opts.name || 'اللوك', sub: AR(pins.length) + ' قطع',
        latin: 'LOOK', cw: 'paper', fig: true, img: opts.fig, price: total || null,
        priceLabel: 'مجموع ' + AR(pins.length) + ' قطع',
        det: 'index.html', detText: 'كل اللوكات', addText: 'شوف المتجر', pid: null });
    }
    pins.forEach(function (pid) { var s = stageFor(pid); if (s) stages.push(s); });
    if (!stages.length) return;
    stages.forEach(function (st) {
      st.vars = variantsOf(st); st.vcur = 0;
      if (st.vars) st.vars.forEach(function (v, k) { if (v.id === st.pid) st.vcur = k; });
    });
    N = stages.length;
    stack.innerHTML = '';
    layers = stages.map(function (s) {
      var d = document.createElement('div');
      d.className = 'lpiece' + (s.fig ? ' fig' : '');
      var im = new Image();
      im.src = s.img; im.alt = s.name; im.decoding = 'async';
      im.addEventListener('load', function () { fitGhost(); });
      d.appendChild(im);
      stack.appendChild(d);
      return d;
    });
    layers[0].style.opacity = 1;
    if (prog) {
      prog.innerHTML = '';
      for (var j = 0; j < N; j++) prog.appendChild(document.createElement('i'));
    }
    cur = -1; curCw = '';
    attachSwipe(heroEl); attachSwipe(rail);
    setCw(stages[0].cw);
    setActive(0);
    story.style.height = (N * (stick.offsetHeight || 1)) + 'px';
    measure();
    watchEntrance();
  }
  window.LookStory = { mount: mount };

  /* ---------- شريط ألوان السنيكرز ---------- */
  var varBtns = [];
  var pick = null, aPrev = null, aNext = null;
  function updateArrows() {
    var st = stages[cur];
    var n = (st && st.vars) ? st.vars.length : 0;
    if (aPrev) aPrev.disabled = !n || !st || st.vcur <= 0;
    if (aNext) aNext.disabled = !n || !st || st.vcur >= n - 1;
  }
  function buildRail(i) {
    var st = stages[i];
    rail.innerHTML = ''; varBtns = [];
    if (!st.vars) return;
    st.vars.forEach(function (v, k) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'dot' + (k === st.vcur ? ' on' : '');
      b.dataset.id = v.id;
      b.setAttribute('aria-label', v.colour);
      b.setAttribute('aria-pressed', String(k === st.vcur));
      b.innerHTML = '<img src="' + v.img + '" alt=""><em>' + v.colour + '</em>';
      b.addEventListener('click', function () { pickVar(k); });
      rail.appendChild(b); varBtns.push(b);
    });
    var on = rail.querySelector('.dot.on');
    centerIn(on, rail);
    updateArrows();
  }
  /* تمرير أفقي بس: scrollIntoView كان بيسحب الصفحة كلها لفوق عند التحميل */
  function centerIn(el, box) {
    if (!el || !box) return;
    var a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    box.scrollLeft += (a.left - b.left) - (box.clientWidth - a.width) / 2;
  }
  function applyVar(k, dir) {
    var st = stages[cur];
    if (!st || !st.vars || !st.vars[k]) return;
    st.vcur = k;
    var v = st.vars[k];
    st.img = v.img; st.cw = v.cw; st.sub = v.sub; st.price = v.price; st.desc = v.desc;
    if (v.latin && v.latin !== st.latin) { st.latin = v.latin; swapGhost(v.latin); }
    slidePiece(v, k, dir);
    pulseShadow(curImg());
    varBtns.forEach(function (b, j) {
      var on = j === k;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    var on = varBtns[k];
    centerIn(on, rail);
    setCw(v.cw);
    if ($('sb')) $('sb').textContent = v.sub;
    if ($('prc')) $('prc').textContent = money(v.price ? { price: v.price } : null);
    setDesc(v.desc);
    updateArrows();
    fitGhost();
  }
  /* نفس حركة صفحة السنيكرز بالظبط: القديمة تلف وتخرج، والجديدة تدخل وراها */
  var pBusy = false;
  function slidePiece(v, k, dirIn) {
    var st = stages[cur];
    var layer = layers[cur];
    var im = curImg();
    if (!layer || !im) return;
    /* الاتجاه بيتبع اللي اتضغط: يمين = يمين، شمال = شمال */
    var dir = (dirIn === -1) ? -1 : 1;
    st.lastK = k;
    im.getAnimations().forEach(function (a) { a.cancel(); });
    im.style.transform = ''; im.style.opacity = '';

    if (RM || !layer.animate) { im.src = v.img; return; }

    /* صورة قديمة فوق الجديدة، تخرج بنفس حركة السنيكرز */
    var lr = layer.getBoundingClientRect(), ir = im.getBoundingClientRect();
    var old = im.cloneNode(false);
    old.className = (im.className ? im.className + ' ' : '') + 'swclone';
    old.style.cssText = 'position:absolute;z-index:2;pointer-events:none;object-fit:contain;' +
      'left:' + (ir.left - lr.left) + 'px;top:' + (ir.top - lr.top) + 'px;' +
      'width:' + ir.width + 'px;height:' + ir.height + 'px';
    layer.appendChild(old);
    old.animate([{ transform: 'none', opacity: 1 },
      { transform: 'translateX(' + (-dir * 34) + '%) rotate(' + (-dir * 16) + 'deg)', opacity: 0 }],
      { duration: 476, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' });
    setTimeout(function () { if (old.parentNode) old.remove(); }, 980);

    im.src = v.img;
    im.animate([{ transform: 'translateX(' + (dir * 30) + '%) rotate(' + (dir * 14) + 'deg)', opacity: 0 },
      { opacity: 1, offset: .35 },
      { transform: 'none', opacity: 1 }],
      { duration: 1148, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'backwards' });
  }
  /* نبض الظل مع كل تبديل لون — زي صفحة السنيكرز */
  function pulseShadow(im) {
    if (!im || RM || !im.animate) return;
    im.animate([
      { filter: 'drop-shadow(0 14px 18px rgba(0,0,0,.30))' },
      { filter: 'drop-shadow(0 34px 34px rgba(0,0,0,.55))' },
      { filter: 'drop-shadow(0 14px 18px rgba(0,0,0,.30))' }
    ], { duration: 1540, easing: 'ease-in-out' });
  }

  /* دخول القطعة مرة واحدة أول ما القسم يبان: طلعة بأوفرشوت */
  var entered = false;
  function entrance() {
    if (entered || RM) { entered = true; return; }
    var im = curImg();
    if (!im) { requestAnimationFrame(entrance); return; }
    entered = true;
    if (im.animate) {
      im.animate([
        { opacity: 0, transform: 'translateY(-14%) scale(.94) rotate(-4deg)' },
        { opacity: 1, offset: .35 },
        { transform: 'translateY(1.2%) scale(1.005) rotate(.4deg)', offset: .72 },
        { opacity: 1, transform: 'translateY(0) scale(1) rotate(0deg)' }
      ], { duration: 2100, delay: 532, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'backwards' });
    }
    if (ghost) {
      [].slice.call(ghost.querySelectorAll('.ch')).forEach(function (c, k) {
        c.getAnimations().forEach(function (a) { a.cancel(); });
        c.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
          { duration: 1400, delay: 168 + k * 63, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      });
    }
  }
  function watchEntrance() {
    var target = stick || story;
    if (!target || !window.IntersectionObserver) { entrance(); return; }
    /* لو المسرح ظاهر أصلًا أول ما الصفحة تفتح، الدخول يبدأ فورًا */
    var r = target.getBoundingClientRect(), vh = window.innerHeight || 1;
    var vis = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    if (vis / Math.max(1, r.height) >= .35) { entrance(); return; }
    var io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) {
        if (es[i].isIntersecting) { entrance(); io.disconnect(); break; }
      }
    }, { threshold: .35 });
    io.observe(target);
  }

  function pickVar(k, dir) {
    var st = stages[cur];
    if (!st) return;
    /* نفس اللون المختار: مفيش لفة تانية */
    if (st.lastK != null && k === st.vcur) return;
    /* الدوت اللي على يمين الحالي رقمه أقل (الشريط RTL) = لفة يمين */
    var d = (dir === -1 || dir === 1) ? dir : (k < st.vcur ? -1 : 1);
    applyVar(k, d);
  }

  /* ---------- الثيم ---------- */
  /* --u ممكن تكون clamp، فبنقيسها بالبكسل مرة واحدة */
  var UP = 1;
  (function () {
    var probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;width:calc(1000 * var(--u))';
    document.body.appendChild(probe);
    UP = (probe.offsetWidth / 1000) || 1;
    probe.remove();
  })();

  var curCw = '';
  var EMBED = !!window.LOOK_STORY_EMBED;
  var PAL = ['--bg', '--surface', '--ink', '--ink2', '--muted', '--line', '--pill', '--accent', '--accent-ink'];

  /* بنقرا باليت اللون من نفس متغيرات الموقع، من غير ما نكتبها تاني هنا */
  function paletteOf(name) {
    var prev = root.getAttribute('data-cw'), out = {};
    root.setAttribute('data-cw', name);
    var cs = getComputedStyle(root);
    for (var i = 0; i < PAL.length; i++) out[PAL[i]] = cs.getPropertyValue(PAL[i]).trim();
    if (prev) root.setAttribute('data-cw', prev); else root.removeAttribute('data-cw');
    return out;
  }

  /* الصفحة بتاخد لون القطعة بس وهي جوه الاستوري، وبترجع للونها فوق */
  var pageCwSaved = null;
  function syncPageCw() {
    var sec = $('story'); if (!sec) return;
    var hdr = document.querySelector('.hdr');
    var hh = hdr ? hdr.offsetHeight : 0;
    var on = sec.getBoundingClientRect().top <= hh;
    if (on) {
      var want = sec.getAttribute('data-pal');
      if (!want) return;
      if (pageCwSaved === null) pageCwSaved = root.getAttribute('data-cw') || '';
      if (root.getAttribute('data-cw') !== want) root.setAttribute('data-cw', want);
    } else {
      if (pageCwSaved === null) return;
      if (pageCwSaved) root.setAttribute('data-cw', pageCwSaved); else root.removeAttribute('data-cw');
      pageCwSaved = null;
    }
  }

  function setCw(name) {
    if (!name || name === curCw) return;
    curCw = name;
    /* باليت واحد على الصفحة كلها: المتغيرات بتتغيّر على html بس،
       فكل عنصر (المسرح والهيدر والفوتر) بيتحرّك في نفس الحركة */
    var sec = $('story');
    if (sec) sec.setAttribute('data-pal', name);
    /* على الصفحة اللي فيها القسم مدمج، لون الصفحة بيتغيّر بس والقسم في الشاشة */
    if (EMBED) { syncPageCw(); return; }
    root.setAttribute('data-cw', name);
  }

  /* ---------- الكلمة الكبيرة ورا القطعة ---------- */
  function buildGhost(txt) {
    if (!ghost) return;
    var t = String(txt || '');
    ghost.innerHTML = '';
    t.split('').forEach(function (c) {
      var sp = document.createElement('span');
      sp.className = 'ch';
      sp.textContent = c === ' ' ? '\u00A0' : c;
      ghost.appendChild(sp);
    });
    fitGhost();
  }
  /* نفس حركة صفحة السنيكرز: الحروف تخرج من تحت وتدخل من تحت بتتابع */
  var gTok = 0;
  function swapGhost(txt) {
    if (!ghost) return;
    var tok = ++gTok;
    if (RM) { buildGhost(txt); return; }
    var old = [].slice.call(ghost.querySelectorAll('.ch'));
    if (!old.length) { buildGhost(txt); return; }
    var anims = old.map(function (c, k) {
      return c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(110%)' }],
        { duration: 420, delay: k * 20, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    });
    Promise.all(anims.map(function (a) { return a.finished.catch(function () {}); })).then(function () {
      if (tok !== gTok) return;
      buildGhost(txt);
      [].slice.call(ghost.querySelectorAll('.ch')).forEach(function (c, k) {
        c.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
          { duration: 1400, delay: k * 56, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      });
    });
  }
  function fitGhost() {
    var st = $('hero'), im = curImg();
    if (!st || !ghost) return;
    /* b جوه جريد، فبياخد عرض الحاوية. لازم inline-block عشان نقيس عرض الكلمة نفسها */
    var prevDisp = ghost.style.display;
    ghost.style.display = 'inline-block';
    ghost.style.fontSize = '100px';
    var w = ghost.getBoundingClientRect().width || 1;
    var h = (im && im.getBoundingClientRect().height) || 300;
    var avail = Math.max(120, st.clientWidth * 0.99);
    var fit = 100 * avail / w;
    /* الكلمة بتاخد عرض المسرح بالكامل — وإلا بتبان شرايط رمادية ورا القطعة */
    var fs = Math.min(fit, h * 0.85);
    ghost.style.fontSize = fs.toFixed(1) + 'px';
    ghost.style.display = prevDisp || '';
  }

  /* ---------- النصوص المقنّعة ---------- */
  function slide(el, txt) {
    if (!el) return;
    if (RM) { el.textContent = txt; return; }
    var tok = el.__tok = (el.__tok || 0) + 1;
    el.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-105%)', opacity: 0 }],
      { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished.then(function () {
      if (el.__tok !== tok) return;
      el.textContent = txt;
      el.animate([{ transform: 'translateY(105%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
        { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    });
  }

  /* ---------- المرحلة النشطة ---------- */
  var cur = -1;
  function setActive(i) {
    if (i === cur) return;
    cur = i;
    var s = stages[i];
    setCw(s.cw);
    swapGhost(s.latin);
    if ($('num')) $('num').textContent = AR(i + 1);
    if ($('nm')) $('nm').textContent = s.name;
    if ($('sb')) $('sb').textContent = s.sub;
    if ($('prc')) $('prc').textContent = money(s.price ? { price: s.price } : null);
    resetImgs();
    buildRail(i);
    buildChips(s.pid);
    setDesc(s.desc);
    document.title = s.name + ' — زرار';
    if (prog) [].forEach.call(prog.children, function (b, j) { b.style.background = j === i ? 'var(--ink)' : 'var(--line)'; });
  }

  /* ---------- السكرول ---------- */
  var storyTop = 0, span = 1, ticking = false;
  function measure() {
    var vh = stick.offsetHeight || 1;
    story.style.height = (N * vh) + 'px';
    var r = story.getBoundingClientRect();
    storyTop = r.top + window.scrollY;
    span = Math.max(1, story.offsetHeight - vh);
    fitGhost();
    paint();
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function paint() {
    ticking = false;
    var p = clamp((window.scrollY - storyTop) / span, 0, 1) * (N - 1);
    for (var i = 0; i < N; i++) {
      var local = p - i;
      var e = 1 - Math.pow(1 - clamp((local + 0.55) / 0.55, 0, 1), 2);   /* داخل */
      var x = clamp((local - 0.28) / 0.47, 0, 1); x = Math.pow(x, 1.6);  /* خارج */
      var ty = (1 - e) * 46 - x * 52;
      var sc = 0.93 + 0.07 * e - 0.26 * x;
      var op = Math.min(1, e * 1.6) * (1 - x);
      var el = layers[i];
      if (RM) {
        el.style.transform = 'none';
        el.style.opacity = op;
      } else {
        el.style.transform = 'translate3d(0,' + ty.toFixed(2) + '%,0) scale(' + sc.toFixed(3) + ') rotate(' + ((1 - e) * -2.2 + x * 1.4).toFixed(2) + 'deg)';
        el.style.opacity = op.toFixed(3);
      }
    }
    var act = Math.max(0, Math.min(N - 1, Math.floor(p + 0.45)));
    if (act !== cur) setActive(act);
    if (hint) hint.classList.toggle('off', p > 0.18);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }

  /* ---------- المقاسات والسلة ---------- */
  function bagGet() { try { return JSON.parse(localStorage.getItem(BAGKEY) || '[]'); } catch (e) { return []; } }
  function bagSet(b) { try { localStorage.setItem(BAGKEY, JSON.stringify(b)); } catch (e) {} if (window.BTN && BTN.paintBag) BTN.paintBag(); }
  var sheet = $('lsheet') || $('sheet'), sheetBody = $('lsheetbody') || $('sheetbody'), chosen = null, tt;
  function openSheet(html) { sheetBody.innerHTML = html; sheet.classList.add('on'); sheet.setAttribute('aria-hidden', 'false'); }
  function closeSheet() { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); }
  sheet.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeSheet(); });
  function say(t) {
    var el = $('ltoast') || $('toast'); el.textContent = t; el.classList.add('on');
    clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('on'); }, 1800);
  }
  function openSizes(p) {
    chosen = null;
    var list = p.sizes || SIZES;
    openSheet('<h3>' + p.name + ' — ' + p.colour + '</h3><p>' + money(p) + ' · اختار المقاس</p>' +
      '<div class="lsizes" id="sz">' + list.map(function (s) {
        return '<button type="button" data-s="' + s + '" aria-pressed="false">' + AR(s) + '</button>';
      }).join('') + '</div><button class="lgo" id="go" type="button">ضيف للسلة</button>');
    $('sz').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      chosen = b.dataset.s;
      [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
    $('go').addEventListener('click', function () {
      if (!chosen) {
        $('sz').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 280 });
        return;
      }
      var b = bagGet(), line = b.filter(function (l) { return l.id === p.id && l.size === chosen; })[0];
      if (line) line.qty++; else b.push({ id: p.id, size: chosen, qty: 1 });
      bagSet(b); closeSheet(); say('اتضاف للسلة · مقاس ' + AR(chosen));
    });
  }
  var detBtn = $('det');
  if (detBtn) detBtn.addEventListener('click', function () {
    var s = stages[cur];
    if (!s) return;
    if (s.kind === 'look') { location.href = 'shop.html'; return; }
    var p = prod(s.pid); if (p) openSizes(p);
  });
  $('add').addEventListener('click', function () {
    var s = stages[cur];
    if (!s) return;
    if (s.kind === 'look') { location.href = 'shop.html'; return; }
    var p = prod(s.pid);
    if (p) openSizes(p);
  });


  /* ---------- سحب أفقي: بيغيّر اللون والقطعة بتتحرك في اتجاه السحب ---------- */
  var heroEl = null, swBusy = false;
  function heroW() { return (heroEl && heroEl.clientWidth) || 320; }
  function curImg() { var l = layers[cur]; return l ? l.querySelector('img') : null; }
  function resetImgs() {
    for (var i = 0; i < layers.length; i++) {
      var im = layers[i].querySelector('img');
      if (im) { im.getAnimations().forEach(function (a) { a.cancel(); }); im.style.transform = ''; im.style.opacity = ''; }
      var ex = layers[i].querySelector('.swclone');
      if (ex) ex.remove();
    }
  }
  function followDrag(dx) {
    var im = curImg(); if (!im) return;
    var w = heroW(), lim = w * 0.95;
    var d = Math.max(-lim, Math.min(lim, dx));
    var k = 1 - Math.min(0.06, Math.abs(d) / w * 0.12);
    im.style.transform = 'translate3d(' + d.toFixed(1) + 'px,0,0) scale(' + k.toFixed(3) + ')';
    im.style.opacity = String(1 - Math.min(0.35, Math.abs(d) / w * 0.55));
  }
  function springBack() {
    var im = curImg(); if (!im) return;
    im.animate([{ transform: im.style.transform || 'none', opacity: im.style.opacity || '1' },
                { transform: 'translate3d(0,0,0) scale(1)', opacity: 1 }],
      { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = function () {
      im.style.transform = ''; im.style.opacity = '';
    };
  }
  function swipeTo(dir) {
    var st = stages[cur];
    if (!st || !st.vars || !st.vars.length) return;
    var k = st.vcur + (dir < 0 ? 1 : -1);
    if (k < 0 || k >= st.vars.length) { springBack(); return; }
    var im = curImg();
    if (im) { im.getAnimations().forEach(function (a) { a.cancel(); }); im.style.transform = ''; im.style.opacity = ''; }
    applyVar(k, dir < 0 ? 1 : -1);
  }
  var swallowClick = false;
  function attachSwipe(el) {
    if (!el) return;
    var sx = 0, sy = 0, dx = 0, active = false, horiz = false, pid = null, t0 = 0;
    el.addEventListener('pointerdown', function (e) {
      if (swBusy) return;
      var st = stages[cur];
      if (!st || !st.vars || !st.vars.length) return;
      if (e.target.closest && e.target.closest('.arw')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      active = true; horiz = false; dx = 0; sx = e.clientX; sy = e.clientY; t0 = performance.now(); pid = e.pointerId;
    }, { passive: true });
    el.addEventListener('pointermove', function (e) {
      if (!active || e.pointerId !== pid) return;
      var ddx = e.clientX - sx, ddy = e.clientY - sy;
      if (!horiz) {
        if (Math.abs(ddx) < 8 && Math.abs(ddy) < 8) return;
        if (Math.abs(ddy) > Math.abs(ddx)) { active = false; return; }
        horiz = true;
        try { el.setPointerCapture(pid); } catch (err) {}
      }
      dx = ddx;
    }, { passive: true });
    var end = function (e) {
      if (!active || e.pointerId !== pid) return;
      active = false;
      if (!horiz) return;
      horiz = false;
      var w = heroW(), dt = Math.max(1, performance.now() - t0), vel = Math.abs(dx) / dt;
      var go = Math.abs(dx) >= Math.max(42, w * 0.14) || (Math.abs(dx) >= Math.max(32, w * 0.09) && vel > 0.7);
      swallowClick = true;
      setTimeout(function () { swallowClick = false; }, 420);
      if (go) swipeTo(dx < 0 ? -1 : 1); else springBack();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', function (e) {
      if (!active || e.pointerId !== pid) return;
      active = false;
      if (horiz) { horiz = false; springBack(); }
    });
  }
  document.addEventListener('click', function (e) {
    if (swallowClick && e.target.closest && e.target.closest('#rail')) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  /* ---------- أسهم صف الألوان ---------- */

  /* ---------- تشغيل ---------- */
  addEventListener('scroll', onScroll, { passive: true });
  if (EMBED) addEventListener('scroll', syncPageCw, { passive: true });
  addEventListener('resize', function () { if (story) measure(); });
  addEventListener('orientationchange', function () { setTimeout(function () { if (story) measure(); }, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (story) { fitGhost(); measure(); } });
  var yr = $('yr'); if (yr) yr.textContent = new Date().getFullYear();

  if (!window.LOOK_STORY_EMBED) {
    var q = new URLSearchParams(location.search);
    var wantId = q.get('id') || 'look-1';
    var li = 0, look = null;
    for (var i = 0; i < LOOKS.length; i++) { if (LOOKS[i].id === wantId) { li = i; look = LOOKS[i]; } }
    if (!look) { li = 0; look = LOOKS[0]; }
    /* الصورة بتيجي مع اللوك نفسه، عشان الموديلين ثابتين */
    mount({ name: look.name, fig: look.fig || 'assets/img/fig-1.webp?v=2',
            pins: look.pins.map(function (p) { return p.product; }) });
  }
})();
