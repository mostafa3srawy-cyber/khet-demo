/* ==========================================================================
   سنيكرز — سيلكتور الألوان
   كل لون بيغيّر الصفحة كلها: الخلفية، النص، الظل، والاسم الكبير بينزل
   والتاني بيطلع، والجزمة بتلف وتخرج والتانية بتدخل.
   ========================================================================== */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var KEYS = ['bgA', 'bgB', 'bgDeep', 'glow', 'ink', 'sub', 'esp', 'gold', 'tip', 'pale', 'sh', 'disc', 'keyInk', 'hexS'];
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var $ = function (id) { return document.getElementById(id); };
  var BAGKEY = 'button-bag-v1';

  var stage = $('stage'), track = $('track'), pill = $('pill'), floatEl = $('float'),
      ghost = $('ghost'), heroEl = document.querySelector('.sihero'), shadow = $('shadow'),
      bagBtn = $('bag') || $('count'), badge = $('badge') || document.createElement('em');

  var layers = [], thumbs = [], cur = 0, busy = false, queued = null, started = false;

  /* ---- وحدة القياس الحقيقية بالبكسل (--u ممكن تكون clamp) ---- */
  var UP = 1;
  function measureU() {
    var p = document.createElement('div');
    p.style.cssText = 'position:absolute;visibility:hidden;width:calc(1000 * var(--u))';
    stage.appendChild(p);
    var v = p.offsetWidth / 1000;
    p.remove();
    return v || 1;
  }
  function isDesk() { return matchMedia('(min-width:820px) and (min-aspect-ratio:1/1)').matches; }

  /* ---- بناء الطبقات والستراب ---- */
  SHOES.forEach(function (s, i) {
    var l = document.createElement('div'); l.className = 'shoe';
    var im = new Image(); im.src = s.hero; im.alt = 'سنيكرز ' + s.name; im.decoding = 'async';
    l.appendChild(im); floatEl.appendChild(l); layers.push(l);

    var b = document.createElement('button');
    b.className = 'sith'; b.type = 'button'; b.setAttribute('aria-label', 'لون ' + s.name);
    var d = document.createElement('span'); d.className = 'disc';
    var t = new Image(); t.src = s.thumb; t.alt = ''; d.appendChild(t);
    b.appendChild(d);
    b.addEventListener('click', function () { stopAuto(); go(i); });
    track.appendChild(b); thumbs.push(b);
  });

  /* ---- السعر ---- */
  function setPrice(i) {
    var el = document.querySelector('.sipill2 span'), s = SHOES[i];
    if (el) el.textContent = (s && s.price) ? s.price + ' ج.م' : 'السعر عند الطلب';
  }

  /* ---- الثيم ---- */
  function theme(i, instant) {
    var t = SHOES[i].theme;
    if (instant) root.classList.add('notr');
    KEYS.forEach(function (k) { if (t[k]) root.style.setProperty('--' + k, t[k]); });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t.bgA);
    if (instant) { void root.offsetWidth; root.classList.remove('notr'); }
  }

  /* ---- الاسم الكبير ---- */
  var gTok = 0;
  function fitGhost() {
    if (!ghost || !heroEl) return;
    var maxW = heroEl.clientWidth * 0.99;
    ghost.style.fontSize = '100px';
    var w = ghost.getBoundingClientRect().width || 1;
    /* الكلمة بتتمدد على عرض المسرح دايمًا — الطول بس هو اللي بيتغيّر */
    var cap = heroEl.clientHeight * (isDesk() ? .62 : .55);
    var fs = Math.min(cap, (maxW / w) * 100);
    ghost.style.fontSize = fs.toFixed(1) + 'px';
  }
  function buildGiant(name) {
    ghost.innerHTML = '';
    name.split(' ').forEach(function (w, k) {
      if (k) { var sp = document.createElement('span'); sp.className = 'sp'; ghost.appendChild(sp); }
      var m = document.createElement('span'); m.className = 'w';
      w.split('').forEach(function (c) {
        var ch = document.createElement('span'); ch.className = 'ch'; ch.textContent = c; m.appendChild(ch);
      });
      ghost.appendChild(m);
    });
    fitGhost();
  }
  function swapGiant(name) {
    var tok = ++gTok;
    if (RM) { buildGiant(name); return; }
    var old = [].slice.call(ghost.querySelectorAll('.ch'));
    var anims = old.map(function (c, k) {
      return c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(110%)' }],
        { duration: 420, delay: k * 20, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    });
    Promise.all(anims.map(function (a) { return a.finished.catch(function () {}); })).then(function () {
      if (tok !== gTok) return;
      buildGiant(name);
      [].slice.call(ghost.querySelectorAll('.ch')).forEach(function (c, k) {
        c.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
          { duration: 1064, delay: k * 42, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      });
    });
  }

  function slideText(el, txt) {
    if (!el) return;
    if (RM) { el.textContent = txt; return; }
    el.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }],
      { duration: 336, easing: 'ease-in', fill: 'forwards' }).finished.then(function () {
      el.textContent = txt;
      el.animate([{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
        { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    });
  }

  /* ---- مكان الستراب والحبة البيضا ---- */
  function placeRail(i, instant) {
    var th = thumbs[i], rail = track.parentElement;
    var centre = th.offsetLeft + th.offsetWidth / 2;
    var view = rail.clientWidth, tw = track.scrollWidth;
    var off = tw <= view ? -(view - tw) / 2 : Math.max(0, Math.min(centre - view / 2, tw - view));
    if (instant) track.style.transition = 'none';
    track.style.transform = 'translateX(' + (-off) + 'px)';
    if (instant) { void track.offsetWidth; track.style.transition = ''; }
    var x = centre - pill.offsetWidth / 2;
    if (instant || RM) { pill.style.transform = 'translateX(' + x + 'px)'; }
    else {
      var from = getComputedStyle(pill).transform;
      pill.animate([{ transform: from === 'none' ? 'translateX(0)' : from }, { transform: 'translateX(' + x + 'px)' }],
        { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
      pill.style.transform = 'translateX(' + x + 'px)';
    }
  }
  function setThumbs(i) { thumbs.forEach(function (t, k) { t.classList.toggle('on', k === i); }); }

  /* ---- التنقل ---- */
  function go(i) {
    i = Math.max(0, Math.min(SHOES.length - 1, i));
    if (i === cur) return;
    if (busy) { queued = i; return; }
    busy = true;
    /* يمين يمين وشمال شمال: اللي رقمه أقل بيقعد على اليمين في الشريط */
    var dir = (i < cur) ? -1 : 1, old = layers[cur], nw = layers[i], s = SHOES[i];
    cur = i;
    theme(i); setThumbs(i); placeRail(i); swapGiant(s.latin);
    slideText($('mname'), s.name);
    slideText($('num'), AR(i + 1));
    slideText($('sub'), s.sub);
    slideText($('desc'), s.desc);
    setPrice(i);
    document.title = 'سنيكرز ' + s.name + ' — زرار';
    var link = $('more'); if (link) link.href = 'sneaker.html?id=' + s.id;
    var done = function () { busy = false; if (queued !== null) { var q = queued; queued = null; go(q); } };
    if (RM) { old.classList.remove('on'); nw.classList.add('on'); done(); return; }
    shadow.animate([{ opacity: 1 }, { opacity: .4 }, { opacity: 1 }], { duration: 1400 });
    /* الجزمة القديمة بتلف وتخرج، والجديدة بتبدأ تدخل قبل ما القديمة تخلص
       عشان الشاشة ما تفضلش فاضية في النص */
    old.animate([{ transform: 'none', opacity: 1 },
      { transform: 'translateX(' + (-dir * 34) + '%) rotate(' + (-dir * 16) + 'deg)', opacity: 0 }],
      { duration: 476, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' });
    setTimeout(function () {
      old.classList.remove('on');
      old.getAnimations().forEach(function (a) { a.cancel(); });
      nw.classList.add('on');
      nw.animate([{ transform: 'translateX(' + (dir * 30) + '%) rotate(' + (dir * 14) + 'deg)', opacity: 0 },
        { opacity: 1, offset: .35 },
        { transform: 'none', opacity: 1 }], { duration: 1148, easing: 'cubic-bezier(.4,0,.3,1)' })
        .finished.then(done);
    }, 238);
  }

  setPrice(cur);

  /* ---- مدخلات ---- */
  /* مفيش تنقل أوتوماتيك: الصفحة مش بتغيّر اللون المختار لوحدها */
  function stopAuto() {}
  $('prev').addEventListener('click', function () { stopAuto(); go(cur - 1); });
  $('next').addEventListener('click', function () { stopAuto(); go(cur + 1); });
  addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { stopAuto(); go(cur + 1); }
    else if (e.key === 'ArrowRight') { stopAuto(); go(cur - 1); }
  });
  var tx = 0, ty = 0;
  stage.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { stopAuto(); go(cur + (dx < 0 ? 1 : -1)); }
  });
  var lastWheel = 0;
  addEventListener('wheel', function (e) {
    if (!isDesk()) return;
    var now = performance.now();
    if (now - lastWheel < 900) return;
    var v = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(v) < 12) return;
    lastWheel = now; stopAuto(); go(cur + (v > 0 ? 1 : -1));
  }, { passive: true });

  /* ---- حركة الجزمة (بارالاكس + طفو) ---- */
  var mx = 0, my = 0, txp = 0, typ = 0, floatOn = false, t0f = 0;
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    txp = (e.clientX / innerWidth) * 2 - 1;
    typ = (e.clientY / innerHeight) * 2 - 1;
  });
  document.addEventListener('pointerleave', function () { txp = typ = 0; });
  function loop(now) {
    mx += (txp - mx) * .07; my += (typ - my) * .07;
    var bob = floatOn ? Math.sin(((now - t0f) / 4200) * 2 * Math.PI) : 0;
    floatEl.style.transform = 'translate3d(' + (mx * 7 * UP) + 'px,' + (bob * -6 * UP) + 'px,0) rotateY(' + (mx * 8) + 'deg) rotateX(' + (-my * 5) + 'deg)';
    shadow.style.transform = 'translateX(-50%) scale(' + (1 + bob * .04) + ',1)';
    requestAnimationFrame(loop);
  }

  /* ---- السلة ---- */
  function bagGet() { try { return JSON.parse(localStorage.getItem(BAGKEY) || '[]'); } catch (e) { return []; } }
  function bagSet(b) { try { localStorage.setItem(BAGKEY, JSON.stringify(b)); } catch (e) {} paintBag(); }
  function bagCount() { return bagGet().reduce(function (n, l) { return n + l.qty; }, 0); }
  function paintBag() {
    var n = bagCount();
    badge.textContent = AR(n);
    badge.classList.toggle('on', n > 0);
  }

  var sheet = $('sheet'), sheetBody = $('sheetbody'), size = null, toast = $('toast'), tt;
  function openSheet(html) { sheetBody.innerHTML = html; sheet.classList.add('on'); }
  function closeSheet() { sheet.classList.remove('on'); }
  sheet.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeSheet(); });
  function say(t) { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 1800); }

  function sizeHtml() {
    return '<h3>المقاس</h3><div class="sksizes" id="sz">' + SHOE_SIZES.map(function (s) {
      return '<button type="button" data-s="' + s + '" aria-pressed="false">' + AR(s) + '</button>';
    }).join('') + '</div><button class="go" id="go">ضيف للسلة</button>';
  }
  function bindSize() {
    var sz = $('sz'); if (!sz) return;
    sz.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      size = b.dataset.s;
      [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
    $('go').addEventListener('click', function () {
      if (!size) { sz.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
      commit(size);
    });
  }
  function commit(sz) {
    var s = SHOES[cur];
    var b = bagGet(), l = b.filter(function (x) { return x.id === s.id && x.size === sz; })[0];
    if (l) l.qty++; else b.push({ id: s.id, size: sz, qty: 1 });
    bagSet(b); closeSheet();
    say('اتضاف للسلة · مقاس ' + AR(sz));
    flyToBag();
  }
  function flyToBag() {
    if (RM) return;
    var from = floatEl.getBoundingClientRect(), to = bagBtn.getBoundingClientRect();
    var fl = document.createElement('div'); fl.className = 'flyer';
    fl.style.cssText = 'left:' + from.left + 'px;top:' + from.top + 'px;width:' + from.width + 'px;height:' + from.height + 'px';
    var im = new Image(); im.src = SHOES[cur].hero; fl.appendChild(im);
    document.body.appendChild(fl);
    var dx = (to.left + to.width / 2) - (from.left + from.width / 2);
    var dy = (to.top + to.height / 2) - (from.top + from.height / 2);
    var frames = [];
    for (var k = 0; k <= 16; k++) {
      var t = k / 16, x = dx * t, y = dy * t - Math.sin(t * Math.PI) * (from.height * 0.35);
      frames.push({ transform: 'translate(' + x + 'px,' + y + 'px) scale(' + (1 - .86 * t) + ') rotate(' + (-14 * t) + 'deg)', opacity: t > .92 ? 0 : 1 });
    }
    fl.animate(frames, { duration: 900, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' }).finished.then(function () {
      fl.remove();
      badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 420 });
    });
  }
  $('add').addEventListener('click', function () { size = null; openSheet(sizeHtml()); bindSize(); });
  $('guide').addEventListener('click', function () {
    openSheet('<h3>دليل المقاسات</h3><p>المقاسات بالأوروبي. ٤٠ = ٢٥ سم، ٤١ = ٢٥٫٥ سم، ٤٢ = ٢٦٫٥ سم، ٤٣ = ٢٧ سم، ٤٤ = ٢٨ سم، ٤٥ = ٢٩ سم. لو بين مقاسين، خد الأكبر.</p><p style="margin-top:8px">الشحن لكل المحافظات، والاستبدال خلال ١٤ يوم بشرط إن الجزمة ما اتلبستش بره.</p>');
  });

  /* ---- تشغيل ---- */
  var recache = function () {
    UP = measureU();
    placeRail(cur, true);
    fitGhost();
  };
  addEventListener('resize', recache);
  addEventListener('orientationchange', function () { setTimeout(recache, 120); });

  theme(cur, true);
  buildGiant(SHOES[cur].latin);
  setThumbs(cur);
  layers[cur].classList.add('on');
  paintBag();
  UP = measureU();
  requestAnimationFrame(function () { placeRail(cur, true); fitGhost(); });

  function start() {
    if (started) return; started = true;
    recache();
    stage.classList.remove('pre');
    if (RM) { requestAnimationFrame(loop); return; }
    var E = 'cubic-bezier(.22,1,.36,1)', A = [];
    [].slice.call(ghost.querySelectorAll('.ch')).forEach(function (c, k) {
      A.push(c.animate([{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
        { duration: 1260, delay: 140 + k * 56, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    });
    A.push(floatEl.parentElement.animate([
      { opacity: 0, transform: 'translate(-50%,-50%) translateY(-10%) scale(.94) rotate(-3deg)' },
      { opacity: 1, offset: .38 },
      { transform: 'translate(-50%,-50%) translateY(1%) scale(1.005) rotate(.3deg)', offset: .74 },
      { opacity: 1, transform: 'translate(-50%,-50%) translateY(0) scale(1) rotate(0deg)' }],
      { duration: 1960, delay: 448, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'backwards' }));
    A.push(shadow.animate([{ opacity: 0, transform: 'translateX(-50%) scale(.5,.6)' }, { opacity: 1, transform: 'translateX(-50%) scale(1,1)' }],
      { duration: 1680, delay: 644, easing: E, fill: 'backwards' }));
    var fade = function (el, delay, d) {
      if (!el) return;
      A.push(el.animate([{ opacity: 0, transform: 'translateY(' + ((d || 12) * UP) + 'px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 980, delay: delay, easing: E, fill: 'backwards' }));
    };
    fade(document.querySelector('.sitop'), 700);
    fade(document.querySelector('.siprod'), 868);
    fade(document.querySelector('.sichips'), 980);
    fade(document.querySelector('.sidesc'), 1260);
    fade(document.querySelector('.siprice'), 1372);
    fade(document.querySelector('.siacts'), 1484, 10);
    [pill].concat(thumbs).forEach(function (el, k) {
      A.push(el.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1' }],
        { duration: 868, delay: 980 + k * 70, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }));
    });
    A.push($('prev').animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1' }], { duration: 868, delay: 952, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }));
    A.push($('next').animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1' }], { duration: 868, delay: 1344, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }));
    requestAnimationFrame(loop);
    Promise.all(A.map(function (a) { return a.finished.catch(function () {}); })).then(function () {
      floatOn = true; t0f = performance.now();
    });
  }
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 1800); })]).then(start);
  }
  setTimeout(start, 2200);
})();
