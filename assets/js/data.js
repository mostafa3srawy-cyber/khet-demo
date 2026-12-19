/* ==========================================================================
   BUTTON / زرار — data.js
   Everything the site needs to become a real shop lives in this one file.
   Swap the values here, drop new photos into assets/img/, and the pages follow.
   ========================================================================== */

const KHET = {
  name: 'زرار',
  latin: 'BUTTON',
  /* ↓↓↓  اللي ناقص من صاحب البراند  ↓↓↓ */
  whatsapp: '',            // رقم الواتساب للطلبات — فاضي عن قصد. حط الرقم هنا (مثال: '2010xxxxxxxx')
  instagram: '',           // حساب الإنستجرام — فاضي عن قصد
  prices: true,            // الأسعار التقريبية اللي صاحب البراند بعتها
  splash: false,           // سبلاش الافتتاح — false لحد ما ملفات assets/video تتوفر
  /* ↑↑↑ */
  priceLabel: 'السعر عند الطلب',
  orderNote: 'الطلب بيتبعت على واتساب. رقم الواتساب لسه ما اتحددش، فزرار التأكيد مقفول لحد ما يتحط.'
};

const CATEGORIES = [
  { id: 'all',    name: 'الكل' },
  { id: 'tees',   name: 'تيشيرتات' },
  { id: 'pants',  name: 'بناطيل' },
  { id: 'shoes',  name: 'سنيكرز' }
];

const SIZES = ['S', 'M', 'L', 'XL'];

/* price: null  = لسه ما اتحددش (بيتعرض «السعر عند الطلب»)
   price: 450   = بيتعرض «450 ج.م» */
