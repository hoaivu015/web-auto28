#!/usr/bin/env node
/**
 * Auto 28 — Valuation Pages Synchronization & SEO/Pixel Engine (v2.8.0)
 * Enriches dinh-gia-ban-xe.html + 12 dinh-gia-<slug>.html with:
 * - Zero Orphan Pages (hub cards + cross-model links)
 * - Model-specific buyback price tables (exact formula parity with modules/ai-valuation.js)
 * - Model-specific technical inspection criteria & 3 verbatim FAQs (HTML <-> JSON-LD)
 * - Clean Schema.org 2026 (WebSite + AutoDealer + BreadcrumbList + Service + FAQPage; removes deprecated HowTo)
 * - OG 1200x630 (f_jpg for Cloudinary / og-banner-1200x630.jpg), Consent Mode v2, CAPI PageView dedup, ?v=2.8.0
 * - Removes unused cars_data.js, car-modal.js, car-filter.js (keeps hero-slideshow.js!)
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const VERSION = '2.8.0';
const CSS_VERSION = '2.9.7';
const AI_VALUATION_VERSION = '2.9.5';
const TRACKING_PIPELINE_VERSION = '2.9.6';
const UI_EFFECTS_VERSION = '2.9.6';
const DEFAULT_OG_BANNER = 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg';
const COMPARE_SLUG_MAP = {
  'lux-a': { url: '/so-sanh-lux-a', label: 'So sánh phiên bản Lux A2.0' },
  'lux-sa': { url: '/so-sanh-lux-sa', label: 'So sánh phiên bản Lux SA2.0' },
  'fadil': { url: '/so-sanh-fadil', label: 'So sánh phiên bản Fadil' },
  'vf6': { url: '/so-sanh-vf6', label: 'So sánh VF 6 Eco & Plus' },
  'vf7': { url: '/so-sanh-vf7', label: 'So sánh phiên bản VF 7' },
  'vf8': { url: '/so-sanh-vf8', label: 'So sánh VF 8 Eco & Plus' },
  'vf9': { url: '/so-sanh-vf9', label: 'So sánh VF 9 Eco & Plus' },
  'limo': { url: '/so-sanh-limo-mpv7', label: 'So sánh LIMO Green & MPV 7' },
  'mpv': { url: '/so-sanh-limo-mpv7', label: 'So sánh MPV 7 & LIMO Green' }
};

const MODELS = {
  'vf3': {
    name: 'VinFast VF 3',
    segment: 'Mini e-SUV đô thị',
    isGas: false,
    yearRange: '2024–2027',
    years: ['2027', '2026', '2025', '2024'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF 3 mở bán 05/2024, bắt đầu bàn giao lô đầu ngày 01/08/2024 và đang tiếp tục sản xuất (đời 2024 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 },
      { label: 'Đời 2024', mult: 0.82 }
    ],
    base: { min: 180, max: 210 },
    related: ['vf5', 'fadil', 'vfe34'],
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF 3 lướt (xe mua pin chính hãng, đời 2024–2027) tại TP.HCM, Bình Dương, Đồng Nai, Long An với mức giá 135 – 210 triệu VNĐ tùy đời xe, ODO và gói phụ kiện đã lên. Thẩm định tận nhà miễn phí trong 30 phút, giải ngân chuyển khoản 100% ngay khi công chứng.',
    criteria: [
      'Tình trạng pin LFP (đọc SOH thực tế từ cổng OBD-II/BMS, ưu tiên SOH ≥ 94% cho xe siêu lướt).',
      'Hình thức sở hữu: Xe mua pin có hóa đơn/chứng nhận đầy đủ được cộng thêm biên độ định giá cao và thanh khoản nhanh trong ngày.',
      'Phụ kiện nâng cấp giá trị cao: màn hình Android/camera 360, ghế da, mâm đúc, phim cách nhiệt 3M, cốp trước được tính cộng thêm vào giá thu mua.',
      'Khung gầm, sơn zin nguyên bản, không móp vỏ hộp pin dưới gầm và đầy đủ 2 chìa khóa cùng bộ sạc theo xe.'
    ],
    faqs: [
      {
        q: 'Giá thu mua xe VinFast VF 3 cũ tại Auto 28 hiện nay bao nhiêu?',
        a: 'Auto 28 thu mua VinFast VF 3 lướt từ 180 – 210 triệu VNĐ cho xe đời 2027 ODO dưới 10.000 km (đời 2026 từ 169 – 197 triệu VNĐ, đời 2025 từ 158 – 185 triệu VNĐ), điều chỉnh sát thị trường theo ODO thực tế cùng gói phụ kiện đã lắp đặt. Mức giá thu mua luôn cao hơn mặt bằng tự do từ 10 – 15 triệu VNĐ.'
      },
      {
        q: 'Xe VinFast VF 3 đã độ màn hình, ghế da, mâm đúc có được cộng thêm tiền khi bán không?',
        a: 'Có. Khác với nhiều đơn vị ép trừ tiền phụ kiện, Auto 28 cộng thêm giá trị thực tế cho các hạng mục hữu dụng trên VF 3 như màn hình giải trí, camera lùi/360, bọc ghế da, cốp trước và bộ sạc chính hãng còn hoạt động ổn định.'
      },
      {
        q: 'Bán xe VinFast VF 3 đang trả góp ngân hàng mất bao lâu để nhận đủ tiền?',
        a: 'Auto 28 ứng vốn tất toán 100% dư nợ khoản vay ngân hàng của xe VF 3 trong vòng 1 giờ, rút cà vẹt gốc giải chấp và chuyển khoản phần tiền chênh lệch cho chủ xe ngay sau khi ký công chứng mua bán.'
      }
    ]
  },
  'vf5': {
    name: 'VinFast VF 5 Plus',
    segment: 'A-SUV điện đô thị',
    isGas: false,
    yearRange: '2023–2027',
    years: ['2027', '2026', '2025', '2024', '2023'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF 5 Plus mở bán 12/2022, bắt đầu bàn giao ngày 21/04/2023 và đang tiếp tục sản xuất (đời 2023 – 2027, song song bản dịch vụ Herio Green từ 2025).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 },
      { label: 'Đời 2024', mult: 0.82 },
      { label: 'Đời 2023', mult: 0.76 }
    ],
    base: { min: 310, max: 370 },
    related: ['vf3', 'vf6', 'vfe34'],
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF 5 Plus cũ (đời 2023–2027, đủ cả xe mua pin và xe thuê pin, xe gia đình lẫn xe biển vàng) tại TP.HCM và các tỉnh lân cận với khung giá 210 – 370 triệu VNĐ. Cam kết định giá minh bạch trong 2 phút, hỗ trợ sang tên hợp đồng pin và tất toán ngân hàng trong 1 giờ.',
    criteria: [
      'Phân loại rõ xe gia đình (biển trắng, ODO thấp) và xe kinh doanh dịch vụ; xe gia đình giữ gìn kỹ được cộng giá ưu tiên.',
      'Đọc trực tiếp chỉ số sức khỏe pin SOH và độ cân bằng cell pin qua máy chẩn đoán VinFast; xe mua pin được định giá sát khung cao nhất.',
      'Kiểm tra vỏ bảo vệ pin gầm xe, hệ thống làm mát pin và cổng sạc nhanh CCS2 không lỗi tiếp điểm.',
      'Hồ sơ pháp lý sạch: đầy đủ cà vẹt gốc (hoặc thông báo thế chấp ngân hàng), sổ đăng kiểm và biên bản hoàn tất nghĩa vụ cước thuê pin (nếu là xe thuê pin).'
    ],
    faqs: [
      {
        q: 'Auto 28 có thu mua VinFast VF 5 Plus xe thuê pin và xe biển vàng không?',
        a: 'Có. Auto 28 thu mua toàn bộ các phiên bản VinFast VF 5 Plus bao gồm xe mua pin, xe thuê pin, xe gia đình biển trắng và xe đăng ký kinh doanh biển vàng. Thủ tục chuyển nhượng hợp đồng thuê pin được Auto 28 xử lý trọn gói với VinFast trong 24 giờ.'
      },
      {
        q: 'Chênh lệch giá thu mua giữa VF 5 Plus xe mua pin và xe thuê pin là bao nhiêu?',
        a: 'Giá thu mua VF 5 Plus xe mua pin thường cao hơn xe thuê pin cùng đời và cùng ODO tùy theo thời điểm và chính sách giá pin hiện hành của hãng. Chuyên viên Auto 28 sẽ báo chính xác cả 2 khung giá minh bạch sau 2 phút nhận thông tin xe.'
      },
      {
        q: 'Bán xe VF 5 Plus tận nhà tại Bình Dương, Đồng Nai có mất phí thẩm định không?',
        a: 'Hoàn toàn miễn phí 100%. Kỹ thuật viên Auto 28 di chuyển tận nhà tại TP.HCM, Bình Dương, Đồng Nai, Long An, Vũng Tàu và Tây Ninh để kiểm định 176 hạng mục và chốt giá trực tiếp mà không thu bất kỳ chi phí nào ngay cả khi bạn chưa bán.'
      }
    ]
  },
  'vf6': {
    name: 'VinFast VF 6',
    segment: 'B-SUV gia đình thông minh',
    isGas: false,
    yearRange: '2023–2027',
    years: ['2027', '2026', '2025', '2024', '2023'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF 6 ra mắt 09/2023, bàn giao lô đầu ngày 30/12/2023 (phổ biến rộng từ 2024) và đang tiếp tục sản xuất (đời 2023 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 },
      { label: 'Đời 2024', mult: 0.82 },
      { label: 'Đời 2023', mult: 0.76 }
    ],
    base: { min: 490, max: 560 },
    related: ['vf5', 'vf7', 'vfe34'],
    answerFirst: 'Auto 28 chuyên thu mua VinFast VF 6 lướt (bản Eco & Plus đời 2023–2027) giá cao tận nhà từ 335 – 560 triệu VNĐ tại TP.HCM, Bình Dương, Đồng Nai. Kiểm định pin SOH và gói ADAS tận nơi miễn phí, nhận tiền chuyển khoản 100% trong 30 phút.',
    criteria: [
      'Phân biệt chính xác phiên bản VF 6 Eco và VF 6 Plus (công suất 201 mã lực, gói trợ lái ADAS, màn hình HUD, cửa sổ trời).',
      'Kiểm tra hoạt động cảm biến radar, camera 360, hệ thống giữ làn ADAS và phiên bản phần mềm (Firmware) mới nhất.',
      'Đo dung lượng pin SOH thực tế từ hệ thống BMS, kiểm tra lịch sử sạc nhanh DC và tình trạng bảo hành pin 8 năm / 160.000 km chính hãng trên Sổ bảo hành điện tử.',
      'Tình trạng sơn zin, nội thất da và lốp nguyên bản theo xe; xe ODO dưới 15.000 km, chưa sơn dặm luôn được trả mức giá cao nhất khung.'
    ],
    faqs: [
      {
        q: 'Giá thu mua VinFast VF 6 Eco và VF 6 Plus lướt chênh nhau bao nhiêu?',
        a: 'Tùy năm sản xuất và ODO thực tế, VinFast VF 6 Plus thường có giá thu mua cao hơn bản VF 6 Eco từ 50 – 75 triệu VNĐ nhờ trang bị gói ADAS đầy đủ, công suất động cơ lớn hơn và nội thất cao cấp hơn.'
      },
      {
        q: 'Xe VF 6 đời 2025–2027 chạy dưới 15.000 km có được định giá cao hơn thị trường không?',
        a: 'Có. Với các xe VF 6 siêu lướt ODO dưới 15.000 km, sơn zin nguyên bản và pin SOH trên 95%, Auto 28 luôn áp dụng quỹ thu mua ưu tiên cao hơn thị trường tự do từ 10 – 20 triệu VNĐ để bổ sung kho xe tuyển chọn.'
      },
      {
        q: 'Bán xe VinFast VF 6 đang còn bảo hiểm vật chất và phụ kiện chính hãng được tính thế nào?',
        a: 'Auto 28 ghi nhận đầy đủ các giá trị đi kèm như thời hạn bảo hiểm thân vỏ còn dài, phim cách nhiệt cao cấp, camera hành trình và bộ sạc di động theo xe để tối ưu mức giá thu mua cuối cùng cho chủ xe.'
      }
    ]
  },
  'vf7': {
    name: 'VinFast VF 7',
    segment: 'C-SUV thể thao & AWD',
    isGas: false,
    yearRange: '2024–2027',
    years: ['2027', '2026', '2025', '2024'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF 7 ra mắt 11/2023, bắt đầu bàn giao lô xe thương mại đầu tiên cuối tháng 03/2024 và đang tiếp tục sản xuất (đời 2024 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 },
      { label: 'Đời 2024', mult: 0.82 }
    ],
    base: { min: 540, max: 680 },
    related: ['vf6', 'vf8', 'vf5'],
    answerFirst: 'Auto 28 thu mua VinFast VF 7 lướt (đời 2024–2027: Eco, Plus AWD, trần kính toàn cảnh và bản giới hạn Hỏa Long Độc Bản) giá cao từ 400 – 680 triệu VNĐ. Thẩm định 176 hạng mục tận nhà tại TP.HCM & miền Nam, giải ngân tức thì ngay khi công chứng.',
    criteria: [
      'Định giá tách biệt chuẩn xác theo từng phiên bản: VF 7 Eco, VF 7 Plus 2 cầu AWD (349 mã lực), tùy chọn trần kính toàn cảnh và bản Hỏa Long Độc Bản.',
      'Kiểm tra hệ truyền động 2 mô-tơ AWD, cân bằng cell pin cao áp LFP/CATL, hệ thống phanh tái sinh và bộ sạc tích hợp OBC.',
      'Quét lỗi ECU, kiểm tra toàn bộ tính năng trợ lái ADAS, màn hình HUD kính lái và lịch sử bảo dưỡng định kỳ chính hãng VinFast.',
      'Đo độ dày sơn vi kế kiểm tra keo chỉ, khung gầm và tình trạng mâm 19–20 inch không cạ vỉa, biến dạng.'
    ],
    faqs: [
      {
        q: 'Auto 28 thu mua VinFast VF 7 Plus AWD và bản Hỏa Long Độc Bản giá bao nhiêu?',
        a: 'Với VinFast VF 7 đời 2027 ODO dưới 10.000 km, khung giá thu mua dự kiến từ 540 – 680 triệu VNĐ (đời 2026 từ 508 – 639 triệu VNĐ, đời 2025 từ 475 – 598 triệu VNĐ) tùy phiên bản Eco hay Plus AWD và tùy chọn trần kính. Bản Hỏa Long Độc Bản siêu lướt sẽ được định giá ưu tiên theo độ hiếm.'
      },
      {
        q: 'Xe VinFast VF 7 mới mua vài tháng, ODO dưới 2.000 km bán lại có bị ép giá không?',
        a: 'Tuyệt đối không. Auto 28 chuyên thu mua các dòng VF 7 siêu lướt và cam kết định giá sát giá giao dịch thực tế nhất, không kỳ kèo hạ giá khi xuống kiểm tra xe thực tế đúng mô tả.'
      },
      {
        q: 'Tôi cần bán gấp VF 7 đang thế chấp ngân hàng trong ngày có kịp không?',
        a: 'Kịp hoàn toàn. Auto 28 có sẵn nguồn vốn hỗ trợ tất toán ngân hàng trực tiếp trong 1 giờ, nhận giấy giải chấp và hoàn tất chuyển khoản phần tiền còn lại cho bạn ngay trong cùng buổi làm việc.'
      }
    ]
  },
  'vf8': {
    name: 'VinFast VF 8',
    segment: 'D-SUV 2 cầu AWD cao cấp',
    isGas: false,
    yearRange: '2022–2027',
    years: ['2027', '2026', '2025', '2024', '2023', '2022'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF 8 mở bán 01/2022, bàn giao lô đầu ngày 10/09/2022 và đang tiếp tục sản xuất (đời 2022 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 },
      { label: 'Đời 2024', mult: 0.82 },
      { label: 'Đời 2023', mult: 0.76 },
      { label: 'Đời 2022', mult: 0.70 }
    ],
    base: { min: 510, max: 710 },
    related: ['vf7', 'vf9', 'vfe34'],
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF 8 lướt (Eco, Plus AWD, VF 8S / VF 8 Lux đời 2022–2027, cả pin SDI và pin CATL, xe mua pin & xe thuê pin) giá cao từ 320 – 710 triệu VNĐ. Định giá online 2 phút, xem xe tận nhà 0đ, giải ngân 100% trong 30 phút.',
    criteria: [
      'Xác định rõ đời xe & cấu hình: VF 8 2022–2023 pin SDI/CATL hay VF 8S / VF 8 Lux đời 2024–2027 (cải tiến phuộc, phần mềm và gói nội thất).',
      'Đo trực tiếp SOH pin từ hệ thống BMS (pin CATL dung lượng cao & SOH > 92% được định giá ở phân khúc cao nhất).',
      'Kiểm tra hệ thống dẫn động 2 cầu toàn thời gian AWD (349–402 mã lực), giảm xóc cải tiến, thước lái và độ êm khoang cabin.',
      'Kiểm tra tình trạng hợp đồng pin: hỗ trợ xử lý cả xe mua pin lẫn chuyển nhượng hợp đồng xe thuê pin chính chủ trong 24h.'
    ],
    faqs: [
      {
        q: 'VinFast VF 8 pin CATL và pin SDI khác nhau thế nào khi định giá thu mua?',
        a: 'VF 8 trang bị pin CATL (từ giữa 2023 và bản VF 8S/Lux) có tầm vận hành dài hơn và độ ổn định nhiệt cao hơn nên thường có mức định giá thu mua cao hơn bản pin SDI cùng phiên bản. Auto 28 đọc chính xác mã pin qua cổng OBD-II để báo giá chuẩn nhất.'
      },
      {
        q: 'VF 8 đời 2022–2023 xe thuê pin có bán nhanh được tại Auto 28 không?',
        a: 'Được. Auto 28 có tệp khách hàng tìm mua VF 8 xe thuê pin rất lớn nên thu mua liên tục cả bản Eco và Plus đời 2022–2023, đồng thời hỗ trợ làm trọn gói thủ tục chuyển nhượng hợp đồng thuê pin với VinFast.'
      },
      {
        q: 'Khung giá thu mua VinFast VF 8 Lux / VF 8 Plus đời 2025–2027 hiện tại là bao nhiêu?',
        a: 'Với VF 8 Plus / VF 8 Lux đời 2027 ODO dưới 10.000 km, khung giá thu mua dự kiến đạt 510 – 710 triệu VNĐ (đời 2026 từ 479 – 667 triệu VNĐ, đời 2025 từ 449 – 625 triệu VNĐ) tùy phiên bản, hình thức xe mua pin hay xe thuê pin và chất lượng thân vỏ thực tế.'
      }
    ]
  },
  'vf9': {
    name: 'VinFast VF 9',
    segment: 'E-SUV Full-size 6/7 chỗ chủ tịch',
    isGas: false,
    yearRange: '2023–2027',
    years: ['2027', '2026', '2025', '2024', '2023'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF 9 mở bán 01/2022, bắt đầu bàn giao lô đầu ngày 27/03/2023 và đang tiếp tục sản xuất (đời 2023 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 },
      { label: 'Đời 2024', mult: 0.82 },
      { label: 'Đời 2023', mult: 0.76 }
    ],
    base: { min: 915, max: 1050 },
    related: ['vf8', 'vf7', 'lux-sa'],
    answerFirst: 'Auto 28 chuyên thu mua VinFast VF 9 lướt (đời 2023–2027: Eco & Plus, cấu hình 7 chỗ hoặc 6 chỗ ghế cơ trưởng Captain, trần kính toàn cảnh, xe mua pin & xe thuê pin) từ 625 triệu – 1,05 tỷ VNĐ. Thẩm định bảo mật tận nhà, chuyển khoản 100% trong 5 phút.',
    criteria: [
      'Cấu hình nội thất cao cấp: bản Plus 6 chỗ ghế cơ trưởng Captain (massage, sưởi/làm mát), trần kính toàn cảnh và màn hình giải trí hàng ghế sau luôn có giá thu mua vượt trội.',
      'Kiểm định chuyên sâu gói pin dung lượng lớn 123 kWh (CATL) hoặc 92 kWh (SDI) qua chỉ số SOH BMS và lịch sử bảo dưỡng hãng.',
      'Kiểm tra hệ thống treo khí nén (nếu có), cửa hít, cốp điện, hệ dẫn động AWD 402 mã lực và toàn bộ cảm biến ADAS.',
      'Cam kết bảo mật tuyệt đối thông tin chủ xe doanh nhân/công ty, hỗ trợ xuất hóa đơn VAT doanh nghiệp và tất toán khoản vay lớn trong ngày.'
    ],
    faqs: [
      {
        q: 'Bán xe VinFast VF 9 đứng tên công ty cần chuẩn bị hồ sơ gì?',
        a: 'Với xe VF 9 đứng tên doanh nghiệp, bên bán chỉ cần chuẩn bị Giấy phép kinh doanh, biên bản họp/quyết định thanh lý tài sản, cà vẹt gốc, sổ đăng kiểm và xuất hóa đơn GTGT. Auto 28 soạn sẵn toàn bộ biểu mẫu để hoàn tất giao dịch trong ngày.'
      },
      {
        q: 'VinFast VF 9 bản 6 chỗ ghế Captain có được thu mua giá cao hơn bản 7 chỗ không?',
        a: 'Có. Bản VF 9 Plus 6 chỗ Captain tích hợp bệ tỳ tay trung tâm, sưởi/làm mát/massage hàng ghế 2 rất được khách hàng tìm kiếm nên luôn có biên độ định giá cao hơn bản 7 chỗ cùng đời từ 30 – 50 triệu VNĐ.'
      },
      {
        q: 'Auto 28 có đủ năng lực tài chính giải ngân ngay cho xe VF 9 giá trị trên 1 tỷ không?',
        a: 'Có. Với quỹ thu mua chuyên biệt dành riêng cho hệ sinh thái VinFast, Auto 28 chuyển khoản 100% tiền mặt/ngân hàng ngay tại phòng công chứng cho các giao dịch VF 9 từ 900 triệu đến hơn 1 tỷ đồng chỉ trong 5 – 15 phút.'
      }
    ]
  },
  'vfe34': {
    name: 'VinFast VF e34',
    segment: 'C-SUV điện gia đình & dịch vụ',
    isGas: false,
    yearRange: '2021–2024',
    years: ['2024', '2023', '2022', '2021'],
    defaultYear: '2024',
    subtitle: 'Áp dụng xe đời 2024, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF e34 ra mắt 10/2021, bàn giao lô đầu ngày 25/12/2021; ngừng phân phối bán lẻ tên VF e34 cuối 12/2024 và từ 01/01/2025 đổi tên thành Nerio Green cho mảng dịch vụ (đời VF e34: 2021 – 2024).',
    yearRows: [
      { label: 'Đời 2024', mult: 1.0 },
      { label: 'Đời 2023', mult: 0.94 },
      { label: 'Đời 2022', mult: 0.88 },
      { label: 'Đời 2021', mult: 0.82 }
    ],
    base: { min: 205, max: 330 },
    related: ['vf5', 'vf6', 'vf8'],
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF e34 cũ (đời 2021–2024; từ 01/2025 đổi tên thành Nerio Green cho xe dịch vụ, nhận cả xe thuê pin và xe mua pin) với mức giá 150 – 330 triệu VNĐ tại TP.HCM và các tỉnh miền Nam. Hỗ trợ xử lý trọn gói hợp đồng thuê pin VinFast trong 24 giờ, thanh toán 100% tại chỗ.',
    criteria: [
      'Đo độ chai pin SOH thực tế từ BMS và kiểm tra lịch sử đổi pin/bảo dưỡng hệ thống cao áp tại xưởng dịch vụ chính hãng VinFast.',
      'Phân biệt rõ xe sử dụng gia đình (ODO dưới 40.000 km) và xe chạy dịch vụ; kiểm tra kỹ tình trạng thước lái, giảm xóc và hệ thống điều hòa.',
      'Xác minh tình trạng cước thuê pin hiện hành (gói cố định hay linh hoạt), hỗ trợ quyết toán và chuyển nhượng hợp đồng thuê pin chính chủ.',
      'Kiểm tra thân vỏ, keo chỉ, không ngập nước thủy kích và đầy đủ phụ kiện sạc theo xe.'
    ],
    faqs: [
      {
        q: 'Xe VinFast VF e34 đời 2021–2024 đang thuê pin có bán lại được giá tốt không?',
        a: 'Có. VinFast VF e34 có không gian hàng ghế sau rộng rãi và chi phí vận hành rất thấp nên nhu cầu mua lại tại TP.HCM và các tỉnh rất ổn định. Auto 28 định giá từ 205 – 330 triệu VNĐ (mốc chuẩn đời 2024, ODO dưới 10.000 km) và điều chỉnh sát thị trường theo đời xe, ODO và hình thức pin.'
      },
      {
        q: 'Xe VF e34 đang nợ cước thuê pin hoặc chưa chuyển đổi gói cước có bán được không?',
        a: 'Hoàn toàn được. Chuyên viên Auto 28 sẽ tra cứu trực tiếp công nợ cước pin với VinFast, hỗ trợ tất toán phần cước còn tồn và làm thủ tục chuyển nhượng hợp đồng thuê pin sang chủ mới ngay trong ngày.'
      },
      {
        q: 'Bán xe VF e34 tại TP.HCM, Bình Dương, Đồng Nai mất bao lâu để hoàn tất?',
        a: 'Toàn bộ quy trình từ lúc kỹ thuật viên đến thẩm định tận nơi, ký hợp đồng công chứng mua bán đến lúc tiền nổi 100% trong tài khoản chủ xe chỉ mất khoảng 30 – 60 phút.'
      }
    ]
  },
  'limo': {
    name: 'VinFast LIMO Green',
    segment: 'MPV 7 chỗ điện chuyên nghiệp',
    isGas: false,
    yearRange: '2025–2027',
    years: ['2027', '2026', '2025'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast LIMO Green ra mắt ngày 09/01/2025, bắt đầu bàn giao lô đầu ngày 05/08/2025 và đang tiếp tục sản xuất (đời 2025 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 },
      { label: 'Đời 2025', mult: 0.88 }
    ],
    base: { min: 450, max: 550 },
    related: ['mpv', 'vf5', 'vf6'],
    answerFirst: 'Auto 28 chuyên thu mua xe điện 7 chỗ VinFast LIMO Green lướt (đời 2025–2027, xe mua pin chính hãng) với khung giá cao 355 – 550 triệu VNĐ tại TP.HCM và toàn khu vực miền Nam. Thẩm định tận nơi miễn phí, hỗ trợ tất toán ngân hàng và giải ngân trong ngày.',
    criteria: [
      'Xác minh hồ sơ xe mua pin chính hãng, kiểm tra chỉ số SOH pin thực tế qua cổng chẩn đoán BMS và lịch sử sạc nhanh DC.',
      'Đánh giá đúng thực tế ODO và tình trạng nội thất 3 hàng ghế (7 chỗ), hệ thống điều hòa 2 giàn lạnh và cửa gió hàng ghế sau.',
      'Kiểm tra khung gầm, hệ thống treo sau chịu tải, lốp xe và thân vỏ nguyên bản không cấn đụng.',
      'Hỗ trợ nhanh cả xe cá nhân biển trắng lẫn xe kinh doanh vận tải/biển vàng, bao gồm rút hồ sơ biển định danh.'
    ],
    faqs: [
      {
        q: 'Giá thu mua VinFast LIMO Green lướt đời 2025–2027 tại Auto 28 bao nhiêu?',
        a: 'Với VinFast LIMO Green xe mua pin đời 2027 ODO dưới 10.000 km, khung giá thu mua tại Auto 28 dao động 450 – 550 triệu VNĐ (đời 2026 từ 423 – 517 triệu VNĐ, đời 2025 từ 396 – 484 triệu VNĐ) tùy thực tế thân vỏ, lịch sử sạc và gói phụ kiện đã trang bị.'
      },
      {
        q: 'Auto 28 có thu mua VinFast LIMO Green biển vàng chạy dịch vụ không?',
        a: 'Có. Auto 28 thu mua cả LIMO Green biển trắng cá nhân lẫn biển vàng kinh doanh dịch vụ, hỗ trợ đầy đủ thủ tục thu hồi biển số định danh, công chứng mua bán và tất toán khoản vay ngân hàng trong ngày.'
      },
      {
        q: 'Thời gian thẩm định và nhận tiền khi bán VinFast LIMO Green mất bao lâu?',
        a: 'Sau khi gửi thông tin online, bạn nhận khoảng giá trong 2 phút. Kỹ thuật viên đến kiểm định tận nhà miễn phí trong 30 – 60 phút và chuyển khoản 100% tiền mua xe ngay sau khi hoàn tất công chứng.'
      }
    ]
  },
  'mpv': {
    name: 'VinFast MPV 7',
    segment: 'MPV 7 chỗ điện đa dụng gia đình',
    isGas: false,
    yearRange: '2026–2027',
    years: ['2027', '2026'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF MPV 7 chính thức ra mắt ngày 20/01/2026, bắt đầu bàn giao tháng 02/2026 và đang tiếp tục sản xuất (đời 2026 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 }
    ],
    base: { min: 460, max: 550 },
    related: ['limo', 'vf6', 'vf7'],
    answerFirst: 'Auto 28 thu mua xe điện 7 chỗ VinFast MPV 7 lướt (đời 2026–2027, xe mua pin chính hãng) với khung giá 390 – 550 triệu VNĐ tại TP.HCM, Bình Dương, Đồng Nai, Long An. Kiểm định 176 hạng mục tận nơi miễn phí, nhận đủ 100% tiền trong 30 phút.',
    criteria: [
      'Đọc dung lượng pin thực tế (SOH) qua hệ thống BMS chính hãng và kiểm tra chứng từ xe mua pin đầy đủ.',
      'Kiểm tra vận hành toàn bộ 3 hàng ghế, hệ thống làm mát khoang hành khách, màn hình trung tâm và cảm biến an toàn.',
      'Đo sơn zin thân vỏ, kiểm tra gầm bảo vệ khối pin không trầy móp do leo lề hoặc ngập nước.',
      'Hỗ trợ trọn gói thủ tục tất toán ngân hàng trong 1 giờ và sang tên thu hồi biển định danh đúng quy định.'
    ],
    faqs: [
      {
        q: 'Khung giá thu mua VinFast MPV 7 lướt tại Auto 28 hiện nay như thế nào?',
        a: 'VinFast MPV 7 đời 2027 xe mua pin ODO dưới 10.000 km được Auto 28 định giá thu mua trong khoảng 460 – 550 triệu VNĐ (đời 2026 từ 432 – 517 triệu VNĐ), tùy tình trạng thân vỏ, nội thất và phụ kiện đi kèm.'
      },
      {
        q: 'Bán xe VinFast MPV 7 có cần giữ lại biển số định danh không?',
        a: 'Theo quy định hiện hành, biển số định danh thuộc về chủ xe cũ. Auto 28 hỗ trợ thực hiện trọn gói thủ tục thu hồi đăng ký và biển số định danh nhanh chóng để bạn dễ dàng đăng ký sang xe mới.'
      },
      {
        q: 'Auto 28 có hỗ trợ đến tận nhà ở các tỉnh miền Nam để thu mua VinFast MPV 7 không?',
        a: 'Có. Đội ngũ kỹ thuật viên Auto 28 phục vụ thẩm định và thu mua tận nhà 24/7 tại TP.HCM, Bình Dương, Đồng Nai, Long An, Bà Rịa - Vũng Tàu, Tây Ninh và các tỉnh miền Tây mà không thu phí đi lại.'
      }
    ]
  },
  'lux-a': {
    name: 'VinFast Lux A2.0',
    segment: 'Sedan hạng E động cơ 2.0L Turbo',
    isGas: true,
    yearRange: '2019–2022',
    years: ['2022', '2021', '2020', '2019'],
    defaultYear: '2022',
    subtitle: 'Áp dụng xe đời 2022, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast Lux A2.0 ra mắt 10/2018, bắt đầu bàn giao ngày 28/07/2019 và ngừng sản xuất tháng 07–08/2022 cùng toàn bộ dải xe xăng VinFast (đời 2019 – 2022).',
    yearRows: [
      { label: 'Đời 2022', mult: 1.0 },
      { label: 'Đời 2021', mult: 0.95 },
      { label: 'Đời 2020', mult: 0.90 },
      { label: 'Đời 2019', mult: 0.85 }
    ],
    base: { min: 380, max: 480 },
    related: ['lux-sa', 'fadil', 'vf8'],
    answerFirst: 'Auto 28 chuyên thu mua xe xăng VinFast Lux A2.0 lướt (đủ 3 bản Base Tiêu Chuẩn, Plus Nâng Cao, Premium Cao Cấp đời 2019–2022) giá cao từ 325 – 480 triệu VNĐ. Kiểm tra động cơ 2.0L Turbo & hộp số ZF 8 cấp tận nhà miễn phí, giải ngân ngay trong ngày.',
    criteria: [
      'Định giá tách biệt chuẩn xác 3 phiên bản: Tiêu Chuẩn (174 HP), Nâng Cao Plus (cốp điện, cảm biến trước, rèm che nắng) và Cao Cấp Premium (228 HP, da Nappa, camera 360).',
      'Kiểm tra động cơ 2.0L Turbo (công nghệ BMW N20) không rò dầu nắp giàn cò, két làm mát dầu và hoạt động mượt của hộp số tự động ZF 8 cấp.',
      'Kiểm tra khung gầm chuẩn Đức, thước lái, hệ thống treo và các đường keo chỉ nắp capo/cửa/cốp nguyên bản 100%.',
      'Xe đời 2021–2022 odo chuẩn dưới 40.000 km, full lịch sử bảo dưỡng hãng VinFast luôn được thu mua cao hơn thị trường 15 – 20 triệu VNĐ.'
    ],
    faqs: [
      {
        q: 'Giá thu mua VinFast Lux A2.0 bản Tiêu Chuẩn, Plus và Premium chênh nhau bao nhiêu?',
        a: 'Cùng năm sản xuất và ODO tương đương, bản Lux A2.0 Plus thường được thu mua cao hơn bản Tiêu Chuẩn 25 – 35 triệu VNĐ, và bản Cao Cấp Premium (228 HP, nội thất da Nappa) cao hơn bản Tiêu Chuẩn từ 50 – 75 triệu VNĐ.'
      },
      {
        q: 'VinFast Lux A2.0 đã độ đèn bi-LED, màn hình Android hoặc phanh hiệu năng cao có được cộng giá không?',
        a: 'Auto 28 ưu tiên giữ nguyên kết cấu an toàn đăng kiểm; các nâng cấp thẩm mỹ/tiện ích hợp chuẩn đăng kiểm và đồ zin theo xe còn đầy đủ sẽ giúp chiếc Lux A2.0 của bạn đạt mức giá thu mua tốt nhất.'
      },
      {
        q: 'Xe Lux A2.0 đời 2019–2022 odo trên 60.000 km Auto 28 có thu mua không?',
        a: 'Có. Miễn xe cam kết không đâm đụng ảnh hưởng khung gầm, không ngập nước thủy kích và máy móc hộp số nguyên bản, Auto 28 thu mua tất cả đời Lux A2.0 từ 2019 đến 2022 với mức giá cạnh tranh nhất thị trường.'
      }
    ]
  },
  'lux-sa': {
    name: 'VinFast Lux SA2.0',
    segment: 'SUV 7 chỗ gầm cao 2.0L Turbo',
    isGas: true,
    yearRange: '2019–2022',
    years: ['2022', '2021', '2020', '2019'],
    defaultYear: '2022',
    subtitle: 'Áp dụng xe đời 2022, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast Lux SA2.0 ra mắt 10/2018, bắt đầu bàn giao ngày 28/07/2019 và ngừng sản xuất tháng 07–08/2022 cùng toàn bộ dải xe xăng VinFast (đời 2019 – 2022).',
    yearRows: [
      { label: 'Đời 2022', mult: 1.0 },
      { label: 'Đời 2021', mult: 0.95 },
      { label: 'Đời 2020', mult: 0.90 },
      { label: 'Đời 2019', mult: 0.85 }
    ],
    base: { min: 310, max: 540 },
    related: ['lux-a', 'vf8', 'vf9'],
    answerFirst: 'Auto 28 thu mua SUV 7 chỗ VinFast Lux SA2.0 cũ (Tiêu Chuẩn, Nâng Cao Plus, Cao Cấp Premium 2 cầu AWD đời 2019–2022) với mức giá 265 – 540 triệu VNĐ tại TP.HCM & các tỉnh lân cận. Xem xe tận nơi 0đ, chuyển khoản 100% trong 30 phút.',
    criteria: [
      'Phân loại chuẩn xác 3 phiên bản: Base RWD, Plus RWD và Premium 2 cầu AWD (mâm 20 inch, da Nappa, cốp điện, camera 360, hệ thống treo khí nén sau).',
      'Kiểm tra hệ thống treo khí nén cầu sau (trên bản Premium), bầu hơi giảm xóc, động cơ 2.0L Turbo 228 mã lực và hộp số ZF 8 cấp.',
      'Kiểm tra khung gầm nguyên bản, keo chỉ, không thủy kích/ngập nước và xác thực ODO thực tế qua lịch sử bảo dưỡng hãng.',
      'Xe gia đình một chủ từ đầu, nội thất da Nappa màu nâu/be còn đẹp và đủ 2 chìa khóa được cộng biên độ giá thu mua ưu tiên.'
    ],
    faqs: [
      {
        q: 'Khung giá thu mua VinFast Lux SA2.0 đời 2019–2022 tại Auto 28 là bao nhiêu?',
        a: 'Giá thu mua VinFast Lux SA2.0 tại Auto 28 dao động từ 310 – 540 triệu VNĐ (mốc chuẩn đời 2022) tùy thuộc vào phiên bản Tiêu Chuẩn, Plus hay Cao Cấp Premium 2 cầu AWD và tình trạng ODO thực tế.'
      },
      {
        q: 'Tôi muốn đổi VinFast Lux SA2.0 xăng lên đời xe điện VF 8 hoặc VF 9 có ưu đãi gì?',
        a: 'Khi thu cũ đổi mới từ Lux SA2.0 lên các dòng xe điện VinFast lướt tại Auto 28, bạn được cộng thêm ưu đãi định giá thu mua tối ưu, hỗ trợ làm song song thủ tục sang tên và giữ nguyên lịch sử chăm sóc tại showroom.'
      },
      {
        q: 'Xe Lux SA2.0 đang ở Đồng Nai, Bình Dương hoặc các tỉnh miền Tây có bán được tận nhà không?',
        a: 'Có. Auto 28 cử chuyên viên xuống tận nhà thẩm định miễn phí, ký công chứng tại văn phòng công chứng địa phương, chuyển khoản đủ 100% rồi mới nhận xe về showroom.'
      }
    ]
  },
  'fadil': {
    name: 'VinFast Fadil',
    segment: 'Hatchback hạng A động cơ 1.4L',
    isGas: true,
    yearRange: '2019–2022',
    years: ['2022', '2021', '2020', '2019'],
    defaultYear: '2022',
    subtitle: 'Áp dụng xe đời 2022, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast Fadil ra mắt 11/2018, bắt đầu bàn giao ngày 17/06/2019 và ngừng sản xuất tháng 07–08/2022 cùng toàn bộ dải xe xăng VinFast (đời 2019 – 2022).',
    yearRows: [
      { label: 'Đời 2022', mult: 1.0 },
      { label: 'Đời 2021', mult: 0.95 },
      { label: 'Đời 2020', mult: 0.90 },
      { label: 'Đời 2019', mult: 0.85 }
    ],
    base: { min: 210, max: 260 },
    related: ['vf3', 'vf5', 'lux-a'],
    answerFirst: 'Auto 28 thu mua xe VinFast Fadil cũ (bản Tiêu Chuẩn Base, Nâng Cao Plus, Cao Cấp đời 2019–2022) giá cao từ 180 – 260 triệu VNĐ tại TP.HCM, Bình Dương, Đồng Nai, Long An. Kiểm định nhanh tận nhà miễn phí, thanh toán 100% trong 30 phút.',
    criteria: [
      'Xác minh chính xác phiên bản Base, Nâng Cao (Plus) và Cao Cấp (6 túi khí, điều hòa tự động, cảm biến lùi, đèn hậu LED).',
      'Kiểm tra động cơ 1.4L 4 xy-lanh nguyên bản, hộp số tự động vô cấp CVT vận hành êm ái không giật số và lịch sử thay dầu hộp số định kỳ.',
      'Kiểm tra thân vỏ, keo chỉ nguyên zin 4 cửa/capo/cốp, khung gầm không đâm va và chưa từng chạy dịch vụ cường độ cao.',
      'Xe nữ đi kỹ, ODO thấp dưới 40.000 km, biển số TP.HCM/tỉnh sạch pháp lý được thu mua cao hơn thị trường tự do 10 – 15 triệu VNĐ.'
    ],
    faqs: [
      {
        q: 'VinFast Fadil đời 2019–2022 hiện được Auto 28 thu mua giá bao nhiêu?',
        a: 'Auto 28 thu mua VinFast Fadil đời 2019–2022 với khung giá từ 210 – 260 triệu VNĐ (mốc chuẩn đời 2022, ODO thấp) tùy phiên bản Tiêu Chuẩn, Nâng Cao hay Cao Cấp và tình trạng sơn zin, nội thất thực tế.'
      },
      {
        q: 'Bán xe VinFast Fadil để lên đời VinFast VF 3 hoặc VF 5 Plus có được hỗ trợ thu cũ đổi mới không?',
        a: 'Có. Rất nhiều chủ xe Fadil đang đổi sang VF 3 hoặc VF 5 Plus tại Auto 28. Bạn chỉ cần bù phần chênh lệch (hoặc kết hợp vay trả góp ngân hàng) và nhận xe mới ngay trong ngày.'
      },
      {
        q: 'Hồ sơ bán xe VinFast Fadil chính chủ cần những giấy tờ gì?',
        a: 'Bạn chỉ cần chuẩn bị Cà vẹt xe bản gốc, Sổ đăng kiểm còn hạn, CCCD gắn chip của chủ xe và Giấy đăng ký kết hôn (hoặc Giấy xác nhận tình trạng độc thân). Auto 28 lo trọn gói lịch công chứng và thủ tục thu hồi biển số.'
      }
    ]
  }
};

function formatPriceRange(minEst, maxEst) {
  if (minEst >= 1000) {
    return `${(minEst / 1000).toFixed(2).replace('.', ',')} – ${(maxEst / 1000).toFixed(2).replace('.', ',')} Tỷ`;
  }
  if (maxEst >= 1000) {
    return `${minEst} Tr – ${(maxEst / 1000).toFixed(2).replace('.', ',')} Tỷ`;
  }
  return `${minEst} – ${maxEst} Triệu`;
}

function formatBadgePriceRange(minEst, maxEst) {
  if (minEst >= 1000) {
    return `${(minEst / 1000).toFixed(2).replace('.', ',')} – ${(maxEst / 1000).toFixed(2).replace('.', ',')} Tỷ VNĐ`;
  }
  if (maxEst >= 1000) {
    return `${minEst} Triệu – ${(maxEst / 1000).toFixed(2).replace('.', ',')} Tỷ VNĐ`;
  }
  return `${minEst} – ${maxEst} Triệu VNĐ`;
}

function formatHeroSubPriceRange(minEst, maxEst) {
  if (minEst >= 1000) {
    return `${(minEst / 1000).toFixed(2).replace('.', ',')} – ${(maxEst / 1000).toFixed(2).replace('.', ',')} tỷ VNĐ`;
  }
  if (maxEst >= 1000) {
    return `${minEst} triệu – ${(maxEst / 1000).toFixed(2).replace('.', ',')} tỷ VNĐ`;
  }
  return `${minEst} – ${maxEst} triệu VNĐ`;
}

function formatOgImage(url) {
  if (!url || url.includes('og-banner')) return DEFAULT_OG_BANNER;
  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    const clean = url.replace(/\/upload\/(?:[^\/]+\/)?(v\d+\/)/, '/upload/$1');
    return clean.replace('/upload/', '/upload/w_1200,h_630,c_fill,g_auto,f_jpg,q_auto/');
  }
  return url;
}

function buildValuationHubSectionHtml() {
  const cardsHtml = Object.entries(MODELS).map(([slug, m]) => {
    const badge = m.isGas ? '⛽ Xe xăng' : '⚡ Xe điện';
    const priceLabel = formatPriceRange(m.base.min, m.base.max) + ' VNĐ';
    return `                <a href="/dinh-gia-${slug}" style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.45rem; padding: 1.15rem 1.25rem; background: #F8FAFC; border: 1px solid #E1E9F6; border-radius: 18px; text-decoration: none; transition: transform 0.2s ease, box-shadow 0.2s ease; min-height: 48px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                        <strong style="font-family: var(--font-display); font-size: 1rem; color: #020B14;">Thu mua ${m.name}</strong>
                        <span style="font-size: 0.72rem; font-weight: 700; color: #2563EB; background: rgba(37,99,235,0.08); padding: 0.2rem 0.55rem; border-radius: 9999px; white-space: nowrap;">${badge}</span>
                    </div>
                    <div style="font-size: 0.82rem; color: #334155;">${m.segment} · Đời ${m.yearRange}</div>
                    <div style="font-family: var(--font-display); font-size: 0.92rem; font-weight: 800; color: #1D4ED8;">Khung giá: ${priceLabel} ➜</div>
                </a>`;
  }).join('\n');

  return `    <!-- 📊 SECTION 1B: DANH MỤC ĐỊNH GIÁ 12 DÒNG XE VINFAST (HUB INTERNAL LINKS & AEO 2026) -->
    <section id="valuation-model-hub" class="reveal" style="max-width: 1120px; margin: 0 auto; padding: 2rem 1.5rem;">
        <div style="background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid #E1E9F6; border-radius: 28px; padding: 2rem 1.75rem; box-shadow: 0 16px 36px -14px rgba(37, 99, 235, 0.08);">
            <div style="text-align: center; max-width: 48rem; margin: 0 auto 1.75rem;">
                <span class="hero__badge" style="background: rgba(37,99,235,0.08); color: #2563EB; border: 1px solid rgba(37,99,235,0.18);">BẢNG GIÁ THU MUA CHUYÊN BIỆT 2027</span>
                <h2 style="font-family: var(--font-display); font-size: clamp(1.5rem, 3.2vw, 2.1rem); font-weight: 900; color: #020B14; letter-spacing: -0.03em; margin: 0.65rem 0 0.5rem;">Định Giá Thu Mua Chi Tiết Theo 12 Dòng Xe VinFast</h2>
                <p style="font-size: 0.95rem; color: #1E293B; line-height: 1.6;">Chọn đúng dòng xe của bạn để xem bảng khung giá thu mua theo từng năm sản xuất, mốc ODO thực tế và tiêu chí thẩm định riêng tại Auto 28.</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.9rem;">
${cardsHtml}
            </div>
            <div style="margin-top: 1.25rem; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem;">
                <a href="/so-sanh-xe" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1.25rem; border-radius: 9999px; background: #EFF6FF; border: 1px solid #BFDBFE; color: #1D4ED8; font-weight: 700; font-size: 0.88rem; text-decoration: none;">⚖️ So Sánh Phiên Bản Các Dòng Xe VinFast ➜</a>
                <a href="/tinh-tra-gop" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1.25rem; border-radius: 9999px; background: #F8FAFC; border: 1px solid #CBD5E1; color: #020B14; font-weight: 700; font-size: 0.88rem; text-decoration: none;">💳 Dự Toán Trả Góp Đổi Xe Lên Đời</a>
            </div>
        </div>
    </section>`;
}

function buildModelGuideSectionHtml(slug, m) {
  const years = m.yearRows;

  const rowsHtml = years.map(y => {
    const col1 = formatPriceRange(Math.round(m.base.min * y.mult * 1.0), Math.round(m.base.max * y.mult * 1.0));
    const col2 = formatPriceRange(Math.round(m.base.min * y.mult * 0.95), Math.round(m.base.max * y.mult * 0.95));
    const col3 = formatPriceRange(Math.round(m.base.min * y.mult * 0.90), Math.round(m.base.max * y.mult * 0.90));
    return `                        <tr style="border-bottom: 1px solid #E2E8F0;">
                            <td style="padding: 0.85rem 0.9rem; font-weight: 800; color: #020B14; white-space: nowrap;">${y.label}</td>
                            <td style="padding: 0.85rem 0.9rem; font-weight: 700; color: #1D4ED8;">${col1}</td>
                            <td style="padding: 0.85rem 0.9rem; color: #1E293B;">${col2}</td>
                            <td style="padding: 0.85rem 0.9rem; color: #334155;">${col3}</td>
                        </tr>`;
  }).join('\n');

  const criteriaHtml = m.criteria.map(c => `                    <li style="margin-bottom: 0.6rem; color: #1E293B; line-height: 1.6;">${c}</li>`).join('\n');

  const relatedLinksHtml = m.related.map(rSlug => {
    const rm = MODELS[rSlug];
    return `                <a href="/dinh-gia-${rSlug}" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1rem; border-radius: 9999px; background: #F8FAFC; border: 1px solid #CBD5E1; color: #020B14; font-weight: 700; font-size: 0.85rem; text-decoration: none;">Định giá ${rm.name}</a>`;
  }).join('\n');
  const compareTarget = COMPARE_SLUG_MAP[slug] || { url: '/so-sanh-xe', label: 'So sánh phiên bản xe VinFast' };

  return `    <!-- 📊 SECTION 1B: BẢNG GIÁ & TIÊU CHÍ THẨM ĐỊNH RIÊNG CHO ${m.name.toUpperCase()} (SEO & AEO 2026) -->
    <section id="model-valuation-guide" class="reveal" style="max-width: 1080px; margin: 0 auto; padding: 2rem 1.5rem;">
        <div style="background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid #E1E9F6; border-radius: 28px; padding: 2rem 1.75rem; box-shadow: 0 16px 36px -14px rgba(37, 99, 235, 0.08);">
            <span class="hero__badge" style="background: rgba(37,99,235,0.08); color: #2563EB; border: 1px solid rgba(37,99,235,0.18);">CHUYÊN MỤC ĐỊNH GIÁ ${m.name.toUpperCase()}</span>
            <h2 style="font-family: var(--font-display); font-size: clamp(1.45rem, 3vw, 2rem); font-weight: 900; color: #020B14; letter-spacing: -0.03em; margin: 0.65rem 0 0.75rem;">Bảng Khung Giá Thu Mua ${m.name} Theo Đời Xe &amp; ODO (2027)</h2>
            <p style="font-size: 0.96rem; color: #1E293B; line-height: 1.65; margin-bottom: 1.5rem;">${m.answerFirst}</p>

            <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 18px; margin-bottom: 0.85rem; background: #FFFFFF;">
                <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem;">
                    <thead>
                        <tr style="background: #F1F5F9; border-bottom: 1px solid #CBD5E1;">
                            <th style="padding: 0.9rem; font-weight: 800; color: #020B14;">Năm sản xuất</th>
                            <th style="padding: 0.9rem; font-weight: 800; color: #020B14;">ODO dưới 10.000 km</th>
                            <th style="padding: 0.9rem; font-weight: 800; color: #020B14;">ODO 10.000 – 30.000 km</th>
                            <th style="padding: 0.9rem; font-weight: 800; color: #020B14;">ODO 30.000 – 60.000 km</th>
                        </tr>
                    </thead>
                    <tbody>
${rowsHtml}
                    </tbody>
                </table>
            </div>
            <p style="font-size: 0.84rem; color: #334155; line-height: 1.55; margin-bottom: 1.6rem;">📌 ${m.lifecycleNote}</p>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 20px; padding: 1.35rem 1.5rem; margin-bottom: 1.5rem;">
                <h3 style="font-family: var(--font-display); font-size: 1.15rem; font-weight: 800; color: #020B14; margin-bottom: 0.75rem;">4 Tiêu Chí Thẩm Định Quyết Định Giá Thu Mua ${m.name} Tại Auto 28</h3>
                <ul style="padding-left: 1.25rem; margin: 0;">
${criteriaHtml}
                </ul>
            </div>

            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.65rem;">
                <a href="/${slug}" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1.15rem; border-radius: 9999px; background: linear-gradient(90deg, #2563EB, #4F46E5); color: #FFFFFF; font-weight: 700; font-size: 0.85rem; text-decoration: none;">🚗 Xem Kho Xe ${m.name} Lướt Đang Bán</a>
                <a href="${compareTarget.url}" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1rem; border-radius: 9999px; background: #EFF6FF; border: 1px solid #BFDBFE; color: #1D4ED8; font-weight: 700; font-size: 0.85rem; text-decoration: none;">⚖️ ${compareTarget.label}</a>
                <a href="/dinh-gia-ban-xe" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1rem; border-radius: 9999px; background: #F8FAFC; border: 1px solid #CBD5E1; color: #020B14; font-weight: 700; font-size: 0.85rem; text-decoration: none;">Tất cả 12 dòng xe định giá</a>
${relatedLinksHtml}
            </div>
        </div>
    </section>`;
}

function buildFaqHtml(modelName, faqs) {
  const items = faqs.map(f => `            <div class="faq-item reveal">
                <div class="faq-question">
                    ${f.q}
                    <i class="faq-icon">↓</i>
                </div>
                <div class="faq-answer">
                    ${f.a}
                </div>
            </div>`).join('\n');

  return `    <section id="faq" class="faq">
        <div class="section-header reveal">
            <h2>Giải đáp thắc mắc khi bán xe ${modelName}</h2>
        </div>
        <div class="faq-container">
${items}
        </div>
    </section>`;
}

const CONSENT_MODE_SNIPPET = `    <!-- Google Consent Mode v2 (VN Market Default Granted) -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', {
        'ad_storage': 'granted',
        'analytics_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted'
      });
    </script>`;

const PIXEL_LOADER_SNIPPET = `    <!-- ⚡ NON-BLOCKING THIRD-PARTY TRACKING (CWV 2026 TBT OPTIMIZED + CAPI PAGEVIEW DEDUP) -->
    <script>
        window.__auto28_pv_id = window.__auto28_pv_id || ('pv_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11));
        function loadThirdPartyPixels() {
            if (window._thirdPartyPixelsLoaded) return;
            window._thirdPartyPixelsLoaded = true;

            // Facebook Pixel Code
            !function (f, b, e, v, n, t, s) {
                if (f.fbq) return; n = f.fbq = function () {
                    n.callMethod ?
                    n.callMethod.apply(n, arguments) : n.queue.push(arguments)
                };
                if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
                n.queue = []; t = b.createElement(e); t.async = !0;
                t.src = v; s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s)
            }(window, document, 'script',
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

            // OpenAI / ChatGPT Ads Measurement Pixel (Official SDK Standard — Production: debug disabled)
            !function (w, d, s, u) {
                if (w.oaiq) return;
                var q = function () { q.q.push(arguments); };
                q.q = [];
                w.oaiq = q;
                var j = d.createElement(s);
                j.async = true;
                j.src = u;
                var f = d.getElementsByTagName(s)[0];
                f.parentNode.insertBefore(j, f);
            }(window, document, 'script', 'https://bzrcdn.openai.com/sdk/oaiq.min.js');
            oaiq('init', { pixelId: 'K4dFYDnpJkUwqmoPvid4Hj' });
            oaiq('measure', 'page_viewed', {
                type: 'contents',
                contents: [{
                    id: (window.location && window.location.pathname) ? window.location.pathname : '/',
                    name: document.title || 'Auto 28',
                    content_type: 'page'
                }]
            }, {
                event_id: window.__auto28_pv_id
            });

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
    </script>`;

const SAME_AS_SCHEMA = [
  'https://auto28.bonbanh.com/',
  'https://www.facebook.com/otoluotsaigon9/',
  'https://www.tiktok.com/@auto.2828',
  'https://www.youtube.com/channel/UCJAops-Jn32BA6vmMYV5vhA'
];

const AREA_SERVED_SCHEMA = [
  { '@type': 'AdministrativeArea', name: 'Thành phố Hồ Chí Minh' },
  { '@type': 'AdministrativeArea', name: 'Bình Dương' },
  { '@type': 'AdministrativeArea', name: 'Đồng Nai' },
  { '@type': 'AdministrativeArea', name: 'Long An' },
  { '@type': 'AdministrativeArea', name: 'Tây Ninh' },
  { '@type': 'AdministrativeArea', name: 'Bà Rịa - Vũng Tàu' },
  { '@type': 'Country', name: 'Việt Nam' }
];

const KNOWS_ABOUT_SCHEMA = [
  'Xe VinFast lướt',
  'VinFast Lux A2.0 lướt',
  'VinFast Lux SA2.0 lướt',
  'VinFast Fadil lướt',
  'VinFast VF 3',
  'VinFast VF 5 Plus',
  'VinFast VF 6',
  'VinFast VF 7',
  'VinFast VF 8',
  'VinFast VF 9',
  'VinFast VF e34',
  'VinFast LIMO Green',
  'VinFast MPV 7',
  'So sánh phiên bản xe VinFast',
  'Xe mua pin',
  'Định giá xe điện VinFast',
  'Kiểm định xe cũ 176 hạng mục',
  'Chuyển nhượng hợp đồng pin VinFast',
  'TP. Hồ Chí Minh'
];

const WEBSITE_SCHEMA_NODE = {
  '@type': 'WebSite',
  '@id': 'https://www.auto28.com.vn/#website',
  url: 'https://www.auto28.com.vn/',
  name: 'Auto 28',
  alternateName: [
    'Auto28',
    'Auto28.com.vn',
    'Auto 28 - Mua Bán Xe VinFast Lướt',
    'https://www.auto28.com.vn'
  ],
  description: 'Nền tảng mua bán, định giá và kiểm định xe VinFast lướt chất lượng cao.',
  publisher: { '@id': 'https://www.auto28.com.vn/#autodealer' }
};

function syncFile(fileName, slug) {
  const filePath = path.join(ROOT_DIR, fileName);
  let html = fs.readFileSync(filePath, 'utf8');
  const model = slug ? MODELS[slug] : null;

  // 1. Standardize OG & Twitter image to 1200x630 (f_jpg for Cloudinary / og-banner-1200x630.jpg)
  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const currentOgImg = ogImgMatch ? ogImgMatch[1] : DEFAULT_OG_BANNER;
  const newOgImg = formatOgImage(currentOgImg);

  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"/i, `<meta property="og:image" content="${newOgImg}"`);
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"/i, `<meta name="twitter:image" content="${newOgImg}"`);
  html = html.replace(/\s*<meta\s+property="og:image:width"[^>]*>\s*/gi, '\n');
  html = html.replace(/\s*<meta\s+property="og:image:height"[^>]*>\s*/gi, '\n');
  html = html.replace(
    /(<meta\s+property="og:image:alt"[^>]*>)/i,
    `$1\n    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">`
  );

  // 2. Add Web Manifest link & OpenAI dns-prefetch if missing
  if (!html.includes('rel="manifest"')) {
    html = html.replace(
      /(<link\s+rel="apple-touch-icon"[^>]*>)/i,
      `$1\n    <link rel="manifest" href="./manifest.json">`
    );
  }
  if (!html.includes('href="https://bzrcdn.openai.com"')) {
    html = html.replace(
      /(<link\s+rel="dns-prefetch"\s+href="https:\/\/analytics\.tiktok\.com">)/i,
      `$1\n    <link rel="dns-prefetch" href="https://bzrcdn.openai.com">`
    );
  }

  // 3. Insert Google Consent Mode v2 right before GTM (idempotent)
  html = html.replace(/\s*<!-- Google Consent Mode v2[\s\S]*?<\/script>\s*/i, '\n');
  html = html.replace(
    /(\s*<!-- Google Tag Manager \(Google Tag Gateway)/,
    `\n${CONSENT_MODE_SNIPPET}\n$1`
  );

  // 4. Update JSON-LD: remove deprecated HowTo, add WebSite, update AutoDealer.image, sync model-specific FAQPage
  const ldRegex = /(<script\s+type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i;
  const ldMatch = html.match(ldRegex);
  if (ldMatch) {
    const schemaObj = JSON.parse(ldMatch[2]);
    let graph = Array.isArray(schemaObj['@graph']) ? schemaObj['@graph'] : [schemaObj];
    // Remove deprecated HowTo & existing WebSite (re-insert cleanly)
    graph = graph.filter(n => n['@type'] !== 'HowTo' && n['@type'] !== 'WebSite');
    // Update AutoDealer image
    for (const node of graph) {
      const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
      if (types.includes('AutoDealer')) {
        node.image = DEFAULT_OG_BANNER;
        node.sameAs = SAME_AS_SCHEMA;
        node.areaServed = AREA_SERVED_SCHEMA;
        node.knowsAbout = KNOWS_ABOUT_SCHEMA;
      }
      if (types.includes('FAQPage') && model) {
        node.mainEntity = model.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }));
      }
    }
    // Insert WebSite node right after AutoDealer
    const adIdx = graph.findIndex(n => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']]).includes('AutoDealer'));
    graph.splice(adIdx >= 0 ? adIdx + 1 : 0, 0, WEBSITE_SCHEMA_NODE);
    schemaObj['@graph'] = graph;
    const prettyJson = JSON.stringify(schemaObj, null, 2).split('\n').map(l => '    ' + l).join('\n');
    html = html.replace(ldRegex, `$1\n${prettyJson}\n    $3`);
  }

  // 5. Update non-blocking third-party pixel loader (PV dedup + 600ms timeout + early interaction trigger)
  html = html.replace(
    /\s*<!-- ⚡ NON-BLOCKING THIRD-PARTY TRACKING[\s\S]*?<\/script>/i,
    `\n${PIXEL_LOADER_SNIPPET}`
  );

  // 6. Insert or update unique valuation hub (ban-xe) or model valuation guide (12 model pages)
  html = html.replace(/\s*<!-- 📊 SECTION 1B:[\s\S]*?<\/section>\s*/i, '\n');
  const section1b = model ? buildModelGuideSectionHtml(slug, model) : buildValuationHubSectionHtml();
  html = html.replace(
    /(\s*<!-- 💎 SECTION 2:|\s*<section id="values")/,
    `\n\n${section1b}\n$1`
  );

  // 7. Sync static year dropdown, badge price/subtitle (all 13 pages, hub defaults to VF 8) + model-specific hero copy & verbatim FAQs
  const activeHeroModel = model || MODELS['vf8'];
  const yearOptionsHtml = activeHeroModel.years.map(y =>
    `                                    <option value="${y}"${y === activeHeroModel.defaultYear ? ' selected' : ''}>${y}</option>`
  ).join('\n');
  html = html.replace(
    /(<select\s+id="year"\s+name="year">)[\s\S]*?(<\/select>)/i,
    `$1\n${yearOptionsHtml}\n                                $2`
  );
  html = html.replace(
    /(<div\s+class="ai-price-range"\s+id="ai-price-range-val">)[^<]*(<\/div>)/i,
    `$1${formatBadgePriceRange(activeHeroModel.base.min, activeHeroModel.base.max)}$2`
  );
  html = html.replace(
    /(<div\s+class="ai-badge-footer"\s+id="ai-price-subtitle">)[^<]*(<\/div>)/i,
    `$1${activeHeroModel.subtitle}$2`
  );

  if (model) {
    html = html.replace(
      /(Biên độ thu mua dự kiến\s+)[^.]+(\.)/i,
      `$1${formatHeroSubPriceRange(model.base.min, model.base.max)}$2`
    );
    if (slug === 'limo') {
      html = html.replace(/VinFast LIMO Green lướt đời 2025(?:–2026)?(?!–2027)/g, 'VinFast LIMO Green lướt đời 2025–2027');
    }
    if (slug === 'vf6') {
      html = html.replace(/\(Eco & Plus đời 202[34]–202[56]\)/g, '(Eco & Plus đời 2023–2027)');
    }
    html = html.replace(
      /[ \t]*<section id="faq" class="faq">[\s\S]*?<\/section>/i,
      buildFaqHtml(model.name, model.faqs)
    );
  }

  // 8. Sync Header Nav & Footer link to /so-sanh-xe (idempotent, matches src/components/nav.html & footer.html)
  if (!html.includes('href="/so-sanh-xe" class="nav-link"')) {
    html = html.replace(
      /(<a href="\/#product-grid-section" class="nav-link">Kho xe<\/a>)/,
      `$1\n            <a href="/so-sanh-xe" class="nav-link">So sánh xe</a>`
    );
  }
  html = html.replace(
    '<a href="/so-sanh-xe">So Sánh Phiên Bản Xe VinFast</a>',
    '<a href="/so-sanh-xe">So Sánh Xe VinFast</a>'
  );
  if (!html.includes('href="/so-sanh-xe">So Sánh Xe VinFast</a>')) {
    html = html.replace(
      /(<li class="footer-link-item"><a href="\/tinh-tra-gop">Dự Toán Trả Góp Xe Lướt<\/a><\/li>)/,
      `<li class="footer-link-item"><a href="/so-sanh-xe">So Sánh Xe VinFast</a></li>\n                        $1`
    );
  }
  if (!html.includes('https://www.youtube.com/channel/UCJAops-Jn32BA6vmMYV5vhA" target="_blank"')) {
    html = html.replace(
      /(<a href="https:\/\/www\.tiktok\.com\/@auto\.2828"[\s\S]*?<\/a>)/,
      `$1\n                        <a href="https://www.youtube.com/channel/UCJAops-Jn32BA6vmMYV5vhA" target="_blank" rel="noopener noreferrer" class="footer-social-pill" title="Kênh YouTube Auto 28">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>\n                            YouTube Auto 28\n                        </a>`
    );
  }

  html = html.replace(/© 2026 <strong>Auto28<\/strong>/g, '© 2027 <strong>Auto28</strong>');
  html = html.replace(/vay ngân hàng 80%/g, 'vay ngân hàng 70%');

  // 9. Remove truly unused showroom scripts (keep hero-slideshow.js!), keep base ?v=2.8.0, bump style.css to ?v=2.9.7 and ai-valuation.js to ?v=2.9.5
  html = html.replace(/\s*<!-- Local Vehicle Data Store -->\s*/gi, '\n    <!-- Valuation & Tracking Modules -->\n');
  html = html.replace(/\s*<script\s+src="\.\/cars_data\.js[^"]*"[^>]*><\/script>\s*/gi, '\n');
  html = html.replace(/\s*<script\s+src="\.\/modules\/car-filter\.js[^"]*"[^>]*><\/script>\s*/gi, '\n');
  html = html.replace(/\s*<script\s+src="\.\/modules\/car-modal\.js[^"]*"[^>]*><\/script>\s*/gi, '\n');
  html = html.replace(/\?v=[0-9]+\.[0-9]+\.[0-9]+/g, `?v=${VERSION}`);
  html = html.replace(/(\.\/style\.css)\?v=[0-9]+\.[0-9]+\.[0-9]+/g, `$1?v=${CSS_VERSION}`);
  html = html.replace(/(\.\/modules\/ai-valuation\.js)\?v=[0-9]+\.[0-9]+\.[0-9]+/g, `$1?v=${AI_VALUATION_VERSION}`);
  html = html.replace(/(\.\/modules\/tracking-pipeline\.js)\?v=[0-9]+\.[0-9]+\.[0-9]+/g, `$1?v=${TRACKING_PIPELINE_VERSION}`);
  html = html.replace(/(\.\/modules\/ui-effects\.js)\?v=[0-9]+\.[0-9]+\.[0-9]+/g, `$1?v=${UI_EFFECTS_VERSION}`);

  // Clean up excessive blank lines around removed tags
  html = html.replace(/\n{3,}/g, '\n\n');

  fs.writeFileSync(filePath, html, 'utf8');
  return fileName;
}

function main() {
  const updated = [];
  updated.push(syncFile('dinh-gia-ban-xe.html', null));
  for (const slug of Object.keys(MODELS)) {
    updated.push(syncFile(`dinh-gia-${slug}.html`, slug));
  }
  console.log(`✅ Synchronized ${updated.length} valuation pages to v${VERSION} (${updated.join(', ')})`);
}

main();
