/**
 * Auto 28 — Single Source of Truth: VinFast Trims Comparison & Technical Specs (2026)
 * Works in both Node.js (SSR build) and Browser (window.AUTO28_TRIMS_DATA).
 * Compliance: Only uses "Xe mua pin" / "Xe thuê pin", warranty 2025–2026 standard, savings % policy.
 */
(function (root) {
  'use strict';

  const COMPARE_PAGES = {
    'lux-a': {
      slug: 'so-sanh-lux-a',
      modelSlugs: ['lux-a'],
      primaryShowroomSlug: 'lux-a',
      valuationSlug: 'dinh-gia-lux-a',
      modelName: 'VinFast Lux A2.0',
      shortLabel: 'Lux A2.0',
      segment: 'Sedan hạng E · Động cơ xăng 2.0L Turbo',
      yearsCovered: 'Đời 2019 – 2022',
      savingsLabel: 'Tiết kiệm 45% – 55% so với giá lăn bánh ban đầu',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781708030/inventory/jqdikmalpmawqnz4l9sy.jpg',
      pageTitle: 'So Sánh VinFast Lux A2.0: Base, Plus & Premium | Auto 28',
      metaDesc: 'So sánh 3 phiên bản VinFast Lux A2.0 (Base, Plus, Premium) đời 2019–2022: 174 vs 228 HP, da Nappa, cam 360°, đá cốp & kinh nghiệm mua xe lướt.',
      h1Html: 'So Sánh Các Phiên Bản <span class="text-gradient">VinFast Lux A2.0</span>:<br>Base, Plus &amp; Premium Khác Nhau Gì?',
      directAnswer: 'VinFast Lux A2.0 đời 2019–2022 có 3 phiên bản dùng chung khung gầm chuẩn Đức, máy 2.0L Turbo và hộp số ZF 8 cấp: Base (174 HP, ghế da tổng hợp, cam lùi, 8 loa), Plus (174 HP, thêm camera 360°, cốp điện đá cốp, 13 loa) và Premium (228 HP mạnh hơn 54 mã lực, ghế da Nappa, mâm 19 inch, ống xả kép). Khi mua xe lướt tại Auto 28, bạn tiết kiệm 45% – 55% so với giá lăn bánh ban đầu và được bao test hãng 176 hạng mục.',
      specNote: 'Thông số tiêu chuẩn theo cấu hình VinFast Lux A2.0 đời 2019–2022. Một số xe lướt tại kho Auto 28 đã được chủ cũ nâng cấp thêm màn hình Android, bi LED, phim 3M hoặc áp suất lốp.',
      trims: [
        {
          id: 'lux-a-base',
          name: 'Lux A2.0 Base',
          shortName: 'Base',
          badge: 'Kinh tế nhất',
          tagline: 'Trải nghiệm khung gầm sedan hạng E với mức đầu tư tối ưu',
          recommended: false,
          matchKeywords: ['base', 'tiêu chuẩn'],
          highlights: [
            'Động cơ 2.0L Turbo 174 HP · Hộp số ZF 8 cấp, cầu sau RWD',
            'Đầy đủ 6 túi khí, phanh tay điện tử, màn hình 10.4 inch',
            'Mâm 18 inch lốp dày, chạy phố êm và chi phí thay lốp tiết kiệm',
            'Phù hợp nhất để độ thêm camera 360 / màn hình theo ý thích'
          ],
          bestFor: 'Người mua sedan hạng D/E rộng rãi, đầm chắc với ngân sách tiết kiệm nhất hoặc có sẵn nhu cầu tự nâng cấp đồ chơi.',
          specs: {
            powertrain: 'Xăng 2.0L I4 Turbo (N20)',
            power: '174 HP / 300 Nm',
            transmission: 'Tự động ZF 8 cấp · Cầu sau (RWD)',
            dimensions: '4.973 × 1.900 × 1.500 mm (Trục 2.968 mm)',
            wheels: '18 inch (245/45R18)',
            exhaust: 'Ống xả đơn',
            seats: 'Da tổng hợp (Đen) · Chỉnh điện 4 hướng + cơ 2 hướng',
            audio: '8 loa tiêu chuẩn',
            camera: 'Camera lùi + 4 cảm biến sau',
            safety: '6 túi khí · ABS, EBD, ESC, TCS, HSA',
            convenience: 'Cốp mở cơ · Không sạc không dây · Không rèm sau',
            exterior: 'Viền kính & cột B nhựa đen',
            autoStartStop: 'Không',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        },
        {
          id: 'lux-a-plus',
          name: 'Lux A2.0 Plus',
          shortName: 'Plus',
          badge: 'Cân bằng nhất',
          tagline: 'Đủ tiện nghi gia đình: Camera 360°, đá cốp, 13 loa',
          recommended: false,
          matchKeywords: ['plus', 'nâng cao'],
          highlights: [
            'Động cơ 174 HP êm ái, đủ lực đi phố lẫn cao tốc',
            'Có sẵn Camera 360°, cảnh báo điểm mù & cảm biến trước',
            'Cốp đóng/mở điện + Đá cốp rảnh tay + Sạc không dây',
            'Dàn âm thanh 13 loa có Ampli rời + Rèm che nắng kính sau'
          ],
          bestFor: 'Gia đình cần đủ trang bị an toàn và tiện nghi nguyên bản (cam 360, cốp điện, 13 loa) mà không cần động cơ 228 HP.',
          specs: {
            powertrain: 'Xăng 2.0L I4 Turbo (N20)',
            power: '174 HP / 300 Nm',
            transmission: 'Tự động ZF 8 cấp · Cầu sau (RWD)',
            dimensions: '4.973 × 1.900 × 1.500 mm (Trục 2.968 mm)',
            wheels: '18 inch (245/45R18)',
            exhaust: 'Ống xả đơn',
            seats: 'Da tổng hợp (Đen) · Chỉnh điện 4 hướng + cơ 2 hướng',
            audio: '13 loa + Ampli rời',
            camera: 'Camera 360° + 6 cảm biến trước + Cảnh báo điểm mù',
            safety: '6 túi khí · ABS, EBD, ESC, TCS, HSA + Điểm mù',
            convenience: 'Cốp điện + Đá cốp · Sạc không dây · Rèm che nắng sau',
            exterior: 'Kính sau tối màu · Viền kính & cột B mạ chrome',
            autoStartStop: 'Không',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        },
        {
          id: 'lux-a-pre',
          name: 'Lux A2.0 Premium',
          shortName: 'Premium',
          badge: 'Đáng mua nhất (Lướt)',
          tagline: '228 HP mạnh mẽ · Nội thất da Nappa · Mâm 19 inch',
          recommended: true,
          matchKeywords: ['pre', 'premium', 'cao cấp', 'full'],
          highlights: [
            'Động cơ 228 HP / 350 Nm (+54 HP so với Base/Plus) + Ống xả kép',
            'Nội thất da Nappa cao cấp (Đen / Nâu / Be) + Đèn viền nội thất',
            'Ghế trước chỉnh điện 8 hướng + đệm lưng 4 hướng thoải mái đường dài',
            'Mâm 19 inch phay 2 tông màu + Full cam 360°, đá cốp, 13 loa'
          ],
          bestFor: 'Người yêu cảm giác lái thể thao chuẩn xe Đức và muốn giữ giá tốt nhất khi bán lại (xe lướt chênh giá rất hợp lý so với Plus).',
          specs: {
            powertrain: 'Xăng 2.0L I4 Turbo (N20 — Map công suất cao)',
            power: '228 HP / 350 Nm',
            transmission: 'Tự động ZF 8 cấp · Cầu sau (RWD)',
            dimensions: '4.973 × 1.900 × 1.500 mm (Trục 2.968 mm)',
            wheels: '19 inch phay 2 tông (245/40R19 trước · 275/35R19 sau)',
            exhaust: 'Ống xả kép thể thao',
            seats: 'Da Nappa cao cấp (Đen/Nâu/Be) · Chỉnh điện 8 hướng + bơm lưng 4 hướng',
            audio: '13 loa + Ampli rời',
            camera: 'Camera 360° + 6 cảm biến trước + Cảnh báo điểm mù',
            safety: '6 túi khí · ABS, EBD, ESC, TCS, HSA + Điểm mù',
            convenience: 'Cốp điện + Đá cốp · Sạc không dây · Rèm sau · Đèn viền nội thất',
            exterior: 'Kính sau tối màu · Viền kính & cột B mạ chrome',
            autoStartStop: 'Có (Tự động tắt máy tạm thời)',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        }
      ],
      specRows: [
        { key: 'powertrain', label: 'Động cơ', group: 'Vận hành' },
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành' },
        { key: 'transmission', label: 'Hộp số & Dẫn động', group: 'Vận hành' },
        { key: 'exhaust', label: 'Hệ thống ống xả', group: 'Vận hành' },
        { key: 'autoStartStop', label: 'Tắt máy tạm thời (Auto Start/Stop)', group: 'Vận hành' },
        { key: 'dimensions', label: 'Kích thước & Trục cơ sở', group: 'Ngoại thất' },
        { key: 'wheels', label: 'Kích thước mâm & lốp', group: 'Ngoại thất' },
        { key: 'exterior', label: 'Chi tiết ngoại thất', group: 'Ngoại thất' },
        { key: 'seats', label: 'Chất liệu & Chỉnh ghế trước', group: 'Nội thất & Tiện nghi' },
        { key: 'audio', label: 'Hệ thống âm thanh', group: 'Nội thất & Tiện nghi' },
        { key: 'convenience', label: 'Cốp điện & Tiện ích khoang lái', group: 'Nội thất & Tiện nghi' },
        { key: 'camera', label: 'Camera & Cảm biến hỗ trợ đỗ', group: 'An toàn' },
        { key: 'safety', label: 'Túi khí & An toàn chủ động', group: 'An toàn' },
        { key: 'warranty', label: 'Bảo hành chính hãng', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Kiểm tra lịch sử thay dầu hộp số ZF 8 cấp & rô-tuyn gầm',
          desc: 'Với xe Lux A lướt chạy trên 50.000 – 60.000 km, kỹ thuật viên Auto 28 luôn kiểm tra độ mượt chuyển số ZF, độ rơ cao su càng A/ro-tuyn cân bằng và độ kín phớt động cơ trong gói kiểm định 176 hạng mục.'
        },
        {
          title: 'Phân biệt nhanh Lux A Base độ lên Plus/Premium',
          desc: 'Nhiều xe Base trên thị trường được nâng cấp mâm 19 inch và cam 360 ngoài. Khi xem xe lướt cần đối chiếu số VIN/đăng kiểm (công suất 130 kW là Base/Plus, 170 kW là Premium), chất liệu da Nappa và nút chỉnh ghế 8 hướng + đệm lưng.'
        },
        {
          title: 'Lưu ý chi phí lốp 19 inch trên bản Premium',
          desc: 'Bản Premium dùng lốp trước/sau khác cỡ (245/40R19 và 275/35R19) bám đường tốt hơn hẳn khi chạy cao tốc; khi mua xe lướt nên kiểm tra date lốp và độ mòn đều 4 bánh để tránh phát sinh chi phí thay lốp sớm.'
        }
      ],
      faqs: [
        {
          q: 'Mua VinFast Lux A2.0 lướt nên chọn bản Base, Plus hay Premium?',
          a: 'Nếu ưu tiên chi phí đầu tư tối ưu và tự nâng cấp đồ chơi, bản Base là lựa chọn kinh tế. Nếu cần đủ camera 360°, cốp điện đá cốp và 13 loa cho gia đình, chọn bản Plus. Tuy nhiên ở thị trường xe lướt, chênh lệch giá giữa Plus và Premium không còn lớn như lúc mua mới, nên bản Premium (228 HP, da Nappa, mâm 19 inch) được đa số khách hàng tại Auto 28 ưu tiên chọn mua.'
        },
        {
          q: 'VinFast Lux A2.0 bản Plus và Premium khác nhau những điểm nào dễ nhận biết nhất?',
          a: '5 điểm khác biệt dễ thấy nhất trên Lux A2.0 Premium so với Plus là: công suất động cơ 228 HP (so với 174 HP), ống xả kép đối xứng, mâm 19 inch phay 2 tông màu, ghế bọc da Nappa chỉnh điện 8 hướng kèm đệm lưng 4 hướng và đèn viền trang trí nội thất.'
        },
        {
          q: 'Xe VinFast Lux A2.0 lướt mua tại Auto 28 có còn bảo hành chính hãng không?',
          a: 'Có. VinFast áp dụng chính sách bảo hành 10 năm hoặc 200.000 km (tùy điều kiện nào đến trước) cho toàn bộ dòng xe xăng Lux A2.0 trên toàn quốc. Mọi xe Lux A lướt tại Auto 28 đều bao test hãng 176 hạng mục và xác minh lịch sử bảo dưỡng trước khi bàn giao.'
        }
      ],
      relatedCompares: ['so-sanh-lux-sa', 'so-sanh-vf7', 'so-sanh-vf8']
    },

    'lux-sa': {
      slug: 'so-sanh-lux-sa',
      modelSlugs: ['lux-sa'],
      primaryShowroomSlug: 'lux-sa',
      valuationSlug: 'dinh-gia-lux-sa',
      modelName: 'VinFast Lux SA2.0',
      shortLabel: 'Lux SA2.0',
      segment: 'SUV 7 chỗ hạng E · Động cơ xăng 2.0L Turbo',
      yearsCovered: 'Đời 2019 – 2022',
      savingsLabel: 'Tiết kiệm 50% – 60% so với giá lăn bánh ban đầu',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781707843/inventory/dozwpz3ecfolh3efouce.jpg',
      pageTitle: 'So Sánh VinFast Lux SA2.0: Base, Plus & Full | Auto 28',
      metaDesc: 'So sánh 3 phiên bản SUV 7 chỗ VinFast Lux SA2.0 (Base, Plus, Full): dẫn động RWD vs AWD, treo khí nén, da Nappa, 13 loa & kinh nghiệm chọn xe lướt.',
      h1Html: 'So Sánh Các Phiên Bản <span class="text-gradient">VinFast Lux SA2.0</span>:<br>Base, Plus &amp; Full (Premium) Khác Gì?',
      directAnswer: 'Cả 3 phiên bản VinFast Lux SA2.0 (Base, Plus, Full/Premium) đều trang bị chung động cơ 2.0L Turbo 228 mã lực và hộp số ZF 8 cấp chuẩn Đức. Khác biệt cốt lõi nằm ở hệ dẫn động và trang bị: Base dùng cầu sau RWD (8 loa, cam lùi, cốp cơ), Plus thêm camera 360°, cốp điện đá cốp và 13 loa, còn bản Full/Premium nâng cấp lên dẫn động 2 cầu AWD, treo khí nén sau, mâm 20 inch và ghế da Nappa.',
      specNote: 'Thông số tiêu chuẩn VinFast Lux SA2.0 đời 2019–2022 (thị trường xe lướt thường gọi bản Cao cấp/Premium là bản Full).',
      trims: [
        {
          id: 'lux-sa-base',
          name: 'Lux SA2.0 Base',
          shortName: 'Base',
          badge: 'Giá lướt mềm nhất',
          tagline: 'SUV 7 chỗ 228 HP chuẩn Đức · Dễ chăm sóc, ít chi phí treo',
          recommended: false,
          matchKeywords: ['base', 'tiêu chuẩn'],
          highlights: [
            'Cùng động cơ 228 HP / 350 Nm & hộp số ZF 8 cấp như bản Full',
            'Dẫn động cầu sau (RWD), treo sau lò xo/thủy lực bền bỉ',
            '6 túi khí, màn hình 10.4 inch, mâm 19 inch lốp dày êm ái',
            'Phù hợp chạy phố & gia đình muốn tối ưu chi phí bảo dưỡng'
          ],
          bestFor: 'Khách hàng muốn sở hữu SUV 7 chỗ khung gầm chắc chắn, máy 228 HP với ngân sách mềm và chi phí bảo dưỡng đơn giản.',
          specs: {
            powertrain: 'Xăng 2.0L I4 Turbo (N20)',
            power: '228 HP / 350 Nm',
            drivetrain: 'Cầu sau (RWD) · Hộp số ZF 8 cấp',
            suspension: 'Treo trước tay đòn kép · Treo sau độc lập thủy lực',
            dimensions: '4.940 × 1.960 × 1.773 mm (7 chỗ · Trục 2.933 mm)',
            wheels: '19 inch (255/50R19)',
            seats: 'Da tổng hợp (Đen) · Chỉnh điện 4 hướng + cơ 2 hướng',
            audio: '8 loa tiêu chuẩn',
            camera: 'Camera lùi + Cảm biến sau',
            convenience: 'Cốp mở cơ · Không sạc không dây',
            exterior: 'Viền kính & cột B nhựa đen · Không giá nóc chrome',
            safety: '6 túi khí · ABS, EBD, ESC, TCS, HSA, Chống lật ROM, Hỗ trợ đổ đèo HDC',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        },
        {
          id: 'lux-sa-plus',
          name: 'Lux SA2.0 Plus',
          shortName: 'Plus',
          badge: 'Thực dụng gia đình',
          tagline: 'Thêm Cam 360°, đá cốp, 13 loa — Giữ treo thủy lực dễ nuôi',
          recommended: false,
          matchKeywords: ['plus', 'nâng cao'],
          highlights: [
            'Có sẵn Camera 360°, cảnh báo điểm mù & cảm biến trước',
            'Cốp đóng/mở điện + Đá cốp rảnh tay + Sạc không dây',
            'Âm thanh 13 loa + Ampli rời + Kính sau tối màu nguyên bản',
            'Treo sau thủy lực không lo chi phí thay bóng hơi khi xe nhiều tuổi'
          ],
          bestFor: 'Gia đình đi phố và đường trường cần đầy đủ cam 360, cốp điện, loa hay nhưng thích hệ thống treo cơ bền bỉ, ít lo bảo dưỡng.',
          specs: {
            powertrain: 'Xăng 2.0L I4 Turbo (N20)',
            power: '228 HP / 350 Nm',
            drivetrain: 'Cầu sau (RWD) · Hộp số ZF 8 cấp',
            suspension: 'Treo trước tay đòn kép · Treo sau độc lập thủy lực',
            dimensions: '4.940 × 1.960 × 1.773 mm (7 chỗ · Trục 2.933 mm)',
            wheels: '19 inch (255/50R19)',
            seats: 'Da tổng hợp (Đen) · Chỉnh điện 4 hướng + cơ 2 hướng',
            audio: '13 loa + Ampli rời',
            camera: 'Camera 360° + Cảm biến trước + Cảnh báo điểm mù',
            convenience: 'Cốp điện + Đá cốp · Sạc không dây · Kính sau tối màu',
            exterior: 'Viền kính & cột B mạ chrome',
            safety: '6 túi khí · Full hệ thống cân bằng, đổ đèo HDC + Điểm mù',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        },
        {
          id: 'lux-sa-full',
          name: 'Lux SA2.0 Full (Premium)',
          shortName: 'Full / Premium',
          badge: 'Full option AWD',
          tagline: '2 cầu AWD · Treo khí nén sau · Mâm 20 inch · Da Nappa',
          recommended: true,
          matchKeywords: ['full', 'pre', 'premium', 'cao cấp'],
          highlights: [
            'Dẫn động 2 cầu toàn thời gian AWD bám đường vượt trội khi trời mưa/đèo dốc',
            'Hệ thống treo sau khí nén tự cân bằng gầm êm ái khi chở đủ 7 người',
            'Ghế da Nappa cao cấp chỉnh điện 8 hướng + đệm lưng 4 hướng',
            'Mâm 20 inch bản lớn (lốp sau 315 mm) bệ vệ + Đèn viền nội thất'
          ],
          bestFor: 'Chủ xe thường xuyên đi xa, đèo dốc, chở gia đình đông người và yêu cầu trải nghiệm vận hành + ngoại hình bề thế cao cấp nhất.',
          specs: {
            powertrain: 'Xăng 2.0L I4 Turbo (N20)',
            power: '228 HP / 350 Nm',
            drivetrain: '2 cầu toàn thời gian (AWD) · Hộp số ZF 8 cấp',
            suspension: 'Treo trước tay đòn kép · Treo sau khí nén tự cân bằng',
            dimensions: '4.940 × 1.960 × 1.773 mm (7 chỗ · Trục 2.933 mm)',
            wheels: '20 inch 2 tông màu (275/40R20 trước · 315/35R20 sau)',
            seats: 'Da Nappa cao cấp (Đen/Nâu/Be) · Chỉnh điện 8 hướng + bơm lưng 4 hướng',
            audio: '13 loa + Ampli rời',
            camera: 'Camera 360° + Cảm biến trước + Cảnh báo điểm mù',
            convenience: 'Cốp điện + Đá cốp · Sạc không dây · Đèn viền nội thất · Auto Start/Stop',
            exterior: 'Viền kính, giá nóc & ốp cản chrome thể thao',
            safety: '6 túi khí · Full hệ thống cân bằng, đổ đèo HDC + Điểm mù + AWD',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        }
      ],
      specRows: [
        { key: 'powertrain', label: 'Động cơ', group: 'Vận hành' },
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành' },
        { key: 'drivetrain', label: 'Hệ dẫn động & Hộp số', group: 'Vận hành' },
        { key: 'suspension', label: 'Hệ thống treo', group: 'Vận hành' },
        { key: 'dimensions', label: 'Kích thước & Số chỗ', group: 'Ngoại thất' },
        { key: 'wheels', label: 'Kích thước mâm & lốp', group: 'Ngoại thất' },
        { key: 'exterior', label: 'Chi tiết ngoại thất', group: 'Ngoại thất' },
        { key: 'seats', label: 'Chất liệu & Chỉnh ghế trước', group: 'Nội thất & Tiện nghi' },
        { key: 'audio', label: 'Hệ thống âm thanh', group: 'Nội thất & Tiện nghi' },
        { key: 'convenience', label: 'Cốp điện & Tiện ích', group: 'Nội thất & Tiện nghi' },
        { key: 'camera', label: 'Camera & Cảm biến', group: 'An toàn' },
        { key: 'safety', label: 'Túi khí & An toàn chủ động', group: 'An toàn' },
        { key: 'warranty', label: 'Bảo hành chính hãng', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Kiểm tra kỹ 2 bầu hơi & bơm treo khí nén trên bản Full (Premium)',
          desc: 'Bản Full sở hữu treo sau khí nén rất êm, tuy nhiên khi mua xe lướt đời 2019–2021 cần test khả năng giữ độ cao gầm qua đêm và kiểm tra áp suất máy nén trong quy trình 176 hạng mục tại hãng.'
        },
        {
          title: 'Kiểm tra cầu trước & hộp số phụ trên hệ dẫn động AWD',
          desc: 'Bản Full AWD có thêm trục láp trước và hộp chia cầu; Auto 28 luôn nâng cầu kiểm tra khung gầm, phớt dầu cầu trước/sau và độ mòn đều của cặp lốp sau siêu rộng 315/35R20.'
        },
        {
          title: 'Ưu thế của cả 3 bản: đều chung máy 228 HP',
          desc: 'Khác với Lux A2.0 (Base/Plus chỉ 174 HP), cả 3 bản Lux SA2.0 đều đạt 228 mã lực ngay từ bản Base nên sức kéo và độ bốc khi đi đường trường gần như tương đồng.'
        }
      ],
      faqs: [
        {
          q: 'VinFast Lux SA2.0 bản Base có yếu hơn bản Full (Premium) không?',
          a: 'Không. Cả 3 phiên bản Base, Plus và Full (Premium) của VinFast Lux SA2.0 đều dùng chung động cơ 2.0L Turbo công suất 228 mã lực, mô-men xoắn 350 Nm và hộp số ZF 8 cấp. Sự khác biệt chính nằm ở dẫn động 2 cầu AWD, treo sau khí nén, mâm 20 inch và nội thất da Nappa trên bản Full.'
        },
        {
          q: 'Mua Lux SA2.0 lướt nên chọn bản Plus hay bản Full AWD?',
          a: 'Nếu chủ yếu di chuyển đường bằng trong đô thị và ưu tiên chi phí bảo dưỡng đơn giản (treo thủy lực, lốp 19 inch), bản Plus hoặc Base rất kinh tế. Nếu thường xuyên đi tỉnh, đèo dốc, chở đủ 7 người và thích dáng bệ vệ với mâm 20 inch cùng da Nappa, bản Full AWD vượt trội hơn hẳn.'
        },
        {
          q: 'Chi phí kiểm định và bảo hành Lux SA2.0 lướt tại Auto 28 như thế nào?',
          a: 'Tất cả xe Lux SA2.0 lướt tại Auto 28 đều được bao test 176 hạng mục tại xưởng dịch vụ chính hãng VinFast (kiểm tra khung gầm, động cơ, hộp số ZF, bóng hơi treo khí nén) và tiếp nối chính sách bảo hành chính hãng 10 năm hoặc 200.000 km.'
        }
      ],
      relatedCompares: ['so-sanh-lux-a', 'so-sanh-vf9', 'so-sanh-limo-mpv7']
    },

    'fadil': {
      slug: 'so-sanh-fadil',
      modelSlugs: ['fadil'],
      primaryShowroomSlug: 'fadil',
      valuationSlug: 'dinh-gia-fadil',
      modelName: 'VinFast Fadil',
      shortLabel: 'Fadil',
      segment: 'Hatchback đô thị hạng A · Máy xăng 1.4L CVT',
      yearsCovered: 'Đời 2019 – 2022',
      savingsLabel: 'Tiết kiệm 35% – 45% so với giá lăn bánh ban đầu',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709008/inventory/nqkaqbyzvfqqitb3hvdo.jpg',
      pageTitle: 'So Sánh VinFast Fadil: Base, Nâng Cao & Cao Cấp | Auto 28',
      metaDesc: 'So sánh 3 phiên bản VinFast Fadil (Tiêu chuẩn, Nâng cao, Cao cấp): 2 vs 6 túi khí, màn 7 inch, camera lùi, điều hòa tự động & cách chọn xe lướt.',
      h1Html: 'So Sánh Các Phiên Bản <span class="text-gradient">VinFast Fadil</span>:<br>Tiêu Chuẩn, Nâng Cao &amp; Cao Cấp',
      directAnswer: 'Cả 3 phiên bản VinFast Fadil (Tiêu chuẩn, Nâng cao, Cao cấp) đều dùng chung động cơ 1.4L 98 mã lực mạnh nhất phân khúc A, hộp số CVT, ghế da và hệ thống cân bằng điện tử ESC + chống lật ROM. Bản Nâng cao bổ sung màn hình cảm ứng 7 inch, camera lùi, vô lăng bọc da và mâm 2 tông màu; bản Cao cấp nâng lên 6 túi khí, điều hòa tự động và đèn định vị/hậu LED.',
      specNote: 'Thông số tiêu chuẩn VinFast Fadil đời 2019–2022. Trên thị trường xe lướt, phần lớn xe bản Tiêu chuẩn đã được chủ cũ lắp sẵn màn hình Android và camera lùi.',
      trims: [
        {
          id: 'fadil-base',
          name: 'Fadil Tiêu Chuẩn (Base)',
          shortName: 'Tiêu chuẩn',
          badge: 'Phổ biến nhất',
          tagline: 'Máy 1.4L + Cân bằng điện tử ESC · Thanh khoản cực nhanh',
          recommended: true,
          matchKeywords: ['base', 'tiêu chuẩn'],
          highlights: [
            'Động cơ 1.4L 98 HP + hộp số CVT giống hệt bản Cao cấp',
            'Trang bị sẵn cân bằng điện tử ESC, chống lật ROM, khởi hành ngang dốc',
            'Ghế bọc da tổng hợp sẵn theo xe, khung gầm chắc chắn bậc nhất hạng A',
            'Xe lướt đa số đã được chủ cũ lên sẵn màn hình Android + cam lùi + phim 3M'
          ],
          bestFor: 'Người mua xe lần đầu, chạy đô thị hàng ngày cần xe gọn, bốc, cực kỳ giữ giá và dễ chọn xe đẹp ODO thấp.',
          specs: {
            powertrain: 'Xăng 1.4L I4 (98 HP / 128 Nm)',
            transmission: 'Hộp số vô cấp CVT · Cầu trước (FWD)',
            dimensions: '3.676 × 1.632 × 1.495 mm (5 chỗ)',
            airbags: '2 túi khí trước',
            screen: 'Đài Radio cơ bản (không màn cảm ứng zin)',
            camera: 'Không có sẵn theo xe (thường đã độ kèm màn Android)',
            ac: 'Điều hòa chỉnh cơ',
            steering: 'Vô lăng nhựa urethane cơ bản',
            wheels: 'Mâm hợp kim 15 inch 1 tông màu',
            lighting: 'Đèn chiếu sáng & đèn hậu Halogen',
            safety: 'ABS, EBD, ESC, TCS, HSA, Chống lật ROM',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        },
        {
          id: 'fadil-plus',
          name: 'Fadil Nâng Cao (Plus)',
          shortName: 'Nâng cao',
          badge: 'Đủ đồ nguyên bản',
          tagline: 'Màn 7" Apple CarPlay · Camera lùi · Vô lăng da zin',
          recommended: false,
          matchKeywords: ['plus', 'nâng cao'],
          highlights: [
            'Màn hình cảm ứng 7 inch zin hỗ trợ Apple CarPlay / Android Auto',
            'Camera lùi + cảm biến lùi + tự động khóa cửa khi di chuyển',
            'Vô lăng bọc da tích hợp phím điều khiển âm thanh/đàm thoại',
            'Mâm 15 inch phay 2 tông màu thể thao + 2 cổng USB'
          ],
          bestFor: 'Khách thích giữ xe nguyên bản 100% không muốn độ chế màn hình ngoài nhưng vẫn cần màn hình cảm ứng và camera lùi.',
          specs: {
            powertrain: 'Xăng 1.4L I4 (98 HP / 128 Nm)',
            transmission: 'Hộp số vô cấp CVT · Cầu trước (FWD)',
            dimensions: '3.676 × 1.632 × 1.495 mm (5 chỗ)',
            airbags: '2 túi khí trước',
            screen: 'Màn hình cảm ứng 7 inch · Apple CarPlay / Android Auto',
            camera: 'Camera lùi + Cảm biến hỗ trợ đỗ xe sau',
            ac: 'Điều hòa chỉnh cơ',
            steering: 'Vô lăng bọc da tích hợp phím điều khiển',
            wheels: 'Mâm hợp kim 15 inch phay 2 tông màu',
            lighting: 'Đèn chiếu sáng & đèn hậu Halogen',
            safety: 'ABS, EBD, ESC, TCS, HSA, Chống lật ROM + Khóa cửa tự động',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        },
        {
          id: 'fadil-pre',
          name: 'Fadil Cao Cấp (Premium)',
          shortName: 'Cao cấp',
          badge: 'An toàn 6 túi khí',
          tagline: '6 túi khí · Điều hòa tự động · Đèn LED định vị & hậu',
          recommended: false,
          matchKeywords: ['pre', 'premium', 'cao cấp', 'full'],
          highlights: [
            'Nâng cấp lên 6 túi khí — vượt trội hầu hết xe hạng A cùng đời',
            'Điều hòa tự động tích hợp cảm biến độ ẩm mát sâu, dễ chịu',
            'Đèn định vị ban ngày LED + cụm đèn hậu LED nổi bật ban đêm',
            'Có cảnh báo chống trộm & đủ màn 7 inch, cam lùi, vô lăng da'
          ],
          bestFor: 'Gia đình nhỏ, phụ nữ lái xe đưa đón con ưu tiên tối đa an toàn 6 túi khí và điều hòa tự động.',
          specs: {
            powertrain: 'Xăng 1.4L I4 (98 HP / 128 Nm)',
            transmission: 'Hộp số vô cấp CVT · Cầu trước (FWD)',
            dimensions: '3.676 × 1.632 × 1.495 mm (5 chỗ)',
            airbags: '6 túi khí (trước, hông, rèm)',
            screen: 'Màn hình cảm ứng 7 inch · Apple CarPlay / Android Auto',
            camera: 'Camera lùi + Cảm biến hỗ trợ đỗ xe sau',
            ac: 'Điều hòa tự động có cảm biến độ ẩm',
            steering: 'Vô lăng bọc da tích hợp phím điều khiển',
            wheels: 'Mâm hợp kim 15 inch phay 2 tông màu',
            lighting: 'Đèn định vị ban ngày LED · Đèn hậu LED',
            safety: '6 túi khí · ESC, ROM, HSA, Cảnh báo chống trộm',
            warranty: 'Bảo hành hãng 10 năm / 200.000 km'
          }
        }
      ],
      specRows: [
        { key: 'powertrain', label: 'Động cơ & Công suất', group: 'Vận hành' },
        { key: 'transmission', label: 'Hộp số & Dẫn động', group: 'Vận hành' },
        { key: 'dimensions', label: 'Kích thước & Số chỗ', group: 'Ngoại thất' },
        { key: 'wheels', label: 'Mâm xe', group: 'Ngoại thất' },
        { key: 'lighting', label: 'Hệ thống chiếu sáng', group: 'Ngoại thất' },
        { key: 'airbags', label: 'Số túi khí', group: 'An toàn' },
        { key: 'camera', label: 'Camera & Cảm biến lùi', group: 'An toàn' },
        { key: 'safety', label: 'Công nghệ an toàn chủ động', group: 'An toàn' },
        { key: 'screen', label: 'Màn hình giải trí', group: 'Nội thất & Tiện nghi' },
        { key: 'ac', label: 'Hệ thống điều hòa', group: 'Nội thất & Tiện nghi' },
        { key: 'steering', label: 'Vô lăng', group: 'Nội thất & Tiện nghi' },
        { key: 'warranty', label: 'Bảo hành chính hãng', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Kiểm tra dầu hộp số CVT và cao su chân máy',
          desc: 'Fadil sử dụng hộp số CVT mượt và bền khi bảo dưỡng đúng định kỳ 40.000 km. Auto 28 luôn kiểm tra lịch sử thay dầu hộp số, độ rung chân máy khi vào số D và quét mã lỗi OBD-II.'
        },
        {
          title: 'Giá trị phụ kiện đã lên trên bản Tiêu chuẩn',
          desc: 'Fadil bản Tiêu chuẩn chiếm tỷ lệ lớn nhất trên thị trường xe lướt và đa phần đã được lên sẵn màn hình Android, đèn bi LED, đề nổ từ xa, cảm biến áp suất lốp — rất lợi chi phí cho người mua lại.'
        },
        {
          title: 'Phân biệt nhanh bản Cao cấp bằng số túi khí và cụm điều hòa',
          desc: 'Bản Cao cấp có tem SRS Airbag trên cột B/C (6 túi khí) và cụm nút điều hòa tự động kèm màn hình nhỏ, khác biệt hoàn toàn với 3 núm xoay cơ trên bản Tiêu chuẩn và Nâng cao.'
        }
      ],
      faqs: [
        {
          q: 'VinFast Fadil bản Tiêu chuẩn và Nâng cao khác nhau chủ yếu ở điểm nào?',
          a: 'Hai phiên bản dùng chung động cơ 1.4L, hộp số CVT, 2 túi khí và cân bằng điện tử ESC. Bản Nâng cao hơn bản Tiêu chuẩn ở màn hình cảm ứng 7 inch có Apple CarPlay/Android Auto, camera lùi kèm cảm biến, vô lăng bọc da tích hợp nút bấm và mâm 15 inch 2 tông màu.'
        },
        {
          q: 'Nên mua Fadil lướt bản Tiêu chuẩn hay cố lên bản Cao cấp?',
          a: 'Nếu ưu tiên an toàn 6 túi khí và điều hòa tự động nguyên bản, bản Cao cấp rất đáng chọn nhưng nguồn xe lướt ít hơn. Nếu muốn nhiều lựa chọn xe đẹp ODO thấp và tiết kiệm ngân sách, bản Tiêu chuẩn (nhiều xe đã gắn sẵn màn hình Android, bi LED, cam lùi) có tính thanh khoản cao nhất.'
        },
        {
          q: 'VinFast Fadil ngừng sản xuất rồi có dễ tìm phụ tùng và còn bảo hành không?',
          a: 'Hoàn toàn yên tâm. VinFast cam kết duy trì phụ tùng thay thế và thực hiện bảo hành chính hãng 10 năm hoặc 200.000 km cho toàn bộ xe Fadil tại hệ thống xưởng dịch vụ VinFast trên toàn quốc.'
        }
      ],
      relatedCompares: ['so-sanh-vf6', 'so-sanh-lux-a', 'so-sanh-lux-sa']
    },

    'vf6': {
      slug: 'so-sanh-vf6',
      modelSlugs: ['vf6'],
      primaryShowroomSlug: 'vf6',
      valuationSlug: 'dinh-gia-vf6',
      modelName: 'VinFast VF 6',
      shortLabel: 'VF 6',
      segment: 'B-SUV Điện Gia Đình · Pin 59.6 kWh',
      yearsCovered: 'Đời 2023 – 2027',
      savingsLabel: 'Tiết kiệm 15% – 25% so với giá lăn bánh xe mới',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709177/inventory/ci5f0omtx7mjovhtvya8.jpg',
      pageTitle: 'So Sánh VinFast VF 6 Eco & Plus: Chọn Bản Nào? | Auto 28',
      metaDesc: 'So sánh VinFast VF 6 Eco và VF 6 Plus: công suất 174 vs 201 HP, gói ADAS, màn hình HUD, camera 360°, mâm 17 vs 19 inch & kinh nghiệm mua VF 6 lướt.',
      h1Html: 'So Sánh <span class="text-gradient">VinFast VF 6 Eco &amp; Plus</span>:<br>Khác Nhau Gì &amp; Nên Mua Bản Nào?',
      directAnswer: 'VinFast VF 6 Eco và VF 6 Plus dùng chung kích thước B-SUV, pin 59.6 kWh và màn hình 12.9 inch. VF 6 Plus mạnh hơn (201 HP / 310 Nm so với 174 HP / 250 Nm trên Eco) và vượt trội về công nghệ với gói trợ lái ADAS đầy đủ, màn hình HUD kính lái, camera 360°, 8 túi khí, mâm 19 inch, ghế lái chỉnh điện + làm mát ghế và điều hòa 2 vùng. Mua VF 6 lướt tại Auto 28 giúp tiết kiệm 15% – 25% so với xe mới.',
      specNote: 'Thông số tiêu chuẩn VinFast VF 6 đời 2023–2027. Một số tính năng trợ lái và số túi khí có thể khác nhẹ theo lô sản xuất và bản cập nhật phần mềm của hãng.',
      trims: [
        {
          id: 'vf6-eco',
          name: 'VinFast VF 6 Eco',
          shortName: 'VF 6 Eco',
          badge: 'Kinh tế · Đi xa hơn',
          tagline: '174 HP · Mâm 17 inch êm ái · Quãng đường nhỉnh hơn bản Plus',
          recommended: false,
          matchKeywords: ['eco'],
          highlights: [
            'Dùng chung khối pin 59.6 kWh nhưng quãng đường đi xa hơn bản Plus (~18–20 km)',
            'Động cơ điện 174 HP / 250 Nm bốc hơn hẳn xe xăng hạng B cùng tầm',
            'Mâm 17 inch lốp dày chạy êm qua gờ giảm tốc, chi phí thay lốp rẻ hơn',
            'Vẫn có màn hình trung tâm 12.9 inch, trợ lý ảo ViVi, sạc nhanh ~25 phút'
          ],
          bestFor: 'Gia đình trẻ chạy đô thị, muốn xe điện rộng rãi trục cơ sở 2.730 mm, tối ưu ngân sách và thích lốp dày đi êm.',
          specs: {
            power: '174 HP (130 kW) / 250 Nm',
            drivetrain: '1 mô-tơ cầu trước (FWD)',
            battery: '59.6 kWh (Xe mua pin / Xe thuê pin tùy xe)',
            range: '~399 km (WLTP) / ~480 km (NEDC)',
            fastCharge: '~25 phút (10% – 70% DC)',
            dimensions: '4.238 × 1.820 × 1.594 mm (Trục 2.730 mm)',
            wheels: '17 inch',
            hud: 'Không có màn hình HUD',
            adas: 'Cơ bản (Kiểm soát hành trình, cảnh báo an toàn tiêu chuẩn)',
            camera: 'Camera lùi',
            airbags: '4 túi khí (tùy lô nâng cấp)',
            seats: 'Ghế da chỉnh cơ · Điều hòa tự động 1 vùng',
            audio: '6 loa · Màn hình trung tâm 12.9 inch',
            warranty: 'Xe 7 năm / 160.000 km · Pin 8 năm / 160.000 km'
          }
        },
        {
          id: 'vf6-plus',
          name: 'VinFast VF 6 Plus',
          shortName: 'VF 6 Plus',
          badge: 'Full ADAS & Tiện nghi',
          tagline: '201 HP · ADAS cấp độ 2 · HUD kính lái · Camera 360° · 8 túi khí',
          recommended: true,
          matchKeywords: ['plus'],
          highlights: [
            'Động cơ 201 HP / 310 Nm mạnh mẽ, vượt xe trên cao tốc nhẹ nhàng',
            'Gói trợ lái nâng cao ADAS (giữ làn, ga thích ứng, phanh khẩn cấp tự động)',
            'Màn hình HUD hắt kính lái + Camera 360° + 8 túi khí an toàn tối đa',
            'Ghế lái chỉnh điện 8 hướng, thông gió làm mát ghế trước, điều hòa 2 vùng, mâm 19"'
          ],
          bestFor: 'Gia đình thường xuyên chạy cao tốc/đi tỉnh muốn đầy đủ ADAS, HUD, làm mát ghế mùa nóng và ngoại hình thể thao mâm 19 inch.',
          specs: {
            power: '201 HP (150 kW) / 310 Nm',
            drivetrain: '1 mô-tơ cầu trước (FWD)',
            battery: '59.6 kWh (Xe mua pin / Xe thuê pin tùy xe)',
            range: '~381 km (WLTP) / ~460 km (NEDC)',
            fastCharge: '~25 phút (10% – 70% DC)',
            dimensions: '4.238 × 1.820 × 1.594 mm (Trục 2.730 mm)',
            wheels: '19 inch thể thao',
            hud: 'Có màn hình HUD hắt kính lái',
            adas: 'Đầy đủ ADAS cấp độ 2 (Giữ làn, ACC, AEB, cảnh báo điểm mù...)',
            camera: 'Camera 360° toàn cảnh',
            airbags: '8 túi khí',
            seats: 'Ghế lái chỉnh điện 8 hướng · Thông gió ghế trước · Điều hòa 2 vùng PM1.0',
            audio: '8 loa · Màn hình trung tâm 12.9 inch',
            warranty: 'Xe 7 năm / 160.000 km · Pin 8 năm / 160.000 km'
          }
        }
      ],
      specRows: [
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành & Pin' },
        { key: 'drivetrain', label: 'Hệ dẫn động', group: 'Vận hành & Pin' },
        { key: 'battery', label: 'Dung lượng pin', group: 'Vận hành & Pin' },
        { key: 'range', label: 'Quãng đường công bố', group: 'Vận hành & Pin' },
        { key: 'fastCharge', label: 'Thời gian sạc nhanh DC', group: 'Vận hành & Pin' },
        { key: 'dimensions', label: 'Kích thước & Trục cơ sở', group: 'Ngoại thất' },
        { key: 'wheels', label: 'Kích thước mâm', group: 'Ngoại thất' },
        { key: 'hud', label: 'Màn hình HUD kính lái', group: 'Công nghệ & An toàn' },
        { key: 'adas', label: 'Gói trợ lái ADAS', group: 'Công nghệ & An toàn' },
        { key: 'camera', label: 'Hệ thống camera', group: 'Công nghệ & An toàn' },
        { key: 'airbags', label: 'Số túi khí', group: 'Công nghệ & An toàn' },
        { key: 'seats', label: 'Ghế ngồi & Điều hòa', group: 'Nội thất' },
        { key: 'audio', label: 'Màn hình & Âm thanh', group: 'Nội thất' },
        { key: 'warranty', label: 'Bảo hành chính hãng (xe cá nhân)', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Đọc chỉ số sức khỏe pin SOH trực tiếp từ BMS',
          desc: 'Với VF 6 lướt đời 2023–2027, Auto 28 luôn quét cổng OBD-II kiểm tra SOH pin (ưu tiên ≥ 94%), kiểm tra vỏ bảo vệ cụm pin gầm xe không cạ móp và xác minh cổng sạc nhanh CCS2.'
        },
        {
          title: 'Kiểm tra phiên bản phần mềm (Firmware) và hiệu chuẩn ADAS trên bản Plus',
          desc: 'Bản Plus có hệ thống radar và camera trước phục vụ ADAS; cần chạy thử thực tế chế độ giữ làn, cảnh báo điểm mù và xác nhận xe đã cập nhật bản phần mềm ổn định mới nhất tại xưởng VinFast.'
        },
        {
          title: 'Xác nhận rõ hình thức Xe mua pin hay Xe thuê pin',
          desc: 'VF 6 lướt có cả Xe mua pin (đầy đủ hóa đơn pin, tiếp nối bảo hành pin 8 năm / 160.000 km) và Xe thuê pin (được Auto 28 sang tên hợp đồng pin chính chủ trong 24h).'
        }
      ],
      faqs: [
        {
          q: 'VinFast VF 6 Eco và VF 6 Plus khác nhau những điểm lớn nhất nào?',
          a: 'VF 6 Plus vượt trội hơn VF 6 Eco ở 6 điểm chính: công suất mạnh hơn (201 HP so với 174 HP), có gói trợ lái ADAS cấp độ 2, màn hình HUD hắt kính lái, camera 360°, 8 túi khí, mâm 19 inch cùng ghế lái chỉnh điện có thông gió và điều hòa 2 vùng.'
        },
        {
          q: 'Chạy gia đình trong thành phố nên chọn VF 6 Eco hay VF 6 Plus lướt?',
          a: 'Nếu chủ yếu di chuyển nội đô và ưu tiên ngân sách tiết kiệm cùng lốp 17 inch êm ái, VF 6 Eco đã rất rộng rãi và đủ mạnh (174 HP). Nếu thường xuyên đi cao tốc cuối tuần hoặc thích công nghệ HUD, camera 360° và ghế làm mát, VF 6 Plus lướt mang lại trải nghiệm trọn vẹn hơn.'
        },
        {
          q: 'Bảo hành xe và pin VinFast VF 6 lướt được áp dụng bao lâu?',
          a: 'Với xe sử dụng cá nhân, VinFast VF 6 tiếp nối chính sách bảo hành chính hãng 7 năm hoặc 160.000 km cho xe và 8 năm hoặc 160.000 km cho pin cao áp trên Sổ bảo hành điện tử (xe từng chạy dịch vụ thương mại áp dụng mốc 3 năm hoặc 100.000 km theo quy định hãng).'
        }
      ],
      relatedCompares: ['so-sanh-vf7', 'so-sanh-vf8', 'so-sanh-fadil']
    },

    'vf7': {
      slug: 'so-sanh-vf7',
      modelSlugs: ['vf7'],
      primaryShowroomSlug: 'vf7',
      valuationSlug: 'dinh-gia-vf7',
      modelName: 'VinFast VF 7',
      shortLabel: 'VF 7',
      segment: 'C-SUV Điện Thể Thao · 1 Cầu FWD & 2 Cầu AWD',
      yearsCovered: 'Đời 2024 – 2027',
      savingsLabel: 'Tiết kiệm 15% – 25% so với giá lăn bánh xe mới',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709448/inventory/ewa3yyqts4rhldte2buv.jpg',
      pageTitle: 'So Sánh VinFast VF 7 Eco, Plus AWD & Hỏa Long | Auto 28',
      metaDesc: 'So sánh VinFast VF 7 Eco, Plus AWD và Hỏa Long Độc Bản: 174 vs 349 HP, pin 59.6 vs 75.3 kWh, ADAS, trần kính & kinh nghiệm chọn VF 7 lướt.',
      h1Html: 'So Sánh <span class="text-gradient">VinFast VF 7 Eco, Plus &amp; Hỏa Long</span>:<br>Khác Biệt Sức Mạnh &amp; Trang Bị',
      directAnswer: 'VinFast VF 7 có sự phân hóa rất rõ giữa bản Eco và bản Plus AWD. VF 7 Eco dùng 1 mô-tơ cầu trước 174 HP, pin 59.6 kWh (~375 km WLTP) và 6 túi khí; trong khi VF 7 Plus nâng lên 2 mô-tơ 2 cầu AWD công suất gấp đôi 349 HP (0–100 km/h trong 5.8 giây), pin lớn 75.3 kWh (~431 km WLTP), 8 túi khí, đầy đủ ADAS, camera 360°, cốp điện và tùy chọn trần kính toàn cảnh hoặc bản giới hạn Hỏa Long Độc Bản.',
      specNote: 'Thông số tiêu chuẩn VinFast VF 7 đời 2024–2027. Bản VF 7 Plus có 2 tùy chọn trần thép và trần kính toàn cảnh; bản Hỏa Long Độc Bản sản xuất giới hạn 68 chiếc trên nền tảng VF 7 Plus AWD.',
      trims: [
        {
          id: 'vf7-eco',
          name: 'VinFast VF 7 Eco',
          shortName: 'VF 7 Eco',
          badge: 'Thiết kế đẹp · Giá mềm',
          tagline: 'Ngoại hình C-SUV thể thao · 174 HP cầu trước · Màn HUD sẵn',
          recommended: false,
          matchKeywords: ['eco'],
          highlights: [
            'Giữ nguyên thiết kế C-SUV thể thao rộng rãi (trục cơ sở 2.840 mm)',
            'Đã có sẵn màn hình 12.9 inch + màn hình HUD hắt kính lái + mâm 19 inch',
            'Động cơ 174 HP / 250 Nm mượt mà, đủ dùng hàng ngày trong phố',
            'Giá lướt mềm hơn bản Plus đáng kể, dễ tiếp cận nhất phân khúc C-SUV'
          ],
          bestFor: 'Khách yêu thiết kế thể thao cá tính của VF 7, chạy chủ yếu trong đô thị và muốn tối ưu ngân sách ở mức C-SUV giá tốt.',
          specs: {
            power: '174 HP (130 kW) / 250 Nm',
            drivetrain: '1 mô-tơ cầu trước (FWD)',
            acceleration: '~10 giây (0 – 100 km/h)',
            battery: '59.6 kWh (Xe mua pin / Xe thuê pin tùy xe)',
            range: '~375 km (WLTP)',
            wheels: '19 inch',
            roof: 'Trần thép tiêu chuẩn',
            adas: 'An toàn cơ bản (Kiểm soát hành trình, cảm biến cơ bản)',
            camera: 'Camera lùi',
            airbags: '6 túi khí',
            seats: 'Ghế da chỉnh cơ · Không thông gió ghế',
            convenience: 'Màn 12.9" + HUD · Cốp mở cơ · 6 loa · Điều hòa 1 vùng',
            special: 'Phiên bản tiêu chuẩn',
            warranty: 'Xe 7 năm / 160.000 km · Pin 8 năm / 160.000 km'
          }
        },
        {
          id: 'vf7-plus',
          name: 'VinFast VF 7 Plus AWD',
          shortName: 'VF 7 Plus',
          badge: 'Best-Seller · 349 HP',
          tagline: '2 cầu AWD 349 HP · Pin lớn 75.3 kWh · Full ADAS & Cam 360°',
          recommended: true,
          matchKeywords: ['plus'],
          highlights: [
            '2 mô-tơ 2 cầu AWD công suất 349 HP / 500 Nm (0–100 km/h chỉ 5.8s)',
            'Pin lớn 75.3 kWh chạy xa tới ~431 km (WLTP) — đi đường dài rất nhàn',
            'Full gói trợ lái ADAS (25 tính năng) + Camera 360° + 8 túi khí',
            'Mâm 20 inch, cốp điện, ghế lái chỉnh điện + làm mát, tùy chọn trần kính'
          ],
          bestFor: 'Người muốn trải nghiệm trọn vẹn sức mạnh 349 HP, 2 cầu bám đường, pin đi xa và đầy đủ công nghệ an toàn cao cấp nhất.',
          specs: {
            power: '349 HP (260 kW) / 500 Nm',
            drivetrain: '2 mô-tơ · 2 cầu toàn thời gian (AWD)',
            acceleration: '5.8 giây (0 – 100 km/h)',
            battery: '75.3 kWh (Xe mua pin / Xe thuê pin tùy xe)',
            range: '~431 km (WLTP)',
            wheels: '20 inch thể thao',
            roof: 'Tùy chọn Trần thép hoặc Trần kính toàn cảnh',
            adas: 'Full ADAS cấp độ 2 (Giữ làn, ACC, phanh khẩn cấp, điểm mù...)',
            camera: 'Camera 360° toàn cảnh',
            airbags: '8 túi khí',
            seats: 'Ghế lái chỉnh điện 8 hướng · Thông gió ghế trước',
            convenience: 'Màn 12.9" + HUD · Cốp điện · 8 loa · Điều hòa 2 vùng',
            special: '2 tùy chọn: Trần thép / Trần kính toàn cảnh',
            warranty: 'Xe 7 năm / 160.000 km · Pin 8 năm / 160.000 km'
          }
        },
        {
          id: 'vf7-hoalong',
          name: 'VF 7 Hỏa Long Độc Bản',
          shortName: 'Hỏa Long',
          badge: 'Giới hạn 68 chiếc',
          tagline: 'Phiên bản sưu tầm đánh số thứ tự · Full cấu hình Plus AWD',
          recommended: false,
          matchKeywords: ['hỏa long', 'hoả long', 'hoa long'],
          highlights: [
            'Giới hạn chỉ 68 xe trên toàn quốc, đánh số thứ tự độc bản',
            'Phối màu ngoại thất đặc biệt + mâm 20 inch đen + cùm phanh đỏ thể thao',
            'Thừa hưởng trọn vẹn 349 HP AWD, pin 75.3 kWh và full ADAS bản Plus',
            'Tính sưu tầm và độ nhận diện cao bậc nhất trong dòng VF 7 lướt'
          ],
          bestFor: 'Khách hàng thích sự độc đáo, khác biệt không đụng hàng, muốn bản mạnh nhất với gói ngoại thất thể thao chính hãng.',
          specs: {
            power: '349 HP (260 kW) / 500 Nm',
            drivetrain: '2 mô-tơ · 2 cầu toàn thời gian (AWD)',
            acceleration: '5.8 giây (0 – 100 km/h)',
            battery: '75.3 kWh (Xe mua pin chính hãng)',
            range: '~431 km (WLTP)',
            wheels: '20 inch sơn đen + Cùm phanh màu đỏ đặc trưng',
            roof: 'Trần thép / Cấu hình đặc biệt Hỏa Long',
            adas: 'Full ADAS cấp độ 2 (25 tính năng trợ lái)',
            camera: 'Camera 360° toàn cảnh',
            airbags: '8 túi khí',
            seats: 'Ghế lái chỉnh điện 8 hướng · Thông gió ghế trước',
            convenience: 'Màn 12.9" + HUD · Cốp điện · 8 loa · Điều hòa 2 vùng',
            special: 'Bản giới hạn 68 chiếc · Bộ nhận diện Hỏa Long Độc Bản',
            warranty: 'Xe 7 năm / 160.000 km · Pin 8 năm / 160.000 km'
          }
        }
      ],
      specRows: [
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành & Pin' },
        { key: 'drivetrain', label: 'Hệ dẫn động', group: 'Vận hành & Pin' },
        { key: 'acceleration', label: 'Tăng tốc 0 – 100 km/h', group: 'Vận hành & Pin' },
        { key: 'battery', label: 'Dung lượng pin khả dụng', group: 'Vận hành & Pin' },
        { key: 'range', label: 'Quãng đường công bố (WLTP)', group: 'Vận hành & Pin' },
        { key: 'wheels', label: 'Kích thước mâm xe', group: 'Ngoại thất' },
        { key: 'roof', label: 'Thiết kế trần xe', group: 'Ngoại thất' },
        { key: 'adas', label: 'Gói trợ lái ADAS', group: 'Công nghệ & An toàn' },
        { key: 'camera', label: 'Hệ thống camera', group: 'Công nghệ & An toàn' },
        { key: 'airbags', label: 'Số túi khí', group: 'Công nghệ & An toàn' },
        { key: 'seats', label: 'Ghế ngồi', group: 'Nội thất' },
        { key: 'convenience', label: 'Tiện nghi & Âm thanh', group: 'Nội thất' },
        { key: 'special', label: 'Điểm nhận diện phiên bản', group: 'Khác biệt' },
        { key: 'warranty', label: 'Bảo hành chính hãng (xe cá nhân)', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Phân biệt nhanh VF 7 Plus trần thép vs trần kính khi đi nắng TP.HCM',
          desc: 'Bản trần kính mang lại không gian thoáng và thẩm mỹ sang trọng; khi mua xe lướt nên kiểm tra xem chủ cũ đã dán phim cách nhiệt gốm (Ceramic) cho kính trần và có rèm che nắng kèm theo chưa.'
        },
        {
          title: 'Kiểm tra mâm 20 inch và độ cân bằng hệ truyền động AWD',
          desc: 'Do bản Plus có mô-men xoắn 500 Nm rất bốc, Auto 28 luôn kiểm tra kỹ độ mòn lốp 20 inch, kiểm tra vết cạ vỉa mâm, đo cân bằng cell pin cao áp và quét toàn bộ hệ thống radar ADAS.'
        },
        {
          title: 'Kiểm tra lịch sử cập nhật phần mềm & cổng sạc CCS2',
          desc: 'Các xe VF 7 siêu lướt (nhiều chiếc ODO chỉ vài nghìn km) được kiểm tra trực tiếp tại xưởng VinFast 176 hạng mục và xác minh Sổ bảo hành điện tử còn nguyên thời hạn.'
        }
      ],
      faqs: [
        {
          q: 'VinFast VF 7 Eco và VF 7 Plus khác nhau đáng tiền nhất ở điểm nào?',
          a: 'Khác biệt lớn nhất là hệ truyền động và pin: VF 7 Plus mạnh gấp đôi (349 HP 2 cầu AWD so với 174 HP 1 cầu FWD), dung lượng pin lớn hơn (75.3 kWh đi xa ~431 km so với 59.6 kWh ~375 km), đồng thời có thêm full gói ADAS, camera 360°, 8 túi khí, cốp điện, làm mát ghế và mâm 20 inch.'
        },
        {
          q: 'VF 7 Hỏa Long Độc Bản có gì khác so với VF 7 Plus thông thường?',
          a: 'VF 7 Hỏa Long Độc Bản được phát triển trên nền tảng full cấu hình VF 7 Plus AWD (349 HP, pin 75.3 kWh, full ADAS), nhưng sản xuất giới hạn chỉ 68 xe toàn quốc với gói phối màu đặc biệt, mâm 20 inch đen, cùm phanh màu đỏ và dấu ấn đánh số thứ tự độc bản.'
        },
        {
          q: 'Nên mua VF 6 Plus hay VF 7 Eco khi ngân sách lướt gần tương đương?',
          a: 'Nếu ưu tiên công nghệ hỗ trợ lái ADAS, camera 360°, 8 túi khí và ghế làm mát, VF 6 Plus lợi thế hơn về trang bị. Nếu ưu tiên thân xe rộng rãi cỡ C-SUV, dáng thể thao bề thế và đã có sẵn màn hình HUD, VF 7 Eco là lựa chọn nổi bật hơn.'
        }
      ],
      relatedCompares: ['so-sanh-vf6', 'so-sanh-vf8', 'so-sanh-lux-a']
    },

    'vf8': {
      slug: 'so-sanh-vf8',
      modelSlugs: ['vf8'],
      primaryShowroomSlug: 'vf8',
      valuationSlug: 'dinh-gia-vf8',
      modelName: 'VinFast VF 8',
      shortLabel: 'VF 8',
      segment: 'D-SUV Điện 2 Cầu AWD · Bảo hành 10 năm',
      yearsCovered: 'Đời 2022 – 2027',
      savingsLabel: 'Tiết kiệm 20% – 30% so với giá lăn bánh xe mới',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781705660/inventory/pbrfecxsfpgsfinmzwon.jpg',
      pageTitle: 'So Sánh VinFast VF 8 Eco & Plus AWD (SDI/CATL) | Auto 28',
      metaDesc: 'So sánh VinFast VF 8 Eco và Plus AWD: 349 vs 402 HP, cửa sổ trời, làm mát 2 hàng ghế, mâm 19 vs 20 inch, pin SDI/CATL & kinh nghiệm mua VF 8 lướt.',
      h1Html: 'So Sánh <span class="text-gradient">VinFast VF 8 Eco &amp; Plus</span>:<br>Khác Biệt Sức Mạnh, Tiện Nghi &amp; Pin',
      directAnswer: 'Cả VinFast VF 8 Eco và VF 8 Plus đều là D-SUV 2 cầu toàn thời gian AWD với 11 túi khí, màn hình trung tâm 15.6 inch, màn hình HUD, camera 360° và gói ADAS tiêu chuẩn. VF 8 Plus nâng công suất từ 349 HP lên 402 HP (620 Nm), bổ sung cửa sổ trời toàn cảnh chỉnh điện, mâm 20 inch, đá cốp rảnh tay, 10 loa kèm subwoofer và hệ thống thông gió/sưởi ghế cho cả 2 hàng ghế.',
      specNote: 'Thông số tiêu chuẩn VinFast VF 8 đời 2022–2027 (gồm các đời VF 8 Eco/Plus và VF 8S/VF 8 Lux). Dung lượng pin 82 kWh (SDI) hoặc 87.7 kWh (CATL) tùy năm sản xuất.',
      trims: [
        {
          id: 'vf8-eco',
          name: 'VinFast VF 8 Eco',
          shortName: 'VF 8 Eco',
          badge: 'Đủ ADAS · Đi xa hơn',
          tagline: '2 cầu AWD 349 HP · 11 túi khí · Lốp 19" êm và quãng đường dài hơn',
          recommended: false,
          matchKeywords: ['eco', '8s'],
          highlights: [
            'Vẫn là 2 cầu AWD 349 HP / 500 Nm cực kỳ mạnh mẽ ở phân khúc D-SUV',
            'Giữ nguyên 11 túi khí, màn hình 15.6 inch, HUD, Camera 360° & ADAS',
            'Mâm 19 inch lốp dày giúp cách âm mặt đường êm hơn và đi xa hơn bản Plus',
            'Trần thép cách nhiệt tốt dưới nắng nóng TP.HCM'
          ],
          bestFor: 'Khách hàng cần D-SUV điện 5 chỗ rộng rãi, 11 túi khí, đầy đủ ADAS với mức giá lướt cực kỳ kinh tế (tiết kiệm 20% – 30%).',
          specs: {
            power: '349 HP (260 kW) / 500 Nm',
            drivetrain: '2 mô-tơ · 2 cầu toàn thời gian (AWD)',
            acceleration: '~5.9 giây (0 – 100 km/h)',
            battery: '82 kWh (SDI) hoặc 87.7 kWh (CATL) tùy đời',
            range: '~420 – 471 km (WLTP tùy loại pin)',
            wheels: '19 inch',
            sunroof: 'Trần thép (không cửa sổ trời)',
            seats: 'Ghế giả da · Lái chỉnh điện 8 hướng · Sưởi hàng ghế trước',
            tailgate: 'Cốp đóng/mở điện',
            audio: '8 loa · Màn hình trung tâm 15.6 inch',
            safety: '11 túi khí · HUD kính lái · Camera 360° · Gói ADAS',
            warranty: 'Xe & Pin 10 năm / 200.000 km (xe cá nhân)'
          }
        },
        {
          id: 'vf8-plus',
          name: 'VinFast VF 8 Plus',
          shortName: 'VF 8 Plus',
          badge: 'Full Option · 402 HP',
          tagline: '402 HP / 620 Nm · Cửa sổ trời · Thông gió 2 hàng ghế · 10 loa + Sub',
          recommended: true,
          matchKeywords: ['plus', 'lux'],
          highlights: [
            'Động cơ 402 HP / 620 Nm tăng tốc 0–100 km/h chỉ ~5.5 giây',
            'Cửa sổ trời toàn cảnh chỉnh điện + Mâm 20 inch bề thế',
            'Ghế trước chỉnh điện 12 hướng nhớ vị trí + Thông gió & sưởi cả 2 hàng ghế',
            'Cốp điện tích hợp đá cốp rảnh tay + Dàn 10 loa có loa siêu trầm (Sub)'
          ],
          bestFor: 'Gia đình đề cao tiện nghi cao cấp cho cả hàng ghế sau (làm mát ghế, cửa sổ trời, loa sub) và cảm giác tăng tốc thể thao 402 HP.',
          specs: {
            power: '402 HP (300 kW) / 620 Nm',
            drivetrain: '2 mô-tơ · 2 cầu toàn thời gian (AWD)',
            acceleration: '~5.5 giây (0 – 100 km/h)',
            battery: '82 kWh (SDI) hoặc 87.7 kWh (CATL) tùy đời',
            range: '~400 – 457 km (WLTP tùy loại pin)',
            wheels: '20 inch thể thao',
            sunroof: 'Cửa sổ trời toàn cảnh chỉnh điện',
            seats: 'Ghế da cao cấp · Lái chỉnh 12 hướng nhớ vị trí · Thông gió & sưởi 2 hàng ghế',
            tailgate: 'Cốp điện + Đá cốp rảnh tay',
            audio: '10 loa + 1 loa trầm (Subwoofer) · Màn hình 15.6 inch',
            safety: '11 túi khí · HUD kính lái · Camera 360° · Gói ADAS',
            warranty: 'Xe & Pin 10 năm / 200.000 km (xe cá nhân)'
          }
        }
      ],
      specRows: [
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành & Pin' },
        { key: 'drivetrain', label: 'Hệ dẫn động', group: 'Vận hành & Pin' },
        { key: 'acceleration', label: 'Tăng tốc 0 – 100 km/h', group: 'Vận hành & Pin' },
        { key: 'battery', label: 'Dung lượng pin theo đời', group: 'Vận hành & Pin' },
        { key: 'range', label: 'Quãng đường công bố (WLTP)', group: 'Vận hành & Pin' },
        { key: 'wheels', label: 'Kích thước mâm', group: 'Ngoại thất' },
        { key: 'sunroof', label: 'Cửa sổ trời', group: 'Ngoại thất' },
        { key: 'seats', label: 'Ghế ngồi & Thông gió / Sưởi', group: 'Nội thất & Tiện nghi' },
        { key: 'tailgate', label: 'Cốp sau', group: 'Nội thất & Tiện nghi' },
        { key: 'audio', label: 'Màn hình & Âm thanh', group: 'Nội thất & Tiện nghi' },
        { key: 'safety', label: 'Túi khí, HUD & ADAS', group: 'An toàn' },
        { key: 'warranty', label: 'Bảo hành chính hãng', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Kiểm tra loại pin (CATL vs SDI) và chỉ số SOH thực tế từ BMS',
          desc: 'VF 8 lướt có 2 loại pin: pin SDI (~82 kWh, đời đầu) và pin CATL (~87.7 kWh, tầm di chuyển xa hơn ~457–471 km). Auto 28 công khai rõ mã pin và cấp kết quả đọc SOH > 92% trước khi chốt.'
        },
        {
          title: 'Kiểm tra hệ thống phuộc & phần mềm cập nhật mới nhất',
          desc: 'Các xe VF 8 đời 2022–2023 sau khi cập nhật phần mềm mới và cân chỉnh hệ thống treo chạy êm hơn rất nhiều. Khi mua xe lướt nên chạy thử qua gờ giảm tốc và xác minh lịch sử cập nhật hãng.'
        },
        {
          title: 'Lợi thế bảo hành 10 năm / 200.000 km cho cả xe lẫn pin',
          desc: 'Cùng với VF 9, VF 8 là dòng xe điện được hưởng mốc bảo hành dài nhất của VinFast (10 năm / 200.000 km cho xe sử dụng cá nhân), tạo sự an tâm tuyệt đối khi mua xe lướt.'
        }
      ],
      faqs: [
        {
          q: 'VinFast VF 8 Eco có bị cắt túi khí hay gói ADAS so với bản Plus không?',
          a: 'Không. Cả VF 8 Eco và VF 8 Plus đều được trang bị 11 túi khí, dẫn động 2 cầu AWD, màn hình 15.6 inch, màn hình HUD hắt kính lái, camera 360° và gói trợ lái ADAS. Bản Plus hơn chủ yếu ở công suất 402 HP, cửa sổ trời, ghế có thông gió cả 2 hàng, đá cốp, mâm 20 inch và 10 loa có loa sub.'
        },
        {
          q: 'VF 8 pin CATL và pin SDI khác nhau như thế nào khi mua xe lướt?',
          a: 'Pin CATL (87.7 kWh) có dung lượng khả dụng lớn hơn pin SDI (82 kWh), giúp quãng đường di chuyển mỗi lần sạc xa hơn khoảng 40–50 km theo chuẩn WLTP. Tại Auto 28, mọi chiếc VF 8 lướt đều được kiểm tra mã pin chính xác và đo SOH thực tế từ hệ thống BMS.'
        },
        {
          q: 'Thời hạn bảo hành của VinFast VF 8 lướt là bao nhiêu năm?',
          a: 'VinFast VF 8 sử dụng cá nhân được áp dụng chế độ bảo hành chính hãng 10 năm hoặc 200.000 km cho cả xe và pin cao áp (tiếp nối theo Sổ bảo hành điện tử chính hãng tại tất cả xưởng dịch vụ VinFast).'
        }
      ],
      relatedCompares: ['so-sanh-vf7', 'so-sanh-vf9', 'so-sanh-lux-sa']
    },

    'vf9': {
      slug: 'so-sanh-vf9',
      modelSlugs: ['vf9'],
      primaryShowroomSlug: 'vf9',
      valuationSlug: 'dinh-gia-vf9',
      modelName: 'VinFast VF 9',
      shortLabel: 'VF 9',
      segment: 'E-SUV Điện Full-Size 6–7 Chỗ · Bảo hành 10 năm',
      yearsCovered: 'Đời 2023 – 2027',
      savingsLabel: 'Tiết kiệm 15% – 25% so với giá lăn bánh xe mới',
      ogImage: 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg',
      pageTitle: 'So Sánh VinFast VF 9 Eco & Plus (6 Chỗ / 7 Chỗ) | Auto 28',
      metaDesc: 'So sánh VinFast VF 9 Eco và Plus (6 chỗ Captain vs 7 chỗ): massage ghế, màn sau 8 inch, điều hòa 3 vùng, pin 92 vs 123 kWh & mua VF 9 lướt.',
      h1Html: 'So Sánh <span class="text-gradient">VinFast VF 9 Eco &amp; Plus</span>:<br>Chọn 7 Chỗ Hay 6 Chỗ Captain?',
      directAnswer: 'VinFast VF 9 Eco và VF 9 Plus dùng chung hệ truyền động 2 cầu AWD công suất 402 HP / 620 Nm, kích thước full-size dài 5,12m và 11 túi khí. Điểm tạo nên đẳng cấp trên VF 9 Plus là tùy chọn 6 chỗ thương gia (2 ghế Captain độc lập), tính năng massage + thông gió + sưởi ghế, màn hình giải trí 8 inch hàng ghế sau, điều hòa 3 vùng độc lập lọc HEPA, mâm 21 inch và tùy chọn trần kính toàn cảnh.',
      specNote: 'Thông số tiêu chuẩn VinFast VF 9 đời 2023–2027. Pin tiêu chuẩn 92 kWh (SDI) hoặc pin dung lượng lớn 123 kWh (CATL, quãng đường tới ~602–626 km WLTP) tùy lô sản xuất.',
      trims: [
        {
          id: 'vf9-eco',
          name: 'VinFast VF 9 Eco',
          shortName: 'VF 9 Eco',
          badge: 'Full-Size 7 Chỗ Tiêu Chuẩn',
          tagline: '402 HP AWD · 11 túi khí · Không gian 7 chỗ rộng nhất phân khúc',
          recommended: false,
          matchKeywords: ['eco'],
          highlights: [
            'Dùng chung động cơ 402 HP AWD và kích thước full-size 5.118 mm như bản Plus',
            'Bố trí 7 chỗ ngồi (hàng 2 băng liền) linh hoạt chở đại gia đình 6–7 người',
            'Đầy đủ 11 túi khí, màn hình 15.6 inch, Camera 360° và gói trợ lái ADAS',
            'Mâm 20 inch thành lốp dày, trần thép cách nhiệt hiệu quả'
          ],
          bestFor: 'Gia đình đông thành viên cần 7 chỗ ngồi thực thụ, khoang hành lý rộng và ngân sách lướt tối ưu nhất trong nhóm E-SUV.',
          specs: {
            power: '402 HP (300 kW) / 620 Nm',
            drivetrain: '2 mô-tơ · 2 cầu toàn thời gian (AWD)',
            battery: '92 kWh (SDI) hoặc 123 kWh (CATL) tùy đời',
            range: '~438 km (pin 92 kWh) đến ~626 km (pin 123 kWh WLTP)',
            seating: '7 chỗ ngồi (hàng 2 băng liền 3 chỗ)',
            seatFeatures: 'Ghế giả da · Chỉnh điện cơ bản · Không massage',
            rearScreen: 'Không có màn hình giải trí hàng sau',
            ac: 'Điều hòa tự động 2 vùng',
            roof: 'Trần thép tiêu chuẩn',
            wheels: '20 inch',
            audio: '13 loa tiêu chuẩn · Màn hình trung tâm 15.6 inch',
            safety: '11 túi khí · Camera 360° · Gói ADAS đầy đủ',
            warranty: 'Xe & Pin 10 năm / 200.000 km (xe cá nhân)'
          }
        },
        {
          id: 'vf9-plus',
          name: 'VinFast VF 9 Plus',
          shortName: 'VF 9 Plus',
          badge: 'Chủ Tịch · 6 Chỗ Captain',
          tagline: 'Tùy chọn 6 chỗ thương gia · Massage/Thông gió · Màn hình sau 8"',
          recommended: true,
          matchKeywords: ['plus', 'captain', '6 chỗ', '7 chỗ'],
          highlights: [
            'Tùy chọn cấu hình 6 chỗ Captain với 2 ghế thương gia chỉnh điện, tựa tay riêng',
            'Tích hợp Massage, thông gió và sưởi ghế cho hàng trước (và hàng 2 bản Captain)',
            'Màn hình cảm ứng 8 inch cho hàng ghế sau + Điều hòa 3 vùng lọc bụi HEPA',
            'Mâm 21 inch bề thế, đá cốp rảnh tay, tùy chọn trần kính toàn cảnh & cửa hít'
          ],
          bestFor: 'Doanh nhân, gia đình có tài xế hoặc người mua ưu tiên sự sang trọng, thoải mái tối đa cho hàng ghế thứ 2 trên các chuyến đi dài.',
          specs: {
            power: '402 HP (300 kW) / 620 Nm',
            drivetrain: '2 mô-tơ · 2 cầu toàn thời gian (AWD)',
            battery: '92 kWh (SDI) hoặc 123 kWh (CATL) tùy đời',
            range: '~423 km (pin 92 kWh) đến ~602 km (pin 123 kWh WLTP)',
            seating: '7 chỗ tiêu chuẩn hoặc 6 chỗ Captain thương gia',
            seatFeatures: 'Ghế da cao cấp · Massage + Thông gió + Sưởi (hàng 1 & hàng 2 Captain)',
            rearScreen: 'Màn hình cảm ứng 8 inch cho hàng ghế 2',
            ac: 'Điều hòa tự động 3 vùng độc lập + Lọc bụi HEPA',
            roof: 'Tùy chọn trần kính toàn cảnh Panoramic',
            wheels: '21 inch (tùy chọn 22 inch)',
            audio: '13 loa + 1 loa trầm (Subwoofer) · Màn hình 15.6 inch + HUD',
            safety: '11 túi khí · Camera 360° · Gói ADAS đầy đủ',
            warranty: 'Xe & Pin 10 năm / 200.000 km (xe cá nhân)'
          }
        }
      ],
      specRows: [
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành & Pin' },
        { key: 'drivetrain', label: 'Hệ dẫn động', group: 'Vận hành & Pin' },
        { key: 'battery', label: 'Dung lượng pin theo đời', group: 'Vận hành & Pin' },
        { key: 'range', label: 'Quãng đường công bố (WLTP)', group: 'Vận hành & Pin' },
        { key: 'seating', label: 'Cấu hình chỗ ngồi', group: 'Nội thất & Tiện nghi' },
        { key: 'seatFeatures', label: 'Massage / Thông gió / Sưởi ghế', group: 'Nội thất & Tiện nghi' },
        { key: 'rearScreen', label: 'Màn hình hàng ghế sau', group: 'Nội thất & Tiện nghi' },
        { key: 'ac', label: 'Hệ thống điều hòa', group: 'Nội thất & Tiện nghi' },
        { key: 'roof', label: 'Trần xe', group: 'Ngoại thất' },
        { key: 'wheels', label: 'Kích thước mâm', group: 'Ngoại thất' },
        { key: 'audio', label: 'Âm thanh & Màn hình trung tâm', group: 'Nội thất & Tiện nghi' },
        { key: 'safety', label: 'Túi khí & ADAS', group: 'An toàn' },
        { key: 'warranty', label: 'Bảo hành chính hãng', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Kiểm tra dung lượng pin 92 kWh (SDI) vs 123 kWh (CATL)',
          desc: 'Bản dùng pin CATL 123 kWh đi xa vượt trội (~600 km/lần sạc), rất có giá trị khi mua VF 9 lướt để đi công tác liên tỉnh. Auto 28 luôn xác minh mã pin và đo SOH thực tế qua BMS.'
        },
        {
          title: 'Cân nhắc nhu cầu giữa bản 6 chỗ Captain và 7 chỗ băng liền',
          desc: 'Bản 6 chỗ Captain sang trọng và dễ đi xuống hàng ghế 3 qua lối đi giữa, còn bản 7 chỗ gập phẳng hàng 2 linh hoạt hơn khi cần chở nhiều hành lý lớn.'
        },
        {
          title: 'Kiểm tra toàn bộ tính năng ghế điện, massage và cửa hít trên bản Plus',
          desc: 'Trong 176 hạng mục kiểm định, kỹ thuật viên kiểm tra từng mô-tơ chỉnh ghế hàng 1–2, cơ chế massage/làm mát, màn hình sau 8 inch và cửa hít (nếu có) trước khi giao xe.'
        }
      ],
      faqs: [
        {
          q: 'VinFast VF 9 Eco và VF 9 Plus khác nhau nhiều nhất ở điểm nào?',
          a: 'Hai bản có chung sức mạnh 402 HP AWD và 11 túi khí, nhưng VF 9 Plus vượt trội về trải nghiệm khoang hành khách với tùy chọn 6 chỗ Captain, ghế tích hợp massage + thông gió + sưởi, màn hình cảm ứng 8 inch hàng sau, điều hòa 3 vùng lọc HEPA, mâm 21 inch và tùy chọn trần kính.'
        },
        {
          q: 'Mua VF 9 lướt nên chọn bản 6 chỗ Captain hay 7 chỗ?',
          a: 'Nếu xe phục vụ doanh nhân, tiếp đối tác hoặc gia đình 4–6 người đề cao sự êm ái ở hàng ghế 2, bản Plus 6 chỗ Captain là lựa chọn đắt giá nhất. Nếu gia đình thường xuyên đi đủ 7 người hoặc cần gập phẳng khoang sau chở nhiều đồ, bản 7 chỗ tiện dụng hơn.'
        },
        {
          q: 'Auto 28 có hỗ trợ đặt tìm VF 9 lướt đúng màu và bản 6 chỗ Captain không?',
          a: 'Có. Với dòng E-SUV số lượng giới hạn như VF 9, Auto 28 tiếp nhận yêu cầu đặt tìm đúng phiên bản (Eco/Plus, 6 hoặc 7 chỗ, pin CATL/SDI) trong vòng 48 giờ, bao test hãng 176 hạng mục và bàn giao tận nhà bằng xe cứu hộ chuyên dụng.'
        }
      ],
      relatedCompares: ['so-sanh-vf8', 'so-sanh-lux-sa', 'so-sanh-limo-mpv7']
    },

    'limo-mpv7': {
      slug: 'so-sanh-limo-mpv7',
      modelSlugs: ['limo', 'mpv'],
      primaryShowroomSlug: 'limo',
      valuationSlug: 'dinh-gia-limo',
      valuationLinks: [
        { slug: 'dinh-gia-limo', label: 'Định Giá Bán LIMO Green Cũ' },
        { slug: 'dinh-gia-mpv', label: 'Định Giá Bán MPV 7 Cũ' }
      ],
      modelName: 'VinFast LIMO Green vs MPV 7',
      shortLabel: 'LIMO vs MPV 7',
      segment: 'MPV Điện 7 Chỗ Thế Hệ Mới · Xe mua pin',
      yearsCovered: 'Đời 2025 – 2027',
      savingsLabel: 'Tiết kiệm 15% – 25% so với giá lăn bánh xe mới',
      ogImage: 'https://res.cloudinary.com/dvh4hnwsy/image/upload/v1781709271/inventory/y0hirczcjktrmkg3hwoq.jpg',
      pageTitle: 'So Sánh VinFast LIMO Green & MPV 7: Chọn Xe Nào? | Auto 28',
      metaDesc: 'So sánh trực tiếp 2 mẫu MPV điện 7 chỗ VinFast LIMO Green và MPV 7: pin LFP 60.13 kWh, trang bị gia đình vs dịch vụ & kinh nghiệm mua xe lướt.',
      h1Html: 'So Sánh <span class="text-gradient">VinFast LIMO Green &amp; MPV 7</span>:<br>Chọn Xe Dịch Vụ Hay Gia Đình?',
      directAnswer: 'VinFast LIMO Green và VinFast MPV 7 cùng phát triển trên nền tảng MPV điện 7 chỗ thực thụ (trục cơ sở 2.840 mm, động cơ ~201 HP, pin LFP 60.13 kWh cho quãng đường công bố ~450 km NEDC, Xe mua pin chính hãng). LIMO Green tối ưu chi phí đầu tư, độ bền và tính thực dụng cho kinh doanh dịch vụ lẫn gia đình tiết kiệm; còn MPV 7 nâng cấp rõ về thẩm mỹ ngoại thất, nội thất da, mâm lớn và tiện nghi hướng tới khách hàng gia đình.',
      specNote: 'Thông số tham chiếu VinFast LIMO Green & MPV 7 đời 2025–2027. Một số chi tiết trang bị và phụ kiện nâng cấp trên xe lướt có thể khác nhau tùy từng xe cụ thể tại kho.',
      trims: [
        {
          id: 'limo-green',
          name: 'VinFast LIMO Green',
          shortName: 'LIMO Green',
          badge: 'Sẵn nhiều xe siêu lướt',
          tagline: 'MPV điện 7 chỗ tối ưu chi phí · Xe mua pin · Hoàn vốn cực nhanh',
          recommended: true,
          matchKeywords: ['limo'],
          highlights: [
            'Xe mua pin chính hãng · Kho Auto 28 sẵn nhiều xe siêu lướt từ 2.000 km',
            'Không gian 3 hàng ghế 7 chỗ rộng rãi ngang MPV cỡ trung (trục 2.840 mm)',
            'Pin LFP 60.13 kWh (~450 km NEDC), sạc nhanh 10%–70% khoảng 30 phút',
            'Nội thất thực dụng, dễ vệ sinh, chi phí đầu tư & vận hành tối ưu nhất'
          ],
          bestFor: 'Khách chạy kinh doanh dịch vụ (xe ghép, hợp đồng, công nghệ) hoặc gia đình cần xe điện 7 chỗ rộng rãi với mức giá đầu tư mềm nhất.',
          specs: {
            positioning: 'MPV 7 chỗ tối ưu dịch vụ vận tải & gia đình tiết kiệm',
            power: '~201 HP (150 kW) / 280 Nm',
            drivetrain: '1 mô-tơ cầu trước (FWD)',
            battery: 'LFP 60.13 kWh (Xe mua pin)',
            range: '~450 km (NEDC công bố)',
            fastCharge: '~30 phút (10% – 70% DC)',
            dimensions: '4.740 × 1.872 × 1.728 mm (7 chỗ · Trục 2.840 mm)',
            wheels: '18 inch thực dụng (lốp dày êm, chi phí thay thấp)',
            exterior: 'Thiết kế tối giản thực dụng, đèn nhận diện dòng Green',
            interior: 'Nội thất bền bỉ dễ vệ sinh · Màn hình trung tâm ~10.1 inch',
            convenience: 'Điều hòa cho cả 3 hàng ghế · Phanh tay điện tử · Auto Hold',
            warranty: 'Cá nhân: Xe 7 năm / Pin 8 năm (160k km) · Dịch vụ: 3 năm / 100k km'
          }
        },
        {
          id: 'mpv-7',
          name: 'VinFast MPV 7',
          shortName: 'MPV 7',
          badge: 'Bản Gia Đình Cao Cấp',
          tagline: 'Phiên bản thương mại cá nhân · Hoàn thiện nội ngoại thất cao cấp hơn',
          recommended: false,
          matchKeywords: ['mpv'],
          highlights: [
            'Định vị chuyên biệt cho khách hàng gia đình & doanh nghiệp cá nhân',
            'Nâng cấp thẩm mỹ ngoại thất đặc trưng VinFast (dải LED cánh chim, mâm lớn)',
            'Khoang nội thất hoàn thiện cao cấp hơn, ghế da & tiện nghi giải trí nâng cấp',
            'Giữ trọn ưu thế 7 chỗ rộng rãi, pin LFP bền bỉ và chi phí sạc tiết kiệm'
          ],
          bestFor: 'Gia đình 5–7 người muốn chiếc MPV điện sang trọng, đẹp mắt hơn dòng dịch vụ, dùng đi hàng ngày và du lịch cuối tuần.',
          specs: {
            positioning: 'MPV 7 chỗ hướng tới gia đình & khách hàng cá nhân cao cấp',
            power: '~201 HP (150 kW) / 280 Nm',
            drivetrain: '1 mô-tơ cầu trước (FWD)',
            battery: 'LFP 60.13 kWh (Xe mua pin)',
            range: '~450 km (NEDC công bố)',
            fastCharge: '~30 phút (10% – 70% DC)',
            dimensions: 'Nền tảng MPV 7 chỗ cỡ trung (trục cơ sở ~2.840 mm)',
            wheels: 'Mâm hợp kim nâng cấp thiết kế thể thao (19 inch)',
            exterior: 'Ngoại thất nâng cấp chuẩn xe cá nhân với dải LED cánh chim',
            interior: 'Nội thất bọc da & vật liệu hoàn thiện cao cấp hơn bản dịch vụ',
            convenience: 'Nâng cấp tiện nghi khoang lái, giải trí & hỗ trợ an toàn gia đình',
            warranty: 'Cá nhân: Xe 7 năm / Pin 8 năm (160k km theo Sổ bảo hành điện tử)'
          }
        }
      ],
      specRows: [
        { key: 'positioning', label: 'Định vị sử dụng', group: 'Tổng quan' },
        { key: 'power', label: 'Công suất / Mô-men xoắn', group: 'Vận hành & Pin' },
        { key: 'drivetrain', label: 'Hệ dẫn động', group: 'Vận hành & Pin' },
        { key: 'battery', label: 'Pin & Hình thức pin', group: 'Vận hành & Pin' },
        { key: 'range', label: 'Quãng đường công bố', group: 'Vận hành & Pin' },
        { key: 'fastCharge', label: 'Sạc nhanh DC 10% – 70%', group: 'Vận hành & Pin' },
        { key: 'dimensions', label: 'Kích thước & Không gian', group: 'Ngoại thất' },
        { key: 'wheels', label: 'Mâm & Lốp', group: 'Ngoại thất' },
        { key: 'exterior', label: 'Thiết kế ngoại thất', group: 'Ngoại thất' },
        { key: 'interior', label: 'Hoàn thiện nội thất', group: 'Nội thất' },
        { key: 'convenience', label: 'Tiện nghi & Hỗ trợ lái', group: 'Nội thất' },
        { key: 'warranty', label: 'Chính sách bảo hành hãng', group: 'Hậu mãi' }
      ],
      inspectorTips: [
        {
          title: 'Kiểm tra rõ mục đích sử dụng trước đó (biển trắng cá nhân vs biển vàng dịch vụ)',
          desc: 'Theo quy định VinFast, xe cá nhân được bảo hành xe 7 năm / pin 8 năm (160.000 km), trong khi xe chạy kinh doanh dịch vụ thương mại áp dụng mốc 3 năm hoặc 100.000 km. Auto 28 luôn công khai minh bạch tình trạng biển số và lịch sử trên Sổ bảo hành điện tử.'
        },
        {
          title: 'Đo độ cân bằng cell pin LFP và kiểm tra gầm hộp pin',
          desc: 'Xe MPV 7 chỗ thường chở nặng đủ tải; kỹ thuật viên kiểm tra kỹ 176 hạng mục đặc biệt là tấm ốp bảo vệ pin gầm, hệ thống treo sau và chỉ số SOH thực tế từ cổng OBD-II.'
        },
        {
          title: 'Lợi thế sẵn xe LIMO Green siêu lướt giao ngay tại Auto 28',
          desc: 'Nhiều xe LIMO Green tại kho có ODO chỉ từ 2.000 – 6.000 km, đã gắn sẵn phim cách nhiệt, lót sàn và hồ sơ pháp lý sẵn sàng sang tên nhanh trong ngày.'
        }
      ],
      faqs: [
        {
          q: 'VinFast LIMO Green và MPV 7 khác nhau lớn nhất ở điểm nào?',
          a: 'Cả hai dùng chung nền tảng MPV điện 7 chỗ, pin LFP 60.13 kWh và động cơ ~201 HP. Khác biệt chính nằm ở định vị: LIMO Green tối giản trang bị để tối ưu giá bán và chi phí khai thác dịch vụ, còn MPV 7 nâng cấp ngoại thất, mâm xe và nội thất tiện nghi dành cho khách hàng gia đình.'
        },
        {
          q: 'Mua VinFast LIMO Green lướt chạy gia đình có ổn không?',
          a: 'Rất hợp lý nếu ưu tiên tính thực dụng và kinh tế. LIMO Green có không gian 7 chỗ rộng ngang MPV cỡ trung, điều hòa đủ 3 hàng ghế, Xe mua pin chính hãng và chi phí lăn bánh xe lướt tiết kiệm 15% – 25% so với xe mới.'
        },
        {
          q: 'Bảo hành của LIMO Green biển trắng và biển vàng khác nhau thế nào?',
          a: 'Theo chính sách VinFast, xe đăng ký sử dụng cá nhân (biển trắng) được bảo hành xe 7 năm / 160.000 km và pin 8 năm / 160.000 km; còn xe đăng ký kinh doanh dịch vụ thương mại (biển vàng) áp dụng thời hạn bảo hành 3 năm hoặc 100.000 km tùy điều kiện nào đến trước.'
        }
      ],
      relatedCompares: ['so-sanh-vf8', 'so-sanh-vf9', 'so-sanh-lux-sa']
    }
  };

  // Flat catalog of ALL popular VinFast trims for the interactive cross-model tool on /so-sanh-xe
  const CROSS_COMPARE_TRIMS = [
    {
      id: 'vf3-std',
      modelSlug: 'vf3',
      group: 'Mini e-SUV',
      name: 'VinFast VF 3 (Tiêu chuẩn)',
      compareUrl: '/vf3',
      fuel: 'Điện (Xe mua pin)',
      seats: '4 chỗ',
      power: '43 HP / 110 Nm',
      drivetrain: 'Cầu sau (RWD)',
      batteryOrEngine: 'Pin 18.64 kWh (~210 km NEDC)',
      dimensions: '3.190 × 1.679 × 1.622 mm',
      wheels: '16 inch',
      screen: 'Màn hình 10 inch',
      safety: '1 túi khí · ABS, ESC, HSA',
      adas: 'Cơ bản',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'vf5-plus',
      modelSlug: 'vf5',
      group: 'A-SUV Điện',
      name: 'VinFast VF 5 Plus',
      compareUrl: '/vf5',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '134 HP / 135 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin 37.23 kWh (~326 km NEDC)',
      dimensions: '3.967 × 1.723 × 1.578 mm',
      wheels: '17 inch',
      screen: 'Màn hình 8 inch',
      safety: '6 túi khí · Cảnh báo điểm mù, cam lùi',
      adas: 'Cảnh báo điểm mù / phương tiện cắt ngang',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'vfe34-std',
      modelSlug: 'vfe34',
      group: 'C-SUV Điện',
      name: 'VinFast VF e34',
      compareUrl: '/vfe34',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '147 HP / 242 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin 41.9 kWh (~318.6 km NEDC)',
      dimensions: '4.300 × 1.768 × 1.615 mm',
      wheels: '18 inch',
      screen: 'Màn hình 10 inch',
      safety: '6 túi khí · Camera 360° · Cảnh báo điểm mù',
      adas: 'Cảnh báo làn, điểm mù, mở cửa',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 25% – 35% so với ban đầu'
    },
    {
      id: 'vf6-eco',
      modelSlug: 'vf6',
      group: 'B-SUV Điện',
      name: 'VinFast VF 6 Eco',
      compareUrl: '/so-sanh-vf6',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '174 HP / 250 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin 59.6 kWh (~399 km WLTP)',
      dimensions: '4.238 × 1.820 × 1.594 mm',
      wheels: '17 inch',
      screen: 'Màn hình 12.9 inch',
      safety: '4 túi khí (tùy lô) · Camera lùi',
      adas: 'Cơ bản',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'vf6-plus',
      modelSlug: 'vf6',
      group: 'B-SUV Điện',
      name: 'VinFast VF 6 Plus',
      compareUrl: '/so-sanh-vf6',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '201 HP / 310 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin 59.6 kWh (~381 km WLTP)',
      dimensions: '4.238 × 1.820 × 1.594 mm',
      wheels: '19 inch',
      screen: 'Màn hình 12.9 inch + HUD kính lái',
      safety: '8 túi khí · Camera 360°',
      adas: 'Full ADAS cấp độ 2',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'vf7-eco',
      modelSlug: 'vf7',
      group: 'C-SUV Điện',
      name: 'VinFast VF 7 Eco',
      compareUrl: '/so-sanh-vf7',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '174 HP / 250 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin 59.6 kWh (~375 km WLTP)',
      dimensions: '4.545 × 1.890 × 1.636 mm',
      wheels: '19 inch',
      screen: 'Màn hình 12.9 inch + HUD kính lái',
      safety: '6 túi khí · Camera lùi',
      adas: 'An toàn cơ bản',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'vf7-plus',
      modelSlug: 'vf7',
      group: 'C-SUV Điện',
      name: 'VinFast VF 7 Plus AWD',
      compareUrl: '/so-sanh-vf7',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '349 HP / 500 Nm',
      drivetrain: '2 cầu toàn thời gian (AWD)',
      batteryOrEngine: 'Pin 75.3 kWh (~431 km WLTP)',
      dimensions: '4.545 × 1.890 × 1.636 mm',
      wheels: '20 inch',
      screen: 'Màn hình 12.9 inch + HUD kính lái',
      safety: '8 túi khí · Camera 360°',
      adas: 'Full ADAS cấp độ 2 (25 tính năng)',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'vf8-eco',
      modelSlug: 'vf8',
      group: 'D-SUV Điện',
      name: 'VinFast VF 8 Eco',
      compareUrl: '/so-sanh-vf8',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '349 HP / 500 Nm',
      drivetrain: '2 cầu toàn thời gian (AWD)',
      batteryOrEngine: 'Pin 82–87.7 kWh (~420–471 km WLTP)',
      dimensions: '4.750 × 1.934 × 1.667 mm',
      wheels: '19 inch',
      screen: 'Màn hình 15.6 inch + HUD kính lái',
      safety: '11 túi khí · Camera 360°',
      adas: 'Full ADAS cấp độ 2',
      warranty: 'Xe & Pin 10 năm / 200.000 km',
      savings: 'Tiết kiệm 20% – 30% so với xe mới'
    },
    {
      id: 'vf8-plus',
      modelSlug: 'vf8',
      group: 'D-SUV Điện',
      name: 'VinFast VF 8 Plus',
      compareUrl: '/so-sanh-vf8',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '5 chỗ',
      power: '402 HP / 620 Nm',
      drivetrain: '2 cầu toàn thời gian (AWD)',
      batteryOrEngine: 'Pin 82–87.7 kWh (~400–457 km WLTP)',
      dimensions: '4.750 × 1.934 × 1.667 mm',
      wheels: '20 inch · Cửa sổ trời',
      screen: 'Màn hình 15.6 inch + HUD · 10 loa + Sub',
      safety: '11 túi khí · Camera 360°',
      adas: 'Full ADAS cấp độ 2',
      warranty: 'Xe & Pin 10 năm / 200.000 km',
      savings: 'Tiết kiệm 20% – 30% so với xe mới'
    },
    {
      id: 'vf9-plus',
      modelSlug: 'vf9',
      group: 'E-SUV Điện',
      name: 'VinFast VF 9 Plus (6/7 chỗ)',
      compareUrl: '/so-sanh-vf9',
      fuel: 'Điện (Xe mua pin / Xe thuê pin)',
      seats: '6 chỗ Captain hoặc 7 chỗ',
      power: '402 HP / 620 Nm',
      drivetrain: '2 cầu toàn thời gian (AWD)',
      batteryOrEngine: 'Pin 92–123 kWh (~423–602 km WLTP)',
      dimensions: '5.118 × 2.004 × 1.696 mm',
      wheels: '21 inch',
      screen: 'Màn hình 15.6" + HUD + Màn sau 8"',
      safety: '11 túi khí · Camera 360°',
      adas: 'Full ADAS cấp độ 2',
      warranty: 'Xe & Pin 10 năm / 200.000 km',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'limo-green',
      modelSlug: 'limo',
      group: 'MPV 7 Chỗ Điện',
      name: 'VinFast LIMO Green',
      compareUrl: '/so-sanh-limo-mpv7',
      fuel: 'Điện (Xe mua pin)',
      seats: '7 chỗ thực thụ',
      power: '~201 HP / 280 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin LFP 60.13 kWh (~450 km NEDC)',
      dimensions: '4.740 × 1.872 × 1.728 mm',
      wheels: '18 inch',
      screen: 'Màn hình ~10.1 inch',
      safety: 'An toàn tiêu chuẩn · Phanh tay điện tử',
      adas: 'Tiêu chuẩn dòng Green',
      warranty: 'Cá nhân 7–8 năm (160k km) · Dịch vụ 3 năm/100k km',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'mpv-7',
      modelSlug: 'mpv',
      group: 'MPV 7 Chỗ Điện',
      name: 'VinFast MPV 7',
      compareUrl: '/so-sanh-limo-mpv7',
      fuel: 'Điện (Xe mua pin)',
      seats: '7 chỗ gia đình cao cấp',
      power: '~201 HP / 280 Nm',
      drivetrain: 'Cầu trước (FWD)',
      batteryOrEngine: 'Pin LFP 60.13 kWh (~450 km NEDC)',
      dimensions: 'Nền tảng MPV cỡ trung (trục ~2.840 mm)',
      wheels: '19 inch thiết kế gia đình',
      screen: 'Màn hình nâng cấp bản gia đình',
      safety: 'Nâng cấp an toàn bản gia đình',
      adas: 'Hỗ trợ lái bản gia đình',
      warranty: 'Xe 7 năm / Pin 8 năm (160k km)',
      savings: 'Tiết kiệm 15% – 25% so với xe mới'
    },
    {
      id: 'lux-a-base',
      modelSlug: 'lux-a',
      group: 'Sedan Xăng Hạng E',
      name: 'VinFast Lux A2.0 Base',
      compareUrl: '/so-sanh-lux-a',
      fuel: 'Xăng 2.0L Turbo',
      seats: '5 chỗ',
      power: '174 HP / 300 Nm',
      drivetrain: 'Cầu sau (RWD) · ZF 8 cấp',
      batteryOrEngine: 'Động cơ xăng 2.0L I4 Turbo',
      dimensions: '4.973 × 1.900 × 1.500 mm',
      wheels: '18 inch',
      screen: 'Màn hình 10.4 inch · 8 loa',
      safety: '6 túi khí · Camera lùi',
      adas: 'Cân bằng điện tử ESC, HSA',
      warranty: 'Hãng 10 năm / 200.000 km',
      savings: 'Tiết kiệm 45% – 55% so với ban đầu'
    },
    {
      id: 'lux-a-plus',
      modelSlug: 'lux-a',
      group: 'Sedan Xăng Hạng E',
      name: 'VinFast Lux A2.0 Plus',
      compareUrl: '/so-sanh-lux-a',
      fuel: 'Xăng 2.0L Turbo',
      seats: '5 chỗ',
      power: '174 HP / 300 Nm',
      drivetrain: 'Cầu sau (RWD) · ZF 8 cấp',
      batteryOrEngine: 'Động cơ xăng 2.0L I4 Turbo',
      dimensions: '4.973 × 1.900 × 1.500 mm',
      wheels: '18 inch',
      screen: 'Màn hình 10.4 inch · 13 loa + Ampli',
      safety: '6 túi khí · Camera 360° · Điểm mù',
      adas: 'Cảnh báo điểm mù, cốp điện đá cốp',
      warranty: 'Hãng 10 năm / 200.000 km',
      savings: 'Tiết kiệm 45% – 55% so với ban đầu'
    },
    {
      id: 'lux-a-pre',
      modelSlug: 'lux-a',
      group: 'Sedan Xăng Hạng E',
      name: 'VinFast Lux A2.0 Premium',
      compareUrl: '/so-sanh-lux-a',
      fuel: 'Xăng 2.0L Turbo',
      seats: '5 chỗ (Ghế da Nappa)',
      power: '228 HP / 350 Nm',
      drivetrain: 'Cầu sau (RWD) · ZF 8 cấp',
      batteryOrEngine: 'Động cơ xăng 2.0L I4 Turbo (Map cao)',
      dimensions: '4.973 × 1.900 × 1.500 mm',
      wheels: '19 inch phay 2 tông',
      screen: 'Màn hình 10.4 inch · 13 loa + Ampli',
      safety: '6 túi khí · Camera 360° · Điểm mù',
      adas: 'Cảnh báo điểm mù, đá cốp, Auto Start/Stop',
      warranty: 'Hãng 10 năm / 200.000 km',
      savings: 'Tiết kiệm 45% – 55% so với ban đầu'
    },
    {
      id: 'lux-sa-full',
      modelSlug: 'lux-sa',
      group: 'SUV 7 Chỗ Xăng',
      name: 'VinFast Lux SA2.0 Full (Premium)',
      compareUrl: '/so-sanh-lux-sa',
      fuel: 'Xăng 2.0L Turbo',
      seats: '7 chỗ (Ghế da Nappa)',
      power: '228 HP / 350 Nm',
      drivetrain: '2 cầu AWD · ZF 8 cấp · Treo khí nén',
      batteryOrEngine: 'Động cơ xăng 2.0L I4 Turbo',
      dimensions: '4.940 × 1.960 × 1.773 mm',
      wheels: '20 inch 2 tông màu',
      screen: 'Màn hình 10.4 inch · 13 loa + Ampli',
      safety: '6 túi khí · Camera 360° · Điểm mù · Đổ đèo',
      adas: 'Cảnh báo điểm mù, cốp điện đá cốp',
      warranty: 'Hãng 10 năm / 200.000 km',
      savings: 'Tiết kiệm 50% – 60% so với ban đầu'
    },
    {
      id: 'fadil-pre',
      modelSlug: 'fadil',
      group: 'Hatchback Hạng A',
      name: 'VinFast Fadil Cao Cấp (Premium)',
      compareUrl: '/so-sanh-fadil',
      fuel: 'Xăng 1.4L CVT',
      seats: '5 chỗ',
      power: '98 HP / 128 Nm',
      drivetrain: 'Cầu trước (FWD) · CVT',
      batteryOrEngine: 'Động cơ xăng 1.4L I4',
      dimensions: '3.676 × 1.632 × 1.495 mm',
      wheels: '15 inch phay 2 tông',
      screen: 'Màn hình 7 inch CarPlay / Android Auto',
      safety: '6 túi khí · Camera lùi · ESC · Chống lật ROM',
      adas: 'Cân bằng điện tử ESC, HSA, chống trộm',
      warranty: 'Hãng 10 năm / 200.000 km',
      savings: 'Tiết kiệm 35% – 45% so với ban đầu'
    }
  ];

  const CROSS_COMPARE_ROWS = [
    { key: 'group', label: 'Phân khúc' },
    { key: 'fuel', label: 'Nhiên liệu & Pin' },
    { key: 'seats', label: 'Số chỗ ngồi' },
    { key: 'power', label: 'Công suất / Mô-men xoắn' },
    { key: 'drivetrain', label: 'Hệ dẫn động & Hộp số' },
    { key: 'batteryOrEngine', label: 'Pin / Động cơ & Tầm hoạt động' },
    { key: 'dimensions', label: 'Kích thước (D × R × C)' },
    { key: 'wheels', label: 'Mâm & Ngoại thất nổi bật' },
    { key: 'screen', label: 'Màn hình & Giải trí' },
    { key: 'safety', label: 'Túi khí & Camera' },
    { key: 'adas', label: 'Công nghệ trợ lái / Tiện ích' },
    { key: 'warranty', label: 'Bảo hành chính hãng' },
    { key: 'savings', label: 'Mức tiết kiệm xe lướt' }
  ];

  const EXPORT_DATA = {
    COMPARE_PAGES,
    CROSS_COMPARE_TRIMS,
    CROSS_COMPARE_ROWS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORT_DATA;
  }
  if (typeof root !== 'undefined') {
    root.AUTO28_TRIMS_DATA = EXPORT_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