const PRODUCTS = [
  {
    id: 'tee-black', latin: 'TEE', cat: 'tees',
    name: 'تيشيرت قطن تقيل',
    colour: 'أسود', hex: '#17161A',
    price: 450,
    specs: [
      { icon: 'fabric', t: 'قطن ٢٤٠ جم', s: 'القماش' },
      { icon: 'fit',    t: 'واسعة شوية',  s: 'القصّة' },
      { icon: 'neck',   t: 'رقبة مدورة',  s: 'الرقبة' },
      { icon: 'size',   t: 'S – XL',      s: 'المقاسات' }
    ],
    images: ['assets/img/p-tee-black.jpg', 'assets/img/p-tee-black-2.jpg'],
    short: 'قطن تقيل، قصّة واسعة، رقبة مدورة.',
    desc: 'قطن تقيل ٢٤٠ جرام، قصّة واسعة شوية على الجسم، ورقبة مدورة بتقعد مظبوطة بعد الغسيل. القطعة اللي بتلبسها لوحدها أو تحت حاجة.'
  },
  {
    id: 'tee-clay', latin: 'CLAY', cat: 'tees',
    name: 'تيشيرت قطن تقيل',
    colour: 'طوب', hex: '#A4482B',
    price: 450, sw: 1,
    images: ['assets/img/piece-tee-clay.webp'],
    short: 'نفس التيشيرت، لون طوب غامق.',
    desc: 'نفس القطن التقيل والقصّة الواسعة، بلون طوب غامق بيدفّي الشكل. اللون اللي بيتلبس لوحده من غير مجهود.'
  },
  {
    id: 'tee-sand', latin: 'SAND', cat: 'tees',
    name: 'تيشيرت قطن تقيل',
    colour: 'رملي', hex: '#C8B79A',
    price: 450, sw: 1,
    images: ['assets/img/piece-tee-sand.webp'],
    short: 'نفس التيشيرت، لون رملي.',
    desc: 'نفس التيشيرت بلون رملي فاتح، بيفتح الصورة وبيمشي مع الأسود والجينز.'
  },
  {
    id: 'tee-teal', latin: 'TEAL', cat: 'tees',
    name: 'تيشيرت قطن تقيل',
    colour: 'تركواز', hex: '#1E6B5C',
    price: 450, sw: 1,
    images: ['assets/img/piece-tee-teal.webp'],
    short: 'نفس التيشيرت، لون تركواز غامق.',
    desc: 'نفس التيشيرت بلون تركواز غامق، نفس تركواز البنطلون بالظبط عشان يتلبسوا طقم.'
  },
  {
    id: 'tee-white', latin: 'WHITE', cat: 'tees', story: false,
    name: 'تيشيرت قطن تقيل',
    colour: 'أبيض', hex: '#F2F0EA',
    price: 450,
    images: ['assets/img/p-tee-white.jpg', 'assets/img/p-tee-white-2.jpg'],
    short: 'نفس التيشيرت، لون أبيض مكسور.',
    desc: 'نفس القصّة والقماش بتاع التيشيرت الأسود، بلون أبيض مكسور مش بيلمع. بيتبهدل مع الغسيل زي أي أبيض، وعشان كده بنعمله قطن تقيل يستحمل.'
  },
  {
    id: 'top-black', latin: 'SLEEVE', cat: 'tees',
    name: 'لونج سليف ضيّق',
    colour: 'أسود', hex: '#17161A',
    price: 550,
    specs: [
      { icon: 'fabric', t: 'ليكرا خفيفة', s: 'القماش' },
      { icon: 'fit',    t: 'على الجسم',   s: 'القصّة' },
      { icon: 'size',   t: 'S – XL',      s: 'المقاسات' }
    ],
    images: ['assets/img/p-top-black.jpg', 'assets/img/p-top-1.jpg'],
    short: 'كم طويل، قصّة على الجسم.',
    desc: 'لونج سليف قصّة على الجسم، قماش فيه ليكرا خفيفة فبيتحرك معاك من غير ما يشد. بيتلبس تحت تيشيرت أو لوحده.'
  },
  {
    id: 'top-clay', latin: 'CLAY', cat: 'tees',
    name: 'لونج سليف ضيّق',
    colour: 'طوب', hex: '#A4482B',
    price: 550, sw: 1,
    images: ['assets/img/piece-top-clay.webp'],
    short: 'نفس اللونج سليف، لون طوب.',
    desc: 'نفس القصّة الضيّقة والليكرا الخفيفة، بلون طوب غامق. بيتلبس تحت تيشيرت أو لوحده.'
  },
  {
    id: 'top-sand', latin: 'SAND', cat: 'tees',
    name: 'لونج سليف ضيّق',
    colour: 'رملي', hex: '#C8B79A',
    price: 550, sw: 1,
    images: ['assets/img/piece-top-sand.webp'],
    short: 'نفس اللونج سليف، لون رملي.',
    desc: 'نفس اللونج سليف بلون رملي فاتح، بيبان ناعم تحت الجاكيت أو التيشيرت.'
  },
  {
    id: 'top-teal', latin: 'TEAL', cat: 'tees',
    name: 'لونج سليف ضيّق',
    colour: 'تركواز', hex: '#1E6B5C',
    price: 550, sw: 1,
    images: ['assets/img/piece-top-teal.webp'],
    short: 'نفس اللونج سليف، لون تركواز.',
    desc: 'نفس اللونج سليف بلون تركواز غامق، نفس تركواز البنطلون.'
  },
  {
    id: 'pants-black', latin: 'PANTS', cat: 'pants',
    name: 'بنطلون واسع',
    colour: 'أسود', hex: '#17161A',
    price: 750,
    specs: [
      { icon: 'fit',    t: 'واسع',        s: 'القصّة' },
      { icon: 'waist',  t: 'حزام مطاط',   s: 'الوسط' },
      { icon: 'pocket', t: 'جيوب جناب',   s: 'الجيوب' },
      { icon: 'size',   t: 'S – XL',      s: 'المقاسات' }
    ],
    images: ['assets/img/p-pants-black.jpg', 'assets/img/p-pants-black-2.jpg'],
    short: 'واسع من فوق لتحت، حزام مطاط.',
    desc: 'بنطلون واسع من الوسط لحد الكعب، حزام مطاط مخفي وجيوب على الجناب. القصّة بتخلي السنيكرز تبين.'
  },
  {
    id: 'pants-teal', latin: 'TEAL', cat: 'pants',
    name: 'بنطلون واسع',
    colour: 'تركواز', hex: '#1E6B5C',
    price: 750,
    images: ['assets/img/p-pants-teal.jpg', 'assets/img/p-pants-teal-2.jpg'],
    short: 'نفس القصّة، لون تركواز غامق.',
    desc: 'نفس بنطلون الواسع، بلون تركواز غامق بيفتح شوية في النور. اللون اللي بيكسر الأسود والأبيض.'
  },
  {
    id: 'pants-sand', latin: 'SAND', cat: 'pants',
    name: 'بنطلون واسع',
    colour: 'رملي', hex: '#C8B79A',
    price: 750, sw: 1,
    images: ['assets/img/piece-pants-sand.webp'],
    short: 'نفس البنطلون، لون رملي.',
    desc: 'نفس البنطلون الواسع بلون رملي فاتح، بيبان مع الأسود والأبيض من غير ما يشد العين.'
  },
  {
    id: 'pants-clay', latin: 'CLAY', cat: 'pants',
    name: 'بنطلون واسع',
    colour: 'طوب', hex: '#A4482B',
    price: 750, sw: 1,
    images: ['assets/img/piece-pants-clay.webp'],
    short: 'نفس البنطلون، لون طوب.',
    desc: 'نفس القصّة والحزام المطاط، بلون طوب غامق بيكسر أي طقم غامق.'
  },
  {
    id: 'jeans-blue', latin: 'JEANS', cat: 'pants',
    name: 'جينز واسع',
    colour: 'أزرق', hex: '#2E5C8A',
    price: 850,
    specs: [
      { icon: 'fabric', t: 'دنيم تقيل',  s: 'القماش' },
      { icon: 'fit',    t: 'واسع',       s: 'القصّة' },
      { icon: 'size',   t: 'S – XL',     s: 'المقاسات' }
    ],
    images: ['assets/img/p-jeans-blue.jpg', 'assets/img/p-jeans-2.jpg'],
    short: 'دنيم تقيل، واسع من الوسط.',
    desc: 'دنيم تقيل بلون أزرق متوسط، واسع من الوسط وبيقع على الكعب. بياخد شكله أحسن مع كل لبسة.'
  },
  {
    id: 'jeans-black', latin: 'BLACK', cat: 'pants',
    name: 'جينز واسع',
    colour: 'أسود', hex: '#17161A',
    price: 850, sw: 1,
    images: ['assets/img/piece-jeans-black.webp'],
    short: 'نفس الجينز، أسود مغسول.',
    desc: 'نفس الدنيم التقيل بلون أسود مغسول، بيفتح شوية عند الركبة زي أي دنيم.'
  },
  {
    id: 'jeans-sand', latin: 'SAND', cat: 'pants',
    name: 'جينز واسع',
    colour: 'رملي', hex: '#C8B79A',
    price: 850, sw: 1,
    images: ['assets/img/piece-jeans-sand.webp'],
    short: 'نفس الجينز، رملي.',
    desc: 'نفس الجينز بلون رملي، دنيم فاتح بيمشي مع التيشيرت الأبيض والأسود.'
  },
  {
    id: 'jeans-teal', latin: 'DENIM', cat: 'pants',
    name: 'جينز واسع',
    colour: 'تركواز', hex: '#1E6B5C',
    price: 850, sw: 1,
    images: ['assets/img/piece-jeans-teal.webp'],
    short: 'نفس الجينز، تركواز.',
    desc: 'نفس الجينز بلون تركواز غامق، أجرأ لون في الدنيم.'
  },
  {
    id: 'sneaker-white', cat: 'shoes',
    name: 'سنيكرز أوريجن',
    colour: 'أبيض', hex: '#F4F2ED',
    price: 2200,
    images: ['assets/img/sn-white-side.png', 'assets/img/sn-white-alt.png'],
    short: 'جلد طبيعي، نعل أبيض.',
    desc: 'سنيكرز لو-توب بجلد طبيعي ونعل مطاط أبيض. بسيط من غير أي لوجو، عشان يلبس مع أي حاجة.'
  }
];

