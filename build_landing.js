const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CAR_FILTER_VERSION = '2.9.2';
const CAR_MODAL_VERSION = '2.8.4';

function getCarsDataHash() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'cars_data.js'), 'utf8');
    return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 8);
  } catch (e) {
    return '2.8.1';
  }
}

function getVietnamDateInfo(dateInput) {
  const d = dateInput ? new Date(dateInput) : new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const parts = fmt.formatToParts(d);
  const year = parts.find(p => p.type === 'year').value;
  const month = parts.find(p => p.type === 'month').value;
  const day = parts.find(p => p.type === 'day').value;
  return {
    day,
    month,
    year,
    monthYear: `${month}/${year}`,
    shortMonthYear: `T${month}/${year}`,
    vnDate: `${day}/${month}/${year}`,
    isoDate: `${year}-${month}-${day}`
  };
}

function formatKmVn(odo) {
  return Number(odo).toLocaleString('vi-VN') + ' km';
}

function formatPriceMillions(priceInMillions) {
  if (priceInMillions >= 1000) {
    return (priceInMillions / 1000).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1').replace('.', ',') + ' Tỷ';
  }
  return `${priceInMillions} Triệu`;
}

function normalizeColorLabel(raw) {
  const cleaned = String(raw || '').replace(/^màu\s+/i, '').trim();
  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function detectTrimLabel(name, slug) {
  const n = (name || '').toLowerCase();
  if (slug === 'lux-a') {
    if (/\b(pre|premium)\b/.test(n)) return 'Premium';
    if (/\bplus\b/.test(n)) return 'Plus';
    if (/\bbase\b|tiêu chuẩn/.test(n)) return 'Base';
    return null;
  }
  if (slug === 'lux-sa') {
    if (/\b(full|pre|premium)\b/.test(n)) return 'Full/Premium';
    if (/\bplus\b/.test(n)) return 'Plus';
    if (/\bbase\b|tiêu chuẩn/.test(n)) return 'Base';
    return null;
  }
  if (slug === 'fadil') {
    if (/cao cấp/.test(n)) return 'Cao Cấp';
    if (/nâng cao|\bplus\b/.test(n)) return 'Nâng Cao';
    if (/\bbase\b|tiêu chuẩn/.test(n)) return 'Tiêu Chuẩn';
    return null;
  }
  if (slug === 'vf6' || slug === 'vf7' || slug === 'vf8' || slug === 'vf9') {
    if (/h[oỏ][aả]\s*long/.test(n)) return 'Hỏa Long';
    if (/\bplus\b/.test(n)) return 'Plus';
    if (/\beco\b/.test(n)) return 'Eco';
    return null;
  }
  return null;
}

const SEO_ROUTES_CONFIG = {
  'lux-a': {
    modelName: 'VinFast Lux A2.0',
    titlePrefix: 'Mua Bán VinFast Lux A2.0 Cũ',
    isElectric: false,
    lifecycleYears: '2019–2022',
    warrantyLabel: 'Bảo hành hãng 10 năm / 200.000 km',
    savingPct: '45% – 55%',
    savingBase: 'giá lăn bánh ban đầu',
    heroSubAccent: 'Odo Chuẩn, Bao Test Hãng 176 Hạng Mục.',
    heroZeroAccent: 'Đặt Tìm Chuẩn Hãng Trong 48h.',
    commitLine: 'Động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, bao test hãng 176 hạng mục, hỗ trợ trả góp 70%, giao xe tận nhà 24h.',
    h2BaseDesc: 'Động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, kiểm tra khung gầm 176 hạng mục.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781708030/inventory/jqdikmalpmawqnz4l9sy.jpg'
  },
  'lux-sa': {
    modelName: 'VinFast Lux SA2.0',
    titlePrefix: 'Mua Bán VinFast Lux SA2.0 Cũ',
    isElectric: false,
    lifecycleYears: '2019–2022',
    warrantyLabel: 'Bảo hành hãng 10 năm / 200.000 km',
    savingPct: '50% – 60%',
    savingBase: 'giá lăn bánh ban đầu',
    heroSubAccent: 'Khung Gầm Chuẩn Đức, Bao Test 176 Hạng Mục.',
    heroZeroAccent: 'Đặt Tìm Chuẩn Hãng Trong 48h.',
    commitLine: 'SUV 7 chỗ máy 2.0L Turbo nguyên bản, kiểm tra khung gầm 176 hạng mục chính hãng, hỗ trợ sang tên trọn gói.',
    h2BaseDesc: 'SUV 7 chỗ gầm cao máy 2.0L Turbo BMW N20, kiểm tra khung gầm và bao test hãng 176 hạng mục.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781707843/inventory/dozwpz3ecfolh3efouce.jpg'
  },
  'fadil': {
    modelName: 'VinFast Fadil',
    titlePrefix: 'Mua Bán VinFast Fadil Cũ',
    isElectric: false,
    lifecycleYears: '2019–2022',
    warrantyLabel: 'Bảo hành hãng 10 năm / 200.000 km',
    savingPct: '35% – 45%',
    savingBase: 'giá lăn bánh ban đầu',
    heroSubAccent: 'Máy 1.4L Bền Bỉ, Hỗ Trợ Sang Tên.',
    heroZeroAccent: 'Đặt Tìm Xe Nguyên Bản Trong 48h.',
    commitLine: 'Cam kết odo chuẩn, không đâm đụng ngập nước, bao test hãng 176 hạng mục và hỗ trợ trả góp 70%.',
    h2BaseDesc: 'Hatchback đô thị máy 1.4L bền bỉ, sơn zin, bao test hãng 176 hạng mục, hỗ trợ sang tên.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709008/inventory/nqkaqbyzvfqqitb3hvdo.jpg'
  },
  'vf3': {
    modelName: 'VinFast VF 3',
    titlePrefix: 'Mua Bán VinFast VF 3 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2024–2026',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: 'Xe Mua Pin Chính Hãng, Giao Ngay TP.HCM.',
    heroZeroAccent: 'Đặt Tìm Xe Mua Pin Trong 48h.',
    commitLine: 'Cam kết odo chuẩn, đo SOH pin thực tế từ BMS, bao test hãng 176 hạng mục, giao xe tận nhà 24h.',
    h2BaseDesc: 'Mini e-SUV đô thị siêu lướt, xe mua pin chính hãng, bao test hãng 176 hạng mục.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781544317/inventory/kdqmkc6i8urcci3foaew.jpg'
  },
  'vf5': {
    modelName: 'VinFast VF 5 Plus',
    titlePrefix: 'Mua Bán VinFast VF 5 Plus Cũ',
    isElectric: true,
    lifecycleYears: '2023–2026',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: 'SOH > 92%, Bao Test Hãng 176 Hạng Mục.',
    heroZeroAccent: 'Đặt Tìm Đúng Màu Trong 48h.',
    commitLine: 'Cam kết SOH pin > 92%, bao test hãng 176 hạng mục, hỗ trợ vay 80% và giao xe 24h.',
    h2BaseDesc: 'A-SUV điện kinh tế tối ưu, đo SOH pin thực tế > 92%, bao test hãng 176 hạng mục.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709568/inventory/zd6iu9qtpf0jair1jhyx.jpg'
  },
  'vf6': {
    modelName: 'VinFast VF 6',
    titlePrefix: 'Mua Bán VinFast VF 6 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2023–2026',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: 'Eco/Plus Odo Chuẩn, Bảo Hành Chính Hãng.',
    heroZeroAccent: 'Đặt Tìm Eco/Plus Trong 48h.',
    commitLine: 'Xe mua pin chính hãng, odo chuẩn, đo SOH pin BMS, bao test hãng 176 hạng mục, hỗ trợ sang tên.',
    h2BaseDesc: 'B-SUV gia đình hiện đại (Eco / Plus), bảo hành chính hãng dài hạn, hỗ trợ trả góp 80%.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709177/inventory/ci5f0omtx7mjovhtvya8.jpg'
  },
  'vf7': {
    modelName: 'VinFast VF 7',
    titlePrefix: 'Mua Bán VinFast VF 7 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2024–2026',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: 'Eco/Plus AWD, Nguyên Bản 100% Như Mới.',
    heroZeroAccent: 'Đặt Tìm Eco/Plus AWD Trong 48h.',
    commitLine: 'Cam kết odo chuẩn, đo SOH pin thực tế, bao test hãng 176 hạng mục, hỗ trợ vay 80%.',
    h2BaseDesc: 'C-SUV thể thao mạnh mẽ (Eco / Plus / Hỏa Long), cam kết nguyên bản 100%, bao test hãng.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709448/inventory/ewa3yyqts4rhldte2buv.jpg'
  },
  'vf8': {
    modelName: 'VinFast VF 8',
    titlePrefix: 'Mua Bán VinFast VF 8 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2022–2026',
    warrantyLabel: 'Xe & pin 10 năm / 200.000 km',
    savingPct: '20% – 30%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: '2 Cầu AWD, Bảo Hành Hãng 10 Năm.',
    heroZeroAccent: 'Đặt Tìm Eco/Plus AWD Trong 48h.',
    commitLine: 'Cam kết SOH pin trên 92%, bao test hãng 176 hạng mục toàn quốc, hỗ trợ vay ngân hàng 80% và đổi trả 7 ngày.',
    h2BaseDesc: 'D-SUV 2 cầu AWD cao cấp (Eco / Plus), cam kết dung lượng pin SOH thực tế, bao test hãng 176 hạng mục.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781705660/inventory/pbrfecxsfpgsfinmzwon.jpg'
  },
  'vf9': {
    modelName: 'VinFast VF 9',
    titlePrefix: 'Mua Bán VinFast VF 9 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2023–2026',
    warrantyLabel: 'Xe & pin 10 năm / 200.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: '6/7 Chỗ Chủ Tịch, Bảo Hành Hãng 10 Năm.',
    heroZeroAccent: 'Nhận Đặt Tìm Chuẩn Hãng Trong 48h.',
    commitLine: 'Cam kết odo chuẩn, bảo hành chính hãng 10 năm, kiểm định 176 hạng mục và bàn giao tận nhà bằng xe chuyên dụng.',
    h2BaseDesc: 'E-SUV Full-size 6 chỗ / 7 chỗ chủ tịch, tiếp nối bảo hành chính hãng 10 năm, bàn giao tận nhà.',
    ogImage: 'https://www.auto28.com.vn/assets/logos/og-banner.jpg'
  },
  'vfe34': {
    modelName: 'VinFast VF e34',
    titlePrefix: 'Mua Bán VinFast VF e34 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2021–2024',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '25% – 35%',
    savingBase: 'giá lăn bánh ban đầu',
    heroSubAccent: 'Đo SOH Pin Thực Tế, Hỗ Trợ Sang Tên.',
    heroZeroAccent: 'Nhận Đặt Tìm Chuẩn Hãng Trong 48h.',
    commitLine: 'Cam kết đo dung lượng pin SOH thực tế từ BMS, bao test hãng 176 hạng mục, hỗ trợ chuyển nhượng hợp đồng pin trong 24 giờ.',
    h2BaseDesc: 'C-SUV điện rộng rãi, kiểm định dung lượng pin SOH thực tế, hỗ trợ sang tên hợp đồng pin trong 24h.',
    ogImage: 'https://www.auto28.com.vn/assets/logos/og-banner.jpg'
  },
  'limo': {
    modelName: 'VinFast LIMO Green',
    titlePrefix: 'Mua Bán VinFast LIMO Green Cũ',
    isElectric: true,
    lifecycleYears: '2025–2026',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: 'Xe Mua Pin Chính Hãng, Sẵn Giao Ngay.',
    heroZeroAccent: 'Nhận Đặt Tìm Xe Mua Pin Trong 48h.',
    commitLine: 'Xe mua pin chính hãng, bao test hãng 176 hạng mục, hỗ trợ vay trả góp 80% và hỗ trợ sang tên.',
    h2BaseDesc: 'MPV điện 7 chỗ xe mua pin chính hãng, hồ sơ pháp lý đầy đủ, hỗ trợ sang tên.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709271/inventory/y0hirczcjktrmkg3hwoq.jpg'
  },
  'mpv': {
    modelName: 'VinFast MPV 7',
    titlePrefix: 'Mua Bán VinFast MPV 7 Cũ Lướt',
    isElectric: true,
    lifecycleYears: '2026',
    warrantyLabel: 'Xe 7 năm, pin 8 năm / 160.000 km',
    savingPct: '15% – 25%',
    savingBase: 'giá lăn bánh xe mới',
    heroSubAccent: '7 Chỗ Đa Dụng, Bao Test 176 Hạng Mục.',
    heroZeroAccent: 'Nhận Đặt Tìm Xe Mua Pin Trong 48h.',
    commitLine: 'Cam kết xe mua pin chính hãng, kiểm định 176 hạng mục tại xưởng dịch vụ VinFast, hỗ trợ trả góp 80% và giao xe 24h.',
    h2BaseDesc: 'MPV điện 7 chỗ đa dụng thế hệ mới, bao test hãng 176 hạng mục, hỗ trợ vay ngân hàng đến 80%.',
    ogImage: 'https://www.auto28.com.vn/assets/logos/og-banner.jpg'
  }
};

const MODEL_SCHEMA_SPECS = {
  'vf3':    { name: 'VinFast VF 3 Lướt', model: 'VF 3', bodyType: 'Mini SUV', doors: 3, seats: 4, fuel: 'Electric', engine: 'Electric', year: '2024' },
  'vf5':    { name: 'VinFast VF 5 Plus Lướt', model: 'VF 5 Plus', bodyType: 'SUV', doors: 5, seats: 5, fuel: 'Electric', engine: 'Electric', year: '2024' },
  'vf6':    { name: 'VinFast VF 6 Lướt (Eco / Plus)', model: 'VF 6', bodyType: 'SUV', doors: 5, seats: 5, fuel: 'Electric', engine: 'Electric', year: '2025' },
  'vf7':    { name: 'VinFast VF 7 Lướt (Eco / Plus)', model: 'VF 7', bodyType: 'SUV', doors: 5, seats: 5, fuel: 'Electric', engine: 'Electric', year: '2025' },
  'vf8':    { name: 'VinFast VF 8 Lướt (Eco / Plus AWD)', model: 'VF 8', bodyType: 'SUV', doors: 5, seats: 5, fuel: 'Electric', engine: 'Electric', year: '2022' },
  'vf9':    { name: 'VinFast VF 9 Lướt', model: 'VF 9', bodyType: 'SUV', doors: 5, seats: 7, fuel: 'Electric', engine: 'Electric', year: '2023' },
  'vfe34':  { name: 'VinFast VF e34 Lướt', model: 'VF e34', bodyType: 'SUV', doors: 5, seats: 5, fuel: 'Electric', engine: 'Electric', year: '2023' },
  'limo':   { name: 'VinFast LIMO Green Lướt', model: 'LIMO Green', bodyType: 'MPV', doors: 5, seats: 7, fuel: 'Electric', engine: 'Electric', year: '2025' },
  'mpv':    { name: 'VinFast MPV 7 Lướt', model: 'MPV 7', bodyType: 'MPV', doors: 5, seats: 7, fuel: 'Electric', engine: 'Electric', year: '2026' },
  'lux-a':  { name: 'VinFast Lux A2.0 Lướt (Base / Plus / Premium)', model: 'Lux A2.0', bodyType: 'Sedan', doors: 4, seats: 5, fuel: 'Gasoline', engine: '2.0L DOHC I4 Turbo (174 - 228 HP)', year: '2022' },
  'lux-sa': { name: 'VinFast Lux SA2.0 Lướt (Base / Plus / Full)', model: 'Lux SA2.0', bodyType: 'SUV', doors: 5, seats: 7, fuel: 'Gasoline', engine: '2.0L DOHC I4 Turbo (228 HP)', year: '2022' },
  'fadil':  { name: 'VinFast Fadil Lướt', model: 'Fadil', bodyType: 'Hatchback', doors: 5, seats: 5, fuel: 'Gasoline', engine: '1.4L I4', year: '2021' }
};

const COMPARE_BANNER_CONFIG = {
  'all': {
    url: '/so-sanh-xe',
    title: 'Đang phân vân giữa các phiên bản & dòng xe VinFast?',
    desc: 'Xem bảng so sánh chi tiết Eco/Plus, Base/Plus/Premium và công cụ ghép so sánh chéo 2–3 mẫu xe bất kỳ.',
    cta: 'So Sánh Phiên Bản Xe ➜'
  },
  'lux-a': {
    url: '/so-sanh-lux-a',
    title: 'Đang phân vân Lux A2.0 Base, Plus hay Premium?',
    desc: 'So sánh chi tiết 14 hạng mục: 174 vs 228 HP, ghế da Nappa, camera 360°, đá cốp & kinh nghiệm chọn xe lướt.',
    cta: 'So Sánh Phiên Bản Lux A2.0 ➜'
  },
  'lux-sa': {
    url: '/so-sanh-lux-sa',
    title: 'Đang phân vân Lux SA2.0 Base, Plus hay Full AWD?',
    desc: 'Đối chiếu cầu sau RWD vs 2 cầu AWD, treo khí nén sau, mâm 20 inch, 13 loa và ghế da Nappa.',
    cta: 'So Sánh Phiên Bản Lux SA2.0 ➜'
  },
  'fadil': {
    url: '/so-sanh-fadil',
    title: 'Đang phân vân Fadil Tiêu Chuẩn, Nâng Cao hay Cao Cấp?',
    desc: 'So sánh 2 vs 6 túi khí, màn hình 7 inch Apple CarPlay, camera lùi và điều hòa tự động.',
    cta: 'So Sánh Phiên Bản Fadil ➜'
  },
  'vf6': {
    url: '/so-sanh-vf6',
    title: 'Đang phân vân VF 6 Eco hay VF 6 Plus?',
    desc: 'So sánh công suất 174 vs 201 HP, gói ADAS cấp độ 2, màn hình HUD kính lái, camera 360° và 8 túi khí.',
    cta: 'So Sánh VF 6 Eco & Plus ➜'
  },
  'vf7': {
    url: '/so-sanh-vf7',
    title: 'Đang phân vân VF 7 Eco, Plus AWD hay Hỏa Long?',
    desc: 'Đối chiếu 1 cầu 174 HP vs 2 cầu 349 HP, pin 59.6 vs 75.3 kWh, ADAS 25 tính năng và trần kính toàn cảnh.',
    cta: 'So Sánh Phiên Bản VF 7 ➜'
  },
  'vf8': {
    url: '/so-sanh-vf8',
    title: 'Đang phân vân VF 8 Eco hay VF 8 Plus AWD?',
    desc: 'So sánh 349 vs 402 HP, cửa sổ trời toàn cảnh, làm mát 2 hàng ghế, mâm 20 inch và pin SDI/CATL.',
    cta: 'So Sánh VF 8 Eco & Plus ➜'
  },
  'vf9': {
    url: '/so-sanh-vf9',
    title: 'Đang phân vân VF 9 Eco hay Plus (6 chỗ / 7 chỗ)?',
    desc: 'Đối chiếu 6 chỗ Captain massage, màn hình sau 8 inch, điều hòa 3 vùng HEPA và pin 92 vs 123 kWh.',
    cta: 'So Sánh VF 9 Eco & Plus ➜'
  },
  'limo': {
    url: '/so-sanh-limo-mpv7',
    title: 'Đang phân vân VinFast LIMO Green hay MPV 7?',
    desc: 'So sánh trực tiếp 2 mẫu MPV điện 7 chỗ: cấu hình tối ưu dịch vụ vs bản gia đình cao cấp, pin & bảo hành.',
    cta: 'So Sánh LIMO Green & MPV 7 ➜'
  },
  'mpv': {
    url: '/so-sanh-limo-mpv7',
    title: 'Đang phân vân VinFast MPV 7 hay LIMO Green?',
    desc: 'So sánh trực tiếp 2 mẫu MPV điện 7 chỗ: trang bị gia đình cao cấp vs bản tối ưu chi phí vận hành.',
    cta: 'So Sánh MPV 7 & LIMO Green ➜'
  }
};

function detectModelSlug(name) {
  const n = (name || '').toLowerCase();
  if (n.includes('vf 3') || n.includes('vf3')) return 'vf3';
  if (n.includes('vf 5') || n.includes('vf5')) return 'vf5';
  if (n.includes('vf 6') || n.includes('vf6')) return 'vf6';
  if (n.includes('vf 7') || n.includes('vf7')) return 'vf7';
  if (n.includes('vf 8') || n.includes('vf8')) return 'vf8';
  if (n.includes('vf 9') || n.includes('vf9')) return 'vf9';
  if (n.includes('e34') || n.includes('vfe34')) return 'vfe34';
  if (n.includes('limo')) return 'limo';
  if (n.includes('mpv')) return 'mpv';
  if (n.includes('lux sa') || n.includes('luxsa')) return 'lux-sa';
  if (n.includes('lux a') || n.includes('luxa')) return 'lux-a';
  if (n.includes('fadil')) return 'fadil';
  return 'gas';
}

function formatOgImageUrl(url) {
  const defaultOg = 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg';
  if (!url || url.includes('og-banner.jpg')) return defaultOg;
  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    const clean = url.replace(/\/upload\/(?:[^\/]+\/)?(v\d+\/)/, '/upload/$1');
    return clean.replace('/upload/', '/upload/w_1200,h_630,c_fill,g_auto,f_jpg,q_auto/');
  }
  return url;
}

