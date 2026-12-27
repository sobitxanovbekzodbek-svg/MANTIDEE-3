/* ==========================================================================
   MANTIDE — AI Video Engine, Menu & Cart Logic
   ========================================================================== */

const VIDEO_DURATION_MS = 12000; // 12-second looping AI culinary video

const DISHES = [
  /* ==================== MANTI (4 XIL) ==================== */
  {
    id: 'manti-goshtli',
    name: "Go'shtli Manti",
    category: 'manti',
    categoryLabel: 'Manti · Issiq va mazali',
    price: 10000,
    pleats: '18 bukim',
    temp: '98.5°C',
    weight: '1 dona',
    image: 'assets/manti-classic.jpg',
    desc: "Issiq va mazali: pichoqda chopilgan mol/qo'y go'shti, piyoz va zira bilan bug'da pishirilgan klassik manti.",
    aiPrompt: "Slow-motion 4K macro shot of hot steamed Go'shtli Manti with melted butter and aromatic steam.",
    fx: { steam: 1.0, glowColor: 'rgba(229, 169, 60, 0.22)', sparks: 'butter' }
  },
  {
    id: 'manti-kartoshka-gosht',
    name: "Kartoshka Go'shtli Manti",
    category: 'manti',
    categoryLabel: 'Manti · Issiq va mazali',
    price: 6000,
    pleats: '18 bukim',
    temp: '97.5°C',
    weight: '1 dona',
    image: 'assets/manti-fried.jpg',
    cropBias: { x: -0.05, y: 0.03, zoomExtra: 0.08, tint: 'rgba(229, 169, 60, 0.08)' },
    desc: "Mayin to'g'ralgan kartoshka va shirali go'sht uyg'unligida bug'da pishgan to'yimli manti.",
    aiPrompt: "Warm close-up AI video of pleated Kartoshka Go'shtli Manti steaming gently with golden butter.",
    fx: { steam: 0.9, glowColor: 'rgba(229, 169, 60, 0.2)', sparks: 'butter' }
  },
  {
    id: 'manti-qovoqli',
    name: 'Qovoqli Manti',
    category: 'manti',
    categoryLabel: 'Manti · Issiq va mazali',
    price: 5000,
    pleats: '16 bukim',
    temp: '96.0°C',
    weight: '1 dona',
    image: 'assets/manti-pumpkin.jpg',
    desc: "Shirin qovoq, qovurilgan piyoz va qora murch bilan yupqa xamirda tugilgan manti.",
    aiPrompt: "Cinematic close-up of translucent pleated Qovoqli Manti glowing warm amber with rising steam.",
    fx: { steam: 0.85, glowColor: 'rgba(245, 158, 11, 0.24)', sparks: 'butter' }
  },
  {
    id: 'manti-koklik',
    name: "Ko'klik Manti",
    category: 'manti',
    categoryLabel: 'Manti · Issiq va mazali',
    price: 5000,
    pleats: '16 bukim',
    temp: '95.4°C',
    weight: '1 dona',
    image: 'assets/manti-greens.jpg',
    desc: "Bahorgi barra ko'katlar, ismaloq va ziravorlar bilan tayyorlangan yengil va foydali manti.",
    aiPrompt: "Fresh vibrant green Ko'klik Manti steaming softly with dill and garlic yogurt drizzle.",
    fx: { steam: 0.85, glowColor: 'rgba(59, 130, 94, 0.22)', sparks: 'herbs' }
  },

  {
    id: 'somsa-goshtli',
    name: "Go'shtli Somsa",
    category: 'somsa',
    categoryLabel: 'Somsa · Issiq va mazali',
    price: 12000,
    pleats: 'Tandir',
    temp: '115.0°C',
    weight: '1 dona',
    image: 'assets/somsa-goshtli.jpg',
    desc: "Qarsildoq qatlama xamir, mayda to'g'ralgan go'sht va kunjut sepilgan issiq tandir somsa.",
    aiPrompt: "Golden crispy Go'shtli Somsa fresh from tandoor, sesame seeds glistening, warm steam escaping.",
    fx: { steam: 0.75, glowColor: 'rgba(229, 169, 60, 0.28)', sparks: 'crisp' }
  },
  {
    id: 'somsa-tovuq-sirli',
    name: 'Tovuq Sirli Somsa',
    category: 'somsa',
    categoryLabel: 'Somsa · Issiq va mazali',
    price: 10000,
    pleats: 'Tandir',
    temp: '110.0°C',
    weight: '1 dona',
    image: 'assets/somsa-tovuq-sirli.jpg',
    desc: "Yumshoq tovuq go'shti va cho'ziluvchan pishloq (sir) bilan pishirilgan qaynoq somsa.",
    aiPrompt: "Slow-motion pull-apart shot of Tovuq Sirli Somsa with melted golden cheese and tender chicken.",
    fx: { steam: 0.7, glowColor: 'rgba(247, 213, 139, 0.24)', sparks: 'butter' }
  },
  {
    id: 'somsa-tovuqli',
    name: 'Tovuqli Somsa',
    category: 'somsa',
    categoryLabel: 'Somsa · Issiq va mazali',
    price: 8000,
    pleats: 'Tandir',
    temp: '108.0°C',
    weight: '1 dona',
    image: 'assets/somsa-tovuqli.jpg',
    desc: "Ziravorlangan tovuq filesi va shirin piyoz solingan tillarang somsa.",
    aiPrompt: "Crispy golden Tovuqli Somsa rotating in warm tandoor light with flaky pastry layers.",
    fx: { steam: 0.65, glowColor: 'rgba(229, 169, 60, 0.22)', sparks: 'crisp' }
  },
  {
    id: 'somsa-qovoqli',
    name: 'Qovoqli Somsa',
    category: 'somsa',
    categoryLabel: 'Somsa · Issiq va mazali',
    price: 6000,
    pleats: 'Tandir',
    temp: '106.0°C',
    weight: '1 dona',
    image: 'assets/somsa-qovoqli.jpg',
    desc: "Shirin qovoq va zira bilan tandirda pishirilgan xushbo'y somsa.",
    aiPrompt: "Warm amber Qovoqli Somsa with flaky crust and sweet pumpkin filling steaming gently.",
    fx: { steam: 0.65, glowColor: 'rgba(245, 158, 11, 0.24)', sparks: 'crisp' }
  },
  {
    id: 'somsa-kartoshkali',
    name: 'Kartoshkali Somsa',
    category: 'somsa',
    categoryLabel: 'Somsa · Issiq va mazali',
    price: 6000,
    pleats: 'Tandir',
    temp: '107.0°C',
    weight: '1 dona',
    image: 'assets/somsa-kartoshkali.jpg',
    desc: "Kartoshka, piyoz va murch bilan qarsildoq xamirda pishirilgan klassik somsa.",
    aiPrompt: "Golden flaky Kartoshkali Somsa steaming in warm restaurant lighting.",
    fx: { steam: 0.65, glowColor: 'rgba(229, 169, 60, 0.2)', sparks: 'crisp' }
  },
  {
    id: 'somsa-kokli',
    name: "Ko'kli Somsa",
    category: 'somsa',
    categoryLabel: 'Somsa · Issiq va mazali',
    price: 6000,
    pleats: 'Tandir',
    temp: '105.0°C',
    weight: '1 dona',
    image: 'assets/somsa-kokli.jpg',
    desc: "Yangi ko'katlar bilan pishirilgan xushbo'y ko'kli somsa.",
    aiPrompt: "Fresh herb-filled Ko'kli Somsa with crispy golden crust and aromatic steam.",
    fx: { steam: 0.65, glowColor: 'rgba(59, 130, 94, 0.22)', sparks: 'herbs' }
  },

  /* ==================== UYG'UR VA MILLIY TAOMLAR ==================== */
  {
    id: 'uygur-lagmon',
    name: "Uyg'ur Lag'mon",
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 40000,
    pleats: '0.75 pors: 35 000',
    temp: '94.0°C',
    weight: 'Butun (0.75 — 35 000)',
    image: 'assets/uygur-lagmon.jpg',
    desc: "Qo'lda cho'zilgan uzun xamir, sabzavotlar va shirali go'shtli uyg'urcha qaylasi bilan. (0.75 pors: 35 000 / Butun: 40 000)",
    aiPrompt: "Hand-pulled Uyg'ur Lag'mon noodles tossed in rich savory meat and pepper sauce with rising steam.",
    fx: { steam: 1.0, glowColor: 'rgba(217, 83, 56, 0.24)', sparks: 'chili' }
  },
  {
    id: 'qovurma-lagmon',
    name: "Qovurma Lag'mon",
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 35000,
    pleats: '0.75 pors: 30 000',
    temp: '104.0°C',
    weight: 'Butun (0.75 — 30 000)',
    image: 'assets/qovurma-lagmon.jpg',
    desc: "Katta olovda qovurilgan cho'zma lag'mon, balg'ar qalampiri va go'sht bilan. (0.75 pors: 30 000 / Butun: 35 000)",
    aiPrompt: "High-flame wok-seared Qovurma Lag'mon sizzling with crisp vegetables and savory glaze.",
    fx: { steam: 0.9, glowColor: 'rgba(229, 169, 60, 0.25)', sparks: 'crisp' }
  },
  {
    id: 'ganfan',
    name: 'Ganfan',
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 35000,
    pleats: '1 pors',
    temp: '92.0°C',
    weight: 'Butun pors',
    image: 'assets/uygur-lagmon.jpg',
    cropBias: { x: -0.14, y: 0.1, zoomExtra: 0.35, flipX: true, tint: 'rgba(185, 38, 28, 0.18)' },
    desc: "Oq guruch ustida quyuq sabzavotli va go'shtli uyg'urcha qaylasi bilan tortiladigan sevimli taom.",
    aiPrompt: "Steaming bowl of Ganfan with fluffy white rice and rich red meat-vegetable sajur sauce.",
    fx: { steam: 0.9, glowColor: 'rgba(217, 83, 56, 0.22)', sparks: 'chili' }
  },
  {
    id: 'qozon-kabob',
    name: 'Qozon Kabob',
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 35000,
    pleats: '0.75 pors: 30 000',
    temp: '112.0°C',
    weight: 'Butun (0.75 — 30 000)',
    image: 'assets/qozon-kabob.jpg',
    desc: "Qozonda qizartirib pishirilgan yumshoq go'sht va tillarang kartoshka. (0.75 pors: 30 000 / Butun: 35 000)",
    aiPrompt: "Sizzling golden Qozon Kabob with tender browned meat and crispy baby potatoes in cauldron.",
    fx: { steam: 0.85, glowColor: 'rgba(229, 169, 60, 0.28)', sparks: 'crisp' }
  },
  {
    id: 'siltama',
    name: 'Siltama',
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 35000,
    pleats: 'Doska menyusi',
    temp: '105.0°C',
    weight: '1 pors',
    image: 'assets/qozon-kabob.jpg',
    cropBias: { x: 0.16, y: -0.08, zoomExtra: 0.42, flipX: true, tint: 'rgba(229, 169, 60, 0.16)' },
    desc: "An'anaviy usulda qozonda siltab pishirilgan go'shtli va xushbo'y ziravorli maxsus taom.",
    aiPrompt: "Traditional sizzling Siltama dish with tender meat, caramelized onions, and rising steam.",
    fx: { steam: 0.9, glowColor: 'rgba(229, 169, 60, 0.24)', sparks: 'butter' }
  },
  {
    id: 'tushonka-shorva',
    name: "Tushonka Sho'rva",
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 40000,
    pleats: '1 pors',
    temp: '96.0°C',
    weight: 'Katta kosa',
    image: 'assets/shorva.jpg',
    desc: "To'yimli va qaynoq bulyonda yumshoq tushonka go'shti bilan pishirilgan shifobaxsh sho'rva.",
    aiPrompt: "Steaming hot bowl of Tushonka Sho'rva broth with tender slow-cooked meat and fresh herbs.",
    fx: { steam: 1.1, glowColor: 'rgba(247, 213, 139, 0.22)', sparks: 'herbs' }
  },
  {
    id: 'gosht-qovurdoq',
    name: "Go'sht Qovurdoq (150 gr)",
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 30000,
    pleats: '150 gr',
    temp: '110.0°C',
    weight: '150 gr',
    image: 'assets/qozon-kabob.jpg',
    cropBias: { x: -0.18, y: 0.1, zoomExtra: 0.48, tint: 'rgba(185, 38, 28, 0.18)' },
    desc: "Saralab olingan go'shtdan qizdirilgan yog'da qovurib tayyorlangan mazali qovurdoq (150 gr).",
    aiPrompt: "Sizzling Go'sht Qovurdoq in cast iron skillet with golden crust and aromatic spices.",
    fx: { steam: 0.8, glowColor: 'rgba(217, 83, 56, 0.24)', sparks: 'crisp' }
  },
  {
    id: 'katlet',
    name: 'Katlet',
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 35000,
    pleats: '1 pors',
    temp: '102.0°C',
    weight: 'Garnir bilan',
    image: 'assets/manti-platter.jpg',
    cropBias: { x: 0.08, y: -0.05, zoomExtra: 0.25, tint: 'rgba(217, 119, 6, 0.12)' },
    desc: "Shirali uy uslubidagi kotletlar, garnir va yangi sabzavotlar bilan.",
    aiPrompt: "Juicy pan-seared Katlet with golden crust, creamy garnish, and gentle steam.",
    fx: { steam: 0.75, glowColor: 'rgba(229, 169, 60, 0.22)', sparks: 'butter' }
  },
  {
    id: 'tabaka',
    name: 'Tabaka (100 gr)',
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 10000,
    pleats: '100 gr',
    temp: '114.0°C',
    weight: '100 gr',
    image: 'assets/tabaka.jpg',
    desc: "Sarimsoq va ziravorlar bilan qarsildoq qilib qovurilgan tabaka jo'jasi (100 gr — 10 000 so'm).",
    aiPrompt: "Crispy golden Tabaka chicken sizzling with garlic-herb butter and warm embers.",
    fx: { steam: 0.8, glowColor: 'rgba(229, 169, 60, 0.26)', sparks: 'crisp' }
  },
  {
    id: 'kok-chuchvara',
    name: "Ko'k Chuchvara",
    category: 'taomlar',
    categoryLabel: "Uyg'ur va milliy",
    price: 25000,
    pleats: '1 pors',
    temp: '95.0°C',
    weight: 'Kosa + Qatiq',
    image: 'assets/chuchvara.jpg',
    desc: "Bahorgi ko'katlar bilan tugilgan nozik ko'k chuchvara, sariyog' va qatiq bilan.",
    aiPrompt: "Delicate steamed Ko'k Chuchvara dumplings glistening with melted butter and fresh dill.",
    fx: { steam: 0.9, glowColor: 'rgba(59, 130, 94, 0.24)', sparks: 'herbs' }
  },
  {
    id: 'norin',
    name: 'Norin (Bor!)',
    category: 'taomlar',
    categoryLabel: 'Milliy · Maxsus',
    price: 40000,
    pleats: '1 pors',
    temp: '65.0°C',
    weight: 'Qazi bilan',
    image: 'assets/norin.jpg',
    desc: "Mayin to'g'ralgan xamir, qazi va go'sht bilan an'anaviy o'zbek norini.",
    aiPrompt: "Traditional Uzbek Norin finely sliced noodles with tender horsemeat qazi and aromatic oil.",
    fx: { steam: 0.5, glowColor: 'rgba(229, 169, 60, 0.2)', sparks: 'butter' }
  }
];

