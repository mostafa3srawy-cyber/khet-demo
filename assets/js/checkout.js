/* زرار — checkout.js : إتمام الطلب، صفحة التأكيد، وصفحة التواصل */
(function () {
  var BAGKEY = 'button-bag-v1', ORDKEY = 'button-orders-v1', SEQKEY = 'button-order-seq';
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  function bagGet() { return ls(BAGKEY, []) }
  function catalogue() { return (typeof PRODUCTS !== 'undefined' && PRODUCTS) || window.PRODUCTS || [] }
  function prod(id) { return catalogue().filter(function (p) { return p.id === id })[0] }
  function money(p) { return p == null ? 'السعر عند الطلب' : p.price + ' ج.م' }
  function subtotal(b) { var t = 0; b.forEach(function (l) { var p = prod(l.id); if (p && p.price) t += p.price * l.qty }); return t }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function fa(n) { return String(n) }
  function count(b) { return b.reduce(function (n, l) { return n + l.qty }, 0) }
  function bagBadge() { var e = document.getElementById('count'); if (e) e.textContent = fa(count(bagGet())) }
  bagBadge();

  function rows(b) {
    return b.map(function (l) {
      var p = prod(l.id); if (!p) return '';
      return '<div class="cart"><img' + (p.cat === 'shoes' ? ' class="shoe"' : '') + ' src="' + p.images[0] + '" alt=""><div class="ci"><b>' + p.name + '</b><small>' + p.colour + (l.size ? ' · مقاس ' + l.size : '') + ' · ' + fa(l.qty) + ' قطعة</small></div><div style="text-align:left;font-size:12px;white-space:nowrap">' + money(p) + '</div></div>';
    }).join('');
  }
  function sumBox(b, extra) {
    var t = subtotal(b);
    return '<div class="r"><span>عدد القطع</span><span>' + fa(count(b)) + '</span></div>' +
      '<div class="r"><span>الشحن</span><span>بيتأكد على التليفون</span></div>' +
      (extra || '') +
      '<div class="r t"><span>الإجمالي قبل الشحن</span><span>' + fa(t) + ' ج.م</span></div>';
  }

  /* ---------- واتساب: بيشتغل أول ما الرقم يتحط في data.js ---------- */
  function brand() { return (typeof KHET !== 'undefined' && KHET) || window.KHET || {} }
  function waNumber() { return String(brand().whatsapp || '').replace(/[^0-9]/g, '') }
  function waHref(text) { var n = waNumber(); return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : '' }
  function orderText(o) {
    var lines = ['طلب جديد من زرار — ' + o.no, ''];
    o.items.forEach(function (l) {
      var p = prod(l.id); if (!p) return;
      lines.push('• ' + p.name + ' — ' + p.colour + (l.size ? ' — مقاس ' + l.size : '') + ' — ' + l.qty + ' × ' + money(p));
    });
    lines.push('', 'الإجمالي قبل الشحن: ' + o.subtotal + ' ج.م', 'الشحن: بيتأكد على التليفون', '');
    lines.push('الاسم: ' + o.name, 'الموبايل: ' + o.phone, 'المحافظة: ' + o.gov, 'المدينة: ' + o.city, 'العنوان: ' + o.address);
    if (o.notes) lines.push('ملاحظات: ' + o.notes);
    lines.push('الدفع: عند الاستلام');
    return lines.join('\n');
  }
  window.BUTTON_ORDER = { waNumber: waNumber, waHref: waHref, orderText: orderText, money: money, fa: fa };

  /* ---------- إتمام الطلب ---------- */
  var f = document.getElementById('ckf');
  if (f) {
    var bag = bagGet();
    var body = document.getElementById('ckbody');
    if (!bag.length) {
      body.innerHTML = '<div class="empty">السلة فاضية لسه.<br><a href="shop.html" style="border-bottom:1px solid currentColor">اتفرج على القطع</a></div>';
    } else {
      document.getElementById('cksum').innerHTML = sumBox(bag);
      document.getElementById('ckitems').innerHTML = rows(bag);

      var fields = { name: 'f-name', phone: 'f-phone', gov: 'f-gov', city: 'f-city', address: 'f-addr' };
      function val(k) { return (document.getElementById(fields[k]).value || '').trim() }
      function arDigits(s) { return s.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d) }) }
      var rules = {
        name: function (v) { return v.length >= 3 },
        phone: function (v) { return /^01[0125][0-9]{8}$/.test(arDigits(v).replace(/[\s\-()]/g, '')) },
        gov: function (v) { return v.length > 0 },
        city: function (v) { return v.length >= 2 },
        address: function (v) { return v.length >= 10 }
      };
      function mark(k, ok) { var w = document.querySelector('[data-f="' + k + '"]'); if (w) w.classList.toggle('bad', !ok) }
      Object.keys(fields).forEach(function (k) {
        var el = document.getElementById(fields[k]);
        el.addEventListener('input', function () { if (rules[k](val(k))) mark(k, true) });
        el.addEventListener('change', function () { if (rules[k](val(k))) mark(k, true) });
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var bad = null;
        Object.keys(fields).forEach(function (k) { var ok = rules[k](val(k)); mark(k, ok); if (!ok && !bad) bad = k });
        if (bad) { var el = document.getElementById(fields[bad]); el.focus(); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); return }
        var seq = ls(SEQKEY, 1040) + 1; ss(SEQKEY, seq);
        var o = {
          no: 'BUT-' + seq, at: new Date().toISOString(),
          items: bag, subtotal: subtotal(bag),
          name: val('name'), phone: arDigits(val('phone')).replace(/[\s\-()]/g, ''),
          gov: val('gov'), city: val('city'), address: val('address'),
          notes: (document.getElementById('f-notes').value || '').trim(), pay: 'cod'
        };
        var all = ls(ORDKEY, []); all.unshift(o); ss(ORDKEY, all.slice(0, 20));
        try { localStorage.removeItem(BAGKEY) } catch (err) {}
        location.href = 'order-ok.html?no=' + encodeURIComponent(o.no);
      });
    }
  }

  /* ---------- صفحة التأكيد ---------- */
  var ok = document.getElementById('okbody');
  if (ok) {
    var no = (location.search.match(/[?&]no=([^&]+)/) || [])[1];
    no = no ? decodeURIComponent(no) : '';
    var orders = ls(ORDKEY, []);
    var o = orders.filter(function (x) { return x.no === no })[0] || orders[0];
    if (!o) {
      ok.innerHTML = '<h1 style="font-weight:400;font-size:26px">مفيش طلب مسجّل</h1><p style="color:var(--muted);margin-top:10px;font-size:13.5px">لسه مفيش طلب اتسجل على الجهاز ده.</p><a class="btn" style="margin-top:22px" href="shop.html">اتفرج على القطع</a>';
    } else {
      var href = waHref(orderText(o));
      ok.innerHTML =
        '<div class="okmark" aria-hidden="true">✓</div>' +
        '<h1 class="okh">تم تسجيل طلبك</h1>' +
        '<p class="okp">رقم الطلب</p>' +
        '<div class="okno">' + esc(o.no) + '</div>' +
        '<p class="okp" style="margin-top:12px">الطلب محفوظ على الجهاز ده. بنكلمك على <b dir="ltr">' + esc(o.phone) + '</b> نتأكد من المقاس والعنوان ورسوم الشحن قبل ما الشحنة تطلع.</p>' +
        '<div class="oks">' + rows(o.items) + '<div class="sum" style="margin-top:14px">' + sumBox(o.items) + '</div>' +
          '<div class="okaddr"><b>التوصيل</b><span>' + esc(o.name) + ' · ' + esc(o.phone) + '</span><span>' + esc(o.address) + '، ' + esc(o.city) + '، ' + esc(o.gov) + '</span>' + (o.notes ? '<span>ملاحظات: ' + esc(o.notes) + '</span>' : '') + '<span>الدفع: عند الاستلام</span></div>' +
        '</div>' +
        (href
          ? '<a class="btn" href="' + href + '" target="_blank" rel="noopener">ابعت الطلب على واتساب</a>'
          : '<button class="btn" id="copybtn" type="button">انسخ ملخص الطلب</button><p class="note" style="text-align:right">رقم الواتساب لسه ما اتحددش، فزرار الإرسال مقفول. انسخ الملخص وابعته لنا من رقمك، والرقم هيتضاف على السايت قريب.</p>') +
        '<div class="oklinks"><a href="shop.html">كمّل تسوق</a><a href="index.html">الرئيسية</a><a href="contact.html">تواصل معانا</a></div>';
      var cb = document.getElementById('copybtn');
      if (cb) cb.addEventListener('click', function () {
        var t = orderText(o);
        function done() { cb.textContent = 'اتنسخ ✓'; setTimeout(function () { cb.textContent = 'انسخ ملخص الطلب' }, 2200) }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
        function fallback() { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done() } catch (e) {} document.body.removeChild(ta) }
      });
    }
  }

  /* ---------- تواصل معانا ---------- */
  var cf = document.getElementById('ctf');
  if (cf) {
    var out = document.getElementById('ctout');
    var map = { cname: 'c-name', cphone: 'c-phone', corder: 'c-order', cmsg: 'c-msg' };
    function cv(k) { return (document.getElementById(map[k]).value || '').trim() }
    function ar2(s) { return s.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d) }) }
    var rl = { cname: function (v) { return v.length >= 3 }, cphone: function (v) { return /^01[0125][0-9]{8}$/.test(ar2(v).replace(/[\s\-()]/g, '')) }, corder: function () { return true }, cmsg: function (v) { return v.length >= 5 } };
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      Object.keys(map).forEach(function (k) { var okv = rl[k](cv(k)); var w = document.querySelector('[data-f="' + k + '"]'); if (w) w.classList.toggle('bad', !okv); if (!okv && !bad) bad = k });
      if (bad) { document.getElementById(map[bad]).focus(); return }
      var txt = 'رسالة من زرار\n\nالاسم: ' + cv('cname') + '\nالموبايل: ' + cv('cphone') + (cv('corder') ? '\nرقم الطلب: ' + cv('corder') : '') + '\n\n' + cv('cmsg');
      var href = waHref(txt);
      out.hidden = false;
      out.innerHTML = '<div class="r"><span>رسالتك</span><span>' + fa(txt.length) + ' حرف</span></div>' +
        '<div class="okpre" dir="auto">' + esc(txt) + '</div>' +
        (href ? '<a class="btn" style="margin-top:12px" href="' + href + '" target="_blank" rel="noopener">ابعت على واتساب</a>' : '<button class="btn" id="ccopy" type="button" style="margin-top:12px">انسخ الرسالة</button>');
      var cc = document.getElementById('ccopy');
      if (cc) cc.addEventListener('click', function () {
        function done() { cc.textContent = 'اتنسخت ✓'; setTimeout(function () { cc.textContent = 'انسخ الرسالة' }, 2200) }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
        function fb() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done() } catch (e) {} document.body.removeChild(ta) }
      });
      out.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }
})();