function computeInventoryStats(vehicles, modelSlug) {
  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];
  const isAll = !modelSlug || modelSlug === 'all';
  const matched = isAll
    ? safeVehicles
    : safeVehicles.filter((v) => detectModelSlug(v.name) === modelSlug);
  const count = matched.length;

  const years = [...new Set(matched.map((v) => parseInt(v.year, 10)).filter((y) => y > 2000))].sort((a, b) => a - b);
  const yearSpan = years.length === 0
    ? ''
    : (years.length === 1 ? `đời ${years[0]}` : `đời ${years[0]}–${years[years.length - 1]}`);

  const odos = matched.map((v) => parseInt(v.odo, 10)).filter((o) => o > 0).sort((a, b) => a - b);
  const minOdo = odos.length ? odos[0] : 0;
  const maxOdo = odos.length ? odos[odos.length - 1] : 0;
  const minOdoText = minOdo ? formatKmVn(minOdo) : 'siêu lướt';
  const odoRangeText = odos.length === 0
    ? 'Siêu lướt'
    : (minOdo === maxOdo ? `ODO ${formatKmVn(minOdo)}` : `ODO từ ${formatKmVn(minOdo)} – ${formatKmVn(maxOdo)}`);
  const odoShortText = odos.length === 0
    ? 'ODO chuẩn'
    : (minOdo === maxOdo ? `ODO ${formatKmVn(minOdo)}` : `ODO từ ${formatKmVn(minOdo)}`);

  const prices = matched
    .map((v) => (v.sale_price && v.sale_price > 0 ? Math.round(v.sale_price / 1000000) : 0))
    .filter((p) => p > 0)
    .sort((a, b) => a - b);
  const priceRangeText = prices.length === 0
    ? ''
    : (prices[0] === prices[prices.length - 1]
      ? `Từ ${formatPriceMillions(prices[0])}`
      : `Từ ${formatPriceMillions(prices[0])} – ${formatPriceMillions(prices[prices.length - 1])}`);

  const colorCounts = {};
  matched.forEach((v) => {
    const c = normalizeColorLabel(v.color);
    if (c) colorCounts[c] = (colorCounts[c] || 0) + 1;
  });
  const topColors = Object.entries(colorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([c]) => c);

  let buyBatteryCount = 0;
  let rentBatteryCount = 0;
  matched.forEach((v) => {
    const s = detectModelSlug(v.name);
    const isEv = SEO_ROUTES_CONFIG[s] ? SEO_ROUTES_CONFIG[s].isElectric : false;
    if (isEv) {
      if (v.battery_type === 'Xe thuê pin' || v.battery_type === 'Thuê Pin') rentBatteryCount++;
      else buyBatteryCount++;
    }
  });
  let batterySummary = '';
  if (buyBatteryCount > 0 && rentBatteryCount > 0) {
    batterySummary = `${buyBatteryCount} Xe mua pin, ${rentBatteryCount} Xe thuê pin`;
  } else if (buyBatteryCount > 0) {
    batterySummary = count === buyBatteryCount ? (count > 1 ? '100% Xe mua pin' : 'Xe mua pin') : `${buyBatteryCount} Xe mua pin`;
  } else if (rentBatteryCount > 0) {
    batterySummary = `${rentBatteryCount} Xe thuê pin`;
  }

  let trimSummary = '';
  if (!isAll && count > 0) {
    const trimCounts = {};
    let unlabeled = 0;
    matched.forEach((v) => {
      const t = detectTrimLabel(v.name, modelSlug);
      if (t) trimCounts[t] = (trimCounts[t] || 0) + 1;
      else unlabeled++;
    });
    const trimEntries = Object.entries(trimCounts);
    if (trimEntries.length > 0) {
      const parts = trimEntries.map(([label, n]) => `${n} ${label}`);
      trimSummary = unlabeled > 0 ? `${parts.join(', ')} và ${unlabeled} xe khác` : parts.join(', ');
    }
  }

  let activeModelCount = 0;
  let topModelsSummary = '';
  if (isAll) {
    const slugCounts = {};
    matched.forEach((v) => {
      const s = detectModelSlug(v.name);
      if (SEO_ROUTES_CONFIG[s]) slugCounts[s] = (slugCounts[s] || 0) + 1;
    });
    const sortedModels = Object.entries(slugCounts).sort((a, b) => b[1] - a[1]);
    activeModelCount = sortedModels.length;
    topModelsSummary = sortedModels
      .slice(0, 5)
      .map(([s, n]) => `${SEO_ROUTES_CONFIG[s].modelName.replace(/^VinFast\s+/, '')} (${n})`)
      .join(', ');
  }

  return {
    count,
    years,
    yearSpan,
    minOdo,
    maxOdo,
    minOdoText,
    odoRangeText,
    odoShortText,
    priceRangeText,
    topColors,
    batterySummary,
    trimSummary,
    activeModelCount,
    topModelsSummary
  };
}