/* State */
const state = {
  category: 'all',
  search: '',
  spotlightDishId: 'manti-goshtli',
  globalVideosPlaying: true,
  pausedCards: new Set(),
  photoModeCards: new Set(),
  modalDishId: null,
  modalPlaying: true,
  modalTimeMs: 0,
  soundEnabled: false,
  images: new Map(),
  particles: new Map()
};

/* DOM Elements */
const dishGrid = document.getElementById('dishGrid');
const menuSearch = document.getElementById('menuSearch');
const filterPills = document.querySelectorAll('.filter-pill');
const toggleAllVideosBtn = document.getElementById('toggleAllVideosBtn');
const toggleAllVideosText = document.getElementById('toggleAllVideosText');

const spotlightCanvas = document.getElementById('spotlightCanvas');
const spotlightPhoto = document.getElementById('spotlightPhoto');
const spotlightCategory = document.getElementById('spotlightCategory');
const spotlightBreadcrumbName = document.getElementById('spotlightBreadcrumbName');
const spotlightTitle = document.getElementById('spotlightTitle');
const spotlightWeight = document.getElementById('spotlightWeight');
const spotlightDesc = document.getElementById('spotlightDesc');
const spotlightPrep = document.getElementById('spotlightPrep');
const spotlightPrice = document.getElementById('spotlightPrice');
const spotlightSubPrice = document.getElementById('spotlightSubPrice');
const spotlightBadge = document.getElementById('spotlightBadge');
const spotlightTimecode = document.getElementById('spotlightTimecode');

