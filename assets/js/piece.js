/* ==========================================================================
   زرار / BUTTON — piece.js
   صفحة القطعة الكاملة: بتقرا القطعة من data.js وتبني الشاشة كلها منها.
   المواصفات من القطعة نفسها (مش مواصفات السنيكرز)، والألوان من نفس القطعة.
   ========================================================================== */
(function () {
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  var BAGKEY = 'button-bag-v1';

  /* القصّات الشفافة — نفس خريطة look.js */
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
  var CW_OF = { 'أسود': 'ink', 'أبيض': 'paper', 'أزرق': 'indigo', 'تركواز': 'teal', 'رملي': 'sand', 'طوب': 'clay' };
  var PAL_OF_SHOE = { 'sneaker-white': 'paper', 'sn-black': 'ink', 'sn-teal': 'teal', 'sn-rust': 'clay', 'sn-sand': 'sand' };
  var LAT = { 'top-black': 'SLEEVE', 'tee-black': 'TEE', 'tee-white': 'TEE', 'jeans-blue': 'JEANS', 'pants-black': 'PANTS', 'pants-teal': 'PANTS', 'sneaker-white': 'ORIGIN' };
  var HEAD_LAT = { tee: 'TEE', top: 'SLEEVE', pants: 'PANTS', jeans: 'JEANS', sn: 'SNEAKER' };

  var HX = '<svg class="hx" width="34" height="38" viewBox="0 0 34 38" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="17,1.8 32.4,10 32.4,28 17,36.2 1.6,28 1.6,10"/></svg>';
  function icn(k) {
    var o = '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    if (k === 'fabric') return o + '<path d="M3 8c2.4 0 2.4 2 4.8 2S10.2 8 12.6 8s2.4 2 4.8 2S19.8 8 22 8"/><path d="M3 13.4c2.4 0 2.4 2 4.8 2s2.4-2 4.8-2 2.4 2 4.8 2 2.4-2 4.6-2"/><path d="M3 18.4h18"/></svg>';
    if (k === 'fit')    return o + '<path d="M4 12h16"/><path d="M7 9l-3 3 3 3"/><path d="M17 9l3 3-3 3"/></svg>';
    if (k === 'neck')   return o + '<path d="M8.4 4c0 4 1.6 6 3.6 6s3.6-2 3.6-6"/><path d="M4.4 20c0-5.6 3.4-9.4 7.6-9.4s7.6 3.8 7.6 9.4"/></svg>';
    if (k === 'waist')  return o + '<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M9 9v6M15 9v6"/></svg>';
    if (k === 'pocket') return o + '<path d="M6 5h12v7.5a6 6 0 01-12 0z"/><path d="M6 9.4h12"/></svg>';
    if (k === 'size')   return o + '<path d="M3 9h18v6H3z"/><path d="M7.5 9v3M12 9v3M16.5 9v3"/></svg>';
    if (k === 'sole')   return o + '<path d="M3 15.5c3.4-3.6 8-5.2 12-3.6 2.6 1 4 2.3 6 5.6"/><path d="M3 19h18"/></svg>';
    if (k === 'upper')  return o + '<circle cx="12" cy="12" r="7.2" stroke-dasharray="1.4 2.6"/></svg>';
    if (k === 'lace')   return o + '<path d="M6 5.5l11 4.2-11 4.3 11 4.2"/></svg>';
    return o + '<path d="M6 5.5l11 4.2-11 4.3 11 4.2"/></svg>';
  }

  function prod(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function money(p) { return (!p || p.price == null || !KHET.prices) ? KHET.priceLabel : p.price + ' ج.م'; }

  /* القطعة الأساسية اللي ليها نفس الاسم — الألوان المولّدة بتاخد مواصفاتها منها */
  function baseOf(p) {
    if (!p) return null;
    for (var i = 0; i < PRODUCTS.length; i++) {
      var q = PRODUCTS[i];
      if (q.cat === p.cat && q.name === p.name && q.sw !== 1) return q;
    }
    return p;
  }
  /* المواصفات من القطعة نفسها: القماش والقصّة والرقبة والمقاسات.
     السنيكرز بس هو اللي بياخد مواصفاته من SHOE_SPECS. */
  function specsOf(p) {
    if (!p) return null;
    if (p.cat === 'shoes') return (typeof SHOE_SPECS !== 'undefined') ? SHOE_SPECS : null;
    if (p.specs && p.specs.length) return p.specs;
    var b = baseOf(p);
    return (b && b.specs && b.specs.length) ? b.specs : null;
  }
  function familyOf(p) {
    if (!p) return [];
    if (p.cat === 'shoes') return PRODUCTS.filter(function (x) { return x.cat === 'shoes'; });
    var same = PRODUCTS.filter(function (x) {
      return x.cat === p.cat && x.name === p.name && (x.story !== false || x.id === p.id);
    });
    return same.length ? same : [p];
  }
  function imgOf(p) { return PIECE[p.id] || (p.images && p.images[0]) || ''; }
  function latinOf(p) {
    if (p.latin) return p.latin;
    if (LAT[p.id]) return LAT[p.id];
    return HEAD_LAT[String(p.id).split('-')[0]] || 'PIECE';
  }
  function sizesOf(p) {
    if (p.cat === 'shoes') return (typeof SHOE_SIZES !== 'undefined') ? SHOE_SIZES : ['40', '41', '42', '43', '44', '45'];
    return p.sizes || SIZES;
  }
  function descOf(p) {
    if (p.cat === 'shoes' && typeof SHOES !== 'undefined') {
      for (var i = 0; i < SHOES.length; i++) if (SHOES[i].id === p.id) return SHOES[i].desc || p.desc || '';
    }
    return p.desc || p.short || '';
  }

  /* ---------- الثيم ---------- */
  function setTheme(p) {
    if (p.cat === 'shoes') {
      var th = (typeof SHOE_THEME !== 'undefined' && SHOE_THEME[p.id]) || {};
      document.body.classList.add('skbody');
      var b1 = th.bgA || p.hex, b2 = th.bgB || '#26272E';
      root.style.setProperty('--b1', b1); root.style.setProperty('--b2', b2);
      if (th.ink) root.style.setProperty('--ink', th.ink);
      if (th.sub) root.style.setProperty('--muted', th.sub);
      if (th.gold) root.style.setProperty('--acc', th.gold);
      root.setAttribute('data-cw', 'ink');
      var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', b1);
      return;
    }
    document.body.classList.remove('skbody');
    root.style.removeProperty('--b1'); root.style.removeProperty('--b2');
    root.style.removeProperty('--ink'); root.style.removeProperty('--muted'); root.style.removeProperty('--acc');
    var cw = CW_OF[p.colour] || 'paper';
    root.setAttribute('data-cw', cw);
    var mt = document.querySelector('meta[name=theme-color]');
    if (mt) mt.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim() || '#0E0E10');
  }

  /* ---------- السلة ---------- */
  function bagGet() { try { return JSON.parse(localStorage.getItem(BAGKEY) || '[]'); } catch (e) { return []; } }
  function bagSet(b) {
    try { localStorage.setItem(BAGKEY, JSON.stringify(b)); } catch (e) {}
    if (window.BTN && BTN.paintBag) BTN.paintBag();
  }

  /* ---------- الشيت ---------- */
  var sheet = $('sheet'), sheetBody = $('sheetbody'), chosen = null;
  function openSheet(html) { sheetBody.innerHTML = html; sheet.classList.add('on'); sheet.setAttribute('aria-hidden', 'false'); }
  function closeSheet() { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); }
  sheet.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeSheet(); });

  var toast = $('toast'), tt;
  function say(t) { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 1800); }

  function sizeSheet(p) {
    chosen = null;
    var list = sizesOf(p);
    openSheet('<h3>' + p.name + ' — ' + p.colour + '</h3><p>' + money(p) + ' · اختار المقاس</p>' +
      '<div class="sksizes" id="sz">' + list.map(function (s) {
        return '<button type="button" data-s="' + s + '" aria-pressed="false">' + AR(s) + '</button>';
      }).join('') + '</div><button class="go" id="go" type="button">ضيف للسلة</button>');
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

  function guideSheet(p) {
    var care = (typeof CARE !== 'undefined' && CARE[p.cat]) ? CARE[p.cat] : null;
    var rule = (typeof SIZE_RULE !== 'undefined') ? SIZE_RULE : '';
    openSheet('<h3>دليل المقاسات</h3>' +
      '<p>' + (p.cat === 'shoes'
        ? 'المقاسات بالأوروبي: ٤٠ = ٢٥ سم، ٤١ = ٢٥٫٥ سم، ٤٢ = ٢٦٫٥ سم، ٤٣ = ٢٧ سم، ٤٤ = ٢٨ سم، ٤٥ = ٢٩ سم. لو بين مقاسين، خد الأكبر.'
        : rule) + '</p>' +
      (care ? '<p style="margin-top:10px">' + care.fit + '</p><p style="margin-top:10px">' + care.shrink + '</p>' : '') +
      '<p style="margin-top:10px"><a href="size-guide.html" style="border-bottom:1px solid currentColor">الدليل كامل</a></p>');
  }

  /* ---------- رسم الصفحة ---------- */
  var cur = null, pinNo = 0;
  function chips(p) {
    var sp = specsOf(p);
    if (!sp || !sp.length) return '';
    return sp.map(function (x) {
      return '<span class="skchip"><span class="hexw">' + HX + icn(x.icon) + '</span><span class="sctx"><b>' + x.t + '</b><i>' + x.s + '</i></span></span>';
    }).join('');
  }
  function dots(p) {
    var fam = familyOf(p);
    return fam.map(function (c) {
      var on = c.id === p.id;
      return '<button type="button" class="dot' + (on ? ' on' : '') + '" data-id="' + c.id + '" aria-label="' + c.colour + '" aria-pressed="' + on + '">' +
        '<img src="' + imgOf(c) + '" alt=""><em>' + c.colour + '</em></button>';
    }).join('');
  }
  function paint(p, keepNo) {
    cur = p;
    setTheme(p);
    document.title = p.name + ' — زرار';
    $('no').textContent = AR(pinNo || 1);
    $('name').textContent = p.name;
    $('sub').textContent = p.colour;
    $('ghost').textContent = latinOf(p);
    var im = $('hero'); im.src = imgOf(p); im.alt = p.name + ' — ' + p.colour;
    $('specs').innerHTML = chips(p);
    $('dots').innerHTML = dots(p);
    $('desc').textContent = descOf(p);
    $('price').textContent = money(p);
    var fam = familyOf(p), i = 0;
    for (var k = 0; k < fam.length; k++) if (fam[k].id === p.id) i = k;
    $('prev').disabled = i <= 0;
    $('next').disabled = i >= fam.length - 1;
    var on = $('dots').querySelector('.dot.on');
    if (on) {
      var box = $('dots'), a = on.getBoundingClientRect(), b = box.getBoundingClientRect();
      box.scrollLeft += (a.left - b.left) - (box.clientWidth - a.width) / 2;
    }
    fitGhost();
    var u = new URLSearchParams(location.search);
    if (u.get('id') !== p.id) { u.set('id', p.id); history.replaceState(null, '', 'piece.html?' + u.toString()); }
  }
  function fitGhost() {
    var st = document.querySelector('.skstage'), g = $('ghost'), im = $('hero');
    if (!st || !g) return;
    var prev = g.style.display;
    g.style.display = 'inline-block'; g.style.fontSize = '100px';
    var w = g.getBoundingClientRect().width || 1;
    var cap = (st.clientHeight || 360) * 0.72;
    var fs = Math.min(cap, Math.max(28, 100 * (Math.max(120, st.clientWidth * 0.88)) / w));
    g.style.fontSize = fs.toFixed(1) + 'px';
    g.style.display = prev || '';
  }

  /* ---------- التشغيل ---------- */
  var q = new URLSearchParams(location.search);
  var want = q.get('id');
  var start = (want && prod(want)) || prod('tee-black') || PRODUCTS[0];
  pinNo = parseInt(q.get('n'), 10) || 0;

  $('dots').addEventListener('click', function (e) {
    var d = e.target.closest('.dot'); if (!d) return;
    var p = prod(d.dataset.id); if (p) paint(p);
  });
  $('prev').addEventListener('click', function () {
    var fam = familyOf(cur); var i = 0;
    for (var k = 0; k < fam.length; k++) if (fam[k].id === cur.id) i = k;
    if (i > 0) paint(fam[i - 1]);
  });
  $('next').addEventListener('click', function () {
    var fam = familyOf(cur); var i = 0;
    for (var k = 0; k < fam.length; k++) if (fam[k].id === cur.id) i = k;
    if (i < fam.length - 1) paint(fam[i + 1]);
  });
  $('guide').addEventListener('click', function () { if (cur) guideSheet(cur); });
  $('add').addEventListener('click', function () { if (cur) sizeSheet(cur); });

  addEventListener('resize', fitGhost);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitGhost);
  paint(start);
  var yr = $('yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
