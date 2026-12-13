/**
 * Auto 28 Landing Page - Car Filter & Search Module
 * Safe Refactoring Standard: Tier-1 Enterprise
 */
(function () {
    'use strict';

    const MODEL_SEO_META = {
        'all': {
            title: 'Kho Xe VinFast Lướt Sẵn Giao Ngay',
            desc: 'Hồ sơ pháp lý đầy đủ, bao test hãng 176 hạng mục, bàn giao và giao xe tận hầm chung cư.',
            pageTitle: 'Auto 28 - Mua Bán Xe VinFast Lướt Uy Tín Tại TP.HCM',
            heroHeadlineHtml: 'Sở Hữu Xe VinFast Lướt Như Mới – <br><span class="text-gradient">Cam Kết 5 Tiêu Chuẩn Vàng Khi Bàn Giao.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe VinFast lướt chính hãng (VF 3, VF 5, VF 6, VF 7, VF 8, VF 9, LIMO, MPV 7, Lux A, Lux SA, Fadil) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 30% so với giá lăn bánh xe mới (cập nhật linh hoạt theo ưu đãi hãng). Bao test hãng 176 hạng mục, hỗ trợ vay trả góp 80%, giao xe tận nhà 24h.'
        },
        'lux-a': {
            title: 'Kho Xe VinFast Lux A2.0 Lướt Sẵn Giao Ngay',
            desc: 'Đủ phiên bản Base, Plus, Premium đời 2019–2022 • Odo chuẩn từ 6.000 km, sơn zin • Động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, kiểm tra khung gầm 176 hạng mục.',
            pageTitle: 'Xe VinFast Lux A2.0 Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe VinFast Lux A2.0 Lướt Tuyển Chọn – <br><span class="text-gradient">Odo Chuẩn, Bao Test Hãng 176 Hạng Mục.</span>',
            heroDirectAnswer: 'Auto 28 chuyên cung cấp xe VinFast Lux A2.0 lướt (đủ 3 bản Base, Plus, Premium đời 2019–2022) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 45% – 55% so với giá lăn bánh ban đầu. Odo chuẩn, động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, hỗ trợ trả góp 70%, giao xe tận nhà 24h.'
        },
        'lux-sa': {
            title: 'Kho Xe VinFast Lux SA2.0 Lướt Sẵn Giao Ngay',
            desc: 'SUV 7 chỗ gầm cao máy 2.0L Turbo BMW N20 • Đủ bản Base, Plus, Full đời 2019–2022 • Odo chuẩn, kiểm tra khung gầm và bao test hãng 176 hạng mục.',
            pageTitle: 'Xe VinFast Lux SA2.0 Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu SUV 7 Chỗ VinFast Lux SA2.0 Lướt – <br><span class="text-gradient">Khung Gầm Chuẩn Đức, Bao Test Hãng Toàn Quốc.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe VinFast Lux SA2.0 lướt 7 chỗ (bản Base, Plus, Full đời 2019–2022) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 50% – 60% so với giá lăn bánh ban đầu. Cam kết odo chuẩn, sơn zin, kiểm tra khung gầm 176 hạng mục chính hãng, sang tên trọn gói trong ngày.'
        },
        'fadil': {
            title: 'Kho Xe VinFast Fadil Lướt Sẵn Giao Ngay',
            desc: 'Hatchback đô thị máy 1.4L bền bỉ • Đời 2020–2022 odo chuẩn, sơn zin, bao test hãng 176 hạng mục, sang tên trọn gói trong ngày.',
            pageTitle: 'Xe VinFast Fadil Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe VinFast Fadil Lướt Nguyên Bản – <br><span class="text-gradient">Máy 1.4L Bền Bỉ, Sang Tên Ngay Trong Ngày.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe VinFast Fadil lướt (Base, Nâng Cao, Cao Cấp đời 2020–2022) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 35% – 45% so với giá lăn bánh ban đầu. Cam kết odo chuẩn, không đâm đụng ngập nước, bao test hãng 176 hạng mục và hỗ trợ trả góp 70%.'
        },
        'vf3': {
            title: 'Kho Xe Điện VinFast VF 3 Lướt Sẵn Giao Ngay',
            desc: 'Mini e-SUV đô thị siêu lướt • Xe mua pin chính hãng, odo chuẩn từ 1.200 km, sẵn xe giao ngay trong ngày tại TP.HCM.',
            pageTitle: 'Xe VinFast VF 3 Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF 3 Siêu Lướt – <br><span class="text-gradient">Xe Mua Pin Chính Hãng, Sẵn Xe Giao Ngay.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 3 lướt (xe mua pin, nhiều xe đã lên sẵn phụ kiện) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết odo chuẩn, đo SOH pin thực tế, bao test hãng 176 hạng mục, giao xe tận nhà 24h.'
        },
        'vf5': {
            title: 'Kho Xe Điện VinFast VF 5 Plus Lướt Sẵn Giao Ngay',
            desc: 'A-SUV điện kinh tế tối ưu • Xe mua pin & xe thuê pin, đo SOH pin thực tế > 92%, bao test hãng 176 hạng mục.',
            pageTitle: 'Xe VinFast VF 5 Plus Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF 5 Plus Lướt – <br><span class="text-gradient">Xe Mua Pin, SOH > 92%, Kinh Tế Tối Ưu.</span>',
            heroDirectAnswer: 'Auto 28 chuyên cung cấp xe điện VinFast VF 5 Plus lướt (xe mua pin & xe thuê pin) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết SOH pin > 92%, bao test hãng 176 hạng mục, hỗ trợ vay 80% và giao xe 24h.'
        },
        'vf6': {
            title: 'Kho Xe Điện VinFast VF 6 Lướt Sẵn Giao Ngay',
            desc: 'B-SUV gia đình hiện đại (Eco / Plus) • Odo chuẩn, bảo hành chính hãng dài hạn, hỗ trợ trả góp 80% giá trị xe.',
            pageTitle: 'Xe VinFast VF 6 Lướt Giá Tốt TP.HCM (Eco/Plus) | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF 6 Lướt (Eco/Plus) – <br><span class="text-gradient">Odo Chuẩn, Bảo Hành Chính Hãng Dài Hạn.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 6 lướt (Eco & Plus) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Xe mua pin chính hãng, odo chuẩn, bao test hãng 176 hạng mục, hỗ trợ sang tên trọn gói trong ngày.'
        },
        'vf7': {
            title: 'Kho Xe Điện VinFast VF 7 Lướt Sẵn Giao Ngay',
            desc: 'C-SUV thể thao mạnh mẽ (Eco / Plus / Hỏa Long) • Odo siêu lướt từ 181 km, cam kết nguyên bản 100%, bao test hãng.',
            pageTitle: 'Xe VinFast VF 7 Lướt Giá Tốt TP.HCM (Eco/Plus) | Auto 28',
            heroHeadlineHtml: 'Sở Hữu C-SUV VinFast VF 7 Siêu Lướt – <br><span class="text-gradient">Odo Từ 181 Km, Nguyên Bản 100% Như Mới.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 7 lướt (Eco, Plus AWD và bản giới hạn Hỏa Long) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết odo chuẩn, đo SOH pin thực tế, bao test hãng 176 hạng mục, hỗ trợ vay 80%.'
        },
        'vfe34': {
            title: 'Kho Xe Điện VinFast VF e34 Lướt Sẵn Giao Ngay',
            desc: 'C-SUV điện rộng rãi, tiết kiệm • Kiểm định dung lượng pin SOH thực tế, hỗ trợ sang tên hợp đồng pin trong 24h.',
            pageTitle: 'Xe VinFast VF e34 Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast VF e34 Lướt – <br><span class="text-gradient">Kiểm Định Pin SOH Thực Tế, Hỗ Trợ Sang Tên.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF e34 lướt tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 25% – 35% so với giá lăn bánh ban đầu. Cam kết đo dung lượng pin SOH thực tế từ BMS, bao test hãng 176 hạng mục, hỗ trợ chuyển nhượng hợp đồng pin chính chủ trong 24 giờ.'
        },
        'vf8': {
            title: 'Kho Xe Điện VinFast VF 8 Lướt Sẵn Giao Ngay',
            desc: 'D-SUV 2 cầu AWD cao cấp (Eco / Plus) • Cam kết dung lượng pin SOH thực tế, bao test hãng 176 hạng mục toàn quốc.',
            pageTitle: 'Xe VinFast VF 8 Lướt Giá Tốt TP.HCM (Eco/Plus) | Auto 28',
            heroHeadlineHtml: 'Sở Hữu D-SUV Điện VinFast VF 8 Lướt – <br><span class="text-gradient">2 Cầu AWD Mạnh Mẽ, Bảo Hành Chính Hãng 10 Năm.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 8 lướt (Eco & Plus AWD) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 20% – 30% so với giá lăn bánh xe mới. Cam kết SOH pin trên 92%, bao test hãng 176 hạng mục toàn quốc, hỗ trợ vay ngân hàng 80% và đổi trả trong 7 ngày.'
        },
        'vf9': {
            title: 'Kho Xe Điện VinFast VF 9 Lướt Sẵn Giao Ngay',
            desc: 'E-SUV Full-size 6 chỗ / 7 chỗ chủ tịch • Odo chuẩn, tiếp nối bảo hành chính hãng 10 năm, bàn giao tận nhà.',
            pageTitle: 'Xe VinFast VF 9 Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu E-SUV Chủ Tịch VinFast VF 9 Lướt – <br><span class="text-gradient">Đẳng Cấp 6 Chỗ Captain, Giao Xe Tận Nhà.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp xe điện VinFast VF 9 lướt (Eco & Plus 6 chỗ / 7 chỗ) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết odo chuẩn, bảo hành chính hãng 10 năm, kiểm định 176 hạng mục và bàn giao tận nhà bằng xe chuyên dụng.'
        },
        'limo': {
            title: 'Kho Xe Điện VinFast LIMO Lướt Sẵn Giao Ngay',
            desc: 'Xe mua pin chính hãng, odo siêu lướt từ 2.000 km • Hồ sơ pháp lý sẵn sàng sang tên ngay trong ngày.',
            pageTitle: 'Xe VinFast LIMO Lướt Giá Tốt TP.HCM (Xe Mua Pin) | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Điện VinFast LIMO Green Siêu Lướt – <br><span class="text-gradient">Xe Mua Pin, Odo Từ 2.000 Km Sẵn Giao Ngay.</span>',
            heroDirectAnswer: 'Auto 28 chuyên cung cấp xe điện VinFast LIMO Green lướt (xe mua pin chính hãng, odo siêu lướt) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Bao test hãng 176 hạng mục, hỗ trợ vay trả góp 80% và sang tên trọn gói trong ngày.'
        },
        'mpv': {
            title: 'Kho Xe Điện VinFast MPV 7 Lướt Sẵn Giao Ngay',
            desc: 'MPV 7 chỗ đa dụng thế hệ mới • Bao test hãng 176 hạng mục, hỗ trợ vay ngân hàng đến 80%.',
            pageTitle: 'Xe VinFast MPV 7 Lướt Giá Tốt TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Điện 7 Chỗ VinFast MPV 7 Lướt – <br><span class="text-gradient">Rộng Rãi Đa Dụng, Bao Test Hãng 176 Hạng Mục.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp dòng xe điện 7 chỗ VinFast MPV 7 lướt tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cam kết xe mua pin chính hãng, kiểm định 176 hạng mục tại xưởng dịch vụ VinFast, hỗ trợ trả góp 80% và giao xe tận nhà 24h.'
        },
        'gas': {
            title: 'Kho Xe Xăng VinFast Lướt (Lux A, Lux SA, Fadil)',
            desc: 'Tuyển chọn dòng xe xăng VinFast lướt (Lux A2.0, Lux SA2.0, Fadil) • Odo chuẩn, máy móc & hộp số nguyên bản, bao test hãng 176 hạng mục.',
            pageTitle: 'Xe Xăng VinFast Lướt (Lux A, Lux SA, Fadil) TP.HCM | Auto 28',
            heroHeadlineHtml: 'Sở Hữu Xe Xăng VinFast Lướt Tuyển Chọn – <br><span class="text-gradient">Lux A, Lux SA & Fadil Nguyên Bản 100%.</span>',
            heroDirectAnswer: 'Auto 28 cung cấp các dòng xe xăng VinFast lướt (Lux A2.0, Lux SA2.0, Fadil) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 35% – 55% so với giá lăn bánh ban đầu. Cam kết odo chuẩn, động cơ & hộp số nguyên bản, kiểm tra khung gầm 176 hạng mục chính hãng.'
        }
    };

    function matchesModelFilter(cardModel, filterVal) {
        if (!filterVal || filterVal === 'all') return true;
        if (cardModel === filterVal) return true;
        const gasModels = ['gas', 'lux-a', 'lux-sa', 'fadil'];
        if (filterVal === 'gas' && gasModels.includes(cardModel)) return true;
        if ((filterVal === 'vf67' || filterVal === 'vf6,vf7') && (cardModel === 'vf6' || cardModel === 'vf7')) return true;
        if ((filterVal === 'vf89' || filterVal === 'vf8,vf9') && (cardModel === 'vf8' || cardModel === 'vf9')) return true;
        if (filterVal.includes(',')) {
            const parts = filterVal.split(',').map(s => s.trim());
            if (parts.includes(cardModel)) return true;
        }
        return false;
    }

    function filterCarCards(filterVal) {
        const carCards = document.querySelectorAll('#cars-grid .expressive-car-card');
        let matchCount = 0;
        carCards.forEach(card => {
            const modelType = card.getAttribute('data-model');
            if (matchesModelFilter(modelType, filterVal)) {
                matchCount++;
                card.style.display = 'flex';
                setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => { card.style.display = 'none'; }, 300);
            }
        });
        return matchCount;
    }

    const MODEL_DISPLAY_NAMES = {
        'vf3': 'VinFast VF 3', 'vf5': 'VinFast VF 5 Plus', 'vf6': 'VinFast VF 6',
        'vf7': 'VinFast VF 7', 'vfe34': 'VinFast VF e34', 'vf8': 'VinFast VF 8',
        'vf9': 'VinFast VF 9', 'limo': 'VinFast LIMO Green', 'mpv': 'VinFast MPV 7',
        'lux-a': 'VinFast Lux A2.0', 'lux-sa': 'VinFast Lux SA2.0', 'fadil': 'VinFast Fadil',
        'gas': 'Xe Xăng VinFast'
    };

    function updateEmptyState(filterVal, matchCount) {
        const emptyBox = document.getElementById('cars-empty-state');
        if (!emptyBox) return;
        if (matchCount > 0) {
            emptyBox.style.display = 'none';
            return;
        }
        const modelLabel = MODEL_DISPLAY_NAMES[filterVal] || 'VinFast';
        const emptyTitle = document.getElementById('cars-empty-title');
        const emptyDesc = document.getElementById('cars-empty-desc');
        if (emptyTitle) {
            emptyTitle.textContent = `Xe ${modelLabel} Lướt Hiện Đã Bàn Giao Hết Trong Hôm Nay`;
        }
        if (emptyDesc) {
            emptyDesc.textContent = `Auto 28 đang tiếp nhận thêm xe ${modelLabel} lướt chính chủ mỗi ngày (xe mua pin, odo chuẩn, bao test hãng 176 hạng mục). Liên hệ Hotline/Zalo để nhận thông báo sớm nhất ngay khi xe về showroom.`;
        }
        emptyBox.style.display = 'flex';
    }

    const COMPARE_BANNER_META = {
        'all': { url: '/so-sanh-xe', title: 'Đang phân vân giữa các phiên bản & dòng xe VinFast?', desc: 'Xem bảng so sánh chi tiết Eco/Plus, Base/Plus/Premium và công cụ ghép so sánh chéo 2–3 mẫu xe bất kỳ.', cta: 'So Sánh Phiên Bản Xe ➜' },
        'lux-a': { url: '/so-sanh-lux-a', title: 'Đang phân vân Lux A2.0 Base, Plus hay Premium?', desc: 'So sánh chi tiết 14 hạng mục: 174 vs 228 HP, ghế da Nappa, camera 360°, đá cốp & kinh nghiệm chọn xe lướt.', cta: 'So Sánh Phiên Bản Lux A2.0 ➜' },
        'lux-sa': { url: '/so-sanh-lux-sa', title: 'Đang phân vân Lux SA2.0 Base, Plus hay Full AWD?', desc: 'Đối chiếu cầu sau RWD vs 2 cầu AWD, treo khí nén sau, mâm 20 inch, 13 loa và ghế da Nappa.', cta: 'So Sánh Phiên Bản Lux SA2.0 ➜' },
        'fadil': { url: '/so-sanh-fadil', title: 'Đang phân vân Fadil Tiêu Chuẩn, Nâng Cao hay Cao Cấp?', desc: 'So sánh 2 vs 6 túi khí, màn hình 7 inch Apple CarPlay, camera lùi và điều hòa tự động.', cta: 'So Sánh Phiên Bản Fadil ➜' },
        'vf6': { url: '/so-sanh-vf6', title: 'Đang phân vân VF 6 Eco hay VF 6 Plus?', desc: 'So sánh công suất 174 vs 201 HP, gói ADAS cấp độ 2, màn hình HUD kính lái, camera 360° và 8 túi khí.', cta: 'So Sánh VF 6 Eco & Plus ➜' },
        'vf7': { url: '/so-sanh-vf7', title: 'Đang phân vân VF 7 Eco, Plus AWD hay Hỏa Long?', desc: 'Đối chiếu 1 cầu 174 HP vs 2 cầu 349 HP, pin 59.6 vs 75.3 kWh, ADAS 25 tính năng và trần kính toàn cảnh.', cta: 'So Sánh Phiên Bản VF 7 ➜' },
        'vf8': { url: '/so-sanh-vf8', title: 'Đang phân vân VF 8 Eco hay VF 8 Plus AWD?', desc: 'So sánh 349 vs 402 HP, cửa sổ trời toàn cảnh, làm mát 2 hàng ghế, mâm 20 inch và pin SDI/CATL.', cta: 'So Sánh VF 8 Eco & Plus ➜' },
        'vf9': { url: '/so-sanh-vf9', title: 'Đang phân vân VF 9 Eco hay Plus (6 chỗ / 7 chỗ)?', desc: 'Đối chiếu 6 chỗ Captain massage, màn hình sau 8 inch, điều hòa 3 vùng HEPA và pin 92 vs 123 kWh.', cta: 'So Sánh VF 9 Eco & Plus ➜' },
        'limo': { url: '/so-sanh-limo-mpv7', title: 'Đang phân vân VinFast LIMO Green hay MPV 7?', desc: 'So sánh trực tiếp 2 mẫu MPV điện 7 chỗ: cấu hình tối ưu dịch vụ vs bản gia đình cao cấp, pin & bảo hành.', cta: 'So Sánh LIMO Green & MPV 7 ➜' },
        'mpv': { url: '/so-sanh-limo-mpv7', title: 'Đang phân vân VinFast MPV 7 hay LIMO Green?', desc: 'So sánh trực tiếp 2 mẫu MPV điện 7 chỗ: trang bị gia đình cao cấp vs bản tối ưu chi phí vận hành.', cta: 'So Sánh MPV 7 & LIMO Green ➜' }
    };

    function updateCompareBanner(filterVal) {
        const cfg = COMPARE_BANNER_META[filterVal] || COMPARE_BANNER_META['all'];
        const titleEl = document.getElementById('showroom-compare-title');
        const descEl = document.getElementById('showroom-compare-desc');
        const linkEl = document.getElementById('showroom-compare-link');
        if (titleEl) titleEl.textContent = '⚖️ ' + cfg.title;
        if (descEl) descEl.textContent = cfg.desc;
        if (linkEl) {
            linkEl.setAttribute('href', cfg.url);
            linkEl.textContent = cfg.cta;
        }
    }

    function updateSectionHeaderMeta(filterVal, matchCount) {
        const key = (filterVal && MODEL_SEO_META[filterVal]) ? filterVal : 'all';
        const meta = MODEL_SEO_META[key];
        const titleEl = document.getElementById('grid-section-title');
        const descEl = document.getElementById('grid-section-desc');
        const heroTitleEl = document.getElementById('hero-headline-title');
        const heroAnswerEl = document.getElementById('hero-direct-answer');
        if (titleEl && meta) {
            const countSuffix = (key !== 'all' && matchCount > 0) ? ` (${matchCount} Xe)` : '';
            titleEl.textContent = meta.title + countSuffix;
        }
        if (descEl && meta) {
            descEl.textContent = meta.desc;
        }
        if (heroTitleEl && meta && meta.heroHeadlineHtml) {
            heroTitleEl.innerHTML = meta.heroHeadlineHtml;
        }
        if (heroAnswerEl && meta && meta.heroDirectAnswer) {
            heroAnswerEl.textContent = meta.heroDirectAnswer;
        }
        if (meta && meta.pageTitle && (key !== 'all' || document.title.includes(' | Auto 28'))) {
            document.title = meta.pageTitle;
        }
        updateEmptyState(filterVal, matchCount);
        updateCompareBanner(key);
    }

    const STATIC_MODEL_SLUGS = new Set([
        'vf3', 'vf5', 'vf6', 'vf7', 'vfe34', 'vf8', 'vf9', 'limo', 'mpv', 'lux-a', 'lux-sa', 'fadil'
    ]);

    function updateUrlFilterParam(filterVal) {
        if (!window.history || !window.history.replaceState || window.location.protocol === 'file:') return;
        try {
            const url = new URL(window.location.href);
            url.searchParams.delete('filter');
            url.searchParams.delete('model');
            let canonicalHref = null;
            if (!filterVal || filterVal === 'all') {
                window.history.replaceState(null, '', '/' + (url.search ? url.search : '') + url.hash);
                canonicalHref = 'https://www.auto28.com.vn/';
            } else if (STATIC_MODEL_SLUGS.has(filterVal)) {
                window.history.replaceState(null, '', '/' + filterVal + (url.search ? url.search : ''));
                canonicalHref = 'https://www.auto28.com.vn/' + filterVal;
            } else {
                url.searchParams.set('filter', filterVal);
                window.history.replaceState(null, '', url.pathname + url.search + url.hash);
            }
            if (canonicalHref) {
                const canonicalEl = document.querySelector('link[rel="canonical"]');
                if (canonicalEl) canonicalEl.setAttribute('href', canonicalHref);
            }
        } catch (e) { }
    }

    function applyFilter(filterVal, shouldScroll, skipUrlUpdate) {
        const carsGrid = document.getElementById('cars-grid');
        const initialSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '').toLowerCase() || 'all';
        if (carsGrid && carsGrid.getAttribute('data-ssr-filtered') === 'true' && (filterVal || 'all') !== initialSlug && typeof window.ensureAllVehiclesRendered === 'function') {
            window.ensureAllVehiclesRendered(filterVal);
        }

        const filterPills = document.querySelectorAll('.filter-pill');
        if (filterPills.length > 0) {
            const targets = (filterVal || 'all').split(',').map(s => s.trim());
            let hasMatch = false;
            filterPills.forEach(p => {
                const pVal = p.getAttribute('data-filter');
                if (targets.includes(pVal) || pVal === filterVal) {
                    p.classList.add('active');
                    hasMatch = true;
                } else {
                    p.classList.remove('active');
                }
            });
            if (!hasMatch && filterPills[0]) {
                filterPills[0].classList.add('active');
            }
        }

        const matchCount = filterCarCards(filterVal);
        updateSectionHeaderMeta(filterVal, matchCount);

        const searchModelEl = document.getElementById('search-model');
        if (searchModelEl && filterVal && searchModelEl.querySelector(`option[value="${filterVal}"]`)) {
            searchModelEl.value = filterVal;
        }

        if (!skipUrlUpdate) {
            updateUrlFilterParam(filterVal);
            if (window.Auto28Tracking && typeof window.Auto28Tracking.trackEvent === 'function') {
                const meta = MODEL_SEO_META[filterVal] || MODEL_SEO_META['all'];
                window.Auto28Tracking.trackEvent('view_item_list', {
                    item_list_id: filterVal || 'all',
                    item_list_name: meta ? meta.title : 'Kho Xe VinFast Lướt',
                    item_count: matchCount
                });
            }
        }

        if (shouldScroll) {
            const gridSection = document.getElementById('product-grid-section');
            if (gridSection) {
                gridSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    function initCarFilter() {
        const filterPills = document.querySelectorAll('.filter-pill');
        const carsGrid = document.getElementById('cars-grid');

        if (carsGrid) {
            filterPills.forEach(pill => {
                pill.addEventListener('click', (e) => {
                    e.preventDefault();
                    const filterVal = pill.getAttribute('data-filter');
                    applyFilter(filterVal, false);
                });
            });
        }

        // Attach listener to footer car filter links for smooth same-page transition
        const footerLinks = document.querySelectorAll('a[data-filter-link], a[href*="filter="], a[href*="model="]');
        footerLinks.forEach(link => {
            if (link.classList.contains('filter-pill')) return;
            link.addEventListener('click', (e) => {
                let filterVal = link.getAttribute('data-filter-link');
                if (!filterVal) {
                    try {
                        const urlObj = new URL(link.href, window.location.origin);
                        filterVal = urlObj.searchParams.get('filter') || urlObj.searchParams.get('model');
                    } catch (err) { }
                }
                if (filterVal && carsGrid) {
                    e.preventDefault();
                    applyFilter(filterVal, true);
                }
            });
        });

        // Check URL query parameters (?filter=... or ?model=...) or direct slug path (/lux-a) on initial page load
        const urlParams = new URLSearchParams(window.location.search);
        const queryFilter = urlParams.get('filter') || urlParams.get('model');
        const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '').toLowerCase();
        const filterParam = queryFilter || (MODEL_SEO_META[pathSlug] && pathSlug !== 'all' ? pathSlug : null);
        const shouldScrollOnInit = Boolean(queryFilter || window.location.hash === '#product-grid-section');
        if (filterParam) {
            const hasRenderedCards = document.querySelectorAll('#cars-grid .expressive-car-card:not(.skeleton-card)').length > 0;
            if (hasRenderedCards) {
                applyFilter(filterParam, shouldScrollOnInit, true);
            } else {
                setTimeout(() => {
                    applyFilter(filterParam, shouldScrollOnInit, true);
                }, 100);
            }
        }

        const btnSearchTrigger = document.getElementById('btn-search-trigger');
        if (btnSearchTrigger) {
            btnSearchTrigger.addEventListener('click', () => {
                const searchModelEl = document.getElementById('search-model');
                const searchPriceEl = document.getElementById('search-price');
                const selectModel = searchModelEl ? searchModelEl.value : 'all';
                const selectPrice = searchPriceEl ? searchPriceEl.value : 'all';
                applyFilter(selectModel, false);
                const carCards = document.querySelectorAll('#cars-grid .expressive-car-card');

                let searchMatchCount = 0;
                carCards.forEach(card => {
                    const cardModel = card.getAttribute('data-model');
                    const cardPrice = parseFloat(card.getAttribute('data-price'));

                    let matchesModel = matchesModelFilter(cardModel, selectModel);

                    let matchesPrice = true;
                    if (selectPrice === 'under-400') matchesPrice = cardPrice < 400;
                    else if (selectPrice === '400-600') matchesPrice = cardPrice >= 400 && cardPrice <= 600;
                    else if (selectPrice === '600-800') matchesPrice = cardPrice >= 600 && cardPrice <= 800;
                    else if (selectPrice === 'over-800') matchesPrice = cardPrice > 800;

                    if (matchesModel && matchesPrice) {
                        searchMatchCount++;
                        card.style.display = 'flex';
                        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => { card.style.display = 'none'; }, 300);
                    }
                });
                updateEmptyState(selectModel, searchMatchCount);

                const gridSection = document.getElementById('product-grid-section');
                if (gridSection) {
                    gridSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    }

    window.filterCarCards = filterCarCards;
    window.applyFilter = applyFilter;
    window.initCarFilter = initCarFilter;
})();