function buildDynamicSeoCopy(modelSlug, routeMeta, stats, dateInfo) {
  const { monthYear, vnDate } = dateInfo;
  if (!routeMeta) {
    const pageTitle = `Mua Bán Xe VinFast Cũ Lướt Tháng ${monthYear} | Auto 28`;
    const metaDesc = `Mua bán xe VinFast cũ lướt tháng ${monthYear} tại Auto 28 TP.HCM: sẵn ${stats.count} xe (${stats.activeModelCount} dòng, ${stats.odoShortText}), bao test 176 hạng mục.`;
    const heroHeadlineHtml = `Mua Bán Xe VinFast Cũ Lướt Tháng ${monthYear} – <br><span class="text-gradient">Sẵn ${stats.count} Xe Tuyển Chọn, Bao Test Hãng 176 Hạng Mục.</span>`;
    const heroDirectAnswer = `Cập nhật tháng ${monthYear} (${vnDate}): Auto 28 sẵn ${stats.count} xe VinFast cũ lướt chính hãng thuộc ${stats.activeModelCount} dòng xe (${stats.topModelsSummary}...) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 30% so với giá lăn bánh xe mới. Bao test hãng 176 hạng mục, đo SOH pin thực tế, hỗ trợ vay 80% và đổi trả 7 ngày.`;
    const h2Title = `Kho Xe VinFast Cũ Lướt Tháng ${monthYear} (${stats.count} Xe)`;
    const h2Desc = `Cập nhật ${vnDate}: sẵn ${stats.count} xe thuộc ${stats.activeModelCount} dòng VinFast • ${stats.odoShortText} • Bao test hãng 176 hạng mục, hỗ trợ sang tên.`;
    return { pageTitle, metaDesc, heroHeadlineHtml, heroDirectAnswer, h2Title, h2Desc };
  }

  const pageTitle = `${routeMeta.titlePrefix} Tháng ${monthYear} | Auto 28`;
  if (stats.count > 0) {
    const yearPart = stats.yearSpan ? ` ${stats.yearSpan}` : '';
    const metaDesc = `Mua bán ${routeMeta.modelName} cũ uy tín tháng ${monthYear} tại Auto 28 TP.HCM: sẵn ${stats.count} xe${yearPart}, ${stats.odoShortText}, bao test 176 hạng mục.`;
    const heroHeadlineHtml = `Mua Bán ${routeMeta.modelName} Cũ Tháng ${monthYear} – <br><span class="text-gradient">Sẵn ${stats.count} Xe ${routeMeta.heroSubAccent}</span>`;
    const detailBits = [stats.trimSummary, stats.yearSpan, stats.odoShortText, routeMeta.isElectric ? stats.batterySummary : ''].filter(Boolean);
    const heroDirectAnswer = `Cập nhật tháng ${monthYear} (${vnDate}): Auto 28 sẵn ${stats.count} xe ${routeMeta.modelName} cũ lướt (${detailBits.join(', ')}) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm ${routeMeta.savingPct} so với ${routeMeta.savingBase}. ${routeMeta.commitLine}`;
    const h2Title = `Kho Xe ${routeMeta.modelName} Cũ Lướt Tháng ${monthYear} (${stats.count} Xe)`;
    const h2Desc = `${[stats.trimSummary, stats.yearSpan, stats.odoShortText].filter(Boolean).join(' • ')} • ${routeMeta.h2BaseDesc}`;
    return { pageTitle, metaDesc, heroHeadlineHtml, heroDirectAnswer, h2Title, h2Desc };
  }

  const metaDesc = `Mua bán ${routeMeta.modelName} cũ lướt uy tín tháng ${monthYear} tại Auto 28 TP.HCM. Đặt tìm xe trong 48h, tiết kiệm ${routeMeta.savingPct}, bao test 176 hạng mục.`;
  const heroHeadlineHtml = `Mua Bán ${routeMeta.modelName} Cũ Tháng ${monthYear} – <br><span class="text-gradient">${routeMeta.heroZeroAccent}</span>`;
  const heroDirectAnswer = `Cập nhật tháng ${monthYear} (${vnDate}): Xe ${routeMeta.modelName} cũ lướt (đời ${routeMeta.lifecycleYears}) tại Auto 28 vừa bàn giao hết trong đợt gần nhất. Showroom tiếp nhận xe mới mỗi ngày tại TP.HCM, Bình Dương, Đồng Nai và nhận đặt tìm đúng phiên bản trong 48h — tiết kiệm ${routeMeta.savingPct} so với ${routeMeta.savingBase}. ${routeMeta.commitLine}`;
  const h2Title = `Kho Xe ${routeMeta.modelName} Cũ Lướt Tháng ${monthYear}`;
  const h2Desc = `Vòng đời ${routeMeta.lifecycleYears} • Nhận đặt tìm đúng phiên bản & màu sắc trong 48h • ${routeMeta.h2BaseDesc}`;
  return { pageTitle, metaDesc, heroHeadlineHtml, heroDirectAnswer, h2Title, h2Desc };
}

