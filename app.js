let catalogData = [];
let filteredData = [];
let currentPage = 1;
const itemsPerPage = 16;

let leadsData = JSON.parse(localStorage.getItem('tt_leads')) || [
  { id: 101, name: 'Jasurbek', phone: '+998901234567', model: 'iPhone 13 Pro (89%)', imei: '354892019283745' }
];
let ordersData = JSON.parse(localStorage.getItem('tt_orders')) || [];
let cart = [];
let discountPercent = 0;
let activeCategory = 'all';
let selectedProductColor = 'Space Gray';

const availableColors = [
  { name: 'Space Gray', hex: '#334155' },
  { name: 'Silver / White', hex: '#e2e8f0' },
  { name: 'Deep Gold', hex: '#d4af37' },
  { name: 'Alpine Green', hex: '#334b35' },
  { name: 'Sierra Blue', hex: '#60a5fa' }
];

function formatSum(num) {
  return num.toLocaleString('en-US').replace(/,/g, ' ') + " so'm";
}

function buildFullCatalog() {
  const basePhones = [
    { brand: 'apple', model: 'iPhone 7', basePrice: 450000, chip: 'Apple A10 Fusion', screen: '4.7" Retina IPS', camera: '12 MP OIS', desc: 'Ixcham va hamyonbop kundalik foydalanish uchun qulay smartfon.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-7r4.jpg' },
    { brand: 'apple', model: 'iPhone 7 Plus', basePrice: 600000, chip: 'Apple A10 Fusion', screen: '5.5" Retina Full HD', camera: '12 MP + 12 MP Portret', desc: 'Katta ekran va ikkitalik portret kameraga ega klassik model.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-7-plus-r2.jpg' },
    { brand: 'apple', model: 'iPhone 8', basePrice: 700000, chip: 'Apple A11 Bionic', screen: '4.7" True Tone', camera: '12 MP 4K 60fps', desc: 'Shisha korpus va simsiz quvvatlash funksiyasiga ega ixcham iPhone.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-8-new.jpg' },
    { brand: 'apple', model: 'iPhone 8 Plus', basePrice: 850000, chip: 'Apple A11 Bionic', screen: '5.5" True Tone', camera: '12 MP Dual Kamera', desc: 'Kuchli batareya va tiniq displeyli ishonchli smartfon.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-8-plus-new.jpg' },
    { brand: 'apple', model: 'iPhone X', basePrice: 1100000, chip: 'Apple A11 Bionic', screen: '5.8" Super Retina OLED', camera: '12 MP + 12 MP OIS', desc: 'Face ID va ramkasiz OLED ekranga ega yubiley model.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-x.jpg' },
    { brand: 'apple', model: 'iPhone XR', basePrice: 1250000, chip: 'Apple A12 Bionic', screen: '6.1" Liquid Retina', camera: '12 MP Smart HDR', desc: 'Kuchli avtonomlik va tezkor A12 protsessorli mashhur model.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xr-new.jpg' },
    { brand: 'apple', model: 'iPhone XS Max', basePrice: 1450000, chip: 'Apple A12 Bionic', screen: '6.5" Super Retina OLED', camera: '12 MP Dual Telephoto', desc: 'Katta OLED displey va premium po\'lat korpusli flagman.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xs-max-new1.jpg' },
    { brand: 'apple', model: 'iPhone 11', basePrice: 1650000, chip: 'Apple A13 Bionic', screen: '6.1" Liquid Retina', camera: '12 MP + 12 MP Ultra Wide', desc: 'Tungi rejim va keng burchakli kameraga ega xit model.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11.jpg' },
    { brand: 'apple', model: 'iPhone 11 Pro', basePrice: 1950000, chip: 'Apple A13 Bionic', screen: '5.8" Super Retina XDR', camera: '12 MP Uchlik Pro Kamera', desc: 'Uch kamerali tizim va matoviy shisha korpusli ixcham flagman.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11-pro.jpg' },
    { brand: 'apple', model: 'iPhone 11 Pro Max', basePrice: 2300000, chip: 'Apple A13 Bionic', screen: '6.5" Super Retina XDR', camera: '12 MP Triple Pro', desc: 'Eng uzoq yetadigan batareya va katta XDR displey.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11-pro-max-.jpg' },
    { brand: 'apple', model: 'iPhone 12', basePrice: 2400000, chip: 'Apple A14 Bionic (5nm)', screen: '6.1" OLED Super Retina', camera: '12 MP Dual Dolby Vision', desc: '5G aloqa, MagSafe magnit tizimi va qirrali yangi dizayn.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12.jpg' },
    { brand: 'apple', model: 'iPhone 12 Pro', basePrice: 2800000, chip: 'Apple A14 Bionic', screen: '6.1" OLED XDR', camera: '12 MP Triple + LiDAR', desc: 'LiDAR skaneri va zanglamaydigan po\'lat hoshiyali Pro model.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-pro--.jpg' },
    { brand: 'apple', model: 'iPhone 12 Pro Max', basePrice: 3200000, chip: 'Apple A14 Bionic', screen: '6.7" Super Retina XDR', camera: '12 MP ProRAW + LiDAR', desc: 'Kattalashtirilgan kamera sensori va 6.7 dyuymli ulkan ekran.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-pro-max-.jpg' },
    { brand: 'apple', model: 'iPhone 13', basePrice: 3000000, chip: 'Apple A15 Bionic', screen: '6.1" Super Retina XDR', camera: '12 MP Cinematic Mode', desc: 'Kino effektli video olish va kichraytirilgan Face ID kesimi.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg' },
    { brand: 'apple', model: 'iPhone 13 Pro', basePrice: 3600000, chip: 'Apple A15 Bionic (5-core GPU)', screen: '6.1" 120Hz ProMotion', camera: '12 MP Pro + Macro', desc: '120Hz silliq ekran va makro suratga olish imkoniyati.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro.jpg' },
    { brand: 'apple', model: 'iPhone 13 Pro Max', basePrice: 4100000, chip: 'Apple A15 Bionic', screen: '6.7" 120Hz ProMotion', camera: '12 MP Pro + 3x Zoom', desc: '120Hz ekran va rekord darajadagi batareya quvvati.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro-max.jpg' },
    { brand: 'apple', model: 'iPhone 14', basePrice: 3700000, chip: 'Apple A15 Bionic', screen: '6.1" Super Retina XDR', camera: '12 MP Photonic Engine', desc: 'Action Mode barqarorlashtirish va sun\'iy yo\'ldosh SOS funksiyasi.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg' },
    { brand: 'apple', model: 'iPhone 14 Pro', basePrice: 4500000, chip: 'Apple A16 Bionic (4nm)', screen: '6.1" 120Hz Dynamic Island', camera: '48 MP Main + 12 MP', desc: 'Dynamic Island interaktiv orolchasi va 48 megapikselli asosiy kamera.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro.jpg' },
    { brand: 'apple', model: 'iPhone 14 Pro Max', basePrice: 5000000, chip: 'Apple A16 Bionic', screen: '6.7" Always-On 120Hz', camera: '48 MP ProRAW', desc: 'Always-On displey va 48 MP professional kamera tizimi.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro-max-.jpg' },
    { brand: 'apple', model: 'iPhone 15', basePrice: 4300000, chip: 'Apple A16 Bionic', screen: '6.1" Dynamic Island OLED', camera: '48 MP + 2x Telephoto', desc: 'USB-C porti, Dynamic Island va matoviy rangli orqa panel.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg' },
    { brand: 'apple', model: 'iPhone 15 Pro', basePrice: 5300000, chip: 'Apple A17 Pro (3nm)', screen: '6.1" 120Hz LTPO OLED', camera: '48 MP Pro Camera System', desc: 'Yengil Titan korpus, Action Button va konsol darajasidagi o\'yinlar.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg' },
    { brand: 'apple', model: 'iPhone 15 Pro Max', basePrice: 5900000, chip: 'Apple A17 Pro', screen: '6.7" 120Hz Titanium', camera: '48 MP + 5x Tetraprism Zoom', desc: '5 karra optik zum va mustahkam titan ramkali flagman.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg' },
    { brand: 'apple', model: 'iPhone 16', basePrice: 5100000, chip: 'Apple A18 (3nm)', screen: '6.1" Super Retina XDR', camera: '48 MP Fusion + Camera Control', desc: 'Maxsus Camera Control tugmasi va Apple Intelligence sun\'iy intellekti.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg' },
    { brand: 'apple', model: 'iPhone 16 Pro', basePrice: 6200000, chip: 'Apple A18 Pro', screen: '6.3" 120Hz ProMotion', camera: '48 MP Fusion + 48 MP Ultra Wide', desc: '4K 120fps Dolby Vision video va ingichka ramkali 6.3 dyuymli ekran.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg' },
    { brand: 'apple', model: 'iPhone 16 Pro Max', basePrice: 6900000, chip: 'Apple A18 Pro', screen: '6.9" 120Hz LTPO OLED', camera: '48 MP Triple Pro + 5x Zoom', desc: '6.9 dyuymli eng katta ekran va studiya darajasidagi mikrofonlar.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro-max.jpg' },
    { brand: 'apple', model: 'iPhone 17', basePrice: 5700000, chip: 'Apple A19 Bionic', screen: '6.1" 120Hz ProMotion OLED', camera: '48 MP Dual AI Camera', desc: 'Barcha modellarda 120Hz ekran va takomillashtirilgan Apple Intelligence.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17.jpg' },
    { brand: 'apple', model: 'iPhone 17 Air', basePrice: 6300000, chip: 'Apple A19', screen: '6.6" Ultra-Thin OLED', camera: '48 MP Single Pro Lens', desc: 'O\'ta yupqa alyuminiy-titan korpusli eng yengil yangi avlod iPhone.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17-air.jpg' },
    { brand: 'apple', model: 'iPhone 17 Pro Max', basePrice: 7600000, chip: 'Apple A19 Pro (2nm)', screen: '6.9" Anti-Reflective OLED', camera: '48 MP + 48 MP + 48 MP Triple', desc: 'Uchala kamerasi ham 48 MP bo\'lgan va 12GB RAM li super flagman.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17-pro-max.jpg' },
    { brand: 'apple', model: 'iPhone 18', basePrice: 6500000, chip: 'Apple A20 Neural Engine', screen: '6.2" Under-Display FaceID', camera: '48 MP Variable Aperture', desc: 'Ekran ostidagi Face ID datchigi va o\'zgaruvchan diafragmali kamera.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-18.jpg' },
    { brand: 'apple', model: 'iPhone 18 Pro Max', basePrice: 8500000, chip: 'Apple A20 Pro (2nm)', screen: '6.9" Tandem OLED 144Hz', camera: '48 MP Periscope + AI Cinema', desc: 'Eng so\'nggi avlod A20 Pro chipi, sun\'iy yo\'ldosh interneti va maksimal quvvat.', img: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-18-pro-max.jpg' },

    { brand: 'samsung', model: 'Galaxy A12', basePrice: 380000, chip: 'Helio P35', screen: '6.5" PLS IPS', camera: '48 MP Quad', desc: '5000 mAh batareyali hamyonbop kundalik smartfon.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a12-sm-a125.jpg' },
    { brand: 'samsung', model: 'Galaxy A32', basePrice: 650000, chip: 'Helio G80', screen: '6.4" Super AMOLED 90Hz', camera: '64 MP Quad', desc: 'Yorqin Super AMOLED displey va 64 MP kameraga ega model.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a32-4g-new.jpg' },
    { brand: 'samsung', model: 'Galaxy A52', basePrice: 850000, chip: 'Snapdragon 720G', screen: '6.5" Super AMOLED 90Hz', camera: '64 MP OIS', desc: 'IP67 suvdan himoya va optik barqarorlashtirgichli kamera.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52-4g.jpg' },
    { brand: 'samsung', model: 'Galaxy A54', basePrice: 1300000, chip: 'Exynos 1380 (5nm)', screen: '6.4" Super AMOLED 120Hz', camera: '50 MP OIS Nightography', desc: 'Shisha orqa panel va 120Hz flagman darajasidagi ekran.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54.jpg' },
    { brand: 'samsung', model: 'Galaxy S21 Ultra', basePrice: 2300000, chip: 'Snapdragon 888', screen: '6.8" Dynamic AMOLED 2X', camera: '108 MP + 10x Periscope', desc: '100x Space Zoom va S-Pen qo\'llab-quvvatlovchi afsonaviy flagman.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21-ultra-5g-.jpg' },
    { brand: 'samsung', model: 'Galaxy S22 Ultra', basePrice: 3000000, chip: 'Snapdragon 8 Gen 1', screen: '6.8" 120Hz WQHD+', camera: '108 MP + S-Pen ichida', desc: 'Korpus ichiga joylashtirilgan S-Pen ruchkasi va tungi kamera.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s22-ultra-5g.jpg' },
    { brand: 'samsung', model: 'Galaxy S23 Ultra', basePrice: 4200000, chip: 'Snapdragon 8 Gen 2', screen: '6.8" Dynamic AMOLED 120Hz', camera: '200 MP Adaptive Pixel', desc: '200 megapikselli kamera va o\'ta tezkor Snapdragon protsessori.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-ultra-5g.jpg' },
    { brand: 'samsung', model: 'Galaxy S24 Ultra', basePrice: 5300000, chip: 'Snapdragon 8 Gen 3', screen: '6.8" Gorilla Armor Anti-Glare', camera: '200 MP + Galaxy AI', desc: 'Titan korpus, quyoshda porlamaydigan ekran va Galaxy AI.', img: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g-sm-s928-stylus.jpg' },

    { brand: 'xiaomi', model: 'Redmi Note 10 Pro', basePrice: 750000, chip: 'Snapdragon 732G', screen: '6.67" AMOLED 120Hz', camera: '108 MP Quad', desc: '120Hz AMOLED ekran va 108 MP kameraga ega o\'rta sinf qiroli.', img: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-10-pro.jpg' },
    { brand: 'xiaomi', model: 'Redmi Note 12', basePrice: 800000, chip: 'Snapdragon 685', screen: '6.67" AMOLED 120Hz', camera: '50 MP Triple', desc: '33W tezkor zaryad va yorqin 1200 nit AMOLED ekran.', img: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12-4g.jpg' },
    { brand: 'xiaomi', model: 'Redmi Note 13 Pro', basePrice: 1250000, chip: 'Snapdragon 7s Gen 2', screen: '6.67" 1.5K AMOLED 120Hz', camera: '200 MP OIS', desc: '200 MP kamera va 67W turbo quvvatlash texnologiyasi.', img: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-5g.jpg' },
    { brand: 'xiaomi', model: 'POCO X3 Pro', basePrice: 900000, chip: 'Snapdragon 860', screen: '6.67" 120Hz FHD+', camera: '48 MP Quad', desc: 'O\'yinlar uchun maxsus yaratilgan kuchli protsessorli smartfon.', img: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x3-pro-.jpg' },
    { brand: 'xiaomi', model: 'POCO X6 Pro', basePrice: 1600000, chip: 'Dimensity 8300 Ultra', screen: '6.67" Flow AMOLED 120Hz', camera: '64 MP OIS', desc: 'Flagman darajasidagi o\'yin unumdorligi va HyperOS tizimi.', img: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x6-pro.jpg' },

    { brand: 'other', model: 'Google Pixel 6 Pro', basePrice: 1500000, chip: 'Google Tensor', screen: '6.7" LTPO OLED 120Hz', camera: '50 MP + 4x Telephoto', desc: 'Sof Android va Google AI suratga olish algoritmlari.', img: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-6-pro.jpg' },
    { brand: 'other', model: 'Google Pixel 7 Pro', basePrice: 2200000, chip: 'Google Tensor G2', screen: '6.7" 120Hz QHD+', camera: '50 MP + 5x Optical Zoom', desc: 'Magic Eraser va kinematografik video rejimi.', img: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7-pro.jpg' },
    { brand: 'other', model: 'Google Pixel 8 Pro', basePrice: 3200000, chip: 'Google Tensor G3', screen: '6.7" Super Actua 2400 nits', camera: '50 MP Pro Controls', desc: 'Harorat sensori va professional qo\'lda sozlanuvchi kamera.', img: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8-pro.jpg' },
    { brand: 'other', model: 'Honor X9b', basePrice: 1200000, chip: 'Snapdragon 6 Gen 1', screen: '6.78" Ultra-Bounce AMOLED', camera: '108 MP + 5800 mAh', desc: 'Sinishga o\'ta chidamli ekran va 3 kunga yetadigan batareya.', img: 'https://fdn2.gsmarena.com/vv/bigpic/honor-x9b.jpg' }
  ];

  const variants = [
    { storage: '128GB', add: 0, cond: 'Yaxshi (84%)', markupRate: 0.12 },
    { storage: '256GB', add: 250000, cond: 'Ideal (91%)', markupRate: 0.14 },
    { storage: '512GB', add: 550000, cond: 'Deyarli Yangi (96%)', markupRate: 0.15 },
    { storage: '1TB', add: 900000, cond: 'Mukammal (99%)', markupRate: 0.18 }
  ];

  let list = [];
  let idCounter = 1;

  basePhones.forEach(p => {
    variants.forEach(v => {
      const sellPrice = p.basePrice + v.add;
      const costPrice = Math.round(sellPrice / (1 + v.markupRate));
      const profit = sellPrice - costPrice;

      list.push({
        id: idCounter++,
        type: 'phone',
        brand: p.brand,
        name: `${p.model} (${v.storage})`,
        costPrice: costPrice,
        price: sellPrice,
        profit: profit,
        condition: v.cond,
        chip: p.chip,
        screen: p.screen,
        camera: p.camera,
        desc: p.desc,
        imei: '35' + Math.floor(1000000000000 + Math.random() * 9000000000000),
        img: p.img
      });
    });
  });

  const accTypes = [
    { name: 'Apple 20W Original USB-C Adapter', price: 120000, cost: 80000, chip: 'PD 3.0 Fast Charge', screen: 'USB-C Port', camera: 'Himoyalangan', desc: 'Tezkor va xavfsiz quvvatlash moslamasi.', img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400' },
    { name: 'Samsung 45W Super Fast Charger', price: 150000, cost: 95000, chip: 'PPS 45W Turbo', screen: 'Type-C Kabel', camera: 'Kafolatli', desc: 'Original tezkor quvvatlagich.', img: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=400' },
    { name: 'Apple AirPods Pro 2 (USB-C)', price: 800000, cost: 600000, chip: 'Apple H2 Chip', screen: 'MagSafe Case', camera: 'ANC Shovqinni bostirish', desc: 'Faol shovqinni bostirish texnologiyali quloqchin.', img: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400' },
    { name: 'MagSafe Silicone Case', price: 70000, cost: 40000, chip: 'MagSafe magnit', screen: 'Mikrofibra', camera: 'Kamera himoyasi', desc: 'Sifatli va yumshoq silikon chexol.', img: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400' },
    { name: 'Anti-Spy Qora Himoya Oynasi', price: 45000, cost: 25000, chip: '9H Qattiqlik', screen: 'Maxfiy ekran', camera: 'Oleofob', desc: 'Yon tomondan ko\'rinmaydigan himoya oynasi.', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' },
    { name: 'Xiaomi PowerBank 20000mAh', price: 190000, cost: 130000, chip: '20000mAh', screen: 'USB-A / Type-C', camera: 'Tez quvvat', desc: 'Ishonchli portativ batareya.', img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400' }
  ];

  for (let i = 0; i < 65; i++) {
    accTypes.forEach(acc => {
      const sellPrice = acc.price + ((i % 4) * 5000);
      const costPrice = acc.cost + ((i % 2) * 5000);
      list.push({
        id: idCounter++,
        type: 'accessory',
        brand: 'accessory',
        name: `${acc.name} #${i + 1}`,
        costPrice: costPrice,
        price: sellPrice,
        profit: sellPrice - costPrice,
        condition: 'Yangi Original',
        chip: acc.chip,
        screen: acc.screen,
        camera: acc.camera,
        desc: acc.desc,
        imei: 'ACC-' + idCounter,
        img: acc.img
      });
    });
  }

  return list;
}

function getSafeImageUrl(imgUrl) {
  if (!imgUrl || imgUrl.includes('iPhone%207')) {
    return 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg';
  }
  return imgUrl;
}

function handleEntryLogin(e) {
  e.preventDefault();
  if (document.getElementById('entryUser').value.trim() === 'admin' && document.getElementById('entryPass').value.trim() === '1234') {
    sessionStorage.setItem('tt_logged', 'true');
    unlockApp();
  } else {
    alert("Login yoki parol xato! (admin / 1234)");
  }
}

function unlockApp() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'block';
  initApp();
}

function logoutSystem() {
  sessionStorage.removeItem('tt_logged');
  document.getElementById('mainApp').style.display = 'none';
  document.getElementById('authScreen').style.display = 'flex';
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  document.getElementById('themeBtn').innerText = isDark ? '☀️' : '🌙';
}

function scrollToCatalog() {
  document.getElementById('catalogAnchor').scrollIntoView({ behavior: 'smooth' });
}

function initApp() {
  catalogData = buildFullCatalog();
  filteredData = [...catalogData];
  applyFiltersAndPagination();
  populateTradeInSelect();
  updateCrmStats();
}

function switchView(view) {
  ['marketView', 'tradeinView', 'imeiView', 'sellView', 'crmView'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });
  ['navMarket', 'navTradein', 'navImei', 'navSell', 'navCrm'].forEach(id => {
    document.getElementById(id).classList.remove('active');
  });

  document.getElementById(view + 'View').style.display = 'block';
  document.getElementById('nav' + view.charAt(0).toUpperCase() + view.slice(1)).classList.add('active');
  
  if (view === 'tradein') calculateTradeIn();
  if (view === 'crm') {
    renderInventory();
    renderLeads();
    renderOrders();
    renderChecklist();
    updateCrmStats();
  }
}

function setCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  resetAndFilter();
}

function resetAndFilter() {
  currentPage = 1;
  applyFiltersAndPagination();
}

function applyFiltersAndPagination() {
  const q = document.getElementById('marketSearch').value.toLowerCase();
  const sort = document.getElementById('priceSort').value;

  filteredData = catalogData.filter(item => {
    const matchCat = activeCategory === 'all' || item.brand === activeCategory;
    const matchQ = item.name.toLowerCase().includes(q) || item.condition.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === 'asc') filteredData.sort((a, b) => a.price - b.price);
  else if (sort === 'desc') filteredData.sort((a, b) => b.price - a.price);

  document.getElementById('totalItemsBadge').innerText = filteredData.length;

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * itemsPerPage;
  renderMarketGrid(filteredData.slice(start, start + itemsPerPage));
  renderPagination(totalPages);
}

function renderMarketGrid(items) {
  const grid = document.getElementById('marketGrid');
  grid.innerHTML = '';
  if (items.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">Hech narsa topilmadi.</p>';
    return;
  }

  items.forEach(p => {
    const isAcc = p.type === 'accessory';
    const imgSrc = getSafeImageUrl(p.img);
    grid.innerHTML += `
      <div class="product-card" onclick="openProductDetail(${p.id})">
        <div class="card-img-box">
          <span class="cond-badge">${p.condition}</span>
          <img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg';">
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="card-sub">${isAcc ? 'Original Aksessuar' : 'UZIMEI ro\'yxatdan o\'tgan'}</p>
          <div class="card-footer">
            <span class="card-price">${formatSum(p.price)}</span>
            <button class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="event.stopPropagation(); openProductDetail(${p.id})">Tanlash</button>
          </div>
        </div>
      </div>
    `;
  });
}

function openProductDetail(id) {
  const p = catalogData.find(item => item.id === id);
  if (!p) return;

  selectedProductColor = availableColors[0].name;
  const imgSrc = getSafeImageUrl(p.img);

  const detailImg = document.getElementById('detailImg');
  detailImg.onerror = function() {
    this.onerror = null;
    this.src = 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg';
  };
  detailImg.src = imgSrc;

  document.getElementById('detailName').innerText = p.name;
  document.getElementById('detailPrice').innerText = formatSum(p.price);
  document.getElementById('detailDesc').innerText = p.desc;

  const colorBox = document.getElementById('detailColorOptions');
  colorBox.innerHTML = availableColors.map((c, idx) => `
    <div class="color-circle ${idx === 0 ? 'selected' : ''}" style="background:${c.hex};" title="${c.name}" onclick="selectColor('${c.name}', this)"></div>
  `).join('');

  document.getElementById('detailSpecs').innerHTML = `
    <div class="flex-between"><span>Holati:</span><b>${p.condition}</b></div>
    <div class="flex-between"><span>Protsessor:</span><b>${p.chip}</b></div>
    <div class="flex-between"><span>Displey:</span><b>${p.screen}</b></div>
    <div class="flex-between"><span>Kamera:</span><b>${p.camera}</b></div>
  `;

  document.getElementById('detailAddCartBtn').onclick = function() {
    addToCart(p.id, selectedProductColor);
    closeModal('detailModal');
  };

  openModal('detailModal');
}

function selectColor(colorName, el) {
  selectedProductColor = colorName;
  document.querySelectorAll('.color-circle').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
}

function renderPagination(totalPages) {
  const bar = document.getElementById('paginationBar');
  if (totalPages <= 1) { bar.innerHTML = ''; return; }
  let html = `<button class="btn-secondary" ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})">←</button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
      html += `<button class="btn-secondary ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
  }
  html += `<button class="btn-secondary" ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})">→</button>`;
  bar.innerHTML = html;
}

function goToPage(p) {
  currentPage = p;
  applyFiltersAndPagination();
  scrollToCatalog();
}

function populateTradeInSelect() {
  const sel = document.getElementById('targetPhoneSelect');
  if (!sel) return;
  sel.innerHTML = catalogData.filter(i => i.type === 'phone').slice(0, 80).map(p => `<option value="${p.price}">${p.name} — ${formatSum(p.price)}</option>`).join('');
}

function calculateTradeIn() {
  const base = parseFloat(document.getElementById('oldPhoneSelect').value) || 0;
  const mult = parseFloat(document.getElementById('oldConditionSelect').value) || 1;
  const target = parseFloat(document.getElementById('targetPhoneSelect').value) || 0;
  const oldVal = Math.round(base * mult);
  const diff = Math.max(0, target - oldVal);
  document.getElementById('oldPhoneValue').innerText = formatSum(oldVal);
  document.getElementById('tradeInDiff').innerText = formatSum(diff);
}

function submitTradeIn() {
  const phone = prompt("Telefon raqamingiz (+998...):");
  if (!phone) return;
  leadsData.unshift({ id: Date.now(), name: 'Trade-In', phone, model: 'Trade-In', imei: 'Tekshiriladi' });
  localStorage.setItem('tt_leads', JSON.stringify(leadsData));
  alert("Trade-In arizangiz qabul qilindi!");
}

function runImeiCheck() {
  const code = document.getElementById('imeiCheckInput').value.trim();
  const res = document.getElementById('imeiCheckResult');
  if (code.length !== 15 || isNaN(code)) {
    res.innerHTML = `<p style="color:#ef4444; font-size:13px;">15 xonali raqam kiriting!</p>`;
    return;
  }
  res.innerHTML = `<p style="color:var(--success); font-size:13px;">✓ IMEI bazada mavjud, qora ro'yxatda yo'q.</p>`;
}

function handlePublicSell(e) {
  e.preventDefault();
  leadsData.unshift({
    id: Date.now(),
    name: document.getElementById('sellerName').value,
    phone: document.getElementById('sellerPhone').value,
    model: document.getElementById('sellerModel').value,
    imei: document.getElementById('sellerImei').value
  });
  localStorage.setItem('tt_leads', JSON.stringify(leadsData));
  alert("Sotish arizangiz yuborildi!");
  e.target.reset();
}

function addToCart(id, color) {
  const item = catalogData.find(p => p.id === id);
  cart.push({ ...item, selectedColor: color || 'Standart' });
  document.getElementById('cartCount').innerText = cart.length;
  alert(`"${item.name} (${color})" savatga qo'shildi!`);
}

function openCartModal() {
  const list = document.getElementById('cartItemsList');
  list.innerHTML = '';
  let total = 0;
  if (cart.length === 0) list.innerHTML = '<p style="text-align:center; color:var(--text-muted);">Savat bo\'sh</p>';
  else {
    cart.forEach((item, idx) => {
      total += item.price;
      list.innerHTML += `<div class="flex-between" style="padding:8px 0; border-bottom:1px solid var(--border-subtle); font-size:13px;"><span>${item.name} <br><small style="color:var(--accent);">Rang: ${item.selectedColor}</small></span><b>${formatSum(item.price)}</b><button style="color:#ef4444; background:none; border:none; cursor:pointer;" onclick="removeCartItem(${idx})">✕</button></div>`;
    });
  }
  const finalTotal = Math.round(total * (1 - discountPercent / 100));
  document.getElementById('cartTotalPrice').innerText = formatSum(finalTotal);
  openModal('cartModal');
}

function applyPromo() {
  if (document.getElementById('promoInput').value.trim().toUpperCase() === 'TEZ2026') {
    discountPercent = 10;
    alert("10% chegirma qo'llanildi!");
    openCartModal();
  } else {
    alert("Promo-kod xato!");
  }
}

function removeCartItem(idx) {
  cart.splice(idx, 1);
  document.getElementById('cartCount').innerText = cart.length;
  openCartModal();
}

function checkoutOrder() {
  if (cart.length === 0) return alert("Savat bo'sh!");
  const buyer = document.getElementById('buyerName').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();
  if (!buyer || !phone) return alert("Ism va telefonni kiriting!");

  const total = Math.round(cart.reduce((s, i) => s + i.price, 0) * (1 - discountPercent / 100));
  const profit = cart.reduce((s, i) => s + i.profit, 0);

  const order = {
    id: 'CHK-' + Math.floor(1000 + Math.random() * 9000),
    buyer,
    phone,
    items: cart.map(i => `${i.name} (${i.selectedColor})`).join(', '),
    total,
    profit,
    date: new Date().toLocaleDateString()
  };

  ordersData.unshift(order);
  localStorage.setItem('tt_orders', JSON.stringify(ordersData));
  cart = [];
  discountPercent = 0;
  document.getElementById('cartCount').innerText = 0;
  closeModal('cartModal');
  showReceipt(order);
}

function showReceipt(order) {
  document.getElementById('receiptContent').innerHTML = `
    <p><b>Chek:</b> ${order.id}</p>
    <p><b>Xaridor:</b> ${order.buyer}</p>
    <p><b>Tovar:</b> ${order.items}</p>
    <p style="font-size:16px; margin-top:10px; color:var(--success);"><b>Jami: ${formatSum(order.total)}</b></p>
  `;
  openModal('receiptModal');
}

function setCrmTab(tab, el) {
  document.querySelectorAll('.crm-pane').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.crm-tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab' + tab.charAt(0).toUpperCase() + tab.slice(1)).style.display = 'block';
  el.classList.add('active');
}

function renderInventory() {
  const q = (document.getElementById('crmSearchInput')?.value || '').toLowerCase();
  document.getElementById('inventoryBody').innerHTML = catalogData.filter(i => i.name.toLowerCase().includes(q)).slice(0, 60).map(p => `
    <tr><td>#${p.id}</td><td>${p.name}</td><td>${formatSum(p.costPrice)}</td><td>${formatSum(p.price)}</td><td><span class="profit-badge">+${formatSum(p.profit)}</span></td><td><button style="color:#ef4444; background:none; border:none; cursor:pointer;" onclick="deleteItem(${p.id})">O'chirish</button></td></tr>
  `).join('');
}

function deleteItem(id) {
  catalogData = catalogData.filter(i => i.id !== id);
  applyFiltersAndPagination();
  renderInventory();
  updateCrmStats();
}

function previewAddProfit() {
  const c = parseFloat(document.getElementById('addCostPrice').value) || 0;
  const s = parseFloat(document.getElementById('addPrice').value) || 0;
  document.getElementById('addProfitPreview').innerText = `Sof foyda: ${formatSum(Math.max(0, s - c))}`;
}

function saveNewPhone(e) {
  e.preventDefault();
  const cost = parseInt(document.getElementById('addCostPrice').value) || 0;
  const price = parseInt(document.getElementById('addPrice').value) || 0;
  catalogData.unshift({
    id: Date.now(),
    type: 'phone',
    name: document.getElementById('addName').value,
    brand: document.getElementById('addBrand').value,
    costPrice: cost,
    price: price,
    profit: price - cost,
    condition: document.getElementById('addBattery').value,
    chip: 'Original',
    screen: 'OLED',
    camera: 'Original',
    desc: 'Yangi tovar',
    imei: document.getElementById('addImei').value,
    img: document.getElementById('addImage').value
  });
  closeModal('addModal');
  applyFiltersAndPagination();
  renderInventory();
  updateCrmStats();
  e.target.reset();
}

function renderLeads() {
  document.getElementById('leadsBody').innerHTML = leadsData.map(l => `<tr><td>${l.name}</td><td>${l.phone}</td><td>${l.model}</td><td>${l.imei}</td><td><button class="btn-primary" style="padding:4px 8px; font-size:11px;" onclick="alert('Aloqa: ${l.phone}')">Aloqa</button></td></tr>`).join('');
}

function renderOrders() {
  document.getElementById('ordersBody').innerHTML = ordersData.map(o => `<tr><td>${o.id}</td><td>${o.buyer}</td><td>${o.items}</td><td><b>${formatSum(o.total)}</b></td><td><span class="profit-badge">+${formatSum(o.profit)}</span></td><td>${o.date}</td></tr>`).join('');
}

function renderChecklist() {
  const items = [
    "IMEI kodi UZIMEI bazasida ro'yxatdan o'tganini tekshirish",
    "Qora ro'yxatda (o'g'irlangan/qidiruvda) emasligini tekshirish",
    "iCloud / Google akkaunt to'liq o'chirilganini tekshirish",
    "Sotuvchining pasport yoki ID karta ma'lumotlarini olish",
    "Rasmiy oldi-sotdi kvitansiyasini rasmiylashtirish"
  ];
  document.getElementById('checklistContainer').innerHTML = items.map((t) => `<label style="display:flex; gap:10px; margin-bottom:10px; font-size:13px; cursor:pointer;"><input type="checkbox" style="width:16px; height:16px;"> ${t}</label>`).join('');
}

function updateCrmStats() {
  const totalSell = catalogData.reduce((s, p) => s + p.price, 0);
  const totalCost = catalogData.reduce((s, p) => s + p.costPrice, 0);
  document.getElementById('statTotalPhones').innerText = catalogData.length;
  document.getElementById('statCostValue').innerText = formatSum(totalCost);
  document.getElementById('statValue').innerText = formatSum(totalSell);
  document.getElementById('statExpectedProfit').innerText = '+' + formatSum(totalSell - totalCost);
}

function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

let btnEl = document.querySelector("btn")
console.log("btn");




document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('tt_logged') === 'true') unlockApp();
});