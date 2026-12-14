const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function getCarsDataHash() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'cars_data.js'), 'utf8');
    return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 8);
  } catch (e) {
    return '2.8.1';
  }
}

const SEO_ROUTES_CONFIG = {
  'lux-a': {
    modelName: 'VinFast Lux A2.0',
    pageTitle: 'Xe VinFast Lux A2.0 Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe VinFast Lux A2.0 lướt chính chủ tại Auto 28 TP.HCM. Đủ bản Base, Plus, Premium đời 2019–2022, odo chuẩn, sơn zin, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe VinFast Lux A2.0 Lướt Sẵn Giao Ngay',
    h2Desc: 'Đủ phiên bản Base, Plus, Premium đời 2019–2022 • Odo chuẩn từ 6.000 km, sơn zin • Động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, kiểm tra khung gầm 176 hạng mục.',
    heroHeadlineHtml: 'Sở Hữu Xe VinFast Lux A2.0 Lướt Tuyển Chọn – <br><span class="text-gradient">Odo Chuẩn, Bao Test Hãng 176 Hạng Mục.</span>',
    heroDirectAnswer: 'Auto 28 chuyên cung cấp xe VinFast Lux A2.0 lướt (đủ 3 bản Base, Plus, Premium đời 2019–2022) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 45% – 55% so với giá lăn bánh ban đầu. Odo chuẩn, động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, hỗ trợ trả góp 70%, giao xe tận nhà 24h.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781708030/inventory/jqdikmalpmawqnz4l9sy.jpg'
  },
  'lux-sa': {
    modelName: 'VinFast Lux SA2.0',
    pageTitle: 'Xe VinFast Lux SA2.0 Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe VinFast Lux SA2.0 lướt 7 chỗ tại Auto 28 TP.HCM. Đủ bản Base, Plus, Full đời 2019–2022, máy 2.0L Turbo nguyên bản, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe VinFast Lux SA2.0 Lướt Sẵn Giao Ngay',
    h2Desc: 'SUV 7 chỗ gầm cao máy 2.0L Turbo BMW N20 • Đủ bản Base, Plus, Full đời 2019–2022 • Odo chuẩn, kiểm tra khung gầm và bao test hãng 176 hạng mục.',
    heroHeadlineHtml: 'Sở Hữu SUV 7 Chỗ VinFast Lux SA2.0 Lướt – <br><span class="text-gradient">Khung Gầm Chuẩn Đức, Bao Test Hãng Toàn Quốc.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe VinFast Lux SA2.0 lướt 7 chỗ (bản Base, Plus, Full đời 2019–2022) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 50% – 60% so với giá lăn bánh ban đầu. Cam kết odo chuẩn, sơn zin, kiểm tra khung gầm 176 hạng mục chính hãng, sang tên trọn gói trong ngày.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781707843/inventory/dozwpz3ecfolh3efouce.jpg'
  },
  'fadil': {
    modelName: 'VinFast Fadil',
    pageTitle: 'Xe VinFast Fadil Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe VinFast Fadil lướt đời 2020–2022 tại Auto 28 TP.HCM. Odo chuẩn, sơn zin, máy 1.4L bền bỉ, bao test hãng 176 hạng mục, sang tên trong ngày.',
    h2Title: 'Kho Xe VinFast Fadil Lướt Sẵn Giao Ngay',
    h2Desc: 'Hatchback đô thị máy 1.4L bền bỉ • Đời 2020–2022 odo chuẩn, sơn zin, bao test hãng 176 hạng mục, sang tên trọn gói trong ngày.',
    heroHeadlineHtml: 'Sở Hữu Xe VinFast Fadil Lướt Nguyên Bản – <br><span class="text-gradient">Máy 1.4L Bền Bỉ, Sang Tên Ngay Trong Ngày.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe VinFast Fadil lướt (Base, Nâng Cao, Cao Cấp đời 2020–2022) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 35% – 45% so với giá lăn bánh ban đầu. Cam kết odo chuẩn, không đâm đụng ngập nước, bao test hãng 176 hạng mục và hỗ trợ trả góp 70%.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709008/inventory/nqkaqbyzvfqqitb3hvdo.jpg'
  },
  'vf3': {
    modelName: 'VinFast VF 3',
    pageTitle: 'Xe VinFast VF 3 Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Chuyên xe điện VinFast VF 3 lướt xe mua pin chính hãng tại Auto 28 TP.HCM. Odo siêu lướt từ 1.200 km, sẵn xe giao ngay, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe Điện VinFast VF 3 Lướt Sẵn Giao Ngay',
    h2Desc: 'Mini e-SUV đô thị siêu lướt • Xe mua pin chính hãng, odo chuẩn từ 1.200 km, sẵn xe giao ngay trong ngày tại TP.HCM.',
    heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF 3 Siêu Lướt – <br><span class="text-gradient">Xe Mua Pin Chính Hãng, Sẵn Xe Giao Ngay.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 3 lướt (xe mua pin, nhiều xe đã lên sẵn phụ kiện) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết odo chuẩn, đo SOH pin thực tế, bao test hãng 176 hạng mục, giao xe tận nhà 24h.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781544317/inventory/kdqmkc6i8urcci3foaew.jpg'
  },
  'vf5': {
    modelName: 'VinFast VF 5 Plus',
    pageTitle: 'Xe VinFast VF 5 Plus Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast VF 5 Plus lướt tại Auto 28 TP.HCM. Có sẵn xe mua pin & xe thuê pin, đo dung lượng pin SOH > 92%, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe Điện VinFast VF 5 Plus Lướt Sẵn Giao Ngay',
    h2Desc: 'A-SUV điện kinh tế tối ưu • Xe mua pin & xe thuê pin, đo SOH pin thực tế > 92%, bao test hãng 176 hạng mục.',
    heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF 5 Plus Lướt – <br><span class="text-gradient">Xe Mua Pin, SOH > 92%, Kinh Tế Tối Ưu.</span>',
    heroDirectAnswer: 'Auto 28 chuyên cung cấp xe điện VinFast VF 5 Plus lướt (xe mua pin & xe thuê pin) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết SOH pin > 92%, bao test hãng 176 hạng mục, hỗ trợ vay 80% và giao xe 24h.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709568/inventory/zd6iu9qtpf0jair1jhyx.jpg'
  },
  'vf6': {
    modelName: 'VinFast VF 6',
    pageTitle: 'Xe VinFast VF 6 Lướt Giá Tốt TP.HCM (Eco/Plus) | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast VF 6 lướt (Eco & Plus) tại Auto 28 TP.HCM. Odo chuẩn, bảo hành chính hãng, bao test 176 hạng mục, hỗ trợ trả góp 80%.',
    h2Title: 'Kho Xe Điện VinFast VF 6 Lướt Sẵn Giao Ngay',
    h2Desc: 'B-SUV gia đình hiện đại (Eco / Plus) • Odo chuẩn, bảo hành chính hãng dài hạn, hỗ trợ trả góp 80% giá trị xe.',
    heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF 6 Lướt (Eco/Plus) – <br><span class="text-gradient">Odo Chuẩn, Bảo Hành Chính Hãng Dài Hạn.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 6 lướt (Eco & Plus) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Xe mua pin chính hãng, odo chuẩn, bao test hãng 176 hạng mục, hỗ trợ sang tên trọn gói trong ngày.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709177/inventory/ci5f0omtx7mjovhtvya8.jpg'
  },
  'vf7': {
    modelName: 'VinFast VF 7',
    pageTitle: 'Xe VinFast VF 7 Lướt Giá Tốt TP.HCM (Eco/Plus) | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast VF 7 lướt (Eco, Plus, Hỏa Long) tại Auto 28 TP.HCM. Odo siêu lướt từ 181 km, cam kết nguyên bản 100%, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe Điện VinFast VF 7 Lướt Sẵn Giao Ngay',
    h2Desc: 'C-SUV thể thao mạnh mẽ (Eco / Plus / Hỏa Long) • Odo siêu lướt từ 181 km, cam kết nguyên bản 100%, bao test hãng.',
    heroHeadlineHtml: 'Sở Hữu C-SUV VinFast VF 7 Siêu Lướt – <br><span class="text-gradient">Odo Từ 181 Km, Nguyên Bản 100% Như Mới.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 7 lướt (Eco, Plus AWD và bản giới hạn Hỏa Long) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết odo chuẩn, đo SOH pin thực tế, bao test hãng 176 hạng mục, hỗ trợ vay 80%.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709448/inventory/ewa3yyqts4rhldte2buv.jpg'
  },
  'vf8': {
    modelName: 'VinFast VF 8',
    pageTitle: 'Xe VinFast VF 8 Lướt Giá Tốt TP.HCM (Eco/Plus) | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast VF 8 lướt (Eco & Plus AWD) tại Auto 28 TP.HCM. Đo dung lượng pin SOH thực tế, bao test hãng 176 hạng mục, giao xe tận nhà 24h.',
    h2Title: 'Kho Xe Điện VinFast VF 8 Lướt Sẵn Giao Ngay',
    h2Desc: 'D-SUV 2 cầu AWD cao cấp (Eco / Plus) • Cam kết dung lượng pin SOH thực tế, bao test hãng 176 hạng mục toàn quốc.',
    heroHeadlineHtml: 'Sở Hữu D-SUV Điện VinFast VF 8 Lướt – <br><span class="text-gradient">2 Cầu AWD Mạnh Mẽ, Bảo Hành Chính Hãng 10 Năm.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 8 lướt (Eco & Plus AWD) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 20% – 30% so với giá lăn bánh xe mới. Cam kết SOH pin trên 92%, bao test hãng 176 hạng mục toàn quốc, hỗ trợ vay ngân hàng 80% và đổi trả trong 7 ngày.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781705660/inventory/pbrfecxsfpgsfinmzwon.jpg'
  },
  'vf9': {
    modelName: 'VinFast VF 9',
    pageTitle: 'Xe VinFast VF 9 Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast VF 9 lướt 6 chỗ / 7 chỗ tại Auto 28 TP.HCM. Odo chuẩn, bảo hành chính hãng 10 năm, bao test 176 hạng mục.',
    h2Title: 'Kho Xe Điện VinFast VF 9 Lướt Sẵn Giao Ngay',
    h2Desc: 'E-SUV Full-size 6 chỗ / 7 chỗ chủ tịch • Odo chuẩn, tiếp nối bảo hành chính hãng 10 năm, bàn giao tận nhà.',
    heroHeadlineHtml: 'Sở Hữu E-SUV Chủ Tịch VinFast VF 9 Lướt – <br><span class="text-gradient">Đẳng Cấp 6 Chỗ Captain, Giao Xe Tận Nhà.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 9 lướt (Eco & Plus 6 chỗ / 7 chỗ) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết odo chuẩn, bảo hành chính hãng 10 năm, kiểm định 176 hạng mục và bàn giao tận nhà bằng xe chuyên dụng.',
    ogImage: 'https://www.auto28.com.vn/assets/logos/og-banner.jpg'
  },
  'vfe34': {
    modelName: 'VinFast VF e34',
    pageTitle: 'Xe VinFast VF e34 Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast VF e34 lướt tại Auto 28 TP.HCM. Kiểm định SOH pin thực tế, sang tên hợp đồng pin trọn gói 24h, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe Điện VinFast VF e34 Lướt Sẵn Giao Ngay',
    h2Desc: 'C-SUV điện rộng rãi, tiết kiệm • Kiểm định dung lượng pin SOH thực tế, hỗ trợ sang tên hợp đồng pin trong 24h.',
    heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF e34 Lướt – <br><span class="text-gradient">Kiểm Định Pin SOH Thực Tế, Hỗ Trợ Sang Tên.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF e34 lướt tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 25% – 35% so với giá lăn bánh ban đầu. Cam kết đo dung lượng pin SOH thực tế từ BMS, bao test hãng 176 hạng mục, hỗ trợ chuyển nhượng hợp đồng pin chính chủ trong 24 giờ.',
    ogImage: 'https://www.auto28.com.vn/assets/logos/og-banner.jpg'
  },
  'limo': {
    modelName: 'VinFast LIMO Green',
    pageTitle: 'Xe VinFast LIMO Lướt Giá Tốt TP.HCM (Xe Mua Pin) | Auto 28',
    metaDesc: 'Mua bán xe điện VinFast LIMO Green lướt đời 2025 tại Auto 28 TP.HCM. Xe mua pin chính hãng, odo siêu lướt từ 2.000 km, bao test hãng 176 hạng mục.',
    h2Title: 'Kho Xe Điện VinFast LIMO Lướt Sẵn Giao Ngay',
    h2Desc: 'Xe mua pin chính hãng, odo siêu lướt từ 2.000 km • Hồ sơ pháp lý sẵn sàng sang tên ngay trong ngày.',
    heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast LIMO Green Siêu Lướt – <br><span class="text-gradient">Xe Mua Pin, Odo Từ 2.000 Km Sẵn Giao Ngay.</span>',
    heroDirectAnswer: 'Auto 28 chuyên cung cấp xe điện VinFast LIMO Green lướt (xe mua pin chính hãng, odo siêu lướt) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Bao test hãng 176 hạng mục, hỗ trợ vay trả góp 80% và sang tên trọn gói trong ngày.',
    ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709271/inventory/y0hirczcjktrmkg3hwoq.jpg'
  },
  'mpv': {
    modelName: 'VinFast MPV 7',
    pageTitle: 'Xe VinFast MPV 7 Lướt Giá Tốt TP.HCM | Auto 28',
    metaDesc: 'Mua bán xe điện 7 chỗ VinFast MPV 7 lướt tại Auto 28 TP.HCM — tiết kiệm 15–25% so với xe mới. Xe mua pin chính hãng, bao test 176 hạng mục, vay 80%.',
    h2Title: 'Kho Xe Điện VinFast MPV 7 Lướt Sẵn Giao Ngay',
    h2Desc: 'MPV 7 chỗ đa dụng thế hệ mới • Bao test hãng 176 hạng mục, hỗ trợ vay ngân hàng đến 80%.',
    heroHeadlineHtml: 'Sở Hữu Xe Điện 7 Chỗ VinFast MPV 7 Lướt – <br><span class="text-gradient">Rộng Rãi Đa Dụng, Bao Test Hãng 176 Hạng Mục.</span>',
    heroDirectAnswer: 'Auto 28 cung cấp dòng xe điện 7 chỗ VinFast MPV 7 lướt tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết xe mua pin chính hãng, kiểm định 176 hạng mục tại xưởng dịch vụ VinFast, hỗ trợ trả góp 80% và giao xe tận nhà 24h.',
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

function buildInventoryItemList(modelSlug, canonicalUrl, vehicles) {
  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];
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
            color: (v.color || '').replace(/^Màu\s+/i, '') || undefined,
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
      name: `Danh Mục ${spec.name} Tại Auto 28`,
      itemListElement: listElements
    };
  }

  const catalogSlugs = Object.keys(MODEL_SCHEMA_SPECS);
  return {
    '@type': 'ItemList',
    '@id': 'https://www.auto28.com.vn/#inventory',
    name: 'Danh Mục Xe VinFast Lướt Tuyển Chọn Tại Auto 28',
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
  const routeMeta = (modelSlug && SEO_ROUTES_CONFIG[modelSlug]) ? SEO_ROUTES_CONFIG[modelSlug] : null;
  const pageTitle = routeMeta ? routeMeta.pageTitle : 'Auto 28 - Mua Bán Xe VinFast Lướt Uy Tín Tại TP.HCM';
  const metaDesc = routeMeta ? routeMeta.metaDesc : 'Auto 28 chuyên mua bán & định giá xe VinFast lướt uy tín tại TP.HCM, Bình Dương, Đồng Nai. Bao test hãng 176 hạng mục, đo pin SOH thực tế, giao xe 24h.';
  const canonicalUrl = routeMeta ? `https://www.auto28.com.vn/${modelSlug}` : 'https://www.auto28.com.vn/';
  const ogImage = formatOgImageUrl(routeMeta ? routeMeta.ogImage : 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg');
  const ogImageDimensionsMeta = `    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">`;

  // Read component partials
  const navHtml = fs.readFileSync(path.join(compDir, 'nav.html'), 'utf8');
  let heroHtml = fs.readFileSync(path.join(compDir, 'hero_showroom.html'), 'utf8');
  if (routeMeta) {
    heroHtml = heroHtml
      .replace(/<h1 id="hero-headline-title"[^>]*>[\s\S]*?<\/h1>/, `<h1 id="hero-headline-title" class="hero__headline" style="font-size: clamp(2.25rem, 5vw, 3.25rem); line-height: 1.15; text-align: center; letter-spacing: -0.04em;">\n                    ${routeMeta.heroHeadlineHtml}\n                </h1>`)
      .replace(/<p id="hero-direct-answer"[^>]*>[\s\S]*?<\/p>/, `<p id="hero-direct-answer" class="hero__sub" style="text-align: center; max-width: 48rem; margin-bottom: 1rem; font-size: 16px; line-height: 1.6;">\n                    ${routeMeta.heroDirectAnswer}\n                </p>`)
      .replace(`<option value="${modelSlug}">`, `<option value="${modelSlug}" selected>`)
      .replace('href="/dinh-gia-ban-xe"', `href="/dinh-gia-${modelSlug}"`)
      .replace('💰 BẠN CẦN BÁN XE CŨ? ĐỊNH GIÁ NHANH TRONG 2 PHÚT ➜', `💰 BẠN CẦN BÁN XE ${routeMeta.modelName.toUpperCase()} CŨ? ĐỊNH GIÁ NHANH TRONG 2 PHÚT ➜`);
  }
  const commitmentsHtml = fs.readFileSync(path.join(compDir, 'commitments.html'), 'utf8');
  const comparisonMatrixHtml = fs.existsSync(path.join(compDir, 'comparison_matrix.html')) ? fs.readFileSync(path.join(compDir, 'comparison_matrix.html'), 'utf8') : '';
  const socialProofHtml = fs.readFileSync(path.join(compDir, 'social_proof.html'), 'utf8');
  let productGridHtml = fs.readFileSync(path.join(compDir, 'product_grid.html'), 'utf8');
  const ssrCarsResult = buildSsrCarsGridHtml(modelSlug);
  const ssrCarsHtml = ssrCarsResult ? ssrCarsResult.html : null;
  const matchCount = ssrCarsResult ? ssrCarsResult.matchCount : 0;
  const allVehicles = ssrCarsResult ? ssrCarsResult.vehicles : [];
  const inventoryItemListJson = JSON.stringify(buildInventoryItemList(modelSlug, canonicalUrl, allVehicles), null, 10).replace(/^\{/, '        {').replace(/\}$/, '        }');
  const emptyModelLabel = routeMeta ? routeMeta.modelName : 'VinFast';
  const emptyStateHtml = `        <div id="cars-empty-state" class="cars-empty-state" style="display: ${matchCount === 0 ? 'flex' : 'none'};">
            <span class="cars-empty-badge">Kho xe cập nhật hàng ngày</span>
            <h3 id="cars-empty-title" class="cars-empty-title">Xe ${emptyModelLabel} Lướt Hiện Đã Bàn Giao Hết Trong Hôm Nay</h3>
            <p id="cars-empty-desc" class="cars-empty-desc">Auto 28 đang tiếp nhận thêm xe ${emptyModelLabel} lướt chính chủ mỗi ngày (xe mua pin, odo chuẩn, bao test hãng 176 hạng mục). Liên hệ Hotline/Zalo để nhận thông báo sớm nhất ngay khi xe về showroom.</p>
            <div class="cars-empty-actions">
                <a href="tel:0888813838" class="cars-empty-btn-primary">Nhận Báo Giá &amp; Đặt Tìm Xe</a>
                <a href="/#product-grid-section" data-filter-link="all" class="cars-empty-btn-secondary">Xem Tất Cả Xe Sẵn Giao</a>
            </div>
            <p class="cars-empty-microcopy">Đặt tìm đúng phiên bản &amp; màu sắc trong 48h · Bao test hãng 176 hạng mục toàn quốc</p>
        </div>`;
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
    productGridHtml = productGridHtml.replace(/<div class="fluid-product-grid reveal-stagger" id="cars-grid">[\s\S]*?<\/section>/, `<div class="fluid-product-grid reveal-stagger" id="cars-grid" data-ssr-filtered="${ssrFilteredAttr}">${gridInner}</div>\n${emptyStateHtml}\n${compareBannerHtml}\n    </section>`);
  }
  if (routeMeta) {
    const dynamicH2Title = matchCount > 0 ? `${routeMeta.h2Title} (${matchCount} Xe)` : routeMeta.h2Title;
    productGridHtml = productGridHtml
      .replace('<h2 id="grid-section-title">Kho Xe VinFast Lướt Sẵn Giao Ngay</h2>', `<h2 id="grid-section-title">${dynamicH2Title}</h2>`)
      .replace('<p id="grid-section-desc">Hồ sơ pháp lý đầy đủ, bao test hãng 176 hạng mục, bàn giao và giao xe tận hầm chung cư.</p>', `<p id="grid-section-desc">${routeMeta.h2Desc}</p>`)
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
    <link rel="preload" as="script" href="./modules/car-modal.js?v=2.8.3">
    <link rel="modulepreload" href="./main.js?v=2.8.0">
    <link rel="preload" as="style" href="./style.css?v=2.9.1">
    
    <!-- ⚡ ASYNC GOOGLE FONTS (ZERO EXTERNAL RENDER-BLOCKING) -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap" media="print" onload="this.media='all'">
    <noscript>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap">
    </noscript>
    <!-- 🎨 CRITICAL CSS DESIGN SYSTEM (NEURAL EXPRESSIVE 2.0) -->
    <link rel="stylesheet" href="./style.css?v=2.9.1">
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
    <script src="./modules/car-filter.js?v=2.9.0" defer></script>
    <script src="./modules/ui-effects.js?v=2.8.0" defer></script>
    <script src="./modules/car-modal.js?v=2.8.3" defer></script>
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

function buildLandingPage() {
  console.log("=========================================");
  console.log("Building Auto 28 Landing Pages (index.html + 12 model SEO pages)...");
  console.log("=========================================");
  const rootDir = __dirname;
  const indexHtmlContent = generateShowroomHtml();
  fs.writeFileSync(path.join(rootDir, 'index.html'), indexHtmlContent, 'utf8');
  const modelSlugs = Object.keys(SEO_ROUTES_CONFIG);
  modelSlugs.forEach((slug) => {
    const modelHtml = generateShowroomHtml(slug);
    fs.writeFileSync(path.join(rootDir, `${slug}.html`), modelHtml, 'utf8');
  });
  console.log(`✅ Generated index.html + ${modelSlugs.length} static model SEO pages (${modelSlugs.join(', ')})`);
  return indexHtmlContent;
}

if (require.main === module) {
  buildLandingPage();
}

module.exports = { generateShowroomHtml, buildLandingPage };