const videoModal = document.getElementById('videoModal');
const modalCanvas = document.getElementById('modalVideoCanvas');
const modalDishTitle = document.getElementById('modalDishTitle');
const modalTimecode = document.getElementById('modalTimecode');
const modalScrubber = document.getElementById('modalScrubber');
const modalPlayPauseBtn = document.getElementById('modalPlayPauseBtn');
const modalPlayIcon = document.getElementById('modalPlayIcon');
const modalRestartBtn = document.getElementById('modalRestartBtn');
const modalSoundBtn = document.getElementById('modalSoundBtn');
const modalPromptText = document.getElementById('modalPromptText');
const modalDishPrice = document.getElementById('modalDishPrice');
const telemetryTemp = document.getElementById('telemetryTemp');
const telemetryPleats = document.getElementById('telemetryPleats');
const closeVideoModal = document.getElementById('closeVideoModal');
const toastContainer = document.getElementById('toastContainer');

/* Helpers */
function formatPrice(num) {
  return `${num.toLocaleString('ru-RU').replace(/,/g, ' ')} so'm`;
}

function formatTimecode(ms) {
  const sec = Math.floor((ms % VIDEO_DURATION_MS) / 1000);
  return `00:${String(sec).padStart(2, '0')} / 00:12`;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
}

/* Preload Dish Images & Particle Pools */
function initAssets() {
  DISHES.forEach((dish) => {
    if (dish.image) {
      const img = new Image();
      img.src = dish.image;
      state.images.set(dish.id, img);
    }

    const steam = Array.from({ length: 18 }, (_, i) => ({
      x: 0.15 + Math.random() * 0.7,
      y: Math.random(),
      r: 14 + Math.random() * 26,
      speed: 0.08 + Math.random() * 0.12,
      drift: (Math.random() - 0.5) * 0.04,
      phase: i * 0.6
    }));

    const sparks = Array.from({ length: 14 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 2.5,
      speed: 0.12 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2
    }));

    state.particles.set(dish.id, { steam, sparks });
  });
}

/* ==========================================================================
   AI Video Frame Renderer (Canvas 60fps Culinary Simulation)
   ========================================================================== */
const DISH_VIDEO_PROFILES = {
  'manti-goshtli': { motion: 'macro-zoom', fx: 'steam-plume', filter: 'contrast(1.06) saturate(1.12)', speed: 1.0, badge: 'Steamed 4K' },
  'manti-kartoshka-gosht': { motion: 'diagonal-glide', fx: 'butter-glaze', filter: 'sepia(0.12) saturate(1.18)', speed: 0.92, badge: 'Golden Pan' },
  'manti-qovoqli': { motion: 'slow-orbit', fx: 'steam-plume', filter: 'saturate(1.25) brightness(1.03)', speed: 0.85, badge: 'Amber Glow' },
  'manti-koklik': { motion: 'vertical-rise', fx: 'herb-breeze', filter: 'hue-rotate(-8deg) saturate(1.22)', speed: 1.05, badge: 'Fresh Herb' },
  'somsa-goshtli': { motion: 'tandoor-pull', fx: 'sizzle-embers', filter: 'contrast(1.1) saturate(1.15)', speed: 1.12, badge: 'Tandoor Fire' },
  'somsa-tovuq-sirli': { motion: 'pulse-zoom', fx: 'butter-glaze', filter: 'brightness(1.05) saturate(1.2)', speed: 0.95, badge: 'Cheese Melt' },
  'somsa-tovuqli': { motion: 'panoramic-sweep', fx: 'sizzle-embers', filter: 'sepia(0.08) contrast(1.05)', speed: 1.08, badge: 'Crispy Crust' },
  'somsa-qovoqli': { motion: 'rotate-zoom', fx: 'steam-plume', filter: 'hue-rotate(6deg) saturate(1.24)', speed: 0.88, badge: 'Sweet Tandoor' },
  'somsa-kartoshkali': { motion: 'diagonal-glide', fx: 'sizzle-embers', filter: 'contrast(1.08) brightness(0.98)', speed: 1.02, badge: 'Flaky Bake' },
  'somsa-kokli': { motion: 'slow-orbit', fx: 'herb-breeze', filter: 'hue-rotate(-14deg) saturate(1.2)', speed: 0.96, badge: 'Green Pastry' },
  'uygur-lagmon': { motion: 'vertical-rise', fx: 'steam-plume', filter: 'contrast(1.08) saturate(1.22)', speed: 1.15, badge: 'Hand-Pulled' },
  'qovurma-lagmon': { motion: 'wok-shake', fx: 'sizzle-embers', filter: 'contrast(1.12) saturate(1.28)', speed: 1.25, badge: 'Wok Flame' },
  'ganfan': { motion: 'pulse-zoom', fx: 'broth-ripples', filter: 'saturate(1.2) brightness(1.02)', speed: 0.94, badge: 'Sajur Sauce' },
  'qozon-kabob': { motion: 'tandoor-pull', fx: 'sizzle-embers', filter: 'contrast(1.14) sepia(0.1)', speed: 1.1, badge: 'Cauldron Sear' },
  'siltama': { motion: 'wok-shake', fx: 'butter-glaze', filter: 'saturate(1.18) contrast(1.08)', speed: 1.18, badge: 'Chef Sizzle' },
  'tushonka-shorva': { motion: 'slow-orbit', fx: 'broth-ripples', filter: 'brightness(1.04) saturate(1.14)', speed: 0.82, badge: 'Simmer Broth' },
  'gosht-qovurdoq': { motion: 'rotate-zoom', fx: 'sizzle-embers', filter: 'contrast(1.15) saturate(1.24)', speed: 1.2, badge: 'Iron Skillet' },
  'katlet': { motion: 'panoramic-sweep', fx: 'butter-glaze', filter: 'sepia(0.06) contrast(1.06)', speed: 0.9, badge: 'Pan Seared' },
  'tabaka': { motion: 'macro-zoom', fx: 'sizzle-embers', filter: 'contrast(1.12) saturate(1.25)', speed: 1.16, badge: 'Garlic Crisp' },
  'kok-chuchvara': { motion: 'vertical-rise', fx: 'broth-ripples', filter: 'hue-rotate(-10deg) saturate(1.18)', speed: 0.93, badge: 'Herbal Broth' },
  'norin': { motion: 'panoramic-sweep', fx: 'butter-glaze', filter: 'sepia(0.1) saturate(1.15)', speed: 0.86, badge: 'Royal Classic' }
};