/* ==========================================================================
   زيادة الكتالوج — سطر واحد لكل حاجة.
   addColour: لون جديد لقطعة موجودة. بياخد اسمها وقصّتها ومقاساتها أوتوماتيك،
   وبيبقى منتج لوحده في المتجر وله صفحة، وبيبقى نقطة في شريط ألوان القطعة.
       addColour('tee-black', 'SAND', 'رملي', '#C8B79A', 450, 'piece-tee-sand.webp');

   addProduct: صنف جديد خالص (هودي، شورت، كاب…). حط صورته في assets/img الأول.
       addProduct({ id:'hoodie-black', cat:'tees', name:'هودي قطن تقيل', latin:'HOODIE',
                    colour:'أسود', hex:'#17161A', price:950,
                    images:['assets/img/p-hoodie-black.jpg'],
                    short:'قطن تقيل، قصّة واسعة.', desc:'…' });
   ========================================================================== */
function addProduct(o) {
  if (!o || !o.id) return null;
  var have = PRODUCTS.filter(function (p) { return p.id === o.id; })[0];
  if (have) return have;
  PRODUCTS.push(o);
  return o;
}
function addColour(baseId, latin, colour, hex, price, img, desc) {
  var base = PRODUCTS.filter(function (p) { return p.id === baseId; })[0];
  if (!base || !img) return null;
  var stem = baseId.replace(/-[a-z0-9]+$/, '');
  var id = stem + '-' + String(latin || colour).toLowerCase().replace(/\s+/g, '-');
  return addProduct({
    id: id, latin: latin, cat: base.cat, name: base.name, colour: colour, hex: hex,
    price: (price == null ? base.price : price), sw: 1,
    specs: base.specs, images: [img],
    short: 'نفس ' + base.name + '، لون ' + colour + '.',
    desc: desc || ('نفس ' + base.name + ' بلون ' + colour + '.')
  });
}

