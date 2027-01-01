/**
 * Auto 28 — Model-Specific SEO & GEO 2027 Content Profiles (12 VinFast Models)
 * Purpose:
 *   - Eliminate near-duplicate boilerplate across /vf3 ... /fadil (target overlap < 60%)
 *   - Provide MUVERA / Query Fan-Out coverage (40-80 word self-contained passages, <table>, 4 model checks, 4 verbatim FAQs)
 *   - Strictly complies with Auto 28 rules:
 *       * Battery terminology: ONLY "Xe mua pin" / "Xe thuê pin"
 *       * Financing policy: unified max 70% loan (user-confirmed)
 *       * Warranty policy: 2025-2027 VinFast official (VF 8/9: 10y/200k km; other EVs: 7y car / 8y battery / 160k km; Gas: 10y/200k km)
 *       * Savings expressed in realistic % ranges (no stale hard prices)
 */
'use strict';

const SHARED_CORE_FAQS = [
  {
    q: 'Mua xe VinFast lướt tại Auto 28 có hỗ trợ trả góp và giao xe tận nhà không?',
    a: 'Có. Auto 28 liên kết trực tiếp với 8 ngân hàng lớn hỗ trợ vay đến 70% giá trị xe lướt (duyệt hồ sơ nhanh trong 24 giờ, kỳ hạn linh hoạt đến 5 năm) và giao xe bằng xe cứu hộ chuyên dụng tận nhà tại TP.HCM, Bình Dương, Đồng Nai, Long An, Vũng Tàu, Tây Ninh.'
  },
  {
    q: 'Chính sách bao test hãng 176 hạng mục và đổi trả 7 ngày tại Auto 28 áp dụng ra sao?',
    a: 'Mọi xe bán ra đều được đưa vào xưởng dịch vụ VinFast chính hãng kiểm định 176 hạng mục (thân vỏ, khung gầm, pin SOH BMS, động cơ và OBD-II) kèm cam kết văn bản. Khách hàng có 7 ngày trải nghiệm thực tế, hoàn tiền 100% cọc và chi phí nếu phát hiện xe đâm đụng, ngập nước, tua ODO hoặc pin lỗi.'
  }
];

