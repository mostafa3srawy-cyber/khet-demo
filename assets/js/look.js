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
    return { id: s.id, colour: s.colour, img: s.hero, cw: PAL_OF_SHOE[s.id] || 'paper', price: (prod(s.id) || {}).price, name: 'سنيكرز ' + s.name, sub: s.colour };
  });
  function variantsOf(st) {
    if (st.shoe) return SHOEVAR;
    var base = prod(st.pid);
    if (!base) return null;
    var same = PRODUCTS.filter(function (q) { return q.cat === base.cat && q.name === base.name && q.story !== false; });
    return same.map(function (q) {
      return { id: q.id, colour: q.colour, img: PIECE[q.id] || q.images[0], cw: CW_OF[q.colour] || 'paper', price: q.price, name: q.name, sub: q.colour };
    });
  }

  /* ---------- الحالة ---------- */
  var stages = [], layers = [], N = 0, cur = -1, varBtns = [];
  var story = null, stick = null, stack = null, ghost = null, rail = null, prog = null, hint = null;

  function stageFor(pid) {
    var p = prod(pid); if (!p) return null;
    return { kind: 'piece', name: p.name, sub: p.colour, latin: LAT[p.id] || 'PIECE',
      cw: CW_OF[p.colour] || 'paper', img: PIECE[p.id] || p.images[0],
      price: p.price, priceLabel: 'السعر', det: 'product.html?id=' + p.id,
      detText: 'التفاصيل', addText: 'ضيف للسلة', pid: p.id, shoe: p.cat === 'shoes' };
  }

  /* opts = { pins:[productIds], name, fig? }  — من غير fig مفيش مرحلة شخصية */
  function mount(opts) {
    story = $('story'); stick = $('stick'); stack = $('stack');
    ghost = $('ghost'); rail = $('rail'); prog = $('lprog') || $('prog'); hint = $('lhint') || $('hint');
    if (!story) return;
    opts = opts || {};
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
      d.appendChild(im);
      stack.appendChild(d);
      return d;
    });
    layers[0].style.opacity = 1;
    prog.innerHTML = '';
    for (var j = 0; j < N; j++) prog.appendChild(document.createElement('i'));
    cur = -1; curCw = '';
    buildGhost(stages[0].latin);
    setCw(stages[0].cw);
    setActive(0);
    story.style.height = (N * (stick.offsetHeight || 1)) + 'px';
    measure();
  }
  window.LookStory = { mount: mount };

  /* ---------- شريط ألوان السنيكرز ---------- */
  var varBtns = [];
  function buildRail(i) {
    var st = stages[i];
    rail.innerHTML = ''; varBtns = [];
    if (!st.vars) return;
    st.vars.forEach(function (v, k) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'lsh';
      b.setAttribute('aria-label', v.colour);
      b.setAttribute('aria-pressed', String(k === st.vcur));
      b.style.setProperty('--sw', (prod(v.id) || {}).hex || '#888');
      b.innerHTML = '<span class="dot"></span>';
      b.addEventListener('click', function () { pickVar(k); });
      rail.appendChild(b); varBtns.push(b);
    });
  }
  function pickVar(k) {
    var st = stages[cur];
    if (!st || !st.vars || !st.vars[k]) return;
    st.vcur = k;
    var v = st.vars[k];
    st.img = v.img; st.cw = v.cw; st.sub = v.sub; st.price = v.price;
    var im = layers[cur].querySelector('img');
    im.src = v.img;
    varBtns.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === k)); });
    setCw(v.cw); slide($('sb'), v.sub); slide($('prc'), money(v.price ? { price: v.price } : null));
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
    if (!EMBED) { root.setAttribute('data-cw', name); return; }
    var sec = $('story'); if (!sec) return;
    var pal = paletteOf(name);
    for (var i = 0; i < PAL.length; i++) if (pal[PAL[i]]) sec.style.setProperty(PAL[i], pal[PAL[i]]);
    sec.setAttribute('data-pal', name);
    syncPageCw();
  }

  /* ---------- الكلمة الكبيرة ورا القطعة ---------- */
  function buildGhost(txt) {
    ghost.innerHTML = '';
    txt.split(' ').forEach(function (w, wi) {
      var m = document.createElement('span'); m.className = 'w';
      w.split('').forEach(function (c) {
        var ch = document.createElement('span'); ch.className = 'ch'; ch.textContent = c; m.appendChild(ch);
      });
      ghost.appendChild(m);
      if (wi < txt.split(' ').length - 1) {
        var sp = document.createElement('span'); sp.className = 'w'; sp.style.width = '.34em'; ghost.appendChild(sp);
      }
    });
    fitGhost();
  }
  function fitGhost() {
    var hero = $('hero'); if (!hero || !ghost) return;
    var maxW = hero.clientWidth * 0.94;
    ghost.style.fontSize = '100px';
    var w = ghost.getBoundingClientRect().width || 1;
    var base = Math.min(150, 190 * UP);
    var fs = Math.min(base, (maxW / w) * 100);
    ghost.style.fontSize = fs.toFixed(1) + 'px';
  }
  var gTok = 0;
  function swapGhost(txt) {
    if (RM) { buildGhost(txt); return; }
    var tok = ++gTok;
    var old = [].slice.call(ghost.querySelectorAll('.ch'));
    var out = old.map(function (c, k) {
      return c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(112%)' }],
        { duration: 260, delay: k * 12, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    });
    Promise.all(out.map(function (a) { return a.finished.catch(function () {}); })).then(function () {
      if (tok !== gTok) return;
      buildGhost(txt);
      [].slice.call(ghost.querySelectorAll('.ch')).forEach(function (c, k) {
        c.animate([{ transform: 'translateY(112%)' }, { transform: 'translateY(0)' }],
          { duration: 720, delay: k * 26, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      });
    });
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
    slide($('num'), AR(i + 1));
    slide($('nm'), s.name);
    slide($('sb'), s.sub);
    slide($('prc'), money(s.price ? { price: s.price } : null));
    $('prcl').textContent = s.priceLabel;
    var det = $('det'), add = $('add');
    det.href = s.det; det.textContent = s.detText;
    add.textContent = s.addText;
    buildRail(i);
    rail.classList.toggle('on', !!(s.vars && s.vars.length));
    document.title = s.name + ' — زرار';
    [].forEach.call(prog.children, function (b, j) { b.style.background = j === i ? 'var(--ink)' : 'var(--line)'; });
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
    hint.classList.toggle('off', p > 0.18);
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
  $('add').addEventListener('click', function () {
    var s = stages[cur];
    if (!s) return;
    if (s.kind === 'look') { location.href = 'shop.html'; return; }
    var p = prod(s.pid);
    if (p) openSizes(p);
  });

  /* ---------- تشغيل ---------- */
  addEventListener('scroll', onScroll, { passive: true });
  if (EMBED) addEventListener('scroll', syncPageCw, { passive: true });
  addEventListener('resize', function () { if (story) measure(); });
  addEventListener('orientationchange', function () { setTimeout(function () { if (story) measure(); }, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (story) { fitGhost(); measure(); } });
  var yr = $('yr'); if (yr) yr.textContent = new Date().getFullYear();

  if (!window.LOOK_STORY_EMBED) {
    var q = new URLSearchParams(location.search);
    var wantId = q.get('id') || 'look-3';
    var li = 0, look = null;
    for (var i = 0; i < LOOKS.length; i++) { if (LOOKS[i].id === wantId) { li = i; look = LOOKS[i]; } }
    if (!look) { li = 2; look = LOOKS[2]; }
    mount({ name: look.name, fig: 'assets/img/fig-' + (li + 1) + '.webp',
            pins: look.pins.map(function (p) { return p.product; }) });
  }
})();