/* اللوكات — كل لوك صورة واحدة + نقط على القطع
   x و y نسب من الصورة (0 لـ 1) */
const LOOKS = [
  {
    id: 'look-1', name: 'أسود على أسود', image: 'assets/img/look-1.jpg', fig: 'assets/img/fig-1.webp?v=2',
    pins: [
      { x: .50, y: .30, product: 'tee-black' },
      { x: .50, y: .60, product: 'pants-black' },
      { x: .47, y: .91, product: 'sneaker-white' }
    ]
  },
  {
    id: 'look-3', name: 'جينز', image: 'assets/img/look-3.jpg', fig: 'assets/img/fig-3.webp?v=2',
    pins: [
      { x: .50, y: .28, product: 'top-black' },
      { x: .50, y: .60, product: 'jeans-blue' },
      { x: .46, y: .92, product: 'sneaker-white' }
    ]
  }
];

/* ==========================================================================
   السنيكرز — سنيكرز واحد بخمس نسخ لون. نفس القطعة، لون مختلف.
   ========================================================================== */
const SHOE_SPECS = [
  { icon: 'sole',  t: 'نعل فوم',    s: 'توسيد' },
  { icon: 'upper', t: 'جلد طبيعي',  s: 'وش' },
  { icon: 'lace',  t: 'رباط قطني',  s: 'إيكو' }
];
const SHOE_SIZES = ['40', '41', '42', '43', '44', '45'];

