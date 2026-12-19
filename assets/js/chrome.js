/* زرار / BUTTON — chrome.js
   لون الموقع، السلة في الهيدر، والصفحة الحالية في الناف بار. */
(function () {
  var KEY = 'button-cw';
  var CWS = [
    { k: 'paper', ar: 'ورق',    bg: '#FBFAF7', ac: '#B3131F' },
    { k: 'sand',  ar: 'رمل',    bg: '#F1E8DA', ac: '#A9703F' },
    { k: 'clay',  ar: 'طوبي',   bg: '#241C19', ac: '#D2664A' },
    { k: 'teal',  ar: 'تركواز', bg: '#10201F', ac: '#39BFA9' },
    { k: 'indigo', ar: 'نيلي',  bg: '#12182B', ac: '#4F73D8' },
    { k: 'ink',   ar: 'أسود',   bg: '#0E0E10', ac: '#D8323F' }
  ];
  var BAGKEY = 'button-bag-v1';
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var root = document.documentElement;

  function current() {
    var k = root.getAttribute('data-cw');
    for (var i = 0; i < CWS.length; i++) if (CWS[i].k === k) return CWS[i];
    return CWS[0];
  }
  function paintDot() {
    var c = current();
    var list = document.getElementById('cwList');
    if (list) [].forEach.call(list.children, function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.k === c.k));
    });
  }
  function setCw(k, silent) {
    if (!k) return;
    root.setAttribute('data-cw', k);
    try { localStorage.setItem(KEY, k); } catch (e) {}
    paintDot();
    if (!silent) document.dispatchEvent(new CustomEvent('btn:cw', { detail: { key: k } }));
  }
  window.BTN = { setCw: setCw, cw: current().k, list: CWS };

  /* ---- السلة ---- */
  function bagCount() {
    try {
      var b = JSON.parse(localStorage.getItem(BAGKEY) || '[]');
      return b.reduce(function (n, l) { return n + (l.qty || 0); }, 0);
    } catch (e) { return 0; }
  }
  function paintBag() {
    var el = document.getElementById('count');
    if (!el) return;
    var n = bagCount();
    el.textContent = AR(n);
    el.setAttribute('data-zero', n ? '0' : '1');
  }
  window.BTN.paintBag = paintBag;

  /* ---- الماركب ---- */
  function build() {
    var btn = document.getElementById('cwBtn'), panel = document.getElementById('cwPanel');
    var list = document.getElementById('cwList');
    if (list && !list.children.length) {
      CWS.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button'; b.dataset.k = c.k;
        b.innerHTML = '<span class="sw" style="background:' + c.ac + '"></span>' + c.ar;
        b.addEventListener('click', function () { setCw(c.k); close(); });
        list.appendChild(b);
      });
    }
    if (btn && panel) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = panel.hidden;
        panel.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (e) {
        if (!panel.hidden && !panel.contains(e.target)) close();
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    function close() {
      if (!panel || panel.hidden) return;
      panel.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    var here = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    if (here === '' || here === 'index') here = 'index';
    [].forEach.call(document.querySelectorAll('.hdr-nav a'), function (a) {
      if (a.dataset.nav === here) a.classList.add('on');
    });
    if (!root.getAttribute('data-cw')) setCw('paper', true);
    paintDot(); paintBag();
    var cnt = document.getElementById('count');
    if (cnt && window.MutationObserver) new MutationObserver(function () {
      var t = cnt.textContent, a = AR(t);
      if (a !== t) cnt.textContent = a;
      cnt.setAttribute('data-zero', bagCount() ? '0' : '1');
    }).observe(cnt, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