function buildMonthlyBriefHtml(modelSlug, routeMeta, stats, dateInfo) {
  const { monthYear, vnDate, isoDate } = dateInfo;
  const label = routeMeta ? routeMeta.modelName : 'VinFast Lướt';
  const row1Val = !routeMeta
    ? `${stats.count} xe thuộc ${stats.activeModelCount} dòng (${stats.topModelsSummary})`
    : (stats.count > 0
      ? `${stats.count} xe sẵn giao${stats.trimSummary ? ` (${stats.trimSummary})` : ''}`
      : 'Tạm hết tại kho · Nhận đặt tìm đúng cấu hình trong 48h');
  const row2Val = stats.count > 0
    ? `${stats.yearSpan ? stats.yearSpan.replace(/^đ/, 'Đ') : `Đời ${routeMeta ? routeMeta.lifecycleYears : '2019–2026'}`} · ${stats.odoRangeText}`
    : `Đời ${routeMeta ? routeMeta.lifecycleYears : '2019–2026'} · Chọn lọc ODO chuẩn, sơn zin`;
  const savingText = routeMeta
    ? `Tiết kiệm ${routeMeta.savingPct} so với ${routeMeta.savingBase}`
    : 'Tiết kiệm 15% – 30% so với xe mới (xe xăng 35% – 60%)';
  const row3Val = stats.priceRangeText
    ? `${stats.priceRangeText} (${savingText})`
    : `${savingText} · Báo giá lăn bánh trực tiếp`;
  const colorClause = stats.topColors.length ? `Màu sẵn kho: ${stats.topColors.join(', ')}` : 'Đủ màu tuyển chọn theo yêu cầu';
  const policyClause = !routeMeta
    ? `${stats.batterySummary ? `${stats.batterySummary} · ` : ''}Bao test hãng 176 hạng mục`
    : (routeMeta.isElectric
      ? `${stats.batterySummary ? `${stats.batterySummary} · ` : ''}${routeMeta.warrantyLabel}`
      : routeMeta.warrantyLabel);
  const row4Val = `${colorClause} · ${policyClause}`;

  return `        <section id="monthly-inventory-brief" class="monthly-inventory-brief" aria-label="Tổng quan kho xe ${label} tháng ${monthYear}" data-month-year="${monthYear}" data-build-date="${vnDate}" data-iso-date="${isoDate}">
            <div class="monthly-brief-header">
                <span class="monthly-brief-badge">📊 BẢN TIN KHO XE THÁNG ${monthYear} · CẬP NHẬT <time datetime="${isoDate}">${vnDate}</time></span>
                <h3 id="monthly-brief-title" class="monthly-brief-title">Thống Kê Thực Tế Kho ${label} Tại Auto 28 TP.HCM</h3>
            </div>
            <table class="monthly-brief-table">
                <caption class="monthly-brief-caption">Bảng thống kê tồn kho thực tế ${label} tháng ${monthYear} tại Auto 28 TP.HCM</caption>
                <tbody>
                    <tr>
                        <th scope="row">Tồn kho tháng ${monthYear}</th>
                        <td id="brief-stock-val">${row1Val}</td>
                    </tr>
                    <tr>
                        <th scope="row">Đời xe &amp; ODO thực tế</th>
                        <td id="brief-year-odo-val">${row2Val}</td>
                    </tr>
                    <tr>
                        <th scope="row">Mức giá &amp; Tiết kiệm</th>
                        <td id="brief-price-val">${row3Val}</td>
                    </tr>
                    <tr>
                        <th scope="row">Màu sắc &amp; Pin / Bảo hành</th>
                        <td id="brief-policy-val">${row4Val}</td>
                    </tr>
                </tbody>
            </table>
        </section>`;
}

function buildInventoryItemList(modelSlug, canonicalUrl, vehicles, dateInfo) {
  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];
  const monthSuffix = dateInfo && dateInfo.monthYear ? ` Tháng ${dateInfo.monthYear}` : '';
  const firstImgBySlug = {};
  safeVehicles.forEach((v) => {
    const s = detectModelSlug(v.name);
    if (!firstImgBySlug[s] && v.image_url) firstImgBySlug[s] = v.image_url;
  });

  // Lựa chọn B: Không khai báo giá trong ItemList (tránh Schema Drift khi giá hiển thị là "Liên hệ")
  if (modelSlug && MODEL_SCHEMA_SPECS[modelSlug]) {
    const spec = MODEL_SCHEMA_SPECS[modelSlug];
    const matched = safeVehicles.filter((v) => detectModelSlug(v.name) === modelSlug);
    const listElements = matched.length > 0
      ? matched.map((v, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Car',
            name: `${v.name} ${v.year || spec.year}`.trim(),
            url: `${canonicalUrl}#car-${v.id}`,
            brand: { '@type': 'Brand', name: 'VinFast' },
            model: spec.model,
            vehicleModelDate: String(v.year || spec.year),
            bodyType: spec.bodyType,
            numberOfDoors: spec.doors,
            vehicleSeatingCapacity: spec.seats,
            color: normalizeColorLabel(v.color) || undefined,
            mileageFromOdometer: v.odo ? { '@type': 'QuantitativeValue', value: v.odo, unitCode: 'KMT' } : undefined,
            vehicleEngine: { '@type': 'EngineSpecification', engineType: spec.engine },
            fuelType: spec.fuel,
            itemCondition: 'https://schema.org/UsedCondition',
            image: v.image_url || 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg'
          }
        }))
      : [{
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'Car',
            name: spec.name,
            url: canonicalUrl,
            brand: { '@type': 'Brand', name: 'VinFast' },
            model: spec.model,
            vehicleModelDate: spec.year,
            bodyType: spec.bodyType,
            numberOfDoors: spec.doors,
            vehicleSeatingCapacity: spec.seats,
            vehicleEngine: { '@type': 'EngineSpecification', engineType: spec.engine },
            fuelType: spec.fuel,
            itemCondition: 'https://schema.org/UsedCondition',
            image: 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg'
          }
        }];
    return {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#inventory`,
      name: `Danh Mục ${spec.name}${monthSuffix} Tại Auto 28`,
      numberOfItems: listElements.length,
      itemListElement: listElements
    };
  }

  const catalogSlugs = Object.keys(MODEL_SCHEMA_SPECS);
  return {
    '@type': 'ItemList',
    '@id': 'https://www.auto28.com.vn/#inventory',
    name: `Danh Mục Xe VinFast Lướt Tuyển Chọn${monthSuffix} Tại Auto 28`,
    numberOfItems: catalogSlugs.length,
    itemListElement: catalogSlugs.map((slug, idx) => {
      const spec = MODEL_SCHEMA_SPECS[slug];
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Car',
          name: spec.name,
          url: `https://www.auto28.com.vn/${slug}`,
          brand: { '@type': 'Brand', name: 'VinFast' },
          model: spec.model,
          vehicleModelDate: spec.year,
          bodyType: spec.bodyType,
          numberOfDoors: spec.doors,
          vehicleSeatingCapacity: spec.seats,
          vehicleEngine: { '@type': 'EngineSpecification', engineType: spec.engine },
          fuelType: spec.fuel,
          itemCondition: 'https://schema.org/UsedCondition',
          image: firstImgBySlug[slug] || 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg'
        }
      };
    })
  };
}