const SHOES = [
  { id: 'sneaker-white', name: 'أوريجن', latin: 'ORIGIN', colour: 'أبيض', sub: 'أساسي · أبيض',
    hex: '#F4F2ED', tint: '#EFEDE8', ghost: '#D6CFBE',
    shots: ['assets/img/sn-white-side.png', 'assets/img/sn-white-alt.png'],
    desc: 'النسخة البيضا اللي الموديلز لابسينها في اللوكات. جلد طبيعي، نعل فوم، ومن غير أي لوجو.' },
  { id: 'sn-black', name: 'نوكتورن', latin: 'NOCTURNE', colour: 'أسود', sub: 'أساسي · أسود',
    hex: '#17161A', tint: '#EAE9E7', ghost: '#C9C6C1',
    shots: ['assets/img/sn-black-side.png', 'assets/img/sn-black-alt.png'],
    desc: 'نفس السنيكرز بالكامل أسود، حتى النعل. بيقعد مع البنطلون الأسود من غير ما يبان خط فاصل.' },
  { id: 'sn-teal', name: 'مَدّ', latin: 'TIDE', colour: 'تركواز', sub: 'لون الموسم · تركواز',
    hex: '#1E6B5C', tint: '#E2EDE9', ghost: '#B6D3C8',
    shots: ['assets/img/sn-teal-side.png', 'assets/img/sn-teal-alt.png'],
    desc: 'نفس اللون التركواز اللي في البنطلون الواسع. لو لبستهم مع بعض، اللون بيبان كامل.' },
  { id: 'sn-rust', name: 'تيراكوتا', latin: 'TERRA', colour: 'طوب', sub: 'لون الموسم · طوب',
    hex: '#A4482B', tint: '#F3E7E1', ghost: '#DEBFB0',
    shots: ['assets/img/sn-rust-side.png', 'assets/img/sn-rust-alt.png'],
    desc: 'لون طوب غامق بيدفّي الأسود والأبيض. أول لون بيشد العين في اللبسة كلها.' },
  { id: 'sn-sand', name: 'كثيب', latin: 'DUNE', colour: 'رملي', sub: 'أساسي · رملي',
    hex: '#C8B79A', tint: '#F2EEE5', ghost: '#DACDAF',
    shots: ['assets/img/sn-sand-side.png', 'assets/img/sn-sand-alt.png'],
    desc: 'رملي هادي، أفتح من الأبيض وشوية أدفأ. بيتبهدل أقل من الأبيض في الشارع.' }
];

/* ثيم كل لون: الصفحة كلها بتتغير مع اللون — خلفية، نص، ظل، إطار السداسية.
   bgA/bgB خلفية من فوق لتحت، ink النص، sub النص الهادي، pale الأبيض،
   gold الذهبي بتاع البراند، sh الظل، disc دواير الألوان، keyInk النص على الأبيض،
   hexS إطار السداسية، esp الغامق، tip لمعة الحرف، glow الهالة ورا الجزمة. */
const SHOE_THEME = {
  'sneaker-white': {bgA:'#2B2E34', bgB:'#474D58', bgDeep:'#17191D', glow:'#A6AFBD', ink:'#F7F5F0', sub:'#B9BEC8',
                    esp:'#101215', gold:'#F3D26D', tip:'#F3D26D', pale:'#FFFFFF', sh:'#090B0E',
                    disc:'#EFECE5', keyInk:'#16181C', hexS:'#F3D26D', season:false},
  'sn-black':      {bgA:'#0B0C0F', bgB:'#26272E', bgDeep:'#000000', glow:'#4C515C', ink:'#F4F2EE', sub:'#A8A8AF',
                    esp:'#000000', gold:'#F3D26D', tip:'#F3D26D', pale:'#FFFFFF', sh:'#000000',
                    disc:'#E9E6DF', keyInk:'#0B0C0F', hexS:'#F3D26D', season:false},
  'sn-teal':       {bgA:'#0C3F38', bgB:'#217467', bgDeep:'#05211D', glow:'#46B39C', ink:'#EFFAF6', sub:'#A6CEC5',
                    esp:'#05211D', gold:'#F3D26D', tip:'#8FE8D3', pale:'#FFFFFF', sh:'#03150F',
                    disc:'#E6F0EC', keyInk:'#05211D', hexS:'#F3D26D', season:true},
  'sn-rust':       {bgA:'#6F2A18', bgB:'#B2552F', bgDeep:'#3E160C', glow:'#DE9463', ink:'#FFF4EC', sub:'#E3B7A3',
                    esp:'#3E160C', gold:'#F3D26D', tip:'#FFC491', pale:'#FFFFFF', sh:'#280C05',
                    disc:'#F6EAE3', keyInk:'#3E160C', hexS:'#F3D26D', season:true},
  'sn-sand':       {bgA:'#6D5C44', bgB:'#9E8968', bgDeep:'#3B3125', glow:'#D3C09C', ink:'#FCF7EE', sub:'#DDD0B7',
                    esp:'#3B3125', gold:'#F3D26D', tip:'#EFDFBB', pale:'#FFFFFF', sh:'#221B12',
                    disc:'#F6F0E5', keyInk:'#3B3125', hexS:'#F3D26D', season:false}
};
SHOES.forEach(function (s) {
  var t = SHOE_THEME[s.id] || SHOE_THEME['sneaker-white'];
  s.theme = t; s.b1 = t.bgA; s.b2 = t.bgB; s.season = t.season;
  var f = 'assets/img/' + s.id.replace('sneaker-', 'sn-');
  s.hero = f + '-hero.webp';
  s.thumb = f + '-th.webp';
});

