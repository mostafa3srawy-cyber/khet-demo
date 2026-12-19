/* سبلاش الافتتاح.
   - صورة (poster) أول ما الصفحة تفتح، والفيديو يشتغل فوقها أول ما يبقى جاهز.
   - بيقف على آخر فريم شوية وبعدين الصفحة تظهر من غيره، من غير أي قفزة.
   - لو الفيديو بطيء أو نزل بغلط: البوستر وبعدها الصفحة على طول.
   - مرة واحدة في الجلسة، ولو المستخدم طالب تقليل الحركة بياخد البوستر بس. */
(function () {
  var KEY = 'btn-splash-v1';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  /* ملفات الفيديو لسه ما اتوفرتش — KHET.splash = false بيمنع طلب الملفات الناقصة */
  if (typeof KHET !== 'undefined' && KHET.splash === false) return;

  var BASE = 'assets/video/splash-';
  var wide = false;
  try { wide = matchMedia('(min-aspect-ratio: 1/1)').matches; } catch (e) {}
  var name = BASE + (wide ? 'landscape' : 'portrait');
  var srcVid = name + '.mp4', srcImg = name + '.jpg';

  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var root = document.documentElement, done = false, el, t1, t2, startedAt = 0;

  /* instant: من غير تلاشي — لما نكتشف إن مفيش ملفات أصلاً */
  function finish(instant) {
    if (done) return;
    done = true;
    clearTimeout(t1); clearTimeout(t2);
    root.classList.remove('splashing');
    if (!instant && el) {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      el.classList.add('out');
      setTimeout(function () { if (el && el.parentNode) el.remove(); }, 520);
      return;
    }
    if (el && el.parentNode) el.remove();
  }

  function mount() {
    el = document.createElement('div');
    el.id = 'splash';
    el.setAttribute('aria-hidden', 'true');

    var poster = document.createElement('img');
    poster.className = 'sp-poster';
    poster.alt = '';
    poster.decoding = 'async';
    poster.addEventListener('error', function () { finish(true); });
    poster.src = srcImg;
    el.appendChild(poster);

    root.classList.add('splashing');
    startedAt = Date.now();
    document.body.appendChild(el);

    /* سقف كامل: السبلاش عمره ما يعدّي ٦ ثواني مهما حصل */
    t2 = setTimeout(finish, 6000);

    if (reduce) { setTimeout(finish, 900); return; }

    var v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    v.src = srcVid;
    el.appendChild(v);

    /* لو الفيديو ما بقاش جاهز في ٢ ثانية، نمشي بالبوستر */
    t1 = setTimeout(finish, 2000);

    v.addEventListener('canplay', function () {
      clearTimeout(t1);
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () { finish(); });
    });
    v.addEventListener('playing', function () {
      clearTimeout(t1);
      el.classList.add('playing');
    });
    v.addEventListener('ended', function () { setTimeout(finish, 260); });
    v.addEventListener('error', function () {
      clearTimeout(t1);
      /* مفيش فيديو: لو البوستر ظاهر بقاله لحظة نمشي بتلاشي، وإلا على طول */
      setTimeout(function () { finish(Date.now() - startedAt < 350); }, 400);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
