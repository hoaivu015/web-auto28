/**
 * Auto 28 Landing Page - Car Filter & Search Module
 * Safe Refactoring Standard: Tier-1 Enterprise
 */
(function () {
    'use strict';

    const MODEL_SEO_CONFIG = {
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
            h2BaseDesc: 'Động cơ 2.0L Turbo & hộp số ZF 8 cấp nguyên bản, kiểm tra khung gầm 176 hạng mục.'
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
            h2BaseDesc: 'SUV 7 chỗ gầm cao máy 2.0L Turbo BMW N20, kiểm tra khung gầm và bao test hãng 176 hạng mục.'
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
            h2BaseDesc: 'Hatchback đô thị máy 1.4L bền bỉ, sơn zin, bao test hãng 176 hạng mục, hỗ trợ sang tên.'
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
            h2BaseDesc: 'Mini e-SUV đô thị siêu lướt, xe mua pin chính hãng, bao test hãng 176 hạng mục.'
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
            h2BaseDesc: 'A-SUV điện kinh tế tối ưu, đo SOH pin thực tế > 92%, bao test hãng 176 hạng mục.'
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
            h2BaseDesc: 'B-SUV gia đình hiện đại (Eco / Plus), bảo hành chính hãng dài hạn, hỗ trợ trả góp 80%.'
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
            h2BaseDesc: 'C-SUV thể thao mạnh mẽ (Eco / Plus / Hỏa Long), cam kết nguyên bản 100%, bao test hãng.'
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
            h2BaseDesc: 'D-SUV 2 cầu AWD cao cấp (Eco / Plus), cam kết dung lượng pin SOH thực tế, bao test hãng 176 hạng mục.'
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
            h2BaseDesc: 'E-SUV Full-size 6 chỗ / 7 chỗ chủ tịch, tiếp nối bảo hành chính hãng 10 năm, bàn giao tận nhà.'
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
            h2BaseDesc: 'C-SUV điện rộng rãi, kiểm định dung lượng pin SOH thực tế, hỗ trợ sang tên hợp đồng pin trong 24h.'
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
            h2BaseDesc: 'MPV điện 7 chỗ xe mua pin chính hãng, hồ sơ pháp lý đầy đủ, hỗ trợ sang tên.'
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
            h2BaseDesc: 'MPV điện 7 chỗ đa dụng thế hệ mới, bao test hãng 176 hạng mục, hỗ trợ vay ngân hàng đến 80%.'
        },
        'gas': {
            modelName: 'Xe Xăng VinFast',
            titlePrefix: 'Mua Bán Xe Xăng VinFast Cũ',
            isElectric: false,
            lifecycleYears: '2019–2022',
            warrantyLabel: 'Bảo hành hãng 10 năm / 200.000 km',
            savingPct: '35% – 55%',
            savingBase: 'giá lăn bánh ban đầu',
            heroSubAccent: 'Lux A, Lux SA & Fadil Nguyên Bản 100%.',
            heroZeroAccent: 'Đặt Tìm Xe Xăng VinFast Trong 48h.',
            commitLine: 'Cam kết odo chuẩn, động cơ & hộp số nguyên bản, kiểm tra khung gầm 176 hạng mục chính hãng.',
            h2BaseDesc: 'Tuyển chọn dòng xe xăng VinFast lướt (Lux A2.0, Lux SA2.0, Fadil), bao test hãng 176 hạng mục.'
        }
    };

    function getClientDateInfo() {
        const briefEl = document.getElementById('monthly-inventory-brief');
        if (briefEl && briefEl.dataset.monthYear && briefEl.dataset.buildDate) {
            return {
                monthYear: briefEl.dataset.monthYear,
                vnDate: briefEl.dataset.buildDate,
                isoDate: briefEl.dataset.isoDate || ''
            };
        }
        const d = new Date();
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return { monthYear: `${mm}/${yyyy}`, vnDate: `${dd}/${mm}/${yyyy}`, isoDate: `${yyyy}-${mm}-${dd}` };
    }

    function detectSlugFromName(name) {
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

    function normalizeColorLabel(raw) {
        const cleaned = String(raw || '').replace(/^màu\s+/i, '').trim();
        return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : '';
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

    function computeClientStats(filterVal) {
        const raw = Array.isArray(window.staticCarsData) ? window.staticCarsData : [];
        const active = raw.filter(c => c && c.status !== 'SOLD');
        const isAll = !filterVal || filterVal === 'all';
        const matched = isAll ? active : active.filter(c => matchesModelFilter(detectSlugFromName(c.name), filterVal));
        const count = matched.length;
        const years = [...new Set(matched.map(v => parseInt(v.year, 10)).filter(y => y > 2000))].sort((a, b) => a - b);
        const yearSpan = years.length === 0 ? '' : (years.length === 1 ? `đời ${years[0]}` : `đời ${years[0]}–${years[years.length - 1]}`);
        const odos = matched.map(v => parseInt(v.odo, 10)).filter(o => o > 0).sort((a, b) => a - b);
        const minOdo = odos.length ? odos[0] : 0;
        const maxOdo = odos.length ? odos[odos.length - 1] : 0;
        const odoRangeText = odos.length === 0 ? 'Siêu lướt' : (minOdo === maxOdo ? `ODO ${formatKmVn(minOdo)}` : `ODO từ ${formatKmVn(minOdo)} – ${formatKmVn(maxOdo)}`);
        const odoShortText = odos.length === 0 ? 'ODO chuẩn' : (minOdo === maxOdo ? `ODO ${formatKmVn(minOdo)}` : `ODO từ ${formatKmVn(minOdo)}`);
        const prices = matched.map(v => (v.sale_price && v.sale_price > 0 ? Math.round(v.sale_price / 1000000) : 0)).filter(p => p > 0).sort((a, b) => a - b);
        const priceRangeText = prices.length === 0 ? '' : (prices[0] === prices[prices.length - 1] ? `Từ ${formatPriceMillions(prices[0])}` : `Từ ${formatPriceMillions(prices[0])} – ${formatPriceMillions(prices[prices.length - 1])}`);

        const colorCounts = {};
        matched.forEach(v => {
            const c = normalizeColorLabel(v.color);
            if (c) colorCounts[c] = (colorCounts[c] || 0) + 1;
        });
        const topColors = Object.entries(colorCounts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([c]) => c);

        let buyBatteryCount = 0;
        let rentBatteryCount = 0;
        matched.forEach(v => {
            const s = detectSlugFromName(v.name);
            const isEv = MODEL_SEO_CONFIG[s] ? MODEL_SEO_CONFIG[s].isElectric : false;
            if (isEv) {
                if (v.battery_type === 'Xe thuê pin' || v.battery_type === 'Thuê Pin') rentBatteryCount++;
                else buyBatteryCount++;
            }
        });
        let batterySummary = '';
        if (buyBatteryCount > 0 && rentBatteryCount > 0) batterySummary = `${buyBatteryCount} Xe mua pin, ${rentBatteryCount} Xe thuê pin`;
        else if (buyBatteryCount > 0) batterySummary = count === buyBatteryCount ? (count > 1 ? '100% Xe mua pin' : 'Xe mua pin') : `${buyBatteryCount} Xe mua pin`;
        else if (rentBatteryCount > 0) batterySummary = `${rentBatteryCount} Xe thuê pin`;

        let trimSummary = '';
        if (!isAll && count > 0) {
            const trimCounts = {};
            let unlabeled = 0;
            matched.forEach(v => {
                const t = detectTrimLabel(v.name, filterVal);
                if (t) trimCounts[t] = (trimCounts[t] || 0) + 1;
                else unlabeled++;
            });
            const entries = Object.entries(trimCounts);
            if (entries.length > 0) {
                const parts = entries.map(([l, n]) => `${n} ${l}`);
                trimSummary = unlabeled > 0 ? `${parts.join(', ')} và ${unlabeled} xe khác` : parts.join(', ');
            }
        }

        let activeModelCount = 0;
        let topModelsSummary = '';
        if (isAll) {
            const slugCounts = {};
            matched.forEach(v => {
                const s = detectSlugFromName(v.name);
                if (MODEL_SEO_CONFIG[s] && s !== 'gas') slugCounts[s] = (slugCounts[s] || 0) + 1;
            });
            const sorted = Object.entries(slugCounts).sort((a, b) => b[1] - a[1]);
            activeModelCount = sorted.length;
            topModelsSummary = sorted.slice(0, 5).map(([s, n]) => `${MODEL_SEO_CONFIG[s].modelName.replace(/^VinFast\s+/, '')} (${n})`).join(', ');
        }

        return { count, yearSpan, odoRangeText, odoShortText, priceRangeText, topColors, batterySummary, trimSummary, activeModelCount, topModelsSummary };
    }

    function buildDynamicClientMeta(key, matchCount) {
        const dateInfo = getClientDateInfo();
        const stats = computeClientStats(key);
        const effectiveCount = stats.count || matchCount || 0;
        const routeMeta = key !== 'all' ? MODEL_SEO_CONFIG[key] : null;
        const { monthYear, vnDate } = dateInfo;

        if (!routeMeta) {
            return {
                stats,
                dateInfo,
                routeMeta: null,
                title: `Kho Xe VinFast Cũ Lướt Tháng ${monthYear} (${effectiveCount} Xe)`,
                desc: `Cập nhật ${vnDate}: sẵn ${effectiveCount} xe thuộc ${stats.activeModelCount} dòng VinFast • ${stats.odoShortText} • Bao test hãng 176 hạng mục, hỗ trợ sang tên.`,
                pageTitle: `Mua Bán Xe VinFast Cũ Lướt Tháng ${monthYear} | Auto 28`,
                heroHeadlineHtml: `Mua Bán Xe VinFast Cũ Lướt Tháng ${monthYear} – <br><span class="text-gradient">Sẵn ${effectiveCount} Xe Tuyển Chọn, Bao Test Hãng 176 Hạng Mục.</span>`,
                heroDirectAnswer: `Cập nhật tháng ${monthYear} (${vnDate}): Auto 28 sẵn ${effectiveCount} xe VinFast cũ lướt chính hãng thuộc ${stats.activeModelCount} dòng xe (${stats.topModelsSummary}...) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm 15% – 30% so với giá lăn bánh xe mới. Bao test hãng 176 hạng mục, đo SOH pin thực tế, hỗ trợ vay 80% và đổi trả 7 ngày.`
            };
        }

        const pageTitle = `${routeMeta.titlePrefix} Tháng ${monthYear} | Auto 28`;
        if (effectiveCount > 0) {
            const detailBits = [stats.trimSummary, stats.yearSpan, stats.odoShortText, routeMeta.isElectric ? stats.batterySummary : ''].filter(Boolean);
            return {
                stats,
                dateInfo,
                routeMeta,
                title: `Kho Xe ${routeMeta.modelName} Cũ Lướt Tháng ${monthYear} (${effectiveCount} Xe)`,
                desc: `${[stats.trimSummary, stats.yearSpan, stats.odoShortText].filter(Boolean).join(' • ')} • ${routeMeta.h2BaseDesc}`,
                pageTitle,
                heroHeadlineHtml: `Mua Bán ${routeMeta.modelName} Cũ Tháng ${monthYear} – <br><span class="text-gradient">Sẵn ${effectiveCount} Xe ${routeMeta.heroSubAccent}</span>`,
                heroDirectAnswer: `Cập nhật tháng ${monthYear} (${vnDate}): Auto 28 sẵn ${effectiveCount} xe ${routeMeta.modelName} cũ lướt (${detailBits.join(', ')}) tại TP.HCM, Bình Dương, Đồng Nai — tiết kiệm ${routeMeta.savingPct} so với ${routeMeta.savingBase}. ${routeMeta.commitLine}`
            };
        }

        return {
            stats,
            dateInfo,
            routeMeta,
            title: `Kho Xe ${routeMeta.modelName} Cũ Lướt Tháng ${monthYear}`,
            desc: `Vòng đời ${routeMeta.lifecycleYears} • Nhận đặt tìm đúng phiên bản & màu sắc trong 48h • ${routeMeta.h2BaseDesc}`,
            pageTitle,
            heroHeadlineHtml: `Mua Bán ${routeMeta.modelName} Cũ Tháng ${monthYear} – <br><span class="text-gradient">${routeMeta.heroZeroAccent}</span>`,
            heroDirectAnswer: `Cập nhật tháng ${monthYear} (${vnDate}): Xe ${routeMeta.modelName} cũ lướt (đời ${routeMeta.lifecycleYears}) tại Auto 28 vừa bàn giao hết trong đợt gần nhất. Showroom tiếp nhận xe mới mỗi ngày tại TP.HCM, Bình Dương, Đồng Nai và nhận đặt tìm đúng phiên bản trong 48h — tiết kiệm ${routeMeta.savingPct} so với ${routeMeta.savingBase}. ${routeMeta.commitLine}`
        };
    }

    function updateMonthlyBriefUI(meta) {
        const briefTitle = document.getElementById('monthly-brief-title');
        const stockEl = document.getElementById('brief-stock-val');
        const yearOdoEl = document.getElementById('brief-year-odo-val');
        const priceEl = document.getElementById('brief-price-val');
        const policyEl = document.getElementById('brief-policy-val');
        if (!briefTitle || !stockEl) return;

        const { stats, routeMeta } = meta;
        const label = routeMeta ? routeMeta.modelName : 'VinFast Lướt';
        briefTitle.textContent = `Thống Kê Thực Tế Kho ${label} Tại Auto 28 TP.HCM`;
        stockEl.textContent = !routeMeta
            ? `${stats.count} xe thuộc ${stats.activeModelCount} dòng (${stats.topModelsSummary})`
            : (stats.count > 0
                ? `${stats.count} xe sẵn giao${stats.trimSummary ? ` (${stats.trimSummary})` : ''}`
                : 'Tạm hết tại kho · Nhận đặt tìm đúng cấu hình trong 48h');
        if (yearOdoEl) {
            yearOdoEl.textContent = stats.count > 0
                ? `${stats.yearSpan ? stats.yearSpan.replace(/^đ/, 'Đ') : `Đời ${routeMeta ? routeMeta.lifecycleYears : '2019–2026'}`} · ${stats.odoRangeText}`
                : `Đời ${routeMeta ? routeMeta.lifecycleYears : '2019–2026'} · Chọn lọc ODO chuẩn, sơn zin`;
        }
        if (priceEl) {
            const savingText = routeMeta
                ? `Tiết kiệm ${routeMeta.savingPct} so với ${routeMeta.savingBase}`
                : 'Tiết kiệm 15% – 30% so với xe mới (xe xăng 35% – 60%)';
            priceEl.textContent = stats.priceRangeText
                ? `${stats.priceRangeText} (${savingText})`
                : `${savingText} · Báo giá lăn bánh trực tiếp`;
        }
        if (policyEl) {
            const colorClause = stats.topColors.length ? `Màu sẵn kho: ${stats.topColors.join(', ')}` : 'Đủ màu tuyển chọn theo yêu cầu';
            const policyClause = !routeMeta
                ? `${stats.batterySummary ? `${stats.batterySummary} · ` : ''}Bao test hãng 176 hạng mục`
                : (routeMeta.isElectric
                    ? `${stats.batterySummary ? `${stats.batterySummary} · ` : ''}${routeMeta.warrantyLabel}`
                    : routeMeta.warrantyLabel);
            policyEl.textContent = `${colorClause} · ${policyClause}`;
        }
    }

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
            const cfg = MODEL_SEO_CONFIG[filterVal];
            const specPart = cfg && !cfg.isElectric ? 'odo chuẩn, máy móc nguyên bản' : 'xe mua pin, odo chuẩn';
            emptyDesc.textContent = `Auto 28 đang tiếp nhận thêm xe ${modelLabel} lướt chính chủ mỗi ngày (${specPart}, bao test hãng 176 hạng mục). Liên hệ Hotline/Zalo để nhận thông báo sớm nhất ngay khi xe về showroom.`;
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
        const key = (filterVal && MODEL_SEO_CONFIG[filterVal]) ? filterVal : 'all';
        const meta = buildDynamicClientMeta(key, matchCount);
        const titleEl = document.getElementById('grid-section-title');
        const descEl = document.getElementById('grid-section-desc');
        const heroTitleEl = document.getElementById('hero-headline-title');
        const heroAnswerEl = document.getElementById('hero-direct-answer');
        if (titleEl && meta) {
            titleEl.textContent = meta.title;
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
        updateMonthlyBriefUI(meta);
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
                const key = (filterVal && MODEL_SEO_CONFIG[filterVal]) ? filterVal : 'all';
                const meta = buildDynamicClientMeta(key, matchCount);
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
        const filterParam = queryFilter || (MODEL_SEO_CONFIG[pathSlug] && pathSlug !== 'all' ? pathSlug : null);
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