/* بيدخلوا المتجر والسلة زي أي قطعة تانية */
SHOES.forEach(function (s) {
  if (PRODUCTS.some(function (p) { return p.id === s.id; })) return;
  PRODUCTS.push({
    id: s.id, latin: s.latin, cat: 'shoes', name: 'سنيكرز ' + s.name, colour: s.colour, hex: s.hex,
    price: 2200, images: s.shots, sizes: SHOE_SIZES,
    short: 'لو-توب جلد طبيعي، نعل فوم.',
    desc: s.desc
  });
});

/* السنيكرز بياخدوا السعر من نفس بيانات المتجر */
SHOES.forEach(function (s) {
  var p = PRODUCTS.filter(function (x) { return x.id === s.id; })[0];
  if (p) { s.price = p.price; p.latin = p.latin || s.latin; }
});

const FEATURED = ['tee-black', 'pants-black', 'tee-white', 'pants-teal', 'jeans-blue', 'sneaker-white', 'top-black'];

/* الصور: Pexels — رخصة Pexels (استخدام مجاني، تجاري، من غير إسناد إلزامي).
   سجل المصادر في SLOTS.md */

/* ==========================================================================
   تفاصيل القماش والغسيل والمقاسات — بتظهر في صفحة كل قطعة وفي دليل المقاسات.
   مبنية على نفس مواصفات القطع فوق، فلو القماش اتغير غيّرها هنا مرة واحدة.
   ========================================================================== */
const CARE = {
  tees: {
    fabric: 'قطن ٢٤٠ جرام، مضلع خفيف',
    fit: 'قصّة واسعة شوية على الجسم، الكمّ نازل لتحت الكوع',
    wash: 'غسيل بارد ٣٠°، مقلوب على وشه، مع ألوان زيها. من غير مبيض ومن غير تجفيف بالحرارة. الكوي من على الوش الداخلي بحرارة متوسطة.',
    shrink: 'بينكمش ١–٢ سنتي في الغسلة الأولى، عشان كده القصّة معمولة بزيادة بسيطة.'
  },
  pants: {
    fabric: 'دنيم تقيل وقطن تويل',
    fit: 'واسع من الوسط للكعب، بوسط مطاطي وحزام داخلي',
    wash: 'اغسله قليل، وعلى ٣٠° ومقلوب. من غير مبيض. انشره في الظل مش في الشمس المباشرة عشان اللون ميفتحش.',
    shrink: 'الدنيم بيفتح شوية بعد اللبس، فلو بين مقاسين خد الأصغر في الجينز.'
  },
  shoes: {
    fabric: 'جلد طبيعي، نعل فوم، رباط قطني',
    fit: 'المقاس مظبوط على المقاس العادي. لو رجلك عريضة خد نص مقاس فوق.',
    wash: 'مسحة بقطنة مبلولة ومنظف جلد، وبعدها تنشيف على طول. ممنوع الغسيل في الغسالة وممنوع النقع. النعل الفوم بينضف بفرشاة ناعمة.',
    shrink: 'الجلد بياخد شكل الرجل بعد أسبوع لبس، فجرّبه في البيت الأول.'
  }
};
const SIZE_RULE = 'المقاسات من S لـ XL. لو بين مقاسين، خد الأكبر في التيشيرتات واللونج سليف، والأصغر في البناطيل.';