const COOKING_STAGES_BY_ID = {
  'manti-goshtli': ["1/3 · Chopilgan go'sht va piyoz", "2/3 · Qasqonda bug'da 40 daq", "3/3 · Go'shtli Manti tayyor"],
  'manti-kartoshka-gosht': ["1/3 · Kartoshka va go'shtli qiyma", "2/3 · Qasqonda bug'da 38 daq", "3/3 · Kartoshka Go'shtli Manti"],
  'manti-qovoqli': ["1/3 · Shirin qovoq va murch", "2/3 · Qasqonda bug'da 35 daq", "3/3 · Qovoqli Manti tayyor"],
  'manti-koklik': ["1/3 · Barra ko'kat va ismaloq", "2/3 · Qasqonda bug'da 30 daq", "3/3 · Ko'klik Manti tayyor"],
  'somsa-goshtli': ["1/3 · Go'sht, dumba va kunjut", "2/3 · Qizigan tandirda 25 daq", "3/3 · Go'shtli Somsa tayyor"],
  'somsa-tovuq-sirli': ["1/3 · Tovuq va eruvchan sir", "2/3 · Tandirda tillarang pishish", "3/3 · Tovuq Sirli Somsa"],
  'somsa-tovuqli': ["1/3 · Ziravorlangan tovuq", "2/3 · Tandirda 22 daq pishish", "3/3 · Tovuqli Somsa tayyor"],
  'somsa-qovoqli': ["1/3 · Shirin qovoq va zira", "2/3 · Tandirda qarsildoq pishish", "3/3 · Qovoqli Somsa tayyor"],
  'somsa-kartoshkali': ["1/3 · Kartoshka va piyozli qiyma", "2/3 · Tandirda 25 daq pishish", "3/3 · Kartoshkali Somsa tayyor"],
  'somsa-kokli': ["1/3 · Yangi ko'katli qiyma", "2/3 · Tandirda xushbo'y pishish", "3/3 · Ko'kli Somsa tayyor"],
  'uygur-lagmon': ["1/3 · Qo'lda lag'mon cho'zish", "2/3 · Sabzavotli qayla pishirish", "3/3 · Uyg'ur Lag'mon tayyor"],
  'qovurma-lagmon': ["1/3 · Cho'zma xamir va qalampir", "2/3 · Baland olovda qovurish", "3/3 · Qovurma Lag'mon tayyor"],
  'ganfan': ["1/3 · Oq guruch va sabzavotlar", "2/3 · Qozonda qayla tayyorlash", "3/3 · Ganfan tayyor"],
  'qozon-kabob': ["1/3 · Marinadlangan go'sht va kartoshka", "2/3 · Qozonda qizartirib pishish", "3/3 · Qozon Kabob tayyor"],
  'siltama': ["1/3 · Yumshoq go'sht va piyoz", "2/3 · Qozonda siltab dimlash", "3/3 · Siltama tayyor"],
  'tushonka-shorva': ["1/3 · Tushonka go'sht va sabzavot", "2/3 · Qaynoq bulyonda qaynatish", "3/3 · Tushonka Sho'rva tayyor"],
  'gosht-qovurdoq': ["1/3 · Lahm go'sht va ziravorlar", "2/3 · Tovada qarsildoq qovurish", "3/3 · Go'sht Qovurdoq tayyor"],
  'katlet': ["1/3 · Mayin go'shtli kotletlar", "2/3 · Tovada qizartirib pishish", "3/3 · Katlet tayyor"],
  'tabaka': ["1/3 · Sarimsoqli jo'ja marinadi", "2/3 · Bosim ostida qovurish", "3/3 · Tabaka tayyor"],
  'kok-chuchvara': ["1/3 · Ko'katli nozik chuchvara", "2/3 · Bulyonda pishirish", "3/3 · Ko'k Chuchvara tayyor"],
  'norin': ["1/3 · Yupqa xamir va qazi", "2/3 · Somoncha to'g'rab aralashtirish", "3/3 · Norin tayyor"]
};

function getCookingStages(dish) {
  return COOKING_STAGES_BY_ID[dish.id] || [`1/3 · ${dish.name}`, `2/3 · Pishirish`, `3/3 · ${dish.name} tayyor`];
}

