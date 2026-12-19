/* ==========================================================================
   BUTTON / زرار — app.js
   Shared behaviour: bag, drawer, look sheet, page renderers.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
  var product = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var money = function (p) { return (p.price == null || !KHET.prices) ? KHET.priceLabel : p.price + ' ج.م'; };

  /* ---------------- bag ---------------- */
  var KEY = 'khet-bag-v1';
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { bag = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} };

  var count = function () { return bag.reduce(function (n, l) { return n + l.qty; }, 0); };
  var addToBag = function (id, size, qty) {
    var line = bag.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (line) line.qty += (qty || 1); else bag.push({ id: id, size: size, qty: qty || 1 });
    save(); paintBag(); toast('اتضاف للسلة');
  };
  var setQty = function (i, d) {
    if (!bag[i]) return;
    bag[i].qty += d;
    if (bag[i].qty < 1) bag.splice(i, 1);
    save(); paintBag(); paintBagPage();
  };
  var removeLine = function (i) { bag.splice(i, 1); save(); paintBag(); paintBagPage(); };

  /* ---------------- chrome (drawer, sheet, toast) ---------------- */
  function mountChrome() {
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="sheet-scrim" data-scrim></div>' +
      '<aside class="drawer" id="bagDrawer" aria-label="السلة" aria-hidden="true">' +
        '<div class="drawer-head"><b>السلة</b><button class="x-btn" data-bag-close aria-label="اقفل">' + ic('x') + '</button></div>' +
        '<div class="drawer-body" id="bagBody"></div>' +
        '<div class="drawer-foot" id="bagFoot"></div>' +
      '</aside>' +
      '<div class="sheet" id="lookSheet" aria-hidden="true">' +
        '<div class="sheet-head"><div><b id="sheetName">اللوك</b><span id="sheetCount"></span></div>' +
          '<button class="x-btn" data-sheet-close aria-label="اقفل">' + ic('x') + '</button></div>' +
        '<div class="sheet-body" id="sheetBody"></div>' +
        '<div class="sheet-foot"><button class="btn wide" id="sheetAll">أضف اللوك كامل</button></div>' +
      '</div>' +
      '<div class="toast" id="toast"><span></span></div>' +
      '<div class="menu" id="menu"><div class="menu-top"><span class="latin">' + esc(KHET.latin) + '</span>' +
        '<button class="x-btn" data-menu-close aria-label="اقفل">' + ic('x') + '</button></div>' +
        '<nav><a href="shop.html">المتجر <span>01</span></a><a href="index.html#looks">اللوكات <span>02</span></a>' +
        '<a href="about.html">الحكاية <span>03</span></a><a href="bag.html">السلة <span>04</span></a></nav></div>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); }
      if (e.target.closest('[data-bag-close]') || e.target.closest('[data-scrim]')) { closeBag(); closeSheet(); closeMenu(); }
      if (e.target.closest('[data-sheet-close]')) closeSheet();
      if (e.target.closest('[data-menu-open]')) openMenu();
      if (e.target.closest('[data-menu-close]')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeBag(); closeSheet(); closeMenu(); }
    });
  }

  function openBag() { paintBag(); $('#bagDrawer').classList.add('on'); $('#bagDrawer').setAttribute('aria-hidden', 'false'); $('[data-scrim]').classList.add('on'); document.body.classList.add('locked'); }
  function closeBag() { var d = $('#bagDrawer'); if (!d) return; d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); if (!($('#lookSheet') && $('#lookSheet').classList.contains('on'))) { $('[data-scrim]').classList.remove('on'); document.body.classList.remove('locked'); } }
  function openMenu() { $('#menu').classList.add('open'); document.body.classList.add('locked'); }
  function closeMenu() { if ($('#menu')) $('#menu').classList.remove('open'); document.body.classList.remove('locked'); }

  var toastT;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.firstElementChild.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 2100);
  }

  /* ---------------- bag rendering ---------------- */
  function paintBag() {
    var n = count();
    $$('[data-bag-count]').forEach(function (e) { e.textContent = n; e.style.display = n ? '' : 'none'; });
    var body = $('#bagBody'), foot = $('#bagFoot');
    if (!body) return;
    if (!bag.length) {
      body.innerHTML = '<div class="empty">' + ic('bag', 40) + '<div>السلة فاضية.</div><div style="margin-top:6px">اختار من <a href="shop.html" style="border-bottom:1px solid var(--line)">القطع</a>.</div></div>';
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = bag.map(function (l, i) {
      var p = product(l.id); if (!p) return '';
      return '<div class="cart-line"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '">' +
        '<div class="ci"><b>' + esc(p.name) + '</b><small>' + esc(p.colour) + (l.size ? ' · مقاس ' + esc(l.size) : '') + '</small>' +
        '<div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="أقل">–</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="أكتر">+</button></div></div>' +
        '<div style="text-align:left"><div style="font-size:12px;color:var(--muted)">' + money(p) + '</div>' +
        '<button class="rm" data-rm="' + i + '">شيل</button></div></div>';
    }).join('');
    foot.innerHTML = '<div class="totals"><span>الإجمالي</span><b>' + (KHET.prices ? totalText() : '—') + '</b></div>' +
      (KHET.prices ? '' : '<div class="note">الأسعار لسه ما اتحددتش، فالإجمالي مش بيتحسب. هيتحسب لوحده أول ما تحط أسعار القطع.</div>') +
      '<a class="btn wide" href="bag.html">إتمام الطلب</a>';
  }
  function totalText() { return bag.reduce(function (s, l) { var p = product(l.id); return s + ((p && p.price) || 0) * l.qty; }, 0) + ' ج.م'; }

  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]');
    if (q) { setQty(+q.getAttribute('data-i'), +q.getAttribute('data-q')); return; }
    var rm = e.target.closest('[data-rm]');
    if (rm) { removeLine(+rm.getAttribute('data-rm')); return; }
  });

  /* ---------------- look sheet ---------------- */
  var sheetLook = null;
  function openSheet(lookId) {
    var look = LOOKS.filter(function (l) { return l.id === lookId; })[0]; if (!look) return;
    sheetLook = look;
    $('#sheetName').textContent = look.name;
    $('#sheetCount').textContent = look.pins.length + ' قطع';
    $('#sheetBody').innerHTML = look.pins.map(function (pin, i) {
      var p = product(pin.product);
      return '<div class="line"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '">' +
        '<div class="info"><b>' + esc(p.name) + '</b><small>' + esc(p.colour) + ' · ' + i + 1 + '</small>' +
        '<div class="pr">' + money(p) + '</div></div>' +
        '<a class="btn ghost" style="min-height:40px;padding:0 14px;font-size:12px" href="product.html?id=' + p.id + '">شوف</a></div>';
    }).join('');
    $('#lookSheet').classList.add('on');
    $('#lookSheet').setAttribute('aria-hidden', 'false');
    $('[data-scrim]').classList.add('on');
    document.body.classList.add('locked');
  }
  function closeSheet() {
    var s = $('#lookSheet'); if (!s) return;
    s.classList.remove('on'); s.setAttribute('aria-hidden', 'true');
    if (!($('#bagDrawer') && $('#bagDrawer').classList.contains('on'))) {
      $('[data-scrim]').classList.remove('on'); document.body.classList.remove('locked');
    }
  }

  /* ---------------- renderers ---------------- */
  function productCard(p, tag) {
    return '<a class="pcard" href="product.html?id=' + p.id + '">' +
      '<div class="ph">' + (tag ? '<span class="tag">' + esc(tag) + '</span>' : '') +
      '<img src="' + p.images[0] + '" alt="' + esc(p.name) + ' — ' + esc(p.colour) + '" loading="lazy"></div>' +
      '<div class="meta"><b>' + esc(p.name) + '</b><span class="price">' + money(p) + '</span></div>' +
      '<div class="cat">' + esc(p.colour) + '</div></a>';
  }

  function renderFeatured() {
    var row = $('#prow'); if (!row) return;
    row.innerHTML = FEATURED.slice(0, 8).map(function (id, i) {
      var p = product(id);
      return productCard(p, i === 0 ? 'الأكثر طلباً' : (i === 1 ? 'جديد' : ''));
    }).join('');
  }

  function renderRunway() {
    var row = $('#runway'); if (!row) return;
    row.innerHTML = LOOKS.map(function (l, i) {
      return '<div class="look" data-look="' + l.id + '">' +
        '<img src="' + l.image + '" alt="لوك ' + (i + 1) + ' — ' + esc(l.name) + '" loading="' + (i ? 'lazy' : 'eager') + '">' +
        l.pins.map(function (pin, k) {
          var p = product(pin.product);
          return '<button class="pin" style="left:' + (pin.x * 100) + '%;top:' + (pin.y * 100) + '%" ' +
            'data-look="' + l.id + '" data-pin="' + k + '" aria-label="' + esc(p.name) + '">' + (k + 1) + '</button>';
        }).join('') +
        '<div class="cap"><b>' + esc(l.name) + '</b><span>لوك 0' + (i + 1) + '</span></div></div>';
    }).join('');
  }

  function renderShop() {
    var grid = $('#shopGrid'); if (!grid) return;
    var active = 'all';
    function paint() {
      var list = PRODUCTS.filter(function (p) { return p.sw !== 1 && (active === 'all' || p.cat === active); });
      grid.innerHTML = list.map(function (p) { return productCard(p, ''); }).join('');
      $$('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.cat === active)); });
      observeReveal();
    }
    $$('.chip').forEach(function (c) {
      c.addEventListener('click', function () { active = c.dataset.cat; paint(); });
    });
    paint();
  }

  function renderProduct() {
    var host = $('#pdp'); if (!host) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = product(id) || PRODUCTS[0];
    document.title = p.name + ' — ' + KHET.name;
    var size = '', colour = p.colour;

    host.innerHTML =
      '<div class="gallery">' + p.images.map(function (src, i) {
        return '<img src="' + src + '" alt="' + esc(p.name) + ' — صورة ' + (i + 1) + '">';
      }).join('') + '</div>' +
      '<div class="pdp-info">' +
        '<div class="crumbs"><a href="index.html">الرئيسية</a>' + ic('arrow') + '<a href="shop.html">المتجر</a>' + ic('arrow') + '<span>' + esc(p.name) + '</span></div>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<div class="pdp-price">' + money(p) + '</div>' +
        '<p class="pdp-desc">' + esc(p.desc) + '</p>' +
        '<div class="opt"><label>المقاس</label><div class="sizes" id="sizeBox">' +
          SIZES.map(function (s) { return '<button data-size="' + s + '" aria-pressed="false">' + s + '</button>'; }).join('') +
        '</div></div>' +
        '<div class="opt"><label>اللون</label><div class="colours">' +
          '<button aria-pressed="true" style="background:' + p.hex + '" aria-label="' + esc(p.colour) + '"></button>' +
        '</div></div>' +
        '<div class="pdp-actions"><button class="btn wide" id="addBtn" disabled>اختار المقاس الأول</button>' +
        '<a class="btn ghost wide" href="bag.html">السلة</a></div>' +
        '<div class="acc">' +
          '<details open><summary>المقاسات والقصّة</summary><p>' + esc(p.short) + ' المقاسات من S لـ XL. لو بين مقاسين، خد الأكبر عشان القصّة واسعة.</p></details>' +
          '<details><summary>الشحن والاستبدال</summary><p>الشحن لكل المحافظات. الاستبدال خلال ١٤ يوم بشرط إن القطعة ما اتلبستش. (السياسة النهائية بتتكتب لما صاحب البراند يبعتها.)</p></details>' +
          '<details><summary>الغسيل</summary><p>غسيل بارد، مقلوب على وشه، من غير مبيض. الكوي بحرارة متوسطة.</p></details>' +
        '</div>' +
      '</div>';

    var btn = $('#addBtn');
    $$('#sizeBox button').forEach(function (b) {
      b.addEventListener('click', function () {
        size = b.dataset.size;
        $$('#sizeBox button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        btn.disabled = false;
        btn.textContent = 'أضف للسلة';
      });
    });
    btn.addEventListener('click', function () { if (!size) return; addToBag(p.id, size); openBag(); });

    // related
    var rel = $('#related');
    if (rel) rel.innerHTML = PRODUCTS.filter(function (x) { return x.id !== p.id && x.sw !== 1; }).slice(0, 4).map(function (x) { return productCard(x, ''); }).join('');
  }

  function paintBagPage() {
    var list = $('#bagList'); if (!list) return;
    if (!bag.length) {
      list.innerHTML = '<div class="empty">' + ic('bag', 40) + '<div>السلة فاضية.</div><div style="margin-top:10px"><a class="btn" href="shop.html">اتفرج على القطع</a></div></div>';
      $('#bagTotals').innerHTML = '';
      $('#orderBtn').disabled = true;
      return;
    }
    list.innerHTML = bag.map(function (l, i) {
      var p = product(l.id); if (!p) return '';
      return '<div class="cart-line"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '">' +
        '<div class="ci"><b>' + esc(p.name) + '</b><small>' + esc(p.colour) + (l.size ? ' · مقاس ' + esc(l.size) : '') + '</small>' +
        '<div class="qty"><button data-q="-1" data-i="' + i + '">–</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '">+</button></div></div>' +
        '<div style="text-align:left"><div style="font-size:12.5px">' + money(p) + '</div>' +
        '<button class="rm" data-rm="' + i + '">شيل</button></div></div>';
    }).join('');
    $('#bagTotals').innerHTML =
      '<div class="row"><span>عدد القطع</span><span>' + count() + '</span></div>' +
      '<div class="row"><span>الشحن</span><span>بيتحسب عند التأكيد</span></div>' +
      '<div class="row total"><span>الإجمالي</span><span>' + (KHET.prices ? totalText() : '—') + '</span></div>';
  }

  function wireOrder() {
    var form = $('#orderForm'); if (!form) return;
    var btn = $('#orderBtn');
    if (!KHET.whatsapp) {
      btn.disabled = true;
      btn.textContent = 'تأكيد الطلب — رقم الواتساب لسه ما اتحددش';
    } else {
      btn.disabled = !bag.length;
      btn.textContent = 'أكد الطلب على واتساب';
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!KHET.whatsapp || !bag.length) return;
      var data = new FormData(form);
      var lines = bag.map(function (l) {
        var p = product(l.id);
        return '• ' + p.name + ' — ' + p.colour + (l.size ? ' — مقاس ' + l.size : '') + ' — عدد ' + l.qty;
      }).join('\n');
      var msg = 'طلب جديد من ' + KHET.name + '\n\n' + lines + '\n\n' +
        'الاسم: ' + (data.get('name') || '') + '\n' +
        'الموبايل: ' + (data.get('phone') || '') + '\n' +
        'العنوان: ' + (data.get('address') || '') + '\n' +
        (data.get('notes') ? 'ملاحظات: ' + data.get('notes') : '');
      window.open('https://wa.me/' + KHET.whatsapp + '?text=' + encodeURIComponent(msg), '_blank');
    });
  }

  /* ---------------- icons ---------------- */
  function ic(name, size) {
    var s = size || 0;
    var attrs = s ? ' width="' + s + '" height="' + s + '"' : '';
    var d = {
      x: '<path d="M1 1l12 12M13 1L1 13"/>',
      arrow: '<path d="M9 2L3 8l6 6"/>',
      bag: '<path d="M4 7h16l-1.4 14H5.4L4 7z"/><path d="M9 7V5.5a3 3 0 016 0V7"/>',
      menu: '<path d="M2 6h18M2 12h18M2 18h18"/>',
      spark: '<path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z"/>',
      truck: '<path d="M1 3h10v9H1zM11 6h4l3 3v3h-7z"/><circle cx="4" cy="13.5" r="1.6"/><circle cx="14" cy="13.5" r="1.6"/>',
      ruler: '<path d="M1 6h14v4H1zM4 6v2M7 6v3M10 6v2M13 6v3"/>',
      chat: '<path d="M2 3h12v8H7l-4 3v-3H2z"/>'
    }[name] || '';
    return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"' + attrs + '>' + d + '</svg>';
  }
  window.ic = ic;

  /* ---------------- reveal ---------------- */
  var io;
  function observeReveal() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    $$('.reveal:not(.in)').forEach(function (e) { io.observe(e); });
  }

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    mountChrome();
    renderRunway();
    renderFeatured();
    renderShop();
    renderProduct();
    paintBagPage();
    wireOrder();
    paintBag();

    document.addEventListener('click', function (e) {
      var pin = e.target.closest('.pin');
      if (pin) { openSheet(pin.dataset.look); return; }
      var look = e.target.closest('.look');
      if (look) { openSheet(look.dataset.look); return; }
      var all = e.target.closest('#sheetAll');
      if (all && sheetLook) {
        sheetLook.pins.forEach(function (pin) { addToBag(pin.product, 'M'); });
        closeSheet(); openBag();
      }
    });

    var head = $('#head');
    var onScroll = function () { if (head) head.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    // runway arrows on desktop
    $$('[data-runway-dir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var row = $('#runway'); if (!row) return;
        var step = row.querySelector('.look').getBoundingClientRect().width + 16;
        row.scrollBy({ left: (+b.dataset.runwayDir) * step, behavior: 'smooth' });
      });
    });

    observeReveal();
    setTimeout(function () { $$('.reveal').forEach(function (e) { e.classList.add('in'); }); }, 1800);
  });
})();
