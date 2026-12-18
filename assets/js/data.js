/* ==========================================================================
   KHET / خيط — data.js
   Everything the site needs to become a real shop lives in this one file.
   Swap the values here, drop new photos into assets/img/, and the pages follow.
   ========================================================================== */

const KHET = {
  name: 'خيط',
  latin: 'KHET',
  /* ↓↓↓  اللي ناقص من صاحب البراند  ↓↓↓ */
  whatsapp: '',            // رقم الواتساب للطلبات — فاضي عن قصد. حط الرقم هنا (مثال: '2010xxxxxxxx')
  instagram: '',           // حساب الإنستجرام — فاضي عن قصد
  prices: false,           // خليها true لما تحط أسعار حقيقية في PRODUCTS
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
    id: 'tee-black', cat: 'tees',
    name: 'تيشيرت قطن تقيل',
    colour: 'أسود', hex: '#17161A',
    price: null,
    images: ['assets/img/p-tee-black.jpg', 'assets/img/p-tee-black-2.jpg'],
    short: 'قطن تقيل، قصّة واسعة، رقبة مدورة.',
    desc: 'قطن تقيل ٢٤٠ جرام، قصّة واسعة شوية على الجسم، ورقبة مدورة بتقعد مظبوطة بعد الغسيل. القطعة اللي بتلبسها لوحدها أو تحت حاجة.'
  },
  {
    id: 'tee-white', cat: 'tees',
    name: 'تيشيرت قطن تقيل',
    colour: 'أبيض', hex: '#F2F0EA',
    price: null,
    images: ['assets/img/p-tee-white.jpg', 'assets/img/p-tee-white-2.jpg'],
    short: 'نفس التيشيرت، لون أبيض مكسور.',
    desc: 'نفس القصّة والقماش بتاع التيشيرت الأسود، بلون أبيض مكسور مش بيلمع. بيتبهدل مع الغسيل زي أي أبيض، وعشان كده بنعمله قطن تقيل يستحمل.'
  },
  {
    id: 'top-black', cat: 'tees',
    name: 'لونج سليف ضيّق',
    colour: 'أسود', hex: '#17161A',
    price: null,
    images: ['assets/img/p-top-black.jpg', 'assets/img/p-top-1.jpg'],
    short: 'كم طويل، قصّة على الجسم.',
    desc: 'لونج سليف قصّة على الجسم، قماش فيه ليكرا خفيفة فبيتحرك معاك من غير ما يشد. بيتلبس تحت تيشيرت أو لوحده.'
  },
  {
    id: 'pants-black', cat: 'pants',
    name: 'بنطلون واسع',
    colour: 'أسود', hex: '#17161A',
    price: null,
    images: ['assets/img/p-pants-black.jpg', 'assets/img/p-pants-black-2.jpg'],
    short: 'واسع من فوق لتحت، حزام مطاط.',
    desc: 'بنطلون واسع من الوسط لحد الكعب، حزام مطاط مخفي وجيوب على الجناب. القصّة بتخلي السنيكرز تبين.'
  },
  {
    id: 'pants-teal', cat: 'pants',
    name: 'بنطلون واسع',
    colour: 'تركواز', hex: '#1E6B5C',
    price: null,
    images: ['assets/img/p-pants-teal.jpg', 'assets/img/p-pants-teal-2.jpg'],
    short: 'نفس القصّة، لون تركواز غامق.',
    desc: 'نفس بنطلون الواسع، بلون تركواز غامق بيفتح شوية في النور. اللون اللي بيكسر الأسود والأبيض.'
  },
  {
    id: 'jeans-blue', cat: 'pants',
    name: 'جينز واسع',
    colour: 'أزرق', hex: '#2E5C8A',
    price: null,
    images: ['assets/img/p-jeans-blue.jpg', 'assets/img/p-jeans-2.jpg'],
    short: 'دنيم تقيل، واسع من الوسط.',
    desc: 'دنيم تقيل بلون أزرق متوسط، واسع من الوسط وبيقع على الكعب. بياخد شكله أحسن مع كل لبسة.'
  },
  {
    id: 'sneaker-white', cat: 'shoes',
    name: 'سنيكرز أوريجن',
    colour: 'أبيض', hex: '#F4F2ED',
    price: null,
    images: ['assets/img/sn-white-side.png', 'assets/img/sn-white-alt.png'],
    short: 'جلد طبيعي، نعل أبيض.',
    desc: 'سنيكرز لو-توب بجلد طبيعي ونعل مطاط أبيض. بسيط من غير أي لوجو، عشان يلبس مع أي حاجة.'
  }
];

/* اللوكات — كل لوك صورة واحدة + نقط على القطع
   x و y نسب من الصورة (0 لـ 1) */
const LOOKS = [
  {
    id: 'look-1', name: 'أسود على أسود', image: 'assets/img/look-1.jpg',
    pins: [
      { x: .50, y: .30, product: 'tee-black' },
      { x: .50, y: .60, product: 'pants-black' },
      { x: .47, y: .91, product: 'sneaker-white' }
    ]
  },
  {
    id: 'look-2', name: 'تركواز', image: 'assets/img/look-2.jpg',
    pins: [
      { x: .50, y: .29, product: 'tee-white' },
      { x: .50, y: .61, product: 'pants-teal' },
      { x: .47, y: .92, product: 'sneaker-white' }
    ]
  },
  {
    id: 'look-3', name: 'جينز', image: 'assets/img/look-3.jpg',
    pins: [
      { x: .50, y: .28, product: 'top-black' },
      { x: .50, y: .60, product: 'jeans-blue' },
      { x: .46, y: .92, product: 'sneaker-white' }
    ]
  },
  {
    id: 'look-4', name: 'الاتنين', image: 'assets/img/look-4.jpg',
    pins: [
      { x: .34, y: .45, product: 'top-black' },
      { x: .66, y: .42, product: 'tee-black' }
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

/* خلفية شاشة الجزمة: من لون الجزمة نفسها (غامق فوق، أفتح تحت) */
const SHOE_BG = {
  'sneaker-white': ['#2B2E34', '#474D58', false],
  'sn-black':      ['#0B0C0F', '#26272E', false],
  'sn-teal':       ['#0C3F38', '#217467', true],
  'sn-rust':       ['#6F2A18', '#B2552F', true],
  'sn-sand':       ['#6D5C44', '#9E8968', false]
};
SHOES.forEach(function (s) {
  var b = SHOE_BG[s.id] || ['#1F2E5B', '#3B4689', false];
  s.b1 = b[0]; s.b2 = b[1]; s.season = b[2];
});

/* بيدخلوا المتجر والسلة زي أي قطعة تانية */
SHOES.forEach(function (s) {
  if (PRODUCTS.some(function (p) { return p.id === s.id; })) return;
  PRODUCTS.push({
    id: s.id, cat: 'shoes', name: 'سنيكرز ' + s.name, colour: s.colour, hex: s.hex,
    price: null, images: s.shots, sizes: SHOE_SIZES,
    short: 'لو-توب جلد طبيعي، نعل فوم.',
    desc: s.desc
  });
});

const FEATURED = ['tee-black', 'pants-black', 'tee-white', 'pants-teal', 'jeans-blue', 'sneaker-white', 'top-black'];

/* الصور: Pexels — رخصة Pexels (استخدام مجاني، تجاري، من غير إسناد إلزامي).
   سجل المصادر في SLOTS.md */