function renderAIVideoFrame(canvas, dish, rawTimeMs, isPaused = false) {
  if (!canvas || !dish) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const profile = DISH_VIDEO_PROFILES[dish.id] || { motion: 'macro-zoom', fx: 'steam-plume', filter: 'none', speed: 1, badge: 'AI Video' };

  const timeMs = rawTimeMs * profile.speed;
  const progress = (timeMs % VIDEO_DURATION_MS) / VIDEO_DURATION_MS;
  const wave = Math.sin(progress * Math.PI * 2);
  const cosWave = Math.cos(progress * Math.PI * 2);

  ctx.clearRect(0, 0, w, h);

  // 1. Unique Per-Dish AI Camera Choreography
  const img = state.images.get(dish.id);
  const bias = dish.cropBias || { x: 0, y: 0, zoomExtra: 0, tint: null };
  let zoom = 1.12 + bias.zoomExtra;
  let panX = bias.x * w;
  let panY = bias.y * h;
  let angle = 0;

  switch (profile.motion) {
    case 'wok-shake':
      zoom = 1.18 + bias.zoomExtra + Math.abs(wave) * 0.14;
      panX += Math.sin(progress * Math.PI * 8) * 10;
      panY += Math.cos(progress * Math.PI * 6) * 8;
      angle = Math.sin(progress * Math.PI * 4) * 0.025;
      break;
    case 'tandoor-pull':
      zoom = 1.28 + bias.zoomExtra - progress * 0.18;
      panY += (0.5 - progress) * 26;
      angle = wave * 0.03;
      break;
    case 'vertical-rise':
      zoom = 1.16 + bias.zoomExtra + progress * 0.12;
      panY += 22 - progress * 44;
      panX += wave * 10;
      break;
    case 'panoramic-sweep':
      zoom = 1.22 + bias.zoomExtra;
      panX += -30 + progress * 60;
      panY += cosWave * 8;
      break;
    case 'slow-orbit':
      zoom = 1.16 + bias.zoomExtra + wave * 0.06;
      panX += wave * 20;
      panY += cosWave * 14;
      angle = wave * 0.04;
      break;
    case 'pulse-zoom':
      zoom = 1.1 + bias.zoomExtra + Math.pow(Math.sin(progress * Math.PI), 2) * 0.22;
      angle = cosWave * 0.02;
      break;
    case 'rotate-zoom':
      zoom = 1.14 + bias.zoomExtra + progress * 0.16;
      angle = -0.04 + progress * 0.08;
      break;
    case 'diagonal-glide':
      zoom = 1.2 + bias.zoomExtra;
      panX += -22 + progress * 44;
      panY += 16 - progress * 32;
      break;
    default: // macro-zoom
      zoom = 1.08 + bias.zoomExtra + Math.sin(progress * Math.PI) * 0.24;
      panY += -progress * 14;
      break;
  }

  ctx.save();
  ctx.translate(w / 2 + panX, h / 2 + panY);
  if (bias.flipX) ctx.scale(-1, 1);
  ctx.rotate(angle);
  if (profile.filter && profile.filter !== 'none') {
    ctx.filter = profile.filter;
  }

  if (img && img.complete && img.naturalWidth > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;
    let drawW, drawH;

    if (canvasRatio > imgRatio) {
      drawW = w * zoom;
      drawH = (w / imgRatio) * zoom;
    } else {
      drawH = h * zoom;
      drawW = (h * imgRatio) * zoom;
    }

    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.filter = 'none';
    if (bias.tint) {
      ctx.fillStyle = bias.tint;
      ctx.fillRect(-drawW / 2, -drawH / 2, drawW, drawH);
    }
  } else {
    const grad = ctx.createRadialGradient(0, 0, 20, 0, 0, w * 0.7);
    grad.addColorStop(0, '#3a2a1e');
    grad.addColorStop(1, '#140f0c');
    ctx.fillStyle = grad;
    ctx.fillRect(-w, -h, w * 2, h * 2);
  }
  ctx.restore();

  // Dynamic Warm Chef Light Sweep across the frame
  const sweepX = ((progress * 1.6) % 1.6 - 0.3) * w;
  const sweepGrad = ctx.createLinearGradient(sweepX - 80, 0, sweepX + 80, h);
  sweepGrad.addColorStop(0, 'rgba(255, 235, 190, 0)');
  sweepGrad.addColorStop(0.5, 'rgba(255, 235, 190, 0.09)');
  sweepGrad.addColorStop(1, 'rgba(255, 235, 190, 0)');
  ctx.fillStyle = sweepGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Warm Culinary Glow Overlay
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.52, w * 0.05, w * 0.5, h * 0.5, w * 0.65);
  glow.addColorStop(0, dish.fx.glowColor);
  glow.addColorStop(1, 'rgba(17, 13, 11, 0.35)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // 3. Unique Per-Dish Culinary FX Engine
  const pool = state.particles.get(dish.id);
  const tSec = timeMs / 1000;

  if (profile.fx === 'broth-ripples') {
    for (let r = 0; r < 3; r++) {
      const rp = ((tSec * 0.35 + r * 0.33) % 1);
      ctx.strokeStyle = `rgba(255, 235, 185, ${(1 - rp) * 0.22})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.56, rp * w * 0.34, rp * h * 0.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  if (pool) {
    pool.steam.forEach((p) => {
      const yNorm = (p.y - tSec * p.speed) % 1;
      const yPos = (yNorm < 0 ? yNorm + 1 : yNorm) * h * 0.85;
      const xPos = p.x * w + Math.sin(tSec * 1.4 + p.phase) * (profile.fx === 'herb-breeze' ? 28 : 16);
      const alpha = Math.sin((1 - yPos / (h * 0.85)) * Math.PI) * (profile.fx === 'steam-plume' ? 0.22 : 0.13) * dish.fx.steam;

      if (alpha > 0.005) {
        const sGrad = ctx.createRadialGradient(xPos, yPos, 2, xPos, yPos, p.r * (w / 420));
        sGrad.addColorStop(0, `rgba(255, 248, 236, ${alpha})`);
        sGrad.addColorStop(1, 'rgba(255, 248, 236, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(xPos, yPos, p.r * (w / 420), 0, Math.PI * 2);
        ctx.fill();
      }
    });

    pool.sparks.forEach((s) => {
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(tSec * 2.5 + s.phase));
      const sx = (s.x + Math.sin(tSec * 0.6 + s.phase) * 0.025) * w;
      const sy = (s.y + (profile.fx === 'sizzle-embers' ? -((tSec * 0.08 + s.phase) % 0.18) : Math.cos(tSec * 0.4 + s.phase) * 0.02)) * h;

      if (profile.fx === 'sizzle-embers') {
        ctx.fillStyle = `rgba(255, 130, 50, ${0.6 * twinkle})`;
      } else if (profile.fx === 'herb-breeze') {
        ctx.fillStyle = `rgba(74, 222, 128, ${0.48 * twinkle})`;
      } else if (profile.fx === 'butter-glaze') {
        ctx.fillStyle = `rgba(255, 222, 115, ${0.65 * twinkle})`;
      } else {
        ctx.fillStyle = `rgba(247, 213, 139, ${0.48 * twinkle})`;
      }

      ctx.beginPath();
      ctx.arc(sx, sy, profile.fx === 'butter-glaze' ? s.r * 1.3 : s.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // 5. Cinematic Vignette
  const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.72);
  vig.addColorStop(0, 'transparent');
  vig.addColorStop(1, 'rgba(12, 9, 8, 0.52)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  // 6. Live AI Preparation Stage Pill (Top-Right / Bottom-Left on larger canvases)
  if (w >= 400) {
    const stages = getCookingStages(dish);
    const stageIdx = Math.min(2, Math.floor(progress * 3));
    const stageLabel = stages[stageIdx];
    ctx.save();
    ctx.font = `700 ${w >= 600 ? 12 : 10}px "Plus Jakarta Sans", sans-serif`;
    const padX = w >= 600 ? 12 : 9;
    const pillH = w >= 600 ? 24 : 20;
    const textW = ctx.measureText(stageLabel).width;
    const pillW = textW + padX * 2;
    const px = w - pillW - 10;
    const py = 10;

    ctx.fillStyle = 'rgba(14, 14, 14, 0.78)';
    ctx.beginPath();
    ctx.roundRect(px, py, pillW, pillH, 999);
    ctx.fill();
    ctx.strokeStyle = 'rgba(243, 156, 43, 0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.textBaseline = 'middle';
    ctx.fillText(stageLabel, px + padX, py + pillH / 2 + 0.5);
    ctx.restore();
  }

  // Paused indicator
  if (isPaused) {
    ctx.fillStyle = 'rgba(17, 13, 11, 0.45)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f7d58b';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#19120e';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 7, h / 2 - 11);
    ctx.lineTo(w / 2 + 12, h / 2);
    ctx.lineTo(w / 2 - 7, h / 2 + 11);
    ctx.closePath();
    ctx.fill();
  }
}

/* ==========================================================================
   Menu Rendering
   ========================================================================== */
function getFilteredDishes() {
  return DISHES.filter((d) => {
    const matchCat = state.category === 'all' || d.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q || d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
}

const CATEGORY_GROUPS = [
  { key: 'manti', title: 'Manti', subtitle: 'Issiq va mazali · 4 xil' },
  { key: 'somsa', title: 'Somsa', subtitle: 'Issiq va mazali · 6 xil' },
  { key: 'taomlar', title: "Uyg'ur va Milliy Taomlar", subtitle: 'Qaynoq taomlar · 11 xil' }
];

const DISH_DETAILS = {
  'manti-goshtli': { grams: '1 dona (~90 gr)', prep: "Yupqa yoyilgan xamirga pichoqda chopilgan mol/qo'y go'shti, piyoz va zira solinib 18 bukimda tugiladi va qasqonda bug'da 40 daqiqa pishiriladi." },
  'manti-kartoshka-gosht': { grams: '1 dona (~90 gr)', prep: "Mayda kubik to'g'ralgan kartoshka, shirali go'sht va piyoz ziravorlar bilan aralashtirilib, qasqonda bug'da 35-40 daqiqa pishiriladi." },
  'manti-qovoqli': { grams: '1 dona (~85 gr)', prep: "Shirin qovoq, qovurilgan piyoz va murch yupqa xamirga tugilib, bug'da yumshoq holga kelguncha 35 daqiqa pishiriladi." },
  'manti-koklik': { grams: '1 dona (~85 gr)', prep: "Yangi barra ko'katlar, ismaloq va piyoz solingan xamir qasqonda 30 daqiqa bug'da pishirilib, sariyog' bilan tortiladi." },
  'somsa-goshtli': { grams: '1 dona (~130 gr)', prep: "Qatlama xamir ichiga mayda to'g'ralgan go'sht, dumba va piyoz solinib, yuzasiga kunjut sepiladi hamda qizigan tandirda 25 daqiqa pishiriladi." },
  'somsa-tovuq-sirli': { grams: '1 dona (~125 gr)', prep: "Tovuq filesi, eruvchan pishloq (sir) va ziravorlar qatlama xamirga o'ralib, tandirda tillarang bo'lguncha pishiriladi." },
  'somsa-tovuqli': { grams: '1 dona (~120 gr)', prep: "Ziravorlangan tovuq go'shti va shirin piyoz qarsildoq xamirga tugilib, tandirda 22-25 daqiqa davomida pishiriladi." },
  'somsa-qovoqli': { grams: '1 dona (~115 gr)', prep: "To'g'ralgan shirin qovoq, piyoz va zira solingan xamir tandirda qarsildoq qobiq hosil qilguncha pishiriladi." },
  'somsa-kartoshkali': { grams: '1 dona (~120 gr)', prep: "Mayda to'g'ralgan kartoshka, piyoz va qora murch solingan somsa qizigan tandirda 25 daqiqa pishiriladi." },
  'somsa-kokli': { grams: '1 dona (~115 gr)', prep: "Barra ko'katlar va ko'k piyozli qiyma yupqa qatlama xamirga solinib, tandirda xushbo'y qilib pishiriladi." },
  'uygur-lagmon': { grams: 'Butun (~450 gr) / 0.75 (~340 gr)', prep: "Qo'lda cho'zilgan xamir qaynatilib, ustiga qozonda sabzavotlar, balg'ar qalampiri va go'shtdan tayyorlangan uyg'urcha qayla quyiladi." },
  'qovurma-lagmon': { grams: 'Butun (~420 gr) / 0.75 (~320 gr)', prep: "Cho'zilgan lag'mon xamiri baland olovli qozonda go'sht, ko'k loviya, qalampir va maxsus sous bilan tez qovurib pishiriladi." },
  'ganfan': { grams: '1 pors (~430 gr)', prep: "Bug'da pishgan oq guruch ustiga qozonda qovurilgan go'sht, pomidor, selderey va sabzavotli quyuq uyg'urcha qayla tortiladi." },
  'qozon-kabob': { grams: 'Butun (~400 gr) / 0.75 (~300 gr)', prep: "Marinadlangan go'sht bo'laklari va butun kartoshka qizigan qozondagi yog'da tillarang qobiq bo'lguncha qizartirib pishiriladi." },
  'siltama': { grams: '1 pors (~380 gr)', prep: "Yumshoq go'sht bo'laklari piyoz va ziravorlar bilan qozonda siltab-qovurib, o'z sharbatida dimlab pishiriladi." },
  'tushonka-shorva': { grams: '1 kosa (~450 gr)', prep: "Bulyonda uzoq qaynatilgan yumshoq tushonka go'shti, kartoshka, sabzi va yangi ko'katlar bilan issiq tortiladi." },
  'gosht-qovurdoq': { grams: '150 gr', prep: "Saralab olingan lahm go'sht qizigan tova/qozonda piyoz va ziravorlar bilan qarsildoq qilib qovurib tayyorlanadi." },
  'katlet': { grams: '1 pors (~320 gr)', prep: "Mayin qiymalangan go'shtdan tayyorlangan kotletlar tovada qizartirib pishiriladi va garnir bilan dasturxonga tortiladi." },
  'tabaka': { grams: '100 gr', prep: "Maxsus ziravor va sarimsoq sousiga botirilgan jo'ja bosim ostida qizigan tovada qarsildoq tillarang bo'lguncha qovuriladi." },
  'kok-chuchvara': { grams: '1 kosa (~350 gr)', prep: "Yupqa xamirga ko'katli qiyma tugilib qaynatiladi, ustiga sariyog' va qatiq qo'shib tortiladi." },
  'norin': { grams: '1 pors (~360 gr)', prep: "Yupqa yoyib qaynatilgan xamir mayin somoncha to'g'ralib, qazi, go'sht va qora murch bilan aralashtirib tayyorlanadi." }
};

function selectSpotlightDish(dishId, scrollToTop = false) {
  const dish = DISHES.find((d) => d.id === dishId) || DISHES[0];
  state.spotlightDishId = dish.id;
  const profile = DISH_VIDEO_PROFILES[dish.id] || { badge: 'AI Video' };
  const details = DISH_DETAILS[dish.id] || { grams: dish.weight, prep: dish.desc };

  if (spotlightCategory) {
    spotlightCategory.textContent = dish.category === 'manti' ? 'Manti' : dish.category === 'somsa' ? 'Somsa' : "Uyg'ur va milliy";
  }
  if (spotlightBreadcrumbName) spotlightBreadcrumbName.textContent = dish.name;
  if (spotlightPhoto) {
    spotlightPhoto.src = dish.image;
    spotlightPhoto.alt = dish.name;
  }
  if (spotlightTitle) spotlightTitle.textContent = dish.name;
  if (spotlightWeight) spotlightWeight.textContent = details.grams;
  if (spotlightDesc) spotlightDesc.textContent = dish.desc;
  if (spotlightPrep) spotlightPrep.textContent = details.prep;
  if (spotlightPrice) spotlightPrice.textContent = formatPrice(dish.price);
  if (spotlightSubPrice) {
    spotlightSubPrice.textContent = dish.pleats && dish.pleats.includes('0.75 pors:') ? dish.pleats : '';
  }
  if (spotlightBadge) spotlightBadge.textContent = `✦ AI VIDEO · ${profile.badge}`;

  document.querySelectorAll('.dish-card').forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.id === dish.id);
  });

  const spotlightEl = document.getElementById('spotlight');
  if (spotlightEl) {
    spotlightEl.classList.remove('is-animating');
    void spotlightEl.offsetWidth;
    spotlightEl.classList.add('is-animating');
  }

  if (scrollToTop) {
    spotlightEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderDishCard(dish, index = 0) {
  const isPhotoMode = state.photoModeCards.has(dish.id);
  const isSelected = state.spotlightDishId === dish.id;
  const details = DISH_DETAILS[dish.id] || { grams: dish.weight };
  const staggerMs = Math.min(index, 12) * 45;

  return `
    <article class="dish-card ${isSelected ? 'is-selected' : ''}" data-id="${dish.id}" style="--stagger: ${staggerMs}ms;">
      <div class="dish-video-wrap">
        <img class="dish-photo-img" src="${dish.image}" alt="${dish.name}" loading="lazy" />
        <canvas class="dish-video-canvas" data-dish-canvas="${dish.id}" width="400" height="300" ${isPhotoMode ? 'style="opacity:0;pointer-events:none;"' : ''}></canvas>
        <div class="dish-video-overlay">
          <div class="dish-video-top">
            <div class="dish-media-tabs">
              <button class="media-tab-btn ${!isPhotoMode ? 'is-active' : ''}" type="button" data-action="mode-video" data-id="${dish.id}">
                AI Video
              </button>
              <button class="media-tab-btn ${isPhotoMode ? 'is-active' : ''}" type="button" data-action="mode-photo" data-id="${dish.id}">
                Rasm
              </button>
            </div>
          </div>
        </div>
        <div class="dish-video-progress" aria-hidden="true" ${isPhotoMode ? 'style="opacity:0;"' : ''}>
          <div class="dish-video-progress-bar" data-dish-progress="${dish.id}"></div>
        </div>
      </div>
      <div class="dish-body">
        <h3 class="dish-title">${dish.name}</h3>
        <div class="dish-submeta">${details.grams}</div>
        <div class="dish-footer">
          <span class="dish-price">${formatPrice(dish.price)}</span>
        </div>
      </div>
    </article>
  `;
}

function renderMenu() {
  const list = getFilteredDishes();
  if (list.length === 0) {
    dishGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--wheat);">Hech qanday taom topilmadi. Qidiruvni o'zgartirib ko'ring.</div>`;
    return;
  }

  const showGrouped = state.category === 'all' && !state.search.trim();
  if (showGrouped) {
    dishGrid.innerHTML = CATEGORY_GROUPS.map((group) => {
      const items = list.filter((d) => d.category === group.key);
      if (items.length === 0) return '';
      return `
        <div class="menu-group-header">
          <div class="menu-group-title-wrap">
            <h2 class="menu-group-title">${group.title}</h2>
            <span class="menu-group-sub">${group.subtitle}</span>
          </div>
          <div class="menu-group-line" aria-hidden="true"></div>
          <span class="menu-group-count">${items.length} ta taom</span>
        </div>
        ${items.map(renderDishCard).join('')}
      `;
    }).join('');
    return;
  }

  dishGrid.innerHTML = list.map(renderDishCard).join('');
}

/* ==========================================================================
   Web Audio API — Gentle Steam & Sizzle Ambience (Optional)
   ========================================================================== */
let audioCtx = null;
let steamGain = null;

function toggleSteamSound() {
  state.soundEnabled = !state.soundEnabled;
  if (state.soundEnabled) {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      const bufferSize = audioCtx.sampleRate * 2;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.25;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 0.9;

      steamGain = audioCtx.createGain();
      steamGain.gain.value = 0.035;

      noise.connect(filter);
      filter.connect(steamGain);
      steamGain.connect(audioCtx.destination);
      noise.start();
    } else if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (steamGain) steamGain.gain.value = 0.035;
    modalSoundBtn.textContent = '🔊 Bug\' ovozi';
  } else {
    if (steamGain) steamGain.gain.value = 0;
    modalSoundBtn.textContent = '🔇 Ovoz';
  }
}