function buildSsrCarsGridHtml(modelSlug) {
  try {
    const carsDataRaw = fs.readFileSync(path.join(__dirname, 'cars_data.js'), 'utf8');
    const jsonMatch = carsDataRaw.match(/window\.staticCarsData\s*=\s*(\[[\s\S]*\]);?/);
    if (!jsonMatch) return null;
    const rawVehicles = JSON.parse(jsonMatch[1].replace(/;\s*$/, ''));
    if (!Array.isArray(rawVehicles)) return null;
    const vehicles = rawVehicles.filter(car => car && car.status !== 'SOLD');
    if (!vehicles.length) return { html: '', matchCount: 0, vehicles: [] };

    const icoOdo = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    const icoColor = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`;
    const icoBatt = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/></svg>`;
    const icoFuel = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M17 22V10l4 4"/><line x1="1" y1="22" x2="23" y2="22"/></svg>`;
    const icoShieldCheck = `<svg class="badge-icon" xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;

    const formatUrl = (url, w = 400) => {
      if (!url || !url.includes('cloudinary.com')) return url || '';
      const clean = url.replace(/\/upload\/(?:[^\/]+\/)?(v\d+\/)/, '/upload/$1');
      return clean.replace('/upload/', `/upload/w_${w},c_limit,f_auto,q_auto/`);
    };

    const targetVehicles = (modelSlug && modelSlug !== 'all')
      ? vehicles.filter(car => detectModelSlug(car.name) === modelSlug)
      : vehicles;
    const matchCount = targetVehicles.length;

    const html = targetVehicles.map((car, idx) => {
      const nameLower = (car.name || '').toLowerCase();
      const modelType = detectModelSlug(car.name);
      const isElectric = nameLower.includes('vf') || nameLower.includes('e34') || nameLower.includes('điện') || nameLower.includes('limo') || nameLower.includes('mpv');
      const yearVal = car.year || '2024';
      const odoText = car.odo ? car.odo.toLocaleString('vi-VN') + ' km' : 'Siêu lướt';
      const colorText = car.color ? car.color.replace(/^Màu\s+/i, '') : 'Bạc';
      const battIcon = isElectric ? icoBatt : icoFuel;
      const battPillText = isElectric ? ((car.battery_type === 'Xe thuê pin' || car.battery_type === 'Thuê Pin') ? 'Xe thuê pin' : 'Xe mua pin') : 'Xăng';
      const descriptiveAlt = `Xe ${car.name} lướt đời ${yearVal} màu ${colorText} tại Auto 28 TP.HCM`;
      const priceInMillions = (car.sale_price && car.sale_price > 0) ? Math.round(car.sale_price / 1000000) : 0;
      const priceLabel = priceInMillions > 0 ? 'Báo giá lăn bánh' : 'Liên hệ báo giá';
      const priceText = priceInMillions >= 1000
        ? (priceInMillions / 1000).toFixed(2).replace('.00', '').replace(/0+$/, '') + ' Tỷ'
        : (priceInMillions > 0 ? `${priceInMillions} Triệu` : 'Liên hệ');
      const imgLoadAttrs = idx === 0
        ? 'loading="eager" fetchpriority="high" decoding="sync"'
        : 'loading="lazy" decoding="async"';

      return `            <article id="car-${car.id}" class="expressive-car-card reveal visible" data-model="${modelType}" data-price="${priceInMillions}" data-car-id="${car.id}" style="display: flex;">
                <div class="card-top">
                    <div class="card-img-container">
                        <img src="${formatUrl(car.image_url, 400)}" width="400" height="225" crossorigin="anonymous" alt="${descriptiveAlt}" class="card-img" ${imgLoadAttrs} style="${car.image_position ? `object-position: ${car.image_position};` : ''}">
                        <div class="card-badge card-badge--right">${icoShieldCheck}<span>Đã Check 176 Hạng Mục</span></div>
                    </div>
                    <div class="card-content-col">
                        <div class="card-body">
                            <div class="card-meta-line">
                                <span class="meta-tag-blue">${isElectric ? '⚡ XE ĐIỆN' : '⛽ XE XĂNG'}</span>
                                <span class="meta-tag-gray">Đời ${yearVal}</span>
                            </div>
                            <h3 class="card-title">${car.name}</h3>
                            <div class="spec-pills">
                                <span class="spec-pill">${icoOdo} ${odoText}</span>
                                <span class="spec-pill">${icoColor} ${colorText}</span>
                                <span class="spec-pill">${battIcon} ${battPillText}</span>
                            </div>
                        </div>
                        <div class="card-bottom">
                            <div class="price-box">
                                <span class="price-label">${priceLabel}</span>
                                <span class="price-value">${priceText}</span>
                            </div>
                            <button class="btn-card-action" aria-label="Xem chi tiết xe ${car.name}">Xem Chi Tiết Xe</button>
                        </div>
                    </div>
                </div>
            </article>`;
    }).join('\n');
    return { html, matchCount, vehicles };
  } catch (e) {
    return null;
  }
}

function generateShowroomHtml(modelSlug) {
  const rootDir = __dirname;
  const compDir = path.join(rootDir, 'src', 'components');
  const carsDataHash = getCarsDataHash();
  const dateInfo = getVietnamDateInfo();
  const routeMeta = (modelSlug && SEO_ROUTES_CONFIG[modelSlug]) ? SEO_ROUTES_CONFIG[modelSlug] : null;
  const canonicalUrl = routeMeta ? `https://www.auto28.com.vn/${modelSlug}` : 'https://www.auto28.com.vn/';
  const ogImage = formatOgImageUrl(routeMeta ? routeMeta.ogImage : 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg');
  const ogImageDimensionsMeta = `    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">`;

  // Compute SSR car grid & real-time inventory statistics first so Title, Meta, H1, Direct Answer, Brief & Schema match 100%
  let productGridHtml = fs.readFileSync(path.join(compDir, 'product_grid.html'), 'utf8');
  const ssrCarsResult = buildSsrCarsGridHtml(modelSlug);
  const ssrCarsHtml = ssrCarsResult ? ssrCarsResult.html : null;
  const matchCount = ssrCarsResult ? ssrCarsResult.matchCount : 0;
  const allVehicles = ssrCarsResult ? ssrCarsResult.vehicles : [];
  const inventoryStats = computeInventoryStats(allVehicles, modelSlug || 'all');
  const seoCopy = buildDynamicSeoCopy(modelSlug || 'all', routeMeta, inventoryStats, dateInfo);
  const pageTitle = seoCopy.pageTitle;
  const metaDesc = seoCopy.metaDesc;

  const inventoryItemListJson = JSON.stringify(buildInventoryItemList(modelSlug, canonicalUrl, allVehicles, dateInfo), null, 10).replace(/^\{/, '        {').replace(/\}$/, '        }');
  const collectionPageJson = JSON.stringify({
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageTitle,
    description: metaDesc,
    inLanguage: 'vi',
    dateModified: dateInfo.isoDate,
    isPartOf: { '@id': 'https://www.auto28.com.vn/#website' },
    about: { '@id': 'https://www.auto28.com.vn/#autodealer' },
    breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
    mainEntity: { '@id': `${canonicalUrl}#inventory` }
  }, null, 10).replace(/^\{/, '        {').replace(/\}$/, '        }');

  // Read component partials
  const navHtml = fs.readFileSync(path.join(compDir, 'nav.html'), 'utf8');
  let heroHtml = fs.readFileSync(path.join(compDir, 'hero_showroom.html'), 'utf8');
  heroHtml = heroHtml
    .replace(/<h1 id="hero-headline-title"[^>]*>[\s\S]*?<\/h1>/, `<h1 id="hero-headline-title" class="hero__headline" style="font-size: clamp(2.25rem, 5vw, 3.25rem); line-height: 1.15; text-align: center; letter-spacing: -0.04em;">\n                    ${seoCopy.heroHeadlineHtml}\n                </h1>`)
    .replace(/<p id="hero-direct-answer"[^>]*>[\s\S]*?<\/p>/, `<p id="hero-direct-answer" class="hero__sub" style="text-align: center; max-width: 48rem; margin-bottom: 1rem; font-size: 16px; line-height: 1.6;">\n                    ${seoCopy.heroDirectAnswer}\n                </p>`);
  if (routeMeta) {
    heroHtml = heroHtml
      .replace(`<option value="${modelSlug}">`, `<option value="${modelSlug}" selected>`)
      .replace('href="/dinh-gia-ban-xe"', `href="/dinh-gia-${modelSlug}"`)
      .replace('💰 BẠN CẦN BÁN XE CŨ? ĐỊNH GIÁ NHANH TRONG 2 PHÚT ➜', `💰 BẠN CẦN BÁN XE ${routeMeta.modelName.toUpperCase()} CŨ? ĐỊNH GIÁ NHANH TRONG 2 PHÚT ➜`);
  }
  const commitmentsHtml = fs.readFileSync(path.join(compDir, 'commitments.html'), 'utf8');
  const comparisonMatrixHtml = fs.existsSync(path.join(compDir, 'comparison_matrix.html')) ? fs.readFileSync(path.join(compDir, 'comparison_matrix.html'), 'utf8') : '';
  const socialProofHtml = fs.readFileSync(path.join(compDir, 'social_proof.html'), 'utf8');
  const emptyModelLabel = routeMeta ? routeMeta.modelName : 'VinFast';
  const emptyStateHtml = `        <div id="cars-empty-state" class="cars-empty-state" style="display: ${matchCount === 0 ? 'flex' : 'none'};">
            <span class="cars-empty-badge">Kho xe cập nhật hàng ngày</span>
            <h3 id="cars-empty-title" class="cars-empty-title">Xe ${emptyModelLabel} Lướt Hiện Đã Bàn Giao Hết Trong Hôm Nay</h3>
            <p id="cars-empty-desc" class="cars-empty-desc">Auto 28 đang tiếp nhận thêm xe ${emptyModelLabel} lướt chính chủ mỗi ngày (${routeMeta && !routeMeta.isElectric ? 'odo chuẩn, máy móc nguyên bản' : 'xe mua pin, odo chuẩn'}, bao test hãng 176 hạng mục). Liên hệ Hotline/Zalo để nhận thông báo sớm nhất ngay khi xe về showroom.</p>
            <div class="cars-empty-actions">
                <a href="tel:0888813838" class="cars-empty-btn-primary">Nhận Báo Giá &amp; Đặt Tìm Xe</a>
                <a href="/#product-grid-section" data-filter-link="all" class="cars-empty-btn-secondary">Xem Tất Cả Xe Sẵn Giao</a>
            </div>
            <p class="cars-empty-microcopy">Đặt tìm đúng phiên bản &amp; màu sắc trong 48h · Bao test hãng 176 hạng mục toàn quốc</p>
        </div>`;
  const monthlyBriefHtml = buildMonthlyBriefHtml(modelSlug || 'all', routeMeta, inventoryStats, dateInfo);
  const compareBannerCfg = COMPARE_BANNER_CONFIG[modelSlug] || COMPARE_BANNER_CONFIG['all'];
  const compareBannerHtml = `        <div id="showroom-compare-banner" class="showroom-compare-banner">
            <div class="showroom-compare-text">
                <strong id="showroom-compare-title">⚖️ ${compareBannerCfg.title}</strong>
                <span id="showroom-compare-desc">${compareBannerCfg.desc}</span>
            </div>
            <a id="showroom-compare-link" href="${compareBannerCfg.url}" class="compare-btn-primary">${compareBannerCfg.cta}</a>
        </div>`;
  if (ssrCarsResult !== null) {
    const ssrFilteredAttr = routeMeta ? 'true' : 'false';
    const gridInner = ssrCarsHtml ? `\n${ssrCarsHtml}\n        ` : '';
    productGridHtml = productGridHtml.replace(/<div class="fluid-product-grid reveal-stagger" id="cars-grid">[\s\S]*?<\/section>/, `${monthlyBriefHtml}\n        <div class="fluid-product-grid reveal-stagger" id="cars-grid" data-ssr-filtered="${ssrFilteredAttr}">${gridInner}</div>\n${emptyStateHtml}\n${compareBannerHtml}\n    </section>`);
  }
  productGridHtml = productGridHtml
    .replace('<h2 id="grid-section-title">Kho Xe VinFast Lướt Sẵn Giao Ngay</h2>', `<h2 id="grid-section-title">${seoCopy.h2Title}</h2>`)
    .replace('<p id="grid-section-desc">Hồ sơ pháp lý đầy đủ, bao test hãng 176 hạng mục, bàn giao và giao xe tận hầm chung cư.</p>', `<p id="grid-section-desc">${seoCopy.h2Desc}</p>`)
    .replace('<strong id="live-inventory-date" style="color: var(--color-text-primary);">Hôm nay</strong>', `<time id="live-inventory-date" datetime="${dateInfo.isoDate}" data-ssr-date="${dateInfo.vnDate}" style="color: var(--color-text-primary); font-weight: 800;">${dateInfo.vnDate}</time>`);
  if (routeMeta) {
    productGridHtml = productGridHtml
      .replace('class="filter-pill active" data-filter="all"', 'class="filter-pill" data-filter="all"')
      .replace(`class="filter-pill" data-filter="${modelSlug}"`, `class="filter-pill active" data-filter="${modelSlug}"`);
  }
  const processHtml = fs.existsSync(path.join(compDir, 'process.html')) ? fs.readFileSync(path.join(compDir, 'process.html'), 'utf8') : '';
  const faqAccordionHtml = fs.readFileSync(path.join(compDir, 'faq_accordion.html'), 'utf8');
  const locationMapHtml = fs.readFileSync(path.join(compDir, 'location_map.html'), 'utf8');
  const footerHtml = fs.readFileSync(path.join(compDir, 'footer.html'), 'utf8');
  const leadModalHtml = fs.readFileSync(path.join(compDir, 'lead_modal.html'), 'utf8');
  const exitModalHtml = fs.existsSync(path.join(compDir, 'exit_modal.html')) ? fs.readFileSync(path.join(compDir, 'exit_modal.html'), 'utf8') : '';

  return `<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageTitle}</title>
    <meta name="description"
        content="${metaDesc}">
    
    <!-- 🌐 CANONICAL & OPEN GRAPH META (SEO 2026) -->
    <link rel="canonical" href="${canonicalUrl}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${pageTitle}">
    <meta property="og:description" content="${metaDesc}">
    <meta property="og:image" content="${ogImage}">
    <meta property="og:image:alt" content="${pageTitle}">
${ogImageDimensionsMeta}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${pageTitle}">
    <meta name="twitter:description" content="${metaDesc}">
    <meta name="twitter:image" content="${ogImage}">
    <meta property="og:site_name" content="Auto 28">
    <meta name="application-name" content="Auto 28">
    <meta name="apple-mobile-web-app-title" content="Auto 28">
    <meta property="og:locale" content="vi_VN">

    <!-- 📍 LOCAL GEO TAGS (SEO 2026) -->
    <meta name="geo.region" content="VN-SG">
    <meta name="geo.placename" content="TP. Hồ Chí Minh">
    <meta name="geo.position" content="10.843539;106.776187">
    <meta name="ICBM" content="10.843539, 106.776187">
    
    <!-- ⚡ RESOURCE HINTS (CWV 2026) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://res.cloudinary.com" crossorigin>
    <link rel="dns-prefetch" href="https://res.cloudinary.com">
    <link rel="dns-prefetch" href="https://connect.facebook.net">
    <link rel="dns-prefetch" href="https://analytics.tiktok.com">
    <link rel="preload" as="script" href="./cars_data.js?v=${carsDataHash}">
    <link rel="preload" as="script" href="./modules/car-modal.js?v=${CAR_MODAL_VERSION}">
    <link rel="modulepreload" href="./main.js?v=2.8.0">
    <link rel="preload" as="style" href="./style.css?v=2.9.1">
    
    <!-- ⚡ ASYNC GOOGLE FONTS (ZERO EXTERNAL RENDER-BLOCKING) -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap" media="print" onload="this.media='all'">
    <noscript>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap">
    </noscript>
    <!-- 🎨 CRITICAL CSS DESIGN SYSTEM (NEURAL EXPRESSIVE 2.0) -->
    <link rel="stylesheet" href="./style.css?v=2.9.1">
    <style>
        .monthly-inventory-brief { max-width: 76rem; margin: 0 auto 1.5rem; padding: 1.25rem 1.5rem; background: rgba(255, 255, 255, 0.88); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid #E1E9F6; border-radius: 24px; box-shadow: 0 10px 28px rgba(37, 99, 235, 0.06); }
        .monthly-brief-header { display: flex; flex-direction: column; align-items: flex-start; gap: 0.5rem; margin-bottom: 1rem; }
        .monthly-brief-badge { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.85rem; border-radius: 9999px; background: rgba(37, 99, 235, 0.08); border: 1px solid rgba(37, 99, 235, 0.2); color: #1D4ED8; font-family: var(--font-display); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; }
        .monthly-brief-title { margin: 0; font-family: var(--font-display); font-size: 1.125rem; font-weight: 900; letter-spacing: -0.025em; color: #020B14; line-height: 1.3; }
        .monthly-brief-caption { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
        .monthly-brief-table { width: 100%; border-collapse: collapse; display: block; }
        .monthly-brief-table tbody { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; width: 100%; }
        .monthly-brief-table tr { display: flex; flex-direction: column; gap: 0.25rem; padding: 0.75rem 1rem; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 16px; min-width: 0; }
        .monthly-brief-table th { text-align: left; font-family: var(--font-display); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #475569; padding: 0; }
        .monthly-brief-table td { font-family: var(--font-body); font-size: 0.9rem; font-weight: 700; color: #020B14; font-variant-numeric: tabular-nums; line-height: 1.45; padding: 0; overflow-wrap: anywhere; }
        @media (max-width: 639px) { .monthly-inventory-brief { padding: 1rem; border-radius: 20px; } .monthly-brief-table tbody { grid-template-columns: minmax(0, 1fr); } }
    </style>
    <noscript>
        <style>
            .reveal { opacity: 1 !important; transform: none !important; }
        </style>
    </noscript>
    
    <!-- Google Consent Mode v2 (VN Market Default Granted) -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', {
        'ad_storage': 'granted',
        'analytics_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted'
      });
    </script>
    <!-- Google Tag Manager (Google Tag Gateway First-Party Mode + Auto Fallback) -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
    var fallbackSrc='https://www.googletagmanager.com/gtm.js?id='+i+dl;
    var useGateway=w.location&&w.location.protocol==='https:'&&!/^(localhost|127\\.0\\.0\\.1)$/i.test(w.location.hostname);
    var fellBack=false;
    j.onerror=function(){if(fellBack)return;fellBack=true;var fb=d.createElement(s);fb.async=true;fb.src=fallbackSrc;f.parentNode.insertBefore(fb,f);};
    j.src=useGateway?'/metrics/gtm.js?id='+i+dl:fallbackSrc;
    f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-PPKRWBPC');</script>
    <!-- End Google Tag Manager -->
    
    <!-- 🌐 FAVICON, BRAND ICON & WEB MANIFEST -->
    <link rel="icon" type="image/jpeg" href="./assets/logos/logo.jpg">
    <link rel="apple-touch-icon" href="./assets/logos/logo.jpg">
    <link rel="manifest" href="./manifest.json">
    
    <!-- 📊 STRUCTURED DATA (SEO & AEO 2026) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["AutoDealer", "LocalBusiness"],
          "@id": "https://www.auto28.com.vn/#autodealer",
          "name": "Auto 28 - Hệ Thống Xe VinFast Lướt Uy Tín TP.HCM & Lân Cận",
          "alternateName": "Ô Tô Lướt Sài Gòn Auto 28",
          "description": "Auto 28 là hệ thống chuyên mua bán, ký gửi và định giá xe VinFast lướt uy tín hàng đầu tại TP.HCM và các tỉnh lân cận (Bình Dương, Đồng Nai, Long An...). Định giá nhanh trực tuyến, check hãng 176 hạng mục, bảo hành pin và giao xe tận nhà.",
          "telephone": "+84888813838",
          "url": "https://www.auto28.com.vn/",
          "logo": "https://www.auto28.com.vn/assets/logos/logo.jpg",
          "image": "https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg",
          "priceRange": "$$",
          "currenciesAccepted": "VND",
          "paymentAccepted": "Tiền mặt, Chuyển khoản, Hỗ trợ trả góp ngân hàng",
          "slogan": "Minh Bạch Từng Chi Tiết - Đồng Hành Cùng Xe Điện",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "8F Đường Trịnh Hoài Đức",
            "addressLocality": "Phường Hiệp Phú",
            "addressRegion": "TP. Thủ Đức, TP. Hồ Chí Minh",
            "postalCode": "700000",
            "addressCountry": "VN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "10.843539",
            "longitude": "106.776187"
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "08:00",
              "closes": "19:30"
            }
          ],
          "sameAs": [
            "https://auto28.bonbanh.com/",
            "https://www.facebook.com/otoluotsaigon9/",
            "https://www.tiktok.com/@auto.2828"
          ],
          "areaServed": [
            { "@type": "AdministrativeArea", "name": "Thành phố Hồ Chí Minh" },
            { "@type": "AdministrativeArea", "name": "Bình Dương" },
            { "@type": "AdministrativeArea", "name": "Đồng Nai" },
            { "@type": "AdministrativeArea", "name": "Long An" },
            { "@type": "AdministrativeArea", "name": "Tây Ninh" },
            { "@type": "AdministrativeArea", "name": "Bà Rịa - Vũng Tàu" },
            { "@type": "Country", "name": "Việt Nam" }
          ],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "168",
            "bestRating": "5",
            "worstRating": "1"
          },
          "hasMerchantReturnPolicy": {
            "@type": "MerchantReturnPolicy",
            "applicableCountry": "VN",
            "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
            "merchantReturnDays": 7
          },
          "knowsAbout": [
            "Xe VinFast lướt",
            "VinFast Lux A2.0 lướt",
            "VinFast Lux SA2.0 lướt",
            "VinFast Fadil lướt",
            "VinFast VF 3",
            "VinFast VF 5 Plus",
            "VinFast VF 6",
            "VinFast VF 7",
            "VinFast VF 8",
            "VinFast VF 9",
            "VinFast VF e34",
            "VinFast LIMO Green",
            "VinFast MPV 7",
            "So sánh phiên bản xe VinFast",
            "Xe mua pin",
            "Định giá xe điện VinFast",
            "Kiểm định xe cũ 176 hạng mục",
            "Chuyển nhượng hợp đồng pin VinFast",
            "TP. Hồ Chí Minh"
          ],
          "review": [
            {
              "@type": "Review",
              "author": { "@type": "Person", "name": "Anh Hoàng Minh" },
              "datePublished": "2026-01-15",
              "reviewBody": "Tôi bán chiếc Lux A 2021, tưởng thủ tục sẽ rất rườm rà vì xe đang trả góp. Ai ngờ anh em Auto 28 làm xong tất toán ngân hàng chỉ trong một buổi chiều. Giá tốt hơn showroom kế bên 15 triệu!",
              "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
            },
            {
              "@type": "Review",
              "author": { "@type": "Person", "name": "Chị Lan Anh" },
              "datePublished": "2026-01-28",
              "reviewBody": "Tìm xe cũ rất sợ pin chai, nhưng mua VF 8 ở Auto 28 được cam kết dung lượng pin trên 94%, đầy đủ giấy tờ check hãng 176 hạng mục. Xe đi cực kỳ êm ái, như xe mới.",
              "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
            },
            {
              "@type": "Review",
              "author": { "@type": "Person", "name": "Anh Tuấn" },
              "datePublished": "2026-02-05",
              "reviewBody": "Bán xe cũ cho showroom ngoài hay bị ép giá, qua bên Auto 28 có công cụ định giá trực tuyến rất nhanh và chuẩn. Xem xe tại nhà, ký công chứng xong tiền về tài khoản ngay lập tức.",
              "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
            },
            {
              "@type": "Review",
              "author": { "@type": "Person", "name": "Chú Hùng" },
              "datePublished": "2026-02-14",
              "reviewBody": "Dịch vụ thu mua và giao xe tận nhà vô cùng tiện lợi. Nhân viên xuống tận Biên Hòa kiểm tra xe kỹ lưỡng, bàn giao tiền bạc nhanh chóng, hỗ trợ thủ tục từ A-Z rất tin cậy.",
              "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
            }
          ]
        },
        {
          "@type": "WebSite",
          "@id": "https://www.auto28.com.vn/#website",
          "url": "https://www.auto28.com.vn/",
          "name": "Auto 28",
          "alternateName": [
            "Auto28",
            "Auto28.com.vn",
            "Auto 28 - Mua Bán Xe VinFast Lướt",
            "https://www.auto28.com.vn"
          ],
          "description": "Nền tảng mua bán, định giá và kiểm định xe VinFast lướt chất lượng cao.",
          "publisher": { "@id": "https://www.auto28.com.vn/#autodealer" }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "${canonicalUrl}#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Auto 28",
              "item": "https://www.auto28.com.vn/"
            }${routeMeta ? `,
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Xe ${routeMeta.modelName} Lướt",
              "item": "${canonicalUrl}"
            }` : ''}
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "${canonicalUrl}#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Mua xe VinFast lướt ở đâu uy tín tại TP. Hồ Chí Minh?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Showroom Auto 28 (tại số 8F Đường Trịnh Hoài Đức, Phường Hiệp Phú, TP. Thủ Đức, TP. Hồ Chí Minh) là địa chỉ chuyên kinh doanh xe VinFast lướt uy tín hàng đầu. Toàn bộ xe (VF 3, VF 5, VF 6, VF 7, VF 8, VF 9, Lux A, Lux SA, Fadil) đều có odo chuẩn, sơn zin, cam kết bao test hãng 176 hạng mục tại xưởng dịch vụ chính hãng VinFast, hỗ trợ sang tên trọn gói trong ngày và bảo hành pin chu đáo."
              }
            },
            {
              "@type": "Question",
              "name": "Thủ tục chuyển nhượng hợp đồng pin xe điện có phức tạp không?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Hoàn toàn không phức tạp. Auto 28 phối hợp chặt chẽ trực tiếp với VinFast hỗ trợ trọn gói thủ tục sang tên hợp đồng thuê pin chính chủ trong 24 giờ. Khách hàng chỉ cần ký giấy ủy quyền mua bán xe và nhận bàn giao xe."
              }
            },
            {
              "@type": "Question",
              "name": "Xe đang vay ngân hàng / trả góp có giao dịch được không?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Hoàn toàn được! Auto 28 hỗ trợ nguồn vốn tất toán toàn bộ số tiền vay ngân hàng ngay trong ngày, giải phóng giấy tờ xe bản gốc để tiến hành mua bán đúng luật pháp Việt Nam."
              }
            },
            {
              "@type": "Question",
              "name": "Quy trình kiểm định 176 hạng mục gồm những gì?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Kiểm định toàn diện 4 trụ cột: (1) Thân vỏ & Khung gầm 52 mục không đâm đụng, (2) Pin & Hệ thống điện 44 mục đo SOH thực tế từ BMS, (3) Động cơ điện & Truyền động 42 mục, (4) Quét phần mềm OBD-II & ADAS 38 mục."
              }
            },
            {
              "@type": "Question",
              "name": "Mức giá thu mua xe của Auto 28 được tính toán như thế nào?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Auto 28 liên tục cập nhật dữ liệu giao dịch thực tế trên thị trường để đưa ra mức giá thu mua sát nhất với giá trị xe, tuyệt đối không ép giá và đảm bảo quyền lợi tối đa cho khách hàng."
              }
            },
            {
              "@type": "Question",
              "name": "Xe VinFast lướt mua tại Auto 28 có được bảo hành chính hãng không?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Có. Toàn bộ xe VinFast lướt sử dụng cá nhân bán ra đều tiếp nối chế độ bảo hành chính hãng trên Sổ bảo hành điện tử: bảo hành xe 7 - 10 năm (160.000 - 200.000 km) và bảo hành pin cao áp 8 - 10 năm tùy dòng xe (xe từng chạy dịch vụ thương mại áp dụng mốc 3 năm hoặc 100.000 km theo quy định hãng) tại tất cả xưởng dịch vụ VinFast trên toàn quốc."
              }
            },
            {
              "@type": "Question",
              "name": "Auto 28 có giao xe tận nhà tại Bình Dương, Đồng Nai, Long An không?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Có. Auto 28 cung cấp dịch vụ giao xe bằng xe cứu hộ chuyên dụng tận nơi tại TP.HCM, Bình Dương, Đồng Nai, Long An, Vũng Tàu, Tây Ninh và các tỉnh phía Nam trong vòng 24 giờ."
              }
            }
          ]
        },
${collectionPageJson},
${inventoryItemListJson}
      ]
    }
    </script>
    <!-- ⚡ NON-BLOCKING THIRD-PARTY TRACKING (CWV 2026 TBT OPTIMIZED + CAPI PAGEVIEW DEDUP) -->
    <script>
        window.__auto28_pv_id = window.__auto28_pv_id || ('pv_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11));
        function loadThirdPartyPixels() {
            if (window._thirdPartyPixelsLoaded) return;
            window._thirdPartyPixelsLoaded = true;

            // Facebook Pixel Code
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '537471081061777');
            fbq('track', 'PageView', {}, { eventID: window.__auto28_pv_id });

            // TikTok Pixel Code (Official SDK Standard)
            !function (w, d, t) {
                w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
                ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
                ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } };
                for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
                ttq.instance = function (t) {
                    for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
                    return e;
                };
                ttq.load = function (e, n) {
                    var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner;
                    ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {};
                    var c = d.createElement("script"); c.type = "text/javascript", c.async = !0, c.src = r + "?sdkid=" + e + "&lib=" + t;
                    var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(c, a);
                };
                ttq.load('D802OM3C77UEKU3Q3HPG');
                ttq.page({ event_id: window.__auto28_pv_id });
            }(window, document, 'ttq');

            if (typeof window.__auto28_onPixelsLoaded === 'function') {
                window.__auto28_onPixelsLoaded();
            }
        }

        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(loadThirdPartyPixels, { timeout: 600 });
        } else {
            window.addEventListener('DOMContentLoaded', loadThirdPartyPixels, { passive: true });
        }
        window.addEventListener('pointerdown', loadThirdPartyPixels, { once: true, passive: true });
        window.addEventListener('scroll', loadThirdPartyPixels, { once: true, passive: true });
    </script>
    <!-- Google tag được quản lý tập trung bởi GTM-PPKRWBPC -->
    <!-- GA4 (G-PM7K9CB73D) và Google Ads (AW-18153153954) cấu hình trong GTM Dashboard -->
</head>

<body>
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe title="Google Tag Manager" src="https://www.googletagmanager.com/ns.html?id=GTM-PPKRWBPC"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
    <!-- Facebook Pixel Code (noscript) -->
    <noscript><img height="1" width="1" style="display:none" alt=""
            src="https://www.facebook.com/tr?id=537471081061777&ev=PageView&noscript=1" /></noscript>

    <!-- 🔮 CANVAS NỀN NGỌC THẠCH SINH HỌC DI CHUYỂN NGẦM (AMBINET CANVAS) -->
    <div class="ambient-canvas-base">
        <div class="ambient-light light-1"></div>
        <div class="ambient-light light-2"></div>
        <div class="ambient-light light-3"></div>
    </div>

    ${navHtml}

    <main>
    ${heroHtml}

    ${commitmentsHtml}

    ${productGridHtml}

    ${comparisonMatrixHtml}

    ${socialProofHtml}

    ${processHtml}

    ${faqAccordionHtml}

    ${locationMapHtml}
    </main>

    ${footerHtml}

    ${leadModalHtml}

    ${exitModalHtml}

    <!-- ⚡ SCRIPTS LOAD ORDER -->
    <script src="./cars_data.js?v=${carsDataHash}" defer></script>
    <script src="./modules/tracking-pipeline.js?v=2.8.0" defer></script>
    <script src="./modules/hero-slideshow.js?v=2.8.0" defer></script>
    <script src="./modules/ai-valuation.js?v=2.8.4" defer></script>
    <script src="./modules/car-filter.js?v=${CAR_FILTER_VERSION}" defer></script>
    <script src="./modules/ui-effects.js?v=2.8.0" defer></script>
    <script src="./modules/car-modal.js?v=${CAR_MODAL_VERSION}" defer></script>
    <script type="module" src="./main.js?v=2.8.0"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const dateBadge = document.getElementById('promo-date-badge');
            if (dateBadge) {
                const now = new Date();
                const dateStr = now.getDate() + '/' + (now.getMonth() + 1) + '/' + now.getFullYear();
                dateBadge.textContent = 'Hôm nay (' + dateStr + '): Còn 3 suất ưu đãi trả góp 70% + Tặng 1 năm bảo dưỡng';
            }
            const exitModal = document.getElementById('showroom-exit-modal');
            const closeBtn = document.getElementById('close-showroom-exit-modal');
            const exitForm = document.getElementById('showroom-exit-form');
            let hasShownExit = false;
            const showExitModal = () => {
                if (hasShownExit || localStorage.getItem('auto28_showroom_exit_dismissed')) return;
                hasShownExit = true;
                if (exitModal) exitModal.style.display = 'flex';
                if (window.Auto28Tracking && typeof window.Auto28Tracking.trackEvent === 'function') {
                    window.Auto28Tracking.trackEvent('cro_showroom_exit_trigger', {});
                } else {
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({'event': 'cro_showroom_exit_trigger'});
                }
            };
            document.addEventListener('mouseleave', (e) => {
                if (e.clientY <= 0) showExitModal();
            });
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    if (exitModal) exitModal.style.display = 'none';
                    try { localStorage.setItem('auto28_showroom_exit_dismissed', '1'); } catch (e) {}
                });
            }
            if (exitForm) {
                exitForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const hpField = exitForm.querySelector('input[name="confirm_website_user_trap"]');
                    if (hpField && hpField.value !== '') {
                        if (exitModal) exitModal.style.display = 'none';
                        return;
                    }
                    const focusTime = parseInt(exitForm.getAttribute('data-focus-time') || '0', 10);
                    if (focusTime > 0 && ((Date.now() - focusTime) / 1000) < 1.5) {
                        alert('Thao tác quá nhanh! Vui lòng kiểm tra lại số điện thoại.');
                        return;
                    }
                    const submitBtn = exitForm.querySelector('button[type="submit"]');
                    const rawPhone = document.getElementById('showroom-exit-phone')?.value || '';
                    const phoneCheck = typeof window.validateVNPhoneNumber === 'function'
                        ? window.validateVNPhoneNumber(rawPhone)
                        : { valid: rawPhone.replace(/\\D/g, '').length >= 10, cleanPhone: rawPhone.replace(/\\D/g, '') };
                    if (!phoneCheck.valid) {
                        alert(phoneCheck.reason || 'Vui lòng nhập chính xác số điện thoại (10 chữ số)!');
                        return;
                    }
                    const cleanPhone = phoneCheck.cleanPhone;
                    const originalText = submitBtn ? submitBtn.textContent : '';
                    if (submitBtn) {
                        submitBtn.disabled = true;
                        submitBtn.textContent = '⏳ ĐANG GỬI...';
                    }
                    const tgToken = window.activeTelegramToken || '8354150269:AAF2da1-GZAXNgDVplWot053UDETG7CX5ss';
                    const tgChatId = window.activeTelegramChatId || '2117317097';
                    const tgMsg = '<b>📋 YÊU CẦU BẢNG GIÁ LĂN BÁNH (EXIT POPUP)</b>\\n📞 SĐT: <a href="tel:' + cleanPhone + '">' + cleanPhone + '</a>\\n⏰ Lúc: ' + new Date().toLocaleString('vi-VN');
                    const tgParams = new URLSearchParams({ chat_id: tgChatId, text: tgMsg, parse_mode: 'HTML', disable_web_page_preview: true });
                    let submittedOk = false;
                    try {
                        const tgRes = await fetch('https://api.telegram.org/bot' + tgToken + '/sendMessage?' + tgParams.toString());
                        submittedOk = Boolean(tgRes && tgRes.ok);
                    } catch (err) {
                        submittedOk = false;
                    }
                    if (!submittedOk) {
                        alert('Kết nối đang bận, vui lòng thử lại hoặc gọi trực tiếp Hotline 0888.81.38.38!');
                        if (submitBtn) {
                            submitBtn.disabled = false;
                            submitBtn.textContent = originalText;
                        }
                        return;
                    }
                    if (window.Auto28Tracking && typeof window.Auto28Tracking.dispatchLeadTracking === 'function') {
                        window.Auto28Tracking.dispatchLeadTracking({
                            phone: cleanPhone,
                            carName: 'Bảng Giá Lăn Bánh Showroom',
                            formId: 'showroom-exit-form',
                            formType: 'showroom_exit_lead',
                            leadType: 'Exit_Intent_Quote',
                            value: 0
                        });
                    } else {
                        window.dataLayer = window.dataLayer || [];
                        const eventId = 'exit_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
                        window.dataLayer.push({ 'event': 'generate_lead', 'event_id': eventId, 'form_id': 'showroom-exit-form', 'form_type': 'showroom_exit_lead', 'timestamp': new Date().toISOString() });
                        window.dataLayer.push({ 'event': 'form_lead_success', 'event_id': eventId, 'cro_event': 'showroom_exit_lead' });
                    }
                    alert('🎉 Cảm ơn bạn! Auto 28 đã ghi nhận SĐT ' + rawPhone + ' và sẽ gửi bảng giá lăn bánh mới nhất qua Zalo trong ít phút!');
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalText;
                    }
                    if (exitModal) exitModal.style.display = 'none';
                    try { localStorage.setItem('auto28_showroom_exit_dismissed', '1'); } catch (e) {}
                });
            }
        });
    </script>

    <!-- ⚡ Speculation Rules API (CWV 2026 Instant Prefetch) -->
    <script type="speculationrules">
    {
      "prefetch": [
        {
          "where": {
            "and": [
              { "href_matches": "/*" },
              { "not": { "href_matches": "/api/*" } },
              { "not": { "href_matches": "/metrics/*" } },
              { "not": { "href_matches": "/auto28-studio*" } }
            ]
          },
          "eagerness": "moderate"
        }
      ]
    }
    </script>
</body>
</html>`;
}

function syncSitemapShowroomLastmod(rootDir, isoDate) {
  const sitemapPath = path.join(rootDir, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return;
  let xml = fs.readFileSync(sitemapPath, 'utf8');
  const targetUrls = new Set([
    'https://www.auto28.com.vn/',
    ...Object.keys(SEO_ROUTES_CONFIG).map((slug) => `https://www.auto28.com.vn/${slug}`)
  ]);
  xml = xml.replace(/<url>([\s\S]*?)<\/url>/g, (block) => {
    const locMatch = block.match(/<loc>(https:\/\/www\.auto28\.com\.vn[^<]*)<\/loc>/);
    if (locMatch && targetUrls.has(locMatch[1].trim())) {
      return block.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${isoDate}</lastmod>`);
    }
    return block;
  });
  fs.writeFileSync(sitemapPath, xml, 'utf8');
}

function syncLlmsInventorySnapshot(rootDir, allVehicles, dateInfo) {
  const llmsPath = path.join(rootDir, 'llms.txt');
  if (!fs.existsSync(llmsPath)) return;
  const content = fs.readFileSync(llmsPath, 'utf8');
  const allStats = computeInventoryStats(allVehicles, 'all');
  const lines = [
    `## Tồn Kho Thực Tế Tháng ${dateInfo.monthYear} (Cập Nhật ${dateInfo.vnDate})`,
    `- **Tổng xe sẵn giao ngay**: ${allStats.count} xe VinFast cũ lướt thuộc ${allStats.activeModelCount} dòng xe (bao test hãng 176 hạng mục).`
  ];
  Object.entries(SEO_ROUTES_CONFIG).forEach(([slug, cfg]) => {
    const st = computeInventoryStats(allVehicles, slug);
    if (st.count > 0) {
      const bits = [st.trimSummary, st.yearSpan, st.odoShortText, cfg.isElectric ? st.batterySummary : ''].filter(Boolean);
      lines.push(`- **${cfg.modelName}**: Sẵn ${st.count} xe (${bits.join(', ')}) — https://www.auto28.com.vn/${slug}`);
    } else {
      lines.push(`- **${cfg.modelName}**: Tạm hết tại kho tháng ${dateInfo.monthYear} (nhận đặt tìm trong 48h) — https://www.auto28.com.vn/${slug}`);
    }
  });
  const snapshotBlock = lines.join('\n') + '\n\n';
  const existingPattern = /## Tồn Kho Thực Tế Tháng [^\n]+\n(?:- [^\n]+\n)+\n?/;
  let updated;
  if (existingPattern.test(content)) {
    updated = content.replace(existingPattern, snapshotBlock);
  } else {
    const anchor = '## Danh Mục Xe VinFast Lướt';
    updated = content.includes(anchor)
      ? content.replace(anchor, `${snapshotBlock}${anchor}`)
      : content;
  }
  fs.writeFileSync(llmsPath, updated, 'utf8');
}

function buildLandingPage() {
  console.log("=========================================");
  console.log("Building Auto 28 Landing Pages (index.html + 12 model SEO pages)...");
  console.log("=========================================");
  const rootDir = __dirname;
  const dateInfo = getVietnamDateInfo();
  const ssrAll = buildSsrCarsGridHtml('all');
  const allVehicles = ssrAll ? ssrAll.vehicles : [];
  const indexHtmlContent = generateShowroomHtml();
  fs.writeFileSync(path.join(rootDir, 'index.html'), indexHtmlContent, 'utf8');
  const modelSlugs = Object.keys(SEO_ROUTES_CONFIG);
  modelSlugs.forEach((slug) => {
    const modelHtml = generateShowroomHtml(slug);
    fs.writeFileSync(path.join(rootDir, `${slug}.html`), modelHtml, 'utf8');
  });
  syncSitemapShowroomLastmod(rootDir, dateInfo.isoDate);
  syncLlmsInventorySnapshot(rootDir, allVehicles, dateInfo);
  console.log(`✅ Generated index.html + ${modelSlugs.length} static model SEO pages (${modelSlugs.join(', ')}) — Tháng ${dateInfo.monthYear} (${dateInfo.vnDate})`);
  return indexHtmlContent;
}

if (require.main === module) {
  buildLandingPage();
}

module.exports = { generateShowroomHtml, buildLandingPage };