const MODEL_SEO_PROFILES = {
  vf7: {
    badge: 'C-SUV ĐIỆN THỂ THAO · ĐỜI 2024 – 2027',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF 7 Lướt (Eco, Plus AWD & Hỏa Long)',
    summary: 'Xe VinFast VF 7 lướt (VF7 lướt) là mẫu C-SUV điện thiết kế thể thao nổi bật nhất tầm giá nhờ tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Tại Auto 28 TP.HCM, kho xe hội tụ đủ cả VF 7 Eco lướt (1 cầu 174 HP, pin 59.6 kWh), VF 7 Plus lướt (2 cầu AWD 349 HP, pin 75.3 kWh, full ADAS) và bản giới hạn Hỏa Long Độc Bản — 100% minh bạch Xe mua pin, đo SOH thực tế từ BMS và hỗ trợ vay đến 70%.',
    tableCaption: 'So sánh nhanh cấu hình 3 phiên bản VinFast VF 7 lướt phổ biến',
    tableRows: [
      { trim: 'VF 7 Eco Lướt', power: '174 HP · 1 cầu FWD · Pin 59.6 kWh (~375 km)', highlight: 'Có sẵn màn hình HUD kính lái, 6 túi khí, tối ưu chi phí sở hữu C-SUV điện', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' },
      { trim: 'VF 7 Plus AWD Lướt', power: '349 HP · 2 cầu AWD · Pin 75.3 kWh (~431 km)', highlight: 'Tăng tốc 0–100 km/h trong 5.8s, full gói ADAS, camera 360°, 8 túi khí, làm mát ghế, mâm 20 inch', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' },
      { trim: 'VF 7 Hỏa Long Độc Bản', power: '349 HP · 2 cầu AWD · Pin 75.3 kWh', highlight: 'Giới hạn 68 xe toàn quốc trên nền tảng Plus full cấu hình, mâm 20 inch đen, cùm phanh đỏ đánh số thứ tự', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' }
    ],
    checklist: [
      {
        title: 'Đọc chỉ số SOH pin BMS & kiểm tra tấm bảo vệ gầm pin',
        desc: 'Đo trực tiếp dung lượng pin khả dụng trên cổng chẩn đoán hãng (ưu tiên SOH ≥ 94% với xe đời 2024–2025) và soi gầm đảm bảo vỏ hộp pin không móp méo hay cạ gầm.'
      },
      {
        title: 'Phân biệt đúng cấu hình Eco, Plus trần thép & Plus trần kính',
        desc: 'Trên thị trường xe VF 7 Plus lướt có 2 tùy chọn trần thép và trần kính toàn cảnh (kèm phim cách nhiệt/rèm che nắng). Đối chiếu chi tiết từng hạng mục tại trang so sánh VF 7.'
      },
      {
        title: 'Cập nhật phần mềm mới nhất & hiệu chuẩn cảm biến ADAS',
        desc: 'Kiểm tra phiên bản phần mềm MHU, hoạt động của màn hình HUD, camera 360° và radar gói trợ lái nâng cao ADAS trước khi nhận bàn giao xe.'
      },
      {
        title: 'Tra cứu Sổ bảo hành điện tử & hồ sơ Xe mua pin chính chủ',
        desc: 'Xác nhận xe sử dụng cá nhân tiếp nối trọn vẹn bảo hành 7 năm xe / 8 năm pin (160.000 km), đầy đủ 2 chìa khóa và hỗ trợ trả góp đến 70% hoặc sang tên trọn gói.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-vf7', label: 'So sánh VF 7 Eco, Plus AWD & Hỏa Long' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF 7 lướt (vay 70%)' },
      { href: '/dinh-gia-vf7', label: 'Định giá bán xe VF 7 cũ' },
      { href: '/huong-dan-mua-xe-dien', label: 'Cẩm nang kiểm tra pin SOH xe điện' }
    ],
    faqs: [
      {
        q: 'Mua xe VinFast VF 7 lướt (VF7 lướt) tiết kiệm bao nhiêu so với xe mới?',
        a: 'Xe VinFast VF 7 lướt đời 2024–2027 tại Auto 28 giúp khách hàng tiết kiệm 15% – 25% so với tổng chi phí lăn bánh xe mới, nhiều xe đã nâng cấp sẵn phim cách nhiệt, thảm sàn và camera hành trình, đồng thời vẫn tiếp nối bảo hành chính hãng 7 năm cho xe và 8 năm cho pin.'
      },
      {
        q: 'Nên chọn mua VF 7 Eco lướt hay VF 7 Plus lướt?',
        a: 'Nếu chủ yếu di chuyển đô thị và muốn ngân sách tối ưu nhưng vẫn có dáng C-SUV rộng rãi kèm màn hình HUD, VF 7 Eco lướt (174 HP, pin 59.6 kWh) là lựa chọn kinh tế tối ưu. Nếu cần sức mạnh 2 cầu AWD 349 HP, quãng đường xa hơn với pin 75.3 kWh, full ADAS, camera 360° và 8 túi khí, VF 7 Plus lướt vượt trội hơn hẳn.'
      },
      {
        q: 'Cần kiểm tra hạng mục nào quan trọng nhất khi mua xe VF 7 cũ lướt?',
        a: 'Bốn hạng mục bắt buộc kiểm tra khi mua xe VF 7 cũ lướt gồm: chỉ số sức khỏe pin SOH thực tế từ hệ thống BMS, tình trạng vỏ hộp pin và tấm bảo vệ gầm pin, hoạt động đồng bộ của màn hình HUD cùng gói ADAS (trên bản Plus), và lịch sử bảo dưỡng trên Sổ bảo hành điện tử chính hãng.'
      },
      {
        q: 'Xe VinFast VF 7 lướt mua tại Auto 28 còn bảo hành hãng bao lâu?',
        a: 'Xe VinFast VF 7 lướt sử dụng cá nhân tiếp nối trọn vẹn chính sách bảo hành chính hãng trên Sổ bảo hành điện tử: 7 năm hoặc 160.000 km cho xe và 8 năm hoặc 160.000 km cho pin cao áp (tính từ ngày kích hoạt bảo hành ban đầu; xe từng chạy dịch vụ thương mại áp dụng mốc 3 năm hoặc 100.000 km).'
      }
    ]
  },

  vf6: {
    badge: 'B-SUV ĐIỆN GIA ĐÌNH · ĐỜI 2023 – 2027',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF 6 Lướt (Eco & Plus)',
    summary: 'Xe VinFast VF 6 lướt (VF6 lướt) là mẫu B-SUV điện gia đình đắt khách hàng đầu tại TP.HCM nhờ kích thước linh hoạt, treo sau đa liên kết êm ái và mức tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Cả VF 6 Eco lướt (174 HP) lẫn VF 6 Plus lướt (201 HP, full ADAS, HUD, camera 360°) tại Auto 28 đều qua kiểm định 176 hạng mục, đo pin SOH BMS và hỗ trợ vay ngân hàng đến 70%.',
    tableCaption: 'So sánh nhanh 2 phiên bản VinFast VF 6 lướt tại Auto 28',
    tableRows: [
      { trim: 'VF 6 Eco Lướt', power: '174 HP · 250 Nm · Pin 59.6 kWh (~399 km)', highlight: 'Mâm 17 inch êm ái, 4 túi khí, tối ưu chi phí vận hành đô thị cho gia đình trẻ', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' },
      { trim: 'VF 6 Plus Lướt', power: '201 HP · 310 Nm · Pin 59.6 kWh (~381 km)', highlight: 'Mâm 19 inch, màn hình HUD, gói ADAS cấp độ 2, camera 360°, 8 túi khí, thông gió ghế trước', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' }
    ],
    checklist: [
      {
        title: 'Kiểm tra SOH pin 59.6 kWh & lịch sử sạc nhanh DC',
        desc: 'Đọc dữ liệu BMS chính hãng để xác nhận độ cân bằng cell pin và SOH thực tế trên 92%, đảm bảo quãng đường di chuyển ổn định sau nhiều năm sử dụng.'
      },
      {
        title: 'Thử nghiệm hệ thống treo đa liên kết & cách âm gầm',
        desc: 'Lái thử qua gờ giảm tốc để kiểm tra giảm xóc sau đa liên kết, thước lái điện và độ êm khung gầm đặc trưng của phân khúc B-SUV.'
      },
      {
        title: 'Test trọn bộ ADAS, HUD & ghế thông gió trên bản Plus',
        desc: 'Đối với VF 6 Plus lướt, kiểm tra đủ tính năng giữ làn đường, kiểm soát hành trình thích ứng, camera 360° rõ nét và làm mát hàng ghế trước.'
      },
      {
        title: 'Xác minh hồ sơ Xe mua pin hoặc chuyển nhượng Xe thuê pin',
        desc: 'Kiểm tra hóa đơn pin đầy đủ với Xe mua pin hoặc hoàn tất sang tên hợp đồng thuê pin VinFast trong 24 giờ cùng Auto 28.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-vf6', label: 'So sánh VF 6 Eco và VF 6 Plus' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF 6 lướt (vay 70%)' },
      { href: '/dinh-gia-vf6', label: 'Định giá bán xe VF 6 cũ' },
      { href: '/huong-dan-mua-xe-dien', label: 'Cẩm nang chọn Xe mua pin & kiểm tra SOH' }
    ],
    faqs: [
      {
        q: 'Giá xe VinFast VF 6 lướt (VF6 lướt) tiết kiệm hơn xe mới bao nhiêu?',
        a: 'Chọn mua xe VinFast VF 6 lướt đời 2023–2027 tại Auto 28 giúp tiết kiệm 15% – 25% so với giá lăn bánh xe mới, tránh khấu hao năm đầu và tiếp nối bảo hành hãng 7 năm xe, 8 năm pin (160.000 km).'
      },
      {
        q: 'Nên mua VF 6 Eco lướt hay VF 6 Plus lướt cho gia đình?',
        a: 'VF 6 Eco lướt phù hợp nhu cầu đi phố tiết kiệm với mâm 17 inch êm ái và quãng đường nhỉnh hơn (~399 km WLTP). VF 6 Plus lướt đáng đầu tư hơn cho gia đình đi cao tốc nhờ công suất 201 HP, 8 túi khí, màn hình HUD, camera 360°, ghế thông gió và gói ADAS.'
      },
      {
        q: 'Pin xe VinFast VF 6 lướt được hãng bảo hành bao lâu?',
        a: 'Pin cao áp trên VinFast VF 6 sử dụng cá nhân được VinFast bảo hành chính hãng 8 năm hoặc 160.000 km (tùy điều kiện nào đến trước), tra cứu minh bạch qua Sổ bảo hành điện tử.'
      },
      {
        q: 'VF 6 Plus lướt hay VF 7 Eco lướt là lựa chọn hợp lý hơn?',
        a: 'Khi ngân sách gần tương đương, VF 6 Plus lướt lợi thế rõ rệt về trang bị an toàn và tiện nghi (8 túi khí, ADAS, camera 360°, thông gió ghế), trong khi VF 7 Eco lướt nổi bật về thân vỏ cỡ C-SUV rộng rãi và dáng thể thao bề thế.'
      }
    ]
  },

  vf3: {
    badge: 'MINI E-SUV ĐÔ THỊ · ĐỜI 2024 – 2027',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF 3 Lướt Siêu Tiết Kiệm',
    summary: 'Xe VinFast VF 3 lướt (VF3 lướt) là lựa chọn xe đô thị 4 chỗ nhỏ gọn, dễ xoay trở trong hẻm TP.HCM và chi phí vận hành cực thấp, tiết kiệm 15% – 25% so với lăn bánh xe mới. Nhiều chiếc VF 3 lướt đời 2024–2027 tại Auto 28 đã lên sẵn phụ kiện giá trị cao (màn hình, camera 360°, ghế da, mâm đúc, phim cách nhiệt) giúp người mua tiết kiệm thêm hàng chục triệu đồng.',
    tableCaption: 'Thông số tiêu chuẩn & điểm cần so sánh trên VinFast VF 3 lướt',
    tableRows: [
      { trim: 'VF 3 Tiêu Chuẩn (Nguyên Bản)', power: '43 HP · 110 Nm · Pin LFP 18.64 kWh (~210 km)', highlight: 'Gầm cao 191 mm, 4 chỗ linh hoạt, sạc nhanh 10–70% trong ~36 phút, 100% Xe mua pin từ 2025', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' },
      { trim: 'VF 3 Đã Lên Gói Phụ Kiện', power: '43 HP · Pin LFP 18.64 kWh (~210 km)', highlight: 'Đã trang bị sẵn ghế da, camera lùi/360°, phim cách nhiệt, ốp mâm hoặc cốp trước tiết kiệm chi phí độ', warranty: 'Giữ nguyên bảo hành hãng khi lắp đúng chuẩn điện' }
    ],
    checklist: [
      {
        title: 'Kiểm tra chất lượng lắp đặt phụ kiện & hệ thống dây điện',
        desc: 'Đảm bảo các phụ kiện nâng cấp (màn hình, camera, đèn bi LED, gương gập điện) đấu nối qua giắc zin, không cắt trích dây gây ảnh hưởng bảo hành điện hãng.'
      },
      {
        title: 'Đo SOH pin LFP 18.64 kWh & kiểm tra bộ sạc theo xe',
        desc: 'Xác minh pin LFP còn SOH ≥ 95% với xe siêu lướt, kiểm tra cổng sạc CCS2 không cháy xém và đầy đủ bộ sạc cầm tay kèm xe.'
      },
      {
        title: 'Soi gầm 191 mm, mâm lốp 16 inch & nước sơn nguyên bản',
        desc: 'Kiểm tra vỏ hộp pin gầm xe không cấn móp, đo độ dày nước sơn đảm bảo xe không va chạm khung xương hoặc thủy kích.'
      },
      {
        title: 'Xác nhận tình trạng Xe mua pin & hồ sơ pháp lý chính chủ',
        desc: 'Ưu tiên VF 3 Xe mua pin có đầy đủ hóa đơn, đăng kiểm và hỗ trợ vay trả góp đến 70% hoặc sang tên biển số định danh nhanh.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-xe', label: 'So sánh VF 3 với VF 5 Plus & Fadil' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF 3 lướt (vay 70%)' },
      { href: '/dinh-gia-vf3', label: 'Định giá bán xe VF 3 cũ' },
      { href: '/huong-dan-phap-ly', label: 'Thủ tục sang tên biển số định danh' }
    ],
    faqs: [
      {
        q: 'Mua xe VinFast VF 3 lướt có lợi hơn mua xe mới ở điểm nào?',
        a: 'Mua VinFast VF 3 lướt giúp tiết kiệm 15% – 25% so với tổng chi phí lăn bánh xe mới, nhận xe giao ngay không phải chờ đợi và nhiều xe đã lên sẵn gói phụ kiện thiết yếu như ghế da, camera 360°, phim cách nhiệt, cốp trước.'
      },
      {
        q: 'Xe VF 3 đã độ phụ kiện có bị mất bảo hành chính hãng VinFast không?',
        a: 'Các phụ kiện lắp qua giắc cắm zin, không can thiệp kết cấu khung gầm hay mạch điện cao áp vẫn giữ nguyên bảo hành chính hãng. Tại Auto 28, kỹ thuật viên kiểm định 176 hạng mục và xác nhận tình trạng điện nguyên bản trước khi giao xe.'
      },
      {
        q: 'Một lần sạc đầy xe VinFast VF 3 lướt đi được bao nhiêu km?',
        a: 'VinFast VF 3 dùng khối pin LFP 18.64 kWh cho quãng đường công bố ~210 km/lần sạc (thực tế đô thị đạt 175–195 km tùy điều hòa), hỗ trợ sạc nhanh DC 10% – 70% trong khoảng 36 phút.'
      },
      {
        q: 'Chế độ bảo hành xe và pin của VinFast VF 3 lướt là bao lâu?',
        a: 'VinFast VF 3 cá nhân được tiếp nối bảo hành chính hãng 7 năm hoặc 160.000 km cho xe và 8 năm hoặc 160.000 km cho pin cao áp trên Sổ bảo hành điện tử VinFast toàn quốc.'
      }
    ]
  },

  vf5: {
    badge: 'A-SUV ĐIỆN QUỐC DÂN · ĐỜI 2023 – 2027',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF 5 Plus Lướt Chuẩn SOH',
    summary: 'Xe VinFast VF 5 Plus lướt (VF5 lướt) dẫn đầu phân khúc A-SUV nhờ khoang cabin rộng nhất tầm giá, 6 túi khí an toàn, chi phí vận hành tiết kiệm hơn 60% so với xe xăng và giá mua lướt tiết kiệm 15% – 25% so với xe mới. Auto 28 tuyển chọn kỹ xe cá nhân ODO chuẩn, phân tách rạch ròi lịch sử bảo hành, đo SOH pin thực tế trên 92% và hỗ trợ vay đến 70%.',
    tableCaption: 'So sánh 2 hình thức sở hữu phổ biến khi mua VinFast VF 5 Plus lướt',
    tableRows: [
      { trim: 'VF 5 Plus — Xe Mua Pin', power: '134 HP · 135 Nm · Pin 37.23 kWh (~326 km)', highlight: 'Trọn quyền sở hữu pin, không đóng phí thuê pin hàng tháng, thủ tục công chứng nhanh gọn', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km (cá nhân)' },
      { trim: 'VF 5 Plus — Xe Thuê Pin', power: '134 HP · 135 Nm · Pin 37.23 kWh (~326 km)', highlight: 'Vốn đầu tư ban đầu nhẹ hơn, hãng đổi pin miễn phí khi SOH < 70%, Auto 28 sang tên hợp đồng pin 24h', warranty: 'Xe 7 năm · Pin đổi mới khi SOH < 70%' }
    ],
    checklist: [
      {
        title: 'Phân biệt chính xác xe gia đình cá nhân vs xe chạy dịch vụ',
        desc: 'Kiểm tra lịch sử đăng kiểm, biển số gốc và Sổ bảo hành điện tử vì xe cá nhân được bảo hành 7 năm xe / 8 năm pin, còn xe từng kinh doanh vận tải áp dụng mốc 3 năm / 100.000 km.'
      },
      {
        title: 'Đọc SOH pin 37.23 kWh bằng máy chẩn đoán VinFast',
        desc: 'Ưu tiên VF 5 Plus lướt có SOH pin từ 92% trở lên, không lỗi cân bằng cell và bộ sạc AC/DC hoạt động ổn định.'
      },
      {
        title: 'Kiểm tra 6 túi khí, cảnh báo điểm mù & camera lùi',
        desc: 'Quét mã lỗi OBD-II đảm bảo hệ thống 6 túi khí, cảnh báo phương tiện cắt ngang phía sau (RCTA) và cảnh báo điểm mù hoạt động chính xác.'
      },
      {
        title: 'Kiểm tra thân vỏ, keo chỉ & nước sơn nguyên bản',
        desc: 'Đo độ dày sơn toàn xe 52 hạng mục thân vỏ khung gầm tại xưởng dịch vụ hãng để loại trừ tuyệt đối xe va chạm hoặc ngập nước.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-xe', label: 'So sánh VF 5 Plus với VF 3 & VF 6' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF 5 lướt (vay 70%)' },
      { href: '/dinh-gia-vf5', label: 'Định giá bán xe VF 5 cũ' },
      { href: '/huong-dan-mua-xe-dien', label: 'Phân biệt Xe mua pin & Xe thuê pin' }
    ],
    faqs: [
      {
        q: 'Mua xe VinFast VF 5 Plus lướt cần lưu ý gì về chế độ bảo hành hãng?',
        a: 'Cần tra cứu Sổ bảo hành điện tử để xác định xe sử dụng cá nhân (bảo hành xe 7 năm / 160.000 km, pin 8 năm / 160.000 km) hay từng chạy dịch vụ thương mại (3 năm / 100.000 km). Auto 28 công khai minh bạch hồ sơ này trước khi khách đặt cọc.'
      },
      {
        q: 'Nên chọn VF 5 Plus Xe mua pin hay Xe thuê pin khi mua lướt?',
        a: 'Nếu di chuyển gia đình ổn định và muốn sở hữu trọn vẹn tài sản không đóng phí thuê pin hàng tháng, Xe mua pin là lựa chọn tối ưu. Nếu cần tối ưu vốn ban đầu, Xe thuê pin có giá mua nhẹ hơn và được VinFast đổi pin khi SOH dưới 70%.'
      },
      {
        q: 'VinFast VF 5 Plus lướt đi thực tế được bao nhiêu km mỗi lần sạc đầy?',
        a: 'Với bộ pin 37.23 kWh (chuẩn NEDC ~326 km), VF 5 Plus lướt đạt khoảng 260 – 290 km vận hành thực tế hỗn hợp bật điều hòa, đủ đáp ứng cả tuần đi làm trong phố.'
      },
      {
        q: 'Vay mua xe VinFast VF 5 lướt tại Auto 28 cần trả trước bao nhiêu?',
        a: 'Auto 28 hỗ trợ vay ngân hàng đến 70% giá trị xe VF 5 lướt, khách hàng chỉ cần chuẩn bị khoảng 30% vốn đối ứng ban đầu cùng chi phí sang tên và nhận duyệt hồ sơ trong 24 giờ.'
      }
    ]
  },

  vf8: {
    badge: 'D-SUV ĐIỆN 2 CẦU AWD · BẢO HÀNH HÃNG 10 NĂM',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF 8 Lướt (Eco & Plus AWD)',
    summary: 'Xe VinFast VF 8 lướt (VF8 lướt) mang lại hiệu suất/giá trị ấn tượng bậc nhất thị trường khi tiết kiệm 20% – 30% so với giá lăn bánh xe mới, sở hữu dẫn động 2 cầu toàn thời gian AWD (349 – 402 HP), 11 túi khí và đặc quyền bảo hành chính hãng 10 năm / 200.000 km cho cả xe lẫn pin. Auto 28 kiểm định chặt SOH pin CATL/SDI, khung gầm và hỗ trợ vay đến 70%.',
    tableCaption: 'So sánh nhanh VinFast VF 8 Eco & VF 8 Plus AWD lướt',
    tableRows: [
      { trim: 'VF 8 Eco Lướt', power: '349 HP · 500 Nm · 2 cầu AWD · Pin 87.7 kWh (~471 km)', highlight: '11 túi khí, màn hình 15.6 inch, HUD, gói ADAS, mâm 19 inch đi êm & tiết kiệm nhất', warranty: 'Xe & Pin 10 năm / 200.000 km' },
      { trim: 'VF 8 Plus AWD Lướt', power: '402 HP · 620 Nm · 2 cầu AWD · Pin 87.7 kWh (~457 km)', highlight: 'Cửa sổ trời toàn cảnh, thông gió & sưởi 2 hàng ghế, cốp đá chân, mâm 20 inch, da cao cấp', warranty: 'Xe & Pin 10 năm / 200.000 km' }
    ],
    checklist: [
      {
        title: 'Phân biệt nguồn pin SDI vs pin CATL & đọc SOH thực tế',
        desc: 'Đời 2022–2023 dùng pin SDI (82 kWh) và từ 2023–2027 chuyển sang pin CATL (87.7 kWh) cho tầm hoạt động xa và sạc nhanh hơn; kiểm tra trực tiếp trên máy chẩn đoán BMS.'
      },
      {
        title: 'Kiểm tra giảm xóc đời mới & độ êm hệ thống treo',
        desc: 'Xác nhận xe đã được nâng cấp hoặc bảo dưỡng giảm xóc, cao su càng A và cập nhật phần mềm mới nhất để vận hành đầm chắc ở dải tốc độ cao.'
      },
      {
        title: 'Test cửa sổ trời toàn cảnh, thông gió ghế & 11 túi khí',
        desc: 'Trên bản VF 8 Plus lướt, kiểm tra gioăng kín nước cửa sổ trời toàn cảnh, rèm điện, hệ thống làm mát 2 hàng ghế và cảm biến radar ADAS.'
      },
      {
        title: 'Kiểm tra hồ sơ bảo hành 10 năm & phương án Xe mua pin',
        desc: 'Đối chiếu số VIN trên hệ thống xưởng dịch vụ VinFast để xác nhận mốc bảo hành 10 năm / 200.000 km còn hiệu lực đầy đủ.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-vf8', label: 'So sánh chi tiết VF 8 Eco và VF 8 Plus' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF 8 lướt (vay 70%)' },
      { href: '/dinh-gia-vf8', label: 'Định giá bán xe VF 8 cũ' },
      { href: '/huong-dan-mua-xe-dien', label: 'Cẩm nang kiểm tra pin SOH 176 hạng mục' }
    ],
    faqs: [
      {
        q: 'VinFast VF 8 Eco và VF 8 Plus lướt khác nhau những trang bị nào?',
        a: 'Cả hai bản đều có 2 cầu AWD, 11 túi khí, HUD và gói ADAS; nhưng VF 8 Plus mạnh hơn (402 HP so với 349 HP), có thêm cửa sổ trời toàn cảnh, làm mát và sưởi cả 2 hàng ghế, mâm 20 inch và cốp điện đá chân.'
      },
      {
        q: 'Nên chọn VF 8 lướt pin SDI hay pin CATL?',
        a: 'VF 8 lướt dùng pin CATL (87.7 kWh từ cuối 2023 trở đi) có quãng đường mỗi lần sạc xa hơn (~457–471 km WLTP) và tối ưu quản lý nhiệt tốt hơn pin SDI đời đầu. Tại Auto 28, nguồn pin và chỉ số SOH BMS được công khai minh bạch trên từng xe.'
      },
      {
        q: 'Xe VinFast VF 8 lướt có còn bảo hành chính hãng 10 năm không?',
        a: 'Có. VinFast VF 8 sử dụng cá nhân được áp dụng chế độ bảo hành cao nhất của hãng: 10 năm hoặc 200.000 km cho cả xe và pin cao áp (tiếp nối cho chủ xe kế tiếp qua Sổ bảo hành điện tử).'
      },
      {
        q: 'Mua VF 8 lướt tại Auto 28 tiết kiệm được bao nhiêu so với xe mới?',
        a: 'Tùy đời xe (2022–2027), phiên bản Eco/Plus và tình trạng pin, mua VF 8 lướt tại Auto 28 giúp tiết kiệm 20% – 30% so với giá lăn bánh xe mới kèm cam kết 7 ngày đổi trả.'
      }
    ]
  },

  vf9: {
    badge: 'E-SUV FULL-SIZE 6/7 CHỖ · BẢO HÀNH HÃNG 10 NĂM',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF 9 Lướt (Eco & Plus 6/7 Chỗ)',
    summary: 'Xe VinFast VF 9 lướt (VF9 lướt) là mẫu E-SUV điện cỡ lớn đầu bảng với 3 hàng ghế rộng rãi thực thụ, công suất 402 HP 2 cầu AWD, 11 túi khí và bảo hành chính hãng 10 năm / 200.000 km. Chọn VF 9 lướt giúp tiết kiệm 15% – 25% so với giá lăn bánh xe mới; Auto 28 nhận đặt tìm đúng cấu hình 6 chỗ Captain hoặc 7 chỗ chuẩn hãng trong 48 giờ.',
    tableCaption: 'So sánh nhanh VinFast VF 9 Eco & VF 9 Plus (6 chỗ / 7 chỗ)',
    tableRows: [
      { trim: 'VF 9 Eco Lướt (7 Chỗ)', power: '402 HP · 2 cầu AWD · Pin 92 / 123 kWh (~438–626 km)', highlight: '7 chỗ rộng rãi, 11 túi khí, gói ADAS, cốp điện, tối ưu chi phí cho gia đình đông người', warranty: 'Xe & Pin 10 năm / 200.000 km' },
      { trim: 'VF 9 Plus Lướt (6 Chỗ Captain / 7 Chỗ)', power: '402 HP · 2 cầu AWD · Pin 92 / 123 kWh (~423–602 km)', highlight: 'Ghế thương gia Captain massage/thông gió/sưởi, màn hình giải trí hàng 2 8 inch, điều hòa 3 vùng HEPA, trần kính', warranty: 'Xe & Pin 10 năm / 200.000 km' }
    ],
    checklist: [
      {
        title: 'Xác định dung lượng pin 92 kWh (SDI) hay 123 kWh (CATL)',
        desc: 'Bản pin CATL 123 kWh nâng quãng đường lên tới ~602–626 km WLTP, rất phù hợp đi công tác liên tỉnh và giữ giá tốt hơn trên thị trường xe lướt.'
      },
      {
        title: 'Chọn đúng cấu hình 6 chỗ Captain hay 7 chỗ gia đình',
        desc: 'Bản 6 chỗ Captain trên VF 9 Plus có 2 ghế thương gia massage độc lập và lối đi giữa tiện lợi; bản 7 chỗ linh hoạt gập phẳng khoang hành lý.'
      },
      {
        title: 'Kiểm tra hệ thống điều hòa 3 vùng, cửa hít & màn hình sau',
        desc: 'Kiểm thử toàn bộ tính năng ghế massage, thông gió 2 hàng ghế, màn hình 8 inch hàng 2 và cửa sổ trời toàn cảnh.'
      },
      {
        title: 'Dịch vụ đặt tìm xe VF 9 chuẩn hãng trong 48 giờ',
        desc: 'Khi kho tạm hết xe, Auto 28 săn đúng màu, đúng cấu hình 6/7 chỗ và kiểm định 176 hạng mục tại xưởng VinFast trước khi giao tận nhà bằng xe chuyên dụng.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-vf9', label: 'So sánh VF 9 Eco và Plus 6/7 chỗ' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF 9 lướt (vay 70%)' },
      { href: '/dinh-gia-vf9', label: 'Định giá bán xe VF 9 cũ' },
      { href: '/huong-dan-mua-xe-dien', label: 'Cẩm nang kiểm định xe điện lướt' }
    ],
    faqs: [
      {
        q: 'VinFast VF 9 Plus 6 chỗ Captain khác gì bản 7 chỗ?',
        a: 'VF 9 Plus bản 6 chỗ trang bị 2 ghế thương gia Captain tách rời ở hàng 2 có bệ tỳ tay lớn, chỉnh điện, massage, thông gió và sưởi, cùng lối đi giữa thoáng xuống hàng 3; trong khi bản 7 chỗ có băng ghế giữa 3 vị trí tối ưu chở đủ 7 người.'
      },
      {
        q: 'Xe VinFast VF 9 lướt dùng loại pin nào và đi được bao nhiêu km?',
        a: 'VF 9 có 2 cấu hình pin: bản SDI 92 kWh (~423–438 km WLTP) và bản CATL 123 kWh (~602–626 km WLTP). Auto 28 đo SOH thực tế từ BMS và cung cấp biên bản kiểm định chính hãng cho từng xe.'
      },
      {
        q: 'Khi kho tạm hết xe VF 9 lướt, tôi đặt tìm xe tại Auto 28 mất bao lâu?',
        a: 'Auto 28 có mạng lưới khách hàng ký gửi và thu mua trực tiếp trên toàn quốc, thời gian đặt tìm đúng phiên bản VF 9 Eco/Plus và màu sắc mong muốn trung bình 48 giờ, không tốn phí tìm xe.'
      },
      {
        q: 'Chính sách bảo hành xe VinFast VF 9 lướt như thế nào?',
        a: 'VinFast VF 9 sử dụng cá nhân được hưởng bảo hành chính hãng 10 năm hoặc 200.000 km cho cả thân xe và bộ pin cao áp trên hệ thống Sổ bảo hành điện tử toàn quốc.'
      }
    ]
  },

  vfe34: {
    badge: 'C-SUV ĐIỆN TIÊN PHONG · ĐỜI 2021 – 2024',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast VF e34 Lướt Bền Bỉ, Giá Hợp Lý',
    summary: 'Xe VinFast VF e34 lướt (từ 01/2025 bản thương mại đổi tên Nerio Green) là mẫu C-SUV điện 5 chỗ sở hữu khoang sau cực rộng, camera 360° và 6 túi khí sẵn tiêu chuẩn, tiết kiệm 25% – 35% so với giá lăn bánh ban đầu. Auto 28 đặc biệt chú trọng sàng lọc xe gia đình cá nhân, đo SOH pin BMS và hỗ trợ chuyển nhượng hợp đồng pin trọn gói trong 24 giờ.',
    tableCaption: 'Thông số tiêu chuẩn & lưu ý mua bán VinFast VF e34 lướt',
    tableRows: [
      { trim: 'VF e34 Cá Nhân — Xe Mua Pin', power: '147 HP · 242 Nm · Pin 41.9 kWh (~318 km)', highlight: '6 túi khí, camera 360°, cảnh báo điểm mù, cốp điện, sở hữu trọn pin không phí thuê hàng tháng', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km (cá nhân)' },
      { trim: 'VF e34 Cá Nhân — Xe Thuê Pin', power: '147 HP · 242 Nm · Pin 41.9 kWh (~318 km)', highlight: 'Giá mua ban đầu mềm nhất phân khúc C-SUV điện, được VinFast đổi pin mới khi SOH dưới 70%', warranty: 'Xe 7 năm · Đổi pin khi SOH < 70%' }
    ],
    checklist: [
      {
        title: 'Sàng lọc kỹ nguồn gốc xe gia đình vs xe dịch vụ Xanh SM / công nghệ',
        desc: 'Kiểm tra lịch sử ODO trên hệ thống xưởng hãng, tình trạng nội thất ghế da và mốc bảo hành trên Sổ bảo hành điện tử (cá nhân 7–8 năm vs dịch vụ 3 năm / 100.000 km).'
      },
      {
        title: 'Đo độ khỏe pin SOH 41.9 kWh & kiểm tra sạc AC/DC',
        desc: 'Với xe đời 2021–2024, chỉ số SOH thực tế từ BMS là yếu tố định giá then chốt; kiểm tra tốc độ sạc nhanh DC và làm mát pin hoạt động chuẩn.'
      },
      {
        title: 'Kiểm tra cập nhật phần mềm & hệ thống điện 12V',
        desc: 'Xác nhận xe đã nâng cấp phần mềm ổn định, bình ắc-quy 12V khỏe và toàn bộ camera 360°, cảm biến áp suất lốp không báo lỗi.'
      },
      {
        title: 'Thủ tục sang tên hợp đồng thuê pin VinFast trong 24h',
        desc: 'Với VF e34 Xe thuê pin, Auto 28 xử lý trọn gói hồ sơ chuyển nhượng hợp đồng thuê pin chính chủ tại điểm dịch vụ VinFast.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-xe', label: 'So sánh VF e34 với VF 5 Plus & VF 6' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp VF e34 lướt (vay 70%)' },
      { href: '/dinh-gia-vfe34', label: 'Định giá bán xe VF e34 cũ' },
      { href: '/huong-dan-phap-ly', label: 'Hướng dẫn sang tên hợp đồng pin VinFast' }
    ],
    faqs: [
      {
        q: 'VinFast VF e34 sản xuất đến năm nào và khác gì Nerio Green?',
        a: 'VinFast VF e34 được sản xuất giai đoạn 2021–2024 cho khách hàng cá nhân; từ tháng 01/2025, nền tảng xe này được đổi tên thành Nerio Green phục vụ nhóm dịch vụ. Khi mua VF e34 lướt đời 2021–2024, xe cá nhân có lợi thế giữ nguyên bảo hành dài hạn.'
      },
      {
        q: 'Mua VF e34 lướt nên chọn Xe mua pin hay Xe thuê pin?',
        a: 'Với VF e34 lướt, nếu bạn đi ít dưới 1.500 km/tháng hoặc muốn tối ưu chi phí mua ban đầu và an tâm đổi pin khi chai dưới 70%, Xe thuê pin rất hợp lý. Nếu muốn sở hữu trọn vẹn không đóng phí thuê hàng tháng, hãy chọn Xe mua pin có SOH từ 88% – 92% trở lên.'
      },
      {
        q: 'Thủ tục chuyển nhượng hợp đồng thuê pin VF e34 mất bao lâu?',
        a: 'Auto 28 phối hợp trực tiếp với Trung tâm Dịch vụ VinFast hoàn tất chuyển nhượng hợp đồng thuê pin VF e34 sang tên chủ mới trong vòng 24 giờ, khách hàng không cần tự đi lại nhiều lần.'
      },
      {
        q: 'Có thể đặt tìm xe VF e34 gia đình nguyên bản tại Auto 28 không?',
        a: 'Có. Khi kho tạm hết xe VF e34 lướt, bạn chỉ cần để lại nhu cầu đời xe và hình thức pin qua Hotline/Zalo 0888.81.38.38, Auto 28 sẽ tìm đúng xe gia đình chuẩn hãng trong 48 giờ.'
      }
    ]
  },

  limo: {
    badge: 'MPV ĐIỆN 7 CHỖ THỰC DỤNG · ĐỜI 2025 – 2027',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast LIMO Green Lướt (7 Chỗ Mua Pin)',
    summary: 'Xe VinFast LIMO Green lướt (Limo Green cũ) là mẫu MPV điện 7 chỗ thế hệ mới (đời 2025–2027) được săn đón mạnh nhờ 3 hàng ghế rộng rãi, chi phí điện siêu tiết kiệm và mức giá lướt giảm 15% – 25% so với lăn bánh xe mới. Auto 28 chuyên tuyển chọn LIMO Green lướt ODO thấp, minh bạch Xe mua pin, bao test hãng 176 hạng mục và hỗ trợ vay ngân hàng đến 70%.',
    tableCaption: 'Thông số cốt lõi & điểm cần đối chiếu trên VinFast LIMO Green lướt',
    tableRows: [
      { trim: 'LIMO Green — Xe Gia Đình / Ít Chạy', power: 'MPV Điện 7 chỗ · Pin LFP (~450 km NEDC)', highlight: 'ODO siêu lướt, nội thất nguyên bản, tiết kiệm 15% – 25%, phù hợp gia đình đông người hoặc xe công ty', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km (cá nhân)' },
      { trim: 'LIMO Green — Khai Thác Dịch Vụ', power: 'MPV Điện 7 chỗ · Pin LFP (~450 km NEDC)', highlight: 'Tối ưu khấu hao và hoàn vốn nhanh hơn mua mới, kiểm định kỹ SOH pin & khung gầm trước khi giao', warranty: 'Áp dụng mốc 3 năm / 100.000 km nếu đăng ký dịch vụ' }
    ],
    checklist: [
      {
        title: 'Kiểm tra loại biển số (trắng/vàng) & lịch sử đăng ký kinh doanh',
        desc: 'Xác minh rõ xe đăng ký cá nhân hay kinh doanh vận tải để nắm đúng mốc bảo hành chính hãng và thủ tục sang tên biển số định danh.'
      },
      {
        title: 'Đo SOH pin LFP thực tế & kiểm tra cổng sạc nhanh DC',
        desc: 'Vì dòng MPV thường di chuyển cường độ cao, việc đọc trực tiếp SOH từ BMS và kiểm tra độ cân bằng cell pin tại xưởng VinFast là bắt buộc.'
      },
      {
        title: 'Soi gầm 3 hàng ghế, giảm xóc sau & điều hòa 2 giàn lạnh',
        desc: 'Kiểm tra độ mát sâu ở cả hàng ghế thứ 3, tình trạng hệ thống treo sau khi đủ tải và không móp vỏ hộp pin gầm xe.'
      },
      {
        title: 'Đối chiếu nhu cầu giữa LIMO Green và VinFast MPV 7',
        desc: 'Nếu cần khoang nội thất gia đình cao cấp nhiều tiện nghi hơn, xem thêm bảng so sánh trực tiếp LIMO Green và MPV 7.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-limo-mpv7', label: 'So sánh LIMO Green và VinFast MPV 7' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp LIMO Green lướt (vay 70%)' },
      { href: '/dinh-gia-limo', label: 'Định giá bán xe LIMO Green cũ' },
      { href: '/huong-dan-phap-ly', label: 'Thủ tục sang tên & đổi biển số xe' }
    ],
    faqs: [
      {
        q: 'Giá xe VinFast LIMO Green lướt (cũ) tiết kiệm hơn xe mới bao nhiêu?',
        a: 'Xe VinFast LIMO Green lướt đời 2025–2027 tại Auto 28 giúp người mua tiết kiệm 15% – 25% so với giá lăn bánh xe mới, sẵn xe giao ngay không phải chờ lịch giao xe hãng.'
      },
      {
        q: 'VinFast LIMO Green khác gì VinFast MPV 7?',
        a: 'LIMO Green được tối ưu theo hướng thực dụng, bền bỉ và chi phí đầu tư thấp (phù hợp chạy dịch vụ cao cấp hoặc xe đưa đón), trong khi VinFast MPV 7 định vị phiên bản gia đình với tiện nghi khoang lái và trang bị an toàn phong phú hơn.'
      },
      {
        q: 'Xe LIMO Green lướt tại Auto 28 là Xe mua pin hay Xe thuê pin?',
        a: 'Toàn bộ xe VinFast LIMO Green đời 2025–2027 đều là Xe mua pin chính hãng, bàn giao đầy đủ hồ sơ pháp lý và hỗ trợ sang tên trọn gói tại Auto 28.'
      },
      {
        q: 'Mua xe LIMO Green lướt trả góp được vay tối đa bao nhiêu %?',
        a: 'Auto 28 hỗ trợ vay ngân hàng đến 70% giá trị xe LIMO Green lướt với kỳ hạn linh hoạt đến 5 năm, duyệt hồ sơ nhanh cho cả khách hàng cá nhân lẫn tài xế công nghệ/hộ kinh doanh.'
      }
    ]
  },

  mpv: {
    badge: 'MPV ĐIỆN 7 CHỖ GIA ĐÌNH · ĐỜI 2026 – 2027',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast MPV 7 Lướt Thế Hệ Mới',
    summary: 'Xe VinFast MPV 7 lướt (MPV7 cũ lướt) là mẫu MPV điện 7 chỗ thiết kế hướng tới gia đình ra mắt đời 2026–2027 với không gian 3 hàng ghế thoáng rộng, trang bị tiện nghi hiện đại và chính sách Xe mua pin trọn gói. Chọn mua MPV 7 lướt tại Auto 28 giúp tiết kiệm 15% – 25% so với giá lăn bánh xe mới, nhận đặt tìm đúng màu trong 48 giờ và hỗ trợ vay đến 70%.',
    tableCaption: 'Đặc điểm nổi bật của VinFast MPV 7 lướt so với phân khúc 7 chỗ',
    tableRows: [
      { trim: 'VinFast MPV 7 (Bản Gia Đình)', power: 'MPV Điện 7 chỗ · Xe mua pin chính hãng', highlight: 'Cấu hình tiện nghi gia đình cao hơn LIMO Green, 3 hàng ghế rộng rãi, cửa gió đủ 3 hàng, tiết kiệm 15% – 25%', warranty: 'Xe 7 năm · Pin 8 năm / 160.000 km' }
    ],
    checklist: [
      {
        title: 'Phân biệt chính xác VinFast MPV 7 với LIMO Green',
        desc: 'Đối chiếu danh mục tiện nghi nội thất, vật liệu ghế, màn hình giải trí và trang bị an toàn giữa bản gia đình MPV 7 và bản tối ưu dịch vụ LIMO Green.'
      },
      {
        title: 'Kiểm định pin SOH, khung gầm & 176 hạng mục hãng',
        desc: 'Dù xe đời 2026–2027 siêu lướt, Auto 28 vẫn đo vi kế nước sơn, kiểm tra vỏ hộp pin gầm xe và quét OBD-II chính hãng trước khi bàn giao.'
      },
      {
        title: 'Xác nhận Sổ bảo hành điện tử & hóa đơn Xe mua pin',
        desc: 'Đảm bảo xe tiếp nối trọn vẹn bảo hành 7 năm xe / 8 năm pin (160.000 km) tại toàn bộ hệ thống xưởng dịch vụ VinFast toàn quốc.'
      },
      {
        title: 'Đặt tìm xe MPV 7 lướt nhanh trong 48 giờ',
        desc: 'Vì MPV 7 là dòng xe mới ra mắt nên nguồn xe lướt về theo từng đợt; đăng ký đặt tìm tại Auto 28 để được ưu tiên báo ngay khi có xe chính chủ.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-limo-mpv7', label: 'So sánh VinFast MPV 7 và LIMO Green' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp MPV 7 lướt (vay 70%)' },
      { href: '/dinh-gia-mpv', label: 'Định giá bán xe MPV 7 cũ' },
      { href: '/huong-dan-mua-xe-dien', label: 'Cẩm nang mua xe điện lướt VinFast' }
    ],
    faqs: [
      {
        q: 'Giá xe VinFast MPV 7 cũ lướt tiết kiệm được bao nhiêu so với mua mới?',
        a: 'Xe VinFast MPV 7 cũ lướt đời 2026–2027 giúp tiết kiệm 15% – 25% so với tổng chi phí lăn bánh xe mới, giữ trọn chế độ bảo hành hãng 7 năm cho xe và 8 năm cho pin.'
      },
      {
        q: 'Gia đình nên chọn VinFast MPV 7 lướt hay LIMO Green lướt?',
        a: 'Nếu mục tiêu chính là phục vụ gia đình 6–7 người với trải nghiệm nội thất, cách âm và tiện nghi tốt hơn, VinFast MPV 7 lướt là lựa chọn phù hợp. Nếu ưu tiên chi phí đầu tư thấp và khai thác dịch vụ, LIMO Green lướt tối ưu hơn.'
      },
      {
        q: 'VinFast MPV 7 lướt có phải là Xe mua pin không?',
        a: 'Có. Toàn bộ VinFast MPV 7 đời 2026–2027 đều áp dụng hình thức Xe mua pin chính hãng, không phát sinh phí thuê pin hàng tháng và thủ tục sang tên nhanh gọn.'
      },
      {
        q: 'Auto 28 có nhận thu mua hoặc đổi xe cũ lên đời VinFast MPV 7 không?',
        a: 'Có. Auto 28 hỗ trợ thu mua xe VinFast cũ tận nhà giá cao và bù trừ đổi lên VinFast MPV 7 lướt kèm hỗ trợ vay ngân hàng đến 70% giá trị xe.'
      }
    ]
  },

  'lux-a': {
    badge: 'SEDAN HẠNG E · ĐỘNG CƠ 2.0L TURBO · ĐỜI 2019 – 2022',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast Lux A2.0 Lướt (Base, Plus & Premium)',
    summary: 'Xe VinFast Lux A2.0 lướt (Lux A lướt) là mẫu sedan hạng E khung gầm chuẩn Đức, hộp số ZF 8 cấp mượt mà và giá mua lại cực kỳ hấp dẫn khi tiết kiệm 45% – 55% so với giá lăn bánh ban đầu. Tại Auto 28 TP.HCM, toàn bộ Lux A Base, Plus và Premium (228 HP, da Nappa) đều được kiểm tra gầm máy 176 hạng mục, cam kết ODO chuẩn và tiếp nối bảo hành hãng 10 năm / 200.000 km.',
    tableCaption: 'So sánh nhanh 3 phiên bản VinFast Lux A2.0 lướt (2019 – 2022)',
    tableRows: [
      { trim: 'Lux A2.0 Tiêu Chuẩn (Base)', power: '2.0L Turbo · 174 HP · 300 Nm · ZF 8 cấp RWD', highlight: 'Mâm 18 inch, 6 túi khí, màn hình 10.4 inch, dễ tiếp cận nhất tầm sedan hạng D–E', warranty: 'Bảo hành hãng 10 năm / 200.000 km' },
      { trim: 'Lux A2.0 Nâng Cao (Plus)', power: '2.0L Turbo · 174 HP · 300 Nm · ZF 8 cấp RWD', highlight: 'Thêm camera 360°, cảnh báo điểm mù, cốp điện đá chân, 13 loa có ampli, sạc không dây, kính tối màu', warranty: 'Bảo hành hãng 10 năm / 200.000 km' },
      { trim: 'Lux A2.0 Cao Cấp (Premium)', power: '2.0L Turbo · 228 HP · 350 Nm · ZF 8 cấp RWD', highlight: 'Công suất mạnh hơn 54 HP, mâm 19 inch phay, nội thất ghế da Nappa (đen/be/nâu), ốp nhôm/gỗ cao cấp', warranty: 'Bảo hành hãng 10 năm / 200.000 km' }
    ],
    checklist: [
      {
        title: 'Kiểm tra động cơ 2.0L Turbo, két làm mát dầu & hộp số ZF 8 cấp',
        desc: 'Nâng gầm soi rò rỉ dầu nắp giàn cò, két sinh hàn (làm mát dầu động cơ) và chạy thử chuyển số ZF 8 cấp mượt mà ở dải tốc độ 20–100 km/h.'
      },
      {
        title: 'Đo độ hao mòn càng A, cao su chân máy & thước lái',
        desc: 'Hệ thống treo nhôm đa điểm chuẩn Đức cho cảm giác lái rất chắc, cần kiểm tra cao su càng và rotuyn gầm khi xe đạt mốc 50.000 – 80.000 km.'
      },
      {
        title: 'Phân biệt bản Base lên đồ vs bản Plus / Premium nguyên bản',
        desc: 'Kiểm tra trực tiếp số VIN và giấy đăng kiểm (mã công suất 174 HP vs 228 HP) để tránh mua nhầm xe Base độ mâm/cốp với giá Plus hoặc Premium.'
      },
      {
        title: 'Tra cứu lịch sử bảo dưỡng hãng & bảo hành 10 năm / 200.000 km',
        desc: 'Xác nhận lịch sử bảo dưỡng định kỳ tại xưởng VinFast để đảm bảo quyền lợi bảo hành 10 năm vẫn được hãng giữ trọn vẹn.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-lux-a', label: 'So sánh Lux A2.0 Base, Plus & Premium' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp Lux A lướt (vay 70%)' },
      { href: '/dinh-gia-lux-a', label: 'Định giá bán xe Lux A2.0 cũ' },
      { href: '/huong-dan-phap-ly', label: 'Thủ tục công chứng sang tên xe cũ' }
    ],
    faqs: [
      {
        q: 'VinFast Lux A2.0 có mấy phiên bản và khác nhau lớn nhất ở điểm nào?',
        a: 'VinFast Lux A2.0 có 3 phiên bản: Tiêu chuẩn (Base), Nâng cao (Plus) và Cao cấp (Premium). Bản Plus nâng cấp camera 360°, 13 loa, cốp điện và cảnh báo điểm mù; còn bản Premium nâng công suất từ 174 HP lên 228 HP, mâm 19 inch và ghế da Nappa.'
      },
      {
        q: 'Xe xăng VinFast Lux A2.0 lướt có còn phụ tùng và bảo hành hãng không?',
        a: 'Có. Toàn bộ xe xăng VinFast Lux A2.0 được hãng cam kết bảo hành 10 năm hoặc 200.000 km (đến giai đoạn 2029–2032 tùy năm đăng ký) và duy trì cung ứng phụ tùng chính hãng tại hệ thống xưởng dịch vụ toàn quốc.'
      },
      {
        q: 'Nên mua Lux A2.0 Base hay Plus khi ngân sách tầm trung?',
        a: 'Lux A2.0 Plus được ưa chuộng nhất vì chênh lệch giá xe cũ không lớn nhưng có sẵn camera 360°, cốp điện đá chân, cảnh báo điểm mù và dàn 13 loa theo xe nguyên bản, không cần độ chế ngoài.'
      },
      {
        q: 'Mua Lux A2.0 lướt đời 2020–2022 có hỗ trợ vay ngân hàng không?',
        a: 'Có. Auto 28 liên kết 8 ngân hàng hỗ trợ vay đến 70% giá trị xe Lux A2.0 lướt (ưu tiên đời 2020–2022), duyệt hồ sơ trong 24 giờ và bao test hãng 176 hạng mục.'
      }
    ]
  },

  'lux-sa': {
    badge: 'SUV 7 CHỖ CHUẨN ĐỨC · ĐỘNG CƠ 2.0L TURBO · ĐỜI 2019 – 2022',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast Lux SA2.0 Lướt (Base, Plus & Full AWD)',
    summary: 'Xe VinFast Lux SA2.0 lướt (Lux SA cũ) là mẫu SUV 7 chỗ khung gầm chuẩn Đức, động cơ 2.0L Turbo 228 HP hộp số ZF 8 cấp mạnh mẽ và giá mua lướt tiết kiệm 50% – 60% so với giá lăn bánh ban đầu. Tại Auto 28 TP.HCM, mỗi xe Lux SA Base, Plus hay Full (Premium AWD treo khí nén) đều được nâng gầm kiểm định 176 hạng mục, cam kết không đâm đụng ngập nước và hỗ trợ vay đến 70%.',
    tableCaption: 'So sánh nhanh 3 phiên bản VinFast Lux SA2.0 lướt (2019 – 2022)',
    tableRows: [
      { trim: 'Lux SA2.0 Tiêu Chuẩn (Base)', power: '2.0L Turbo · 228 HP · Cầu sau RWD · ZF 8 cấp', highlight: 'Mâm 19 inch, 7 chỗ đầm chắc, khung gầm chuẩn Đức, giá mua cũ tối ưu nhất phân khúc', warranty: 'Bảo hành hãng 10 năm / 200.000 km' },
      { trim: 'Lux SA2.0 Nâng Cao (Plus)', power: '2.0L Turbo · 228 HP · Cầu sau RWD · ZF 8 cấp', highlight: 'Bổ sung camera 360°, 13 loa ampli, cốp điện đá chân, cảnh báo điểm mù, sạc không dây', warranty: 'Bảo hành hãng 10 năm / 200.000 km' },
      { trim: 'Lux SA2.0 Cao Cấp (Full / Premium)', power: '2.0L Turbo · 228 HP · 2 cầu AWD · ZF 8 cấp', highlight: 'Dẫn động 2 cầu AWD, hệ thống treo khí nén cầu sau êm ái, mâm 20 inch, nội thất da Nappa cao cấp', warranty: 'Bảo hành hãng 10 năm / 200.000 km' }
    ],
    checklist: [
      {
        title: 'Kiểm tra bóng hơi treo khí nén cầu sau (trên bản Full AWD)',
        desc: 'Đảm bảo bầu hơi, bơm nén khí và cảm biến độ cao phía sau hoạt động cân bằng, không xì hơi khi đỗ qua đêm.'
      },
      {
        title: 'Soi gầm động cơ 2.0L Turbo, hộp số ZF & hệ dẫn động AWD',
        desc: 'Kiểm tra két sinh hàn làm mát dầu, phớt trục láp, hộp số phụ (bản AWD) và test chuyển số mượt ở cả đường phố lẫn cao tốc.'
      },
      {
        title: 'Kiểm tra phanh, mâm lốp 19–20 inch & thước lái',
        desc: 'Vì xác xe nặng ~2.1 tấn, cần kiểm tra độ dày má phanh, đĩa phanh, lốp Run-flat/lốp thay thế và rotuyn hệ thống treo.'
      },
      {
        title: 'Xác minh lịch sử bảo dưỡng hãng & quyền lợi bảo hành 10 năm',
        desc: 'Tra cứu sổ bảo dưỡng VinFast chính hãng đảm bảo xe không tua ODO và còn nguyên bảo hành 10 năm / 200.000 km.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-lux-sa', label: 'So sánh Lux SA2.0 Base, Plus & Full AWD' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp Lux SA lướt (vay 70%)' },
      { href: '/dinh-gia-lux-sa', label: 'Định giá bán xe Lux SA2.0 cũ' },
      { href: '/huong-dan-phap-ly', label: 'Thủ tục sang tên xe 7 chỗ nhanh gọn' }
    ],
    faqs: [
      {
        q: 'VinFast Lux SA2.0 bản Plus và bản Full (Premium) khác nhau điểm nào đáng tiền nhất?',
        a: 'Cả 3 bản Lux SA đều dùng máy 2.0L Turbo 228 HP, nhưng bản Full (Premium) nổi bật với dẫn động 2 cầu AWD, treo khí nén cầu sau tự cân bằng tải, mâm 20 inch và nội thất da Nappa sang trọng hơn hẳn bản Plus RWD.'
      },
      {
        q: 'Mua xe VinFast Lux SA2.0 cũ có ngại chi phí bảo dưỡng không?',
        a: 'Nếu chọn xe có lịch sử bảo dưỡng hãng đầy đủ và đã được kiểm định kỹ gầm máy 176 hạng mục như tại Auto 28, chi phí bảo dưỡng định kỳ của Lux SA2.0 rất hợp lý nhờ mạng lưới xưởng dịch vụ VinFast phủ rộng và bảo hành 10 năm / 200.000 km.'
      },
      {
        q: 'Giá xe VinFast Lux SA2.0 lướt tiết kiệm bao nhiêu so với lúc mới mua?',
        a: 'VinFast Lux SA2.0 lướt đời 2019–2022 hiện tiết kiệm 50% – 60% so với giá lăn bánh ban đầu, mang lại trải nghiệm SUV 7 chỗ khung gầm chuẩn Đức trong tầm giá chỉ tương đương xe cỡ B mới.'
      },
      {
        q: 'Auto 28 có bao test hãng VinFast trước khi thanh toán xe Lux SA cũ không?',
        a: 'Có. Khách hàng được trực tiếp cùng kỹ thuật viên Auto 28 đưa xe Lux SA2.0 vào xưởng dịch vụ VinFast chính hãng kiểm định 176 hạng mục trước khi ký công chứng và thanh toán.'
      }
    ]
  },

  fadil: {
    badge: 'HATCHBACK HẠNG A · MÁY 1.4L 4 XI-LANH · ĐỜI 2019 – 2022',
    heading: 'Kinh Nghiệm Chọn Mua Xe VinFast Fadil Lướt (Tiêu Chuẩn, Nâng Cao & Cao Cấp)',
    summary: 'Xe VinFast Fadil lướt (xe Fadil cũ) là mẫu hatchback hạng A bền bỉ, đầm chắc nhất phân khúc nhờ động cơ 1.4L 4 xi-lanh 98 HP, cân bằng điện tử ESC và khung vỏ dày chuẩn châu Âu, giá mua lướt tiết kiệm 35% – 45% so với giá lăn bánh ban đầu. Toàn bộ xe Fadil tại Auto 28 đều cam kết sơn zin, ODO chuẩn, bao test 176 hạng mục và hỗ trợ vay đến 70%.',
    tableCaption: 'So sánh nhanh 3 phiên bản VinFast Fadil lướt (2019 – 2022)',
    tableRows: [
      { trim: 'Fadil Tiêu Chuẩn (Base)', power: '1.4L I4 · 98 HP · Hộp số CVT', highlight: '2 túi khí, cân bằng điện tử ESC, chống lật ROM, khởi hành ngang dốc, giá dễ tiếp cận nhất', warranty: 'Bảo hành hãng 10 năm / 200.000 km' },
      { trim: 'Fadil Nâng Cao (Plus)', power: '1.4L I4 · 98 HP · Hộp số CVT', highlight: 'Thêm màn hình 7 inch Apple CarPlay/Android Auto, camera lùi, vô-lăng bọc da tích hợp phím, mâm phay 2 màu', warranty: 'Bảo hành hãng 10 năm / 200.000 km' },
      { trim: 'Fadil Cao Cấp (Premium)', power: '1.4L I4 · 98 HP · Hộp số CVT', highlight: 'Nâng lên 6 túi khí an toàn, điều hòa tự động cảm biến độ ẩm, đèn định vị LED & cảm biến lùi', warranty: 'Bảo hành hãng 10 năm / 200.000 km' }
    ],
    checklist: [
      {
        title: 'Kiểm tra hộp số CVT & lịch sử thay dầu hộp số định kỳ',
        desc: 'Chạy thử tăng tốc mượt ở dải 0–80 km/h không giật cục hay hú hộp số, ưu tiên xe đã thay dầu CVT đúng mốc 40.000 km tại xưởng VinFast.'
      },
      {
        title: 'Kiểm tra dàn gầm, điều hòa & hệ thống làm mát máy 1.4L',
        desc: 'Soi két nước, ống nước làm mát, cao su chân máy và độ lạnh sâu của điều hòa — những hạng mục giúp Fadil vận hành bền bỉ trên 100.000 km.'
      },
      {
        title: 'Sàng lọc xe gia đình nguyên bản vs xe dịch vụ taxi công nghệ',
        desc: 'Đối chiếu độ mòn vô-lăng, chân phanh, lịch sử đăng kiểm và số lần bảo dưỡng hãng để cam kết ODO chuẩn 100%.'
      },
      {
        title: 'Xác minh phiên bản Base / Plus / Cao Cấp đúng hồ sơ',
        desc: 'Kiểm tra số lượng túi khí (2 vs 6 túi khí) và cụm điều hòa tự động để định giá đúng bản gốc thay vì xe Base nâng cấp phụ kiện.'
      }
    ],
    contextualLinks: [
      { href: '/so-sanh-fadil', label: 'So sánh Fadil Tiêu Chuẩn, Nâng Cao & Cao Cấp' },
      { href: '/tinh-tra-gop', label: 'Tính trả góp Fadil lướt (vay 70%)' },
      { href: '/dinh-gia-fadil', label: 'Định giá bán xe Fadil cũ' },
      { href: '/huong-dan-phap-ly', label: 'Hồ sơ công chứng sang tên xe cũ' }
    ],
    faqs: [
      {
        q: 'VinFast Fadil Tiêu Chuẩn, Nâng Cao và Cao Cấp khác nhau ở điểm nào?',
        a: 'Cả 3 bản Fadil cùng dùng máy 1.4L 98 HP và cân bằng điện tử ESC. Bản Nâng Cao (Plus) bổ sung màn hình 7 inch Apple CarPlay, camera lùi và mâm phay; bản Cao Cấp nâng lên 6 túi khí, điều hòa tự động và đèn định vị LED.'
      },
      {
        q: 'Xe VinFast Fadil cũ đi có bền và tiết kiệm xăng không?',
        a: 'Fadil nổi tiếng bền bỉ nhất phân khúc hạng A nhờ máy 1.4L 4 xi-lanh lành tính, khung gầm chắc chắn và mức tiêu hao nhiên liệu hỗn hợp chỉ khoảng 5.8 – 6.5 lít/100 km.'
      },
      {
        q: 'Mua xe Fadil cũ hiện nay còn được VinFast bảo hành không?',
        a: 'Có. Toàn bộ xe VinFast Fadil đời 2019–2022 được nâng gói bảo hành chính hãng lên 10 năm hoặc 200.000 km (tức còn bảo hành đến năm 2029–2032) với đầy đủ phụ tùng chính hãng.'
      },
      {
        q: 'Mua Fadil lướt tại Auto 28 có hỗ trợ trả góp ngân hàng không?',
        a: 'Có. Auto 28 hỗ trợ vay ngân hàng đến 70% giá trị xe Fadil lướt (đời 2020–2022), thủ tục đơn giản duyệt nhanh trong 24 giờ kèm cam kết 7 ngày đổi trả.'
      }
    ]
  }
};

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getModelFaqs(modelSlug) {
  const profile = modelSlug ? MODEL_SEO_PROFILES[modelSlug] : null;
  if (!profile || !Array.isArray(profile.faqs) || profile.faqs.length === 0) {
    return null;
  }
  return [...profile.faqs, ...SHARED_CORE_FAQS];
}

function renderModelExpertSection(modelSlug) {
  const profile = modelSlug ? MODEL_SEO_PROFILES[modelSlug] : null;
  if (!profile) return '';

  const tableRowsHtml = profile.tableRows.map((row) => `
                        <tr>
                            <td><strong>${escapeHtml(row.trim)}</strong></td>
                            <td>${escapeHtml(row.power)}</td>
                            <td>${escapeHtml(row.highlight)}</td>
                            <td>${escapeHtml(row.warranty)}</td>
                        </tr>`).join('');

  const checklistHtml = profile.checklist.map((item, idx) => `
                <article class="model-check-card">
                    <span class="model-check-num">0${idx + 1}</span>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.desc)}</p>
                </article>`).join('');

  const linksHtml = profile.contextualLinks.map((lnk) =>
    `<a href="${lnk.href}" class="model-context-pill">${escapeHtml(lnk.label)} →</a>`
  ).join('\n                ');

  return `    <!-- 🧠 SECTION 4.5: MODEL-SPECIFIC SEO & GEO 2027 EXPERT GUIDE -->
    <section id="model-expert-guide" class="model-expert-guide reveal visible">
        <div class="model-expert-shell">
            <div class="model-expert-header">
                <span class="section-badge-pill">📘 ${escapeHtml(profile.badge)}</span>
                <h2>${escapeHtml(profile.heading)}</h2>
                <p class="model-expert-summary">${escapeHtml(profile.summary)}</p>
            </div>

            <div class="model-spec-table-wrap">
                <table class="model-spec-table" aria-label="${escapeHtml(profile.tableCaption)}">
                    <thead>
                        <tr>
                            <th scope="col">Phiên Bản</th>
                            <th scope="col">Động Cơ / Pin</th>
                            <th scope="col">Điểm Nổi Bật Khi Mua Lướt</th>
                            <th scope="col">Bảo Hành Chính Hãng</th>
                        </tr>
                    </thead>
                    <tbody>${tableRowsHtml}
                    </tbody>
                </table>
            </div>

            <div class="model-check-grid">${checklistHtml}
            </div>

            <div class="model-context-links" aria-label="Tiện ích và cẩm nang liên quan">
                ${linksHtml}
            </div>
        </div>
    </section>`;
}

function renderFaqSectionFromList(faqs, headingText) {
  const itemsHtml = faqs.map((item) => `            <div class="faq-item reveal">
                <div class="faq-question">
                    ${escapeHtml(item.q)}
                    <i class="faq-icon">↓</i>
                </div>
                <div class="faq-answer">
                    ${escapeHtml(item.a)}
                </div>
            </div>`).join('\n');

  return `    <!-- ❓ SECTION 6: FAQ ACCORDION (100% VERBATIM VỚI SCHEMA FAQPAGE) -->
    <section id="faq" class="faq">
        <div class="section-header reveal">
            <h2>${escapeHtml(headingText || 'Giải đáp thắc mắc của bạn')}</h2>
        </div>
        <div class="faq-container">
${itemsHtml}
        </div>
    </section>`;
}

module.exports = {
  MODEL_SEO_PROFILES,
  SHARED_CORE_FAQS,
  getModelFaqs,
  renderModelExpertSection,
  renderFaqSectionFromList
};