/* ==========================================================================
   Video Cinema Modal
   ========================================================================== */
function openVideoModal(dishId) {
  const dish = DISHES.find((d) => d.id === dishId) || DISHES[0];
  state.modalDishId = dish.id;
  state.modalPlaying = true;
  state.modalTimeMs = 0;

  modalDishTitle.textContent = dish.name;
  modalPromptText.textContent = dish.aiPrompt;
  modalDishPrice.textContent = formatPrice(dish.price);
  telemetryTemp.textContent = dish.temp;
  telemetryPleats.textContent = dish.pleats;
  modalPlayIcon.textContent = '❚❚';
  videoModal.hidden = false;
}

function closeModal() {
  videoModal.hidden = true;
  state.modalDishId = null;
  if (state.soundEnabled) toggleSteamSound();
}

/* ==========================================================================
   Cart Logic
   ========================================================================== */
function addToCart(dishId) {
  const dish = DISHES.find((d) => d.id === dishId);
  if (!dish) return;
  const existing = state.cart.find((item) => item.id === dishId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: dish.id, name: dish.name, price: dish.price, qty: 1 });
  }
  renderCart();
  showToast(`"${dish.name}" savatga qo'shildi`);
}

function updateCartQty(dishId, delta) {
  const item = state.cart.find((i) => i.id === dishId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== dishId);
  }
  renderCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatPrice(totalPrice);

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="cart-empty">Savat hozircha bo'sh.<br/>Yoqqan mantini tanlang!</div>`;
    return;
  }

  cartItemsEl.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatPrice(item.price * item.qty)}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" type="button" data-cart-dec="${item.id}">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" type="button" data-cart-inc="${item.id}">+</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  cartDrawer.hidden = false;
  cartDrawerBackdrop.hidden = false;
}

function closeCart() {
  cartDrawer.hidden = true;
  cartDrawerBackdrop.hidden = true;
}

function renderHeroPlaylist() {
  if (!heroPlaylist) return;
  heroPlaylist.innerHTML = DISHES.map((d, idx) => `
    <button class="hero-playlist-btn ${idx === state.heroDishIndex ? 'is-active' : ''}" type="button" data-hero-idx="${idx}">
      ▶ ${d.name.split(' ')[0]}
    </button>
  `).join('');
}

/* ==========================================================================
   Main Animation Loop (60fps AI Video Playback)
   ========================================================================== */
let lastTs = performance.now();

function tick(now) {
  const dt = now - lastTs;
  lastTs = now;

  // Spotlight AI video
  if (spotlightCanvas) {
    const spDish = DISHES.find((d) => d.id === state.spotlightDishId) || DISHES[0];
    renderAIVideoFrame(spotlightCanvas, spDish, now, !state.globalVideosPlaying);
    if (spotlightTimecode) spotlightTimecode.textContent = formatTimecode(now);
  }

  // Dish card AI videos
  const canvases = document.querySelectorAll('[data-dish-canvas]');
  canvases.forEach((canvas, idx) => {
    const dishId = canvas.getAttribute('data-dish-canvas');
    const dish = DISHES.find((d) => d.id === dishId);
    if (!dish) return;
    const isPaused = !state.globalVideosPlaying || state.pausedCards.has(dishId);
    const localTime = isPaused ? (idx * 2100) : (now + idx * 1700);
    renderAIVideoFrame(canvas, dish, localTime, isPaused);

    const tcEl = document.querySelector(`[data-dish-time="${dishId}"]`);
    if (tcEl) tcEl.textContent = formatTimecode(localTime);

    const progEl = document.querySelector(`[data-dish-progress="${dishId}"]`);
    if (progEl) {
      const pct = ((localTime % VIDEO_DURATION_MS) / VIDEO_DURATION_MS) * 100;
      progEl.style.width = `${pct.toFixed(1)}%`;
    }
  });

  // Fullscreen Cinema Modal Video
  if (!videoModal.hidden && state.modalDishId) {
    const modalDish = DISHES.find((d) => d.id === state.modalDishId);
    if (state.modalPlaying) {
      state.modalTimeMs = (state.modalTimeMs + dt) % VIDEO_DURATION_MS;
      modalScrubber.value = Math.floor(state.modalTimeMs);
    }
    modalTimecode.textContent = formatTimecode(state.modalTimeMs);
    renderAIVideoFrame(modalCanvas, modalDish, state.modalTimeMs, !state.modalPlaying);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('is-active'));
    pill.classList.add('is-active');
    state.category = pill.dataset.category;
    renderMenu();
  });
});

menuSearch.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderMenu();
});

if (toggleAllVideosBtn) {
  toggleAllVideosBtn.addEventListener('click', () => {
    state.globalVideosPlaying = !state.globalVideosPlaying;
    if (toggleAllVideosText) {
      toggleAllVideosText.textContent = state.globalVideosPlaying ? 'AI Videolar: Faol' : 'AI Videolar: Pauza';
    }
    renderMenu();
  });
}

dishGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (btn) {
    e.stopPropagation();
    const { action, id } = btn.dataset;
    if (action === 'open-modal') {
      selectSpotlightDish(id);
      openVideoModal(id);
    } else if (action === 'mode-photo') {
      state.photoModeCards.add(id);
      renderMenu();
    } else if (action === 'mode-video') {
      state.photoModeCards.delete(id);
      state.pausedCards.delete(id);
      renderMenu();
    }
    return;
  }

  const card = e.target.closest('.dish-card');
  if (card && card.dataset.id) {
    selectSpotlightDish(card.dataset.id, true);
  }
});

closeVideoModal.addEventListener('click', closeModal);
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) closeModal();
});

modalPlayPauseBtn.addEventListener('click', () => {
  state.modalPlaying = !state.modalPlaying;
  modalPlayIcon.textContent = state.modalPlaying ? '❚❚' : '▶';
});

modalRestartBtn.addEventListener('click', () => {
  state.modalTimeMs = 0;
  state.modalPlaying = true;
  modalPlayIcon.textContent = '❚❚';
});

modalScrubber.addEventListener('input', (e) => {
  state.modalTimeMs = Number(e.target.value);
});

modalSoundBtn.addEventListener('click', toggleSteamSound);

/* ==========================================================================
   Manti-Styled QR Code Generator & Renderer
   ========================================================================== */
function getQrTargetUrl() {
  const val = qrDishSelect ? qrDishSelect.value : 'all';
  const base = window.location.origin && window.location.origin !== 'null'
    ? window.location.origin + window.location.pathname
    : 'https://mantide.uz/';
  return val === 'all' ? `${base}#menu` : `${base}?dish=${encodeURIComponent(val)}#menu`;
}

function buildQrMatrix(text) {
  if (typeof window.qrcode === 'function') {
    const qr = window.qrcode(0, 'H');
    qr.addData(text);
    qr.make();
    const count = qr.getModuleCount();
    const matrix = [];
    for (let r = 0; r < count; r++) {
      const row = [];
      for (let c = 0; c < count; c++) row.push(qr.isDark(r, c));
      matrix.push(row);
    }
    return matrix;
  }

  // Deterministic offline fallback 25x25 QR matrix
  const size = 25;
  const m = Array.from({ length: size }, () => Array(size).fill(false));
  const placeFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        m[r0 + r][c0 + c] = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder = (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
      if (!inFinder) {
        hash = Math.imul(hash ^ (r * 31 + c), 16777619);
        m[r][c] = (hash >>> 0) % 2 === 0;
      }
    }
  }
  return m;
}

function drawMantiQr(canvas, text) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const matrix = buildQrMatrix(text);
  const count = matrix.length;
  const pad = 16;
  const cell = (size - pad * 2) / count;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#fbf6ee';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#2a1d16');
  grad.addColorStop(0.5, '#593b22');
  grad.addColorStop(1, '#b8761c');

  const centerStart = Math.floor(count / 2) - 3;
  const centerEnd = Math.floor(count / 2) + 3;

  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!matrix[r][c]) continue;
      if (r >= centerStart && r <= centerEnd && c >= centerStart && c <= centerEnd) continue;

      const x = pad + c * cell;
      const y = pad + r * cell;
      const isFinder = (r < 7 && c < 7) || (r < 7 && c >= count - 7) || (r >= count - 7 && c < 7);

      ctx.fillStyle = isFinder ? '#c07d1e' : grad;
      ctx.beginPath();
      ctx.roundRect(x + 0.6, y + 0.6, cell - 1.2, cell - 1.2, cell * 0.34);
      ctx.fill();
    }
  }

  // Center Manti Pleat Medallion
  const cx = size / 2;
  const cy = size / 2;
  ctx.fillStyle = '#fbf6ee';
  ctx.beginPath();
  ctx.arc(cx, cy, cell * 3.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#c07d1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, cell * 3.0, 0, Math.PI * 2);
  ctx.stroke();

  // Stylized Manti Dome inside center badge
  ctx.fillStyle = '#e5a93c';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 3, cell * 1.9, cell * 1.35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#241a15';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, cy - cell * 0.9);
  ctx.lineTo(cx, cy + cell * 0.2);
  ctx.moveTo(cx - cell * 0.8, cy - cell * 0.6);
  ctx.lineTo(cx - cell * 0.2, cy + cell * 0.2);
  ctx.moveTo(cx + cell * 0.8, cy - cell * 0.6);
  ctx.lineTo(cx + cell * 0.2, cy + cell * 0.2);
  ctx.stroke();
}

function initQrControls() {
  if (qrDishSelect) {
    DISHES.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = `${d.name} (AI Video)`;
      qrDishSelect.appendChild(opt);
    });
    qrDishSelect.addEventListener('change', () => {
      const url = getQrTargetUrl();
      drawMantiQr(mainQrCanvas, url);
      drawMantiQr(modalQrCanvas, url);
      const selected = DISHES.find((d) => d.id === qrDishSelect.value);
      if (qrPlaqueFooter) {
        qrPlaqueFooter.textContent = selected ? `${selected.name} · AI Video` : "Skanerlang · Bug'da pishgan san'at";
      }
    });
  }

  const downloadQr = () => {
    if (!mainQrCanvas) return;
    const link = document.createElement('a');
    link.download = 'mantide-qr-menyu.png';
    link.href = mainQrCanvas.toDataURL('image/png');
    link.click();
    showToast('Mantide QR kodi yuklab olindi!');
  };

  if (downloadQrBtn) downloadQrBtn.addEventListener('click', downloadQr);
  if (modalDownloadQrBtn) modalDownloadQrBtn.addEventListener('click', downloadQr);

  if (copyQrLinkBtn) {
    copyQrLinkBtn.addEventListener('click', async () => {
      const url = getQrTargetUrl();
      try {
        await navigator.clipboard.writeText(url);
        showToast('QR havola nusxalandi!');
      } catch {
        showToast(`Havola: ${url}`);
      }
    });
  }

  if (openQrModalBtn && qrModal) {
    openQrModalBtn.addEventListener('click', () => {
      drawMantiQr(modalQrCanvas, getQrTargetUrl());
      qrModal.hidden = false;
    });
  }
  if (closeQrModal && qrModal) {
    closeQrModal.addEventListener('click', () => { qrModal.hidden = true; });
    qrModal.addEventListener('click', (e) => { if (e.target === qrModal) qrModal.hidden = true; });
  }

  const url = getQrTargetUrl();
  drawMantiQr(mainQrCanvas, url);
  drawMantiQr(modalQrCanvas, url);
}

/* Universal Theme Toggle (Dark / Light) */
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleIcon = document.getElementById('themeToggleIcon');
const themeToggleText = document.getElementById('themeToggleText');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggleIcon) themeToggleIcon.textContent = theme === 'light' ? '🌙' : '☀';
  if (themeToggleText) themeToggleText.textContent = theme === 'light' ? 'Tungi' : "Yorug'";
}

const savedTheme = localStorage.getItem('mantidee-theme') || 'dark';
applyTheme(savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    localStorage.setItem('mantidee-theme', next);
    applyTheme(next);
  });
}

/* Init */
initAssets();
selectSpotlightDish(state.spotlightDishId);
renderMenu();
requestAnimationFrame(tick);
