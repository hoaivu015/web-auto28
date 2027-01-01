#!/usr/bin/env node
/**
 * Auto 28 — Valuation Pages Synchronization & SEO/GEO 2027 Engine (v2.9.8)
 * Enriches dinh-gia-ban-xe.html + 12 dinh-gia-<slug>.html with:
 * - GSC-aligned Title (<= 60c), Meta Description (<= 160c) & H1 ("Bán ... Cũ", "Giá Mua Lại", "Thu Mua", "2 Phút")
 * - Zero Orphan Pages & enhanced cross-linking (incl. /dinh-gia-mpv)
 * - Model-specific buyback price tables (exact formula parity with modules/ai-valuation.js)
 * - Unique model-specific Buyback Formula & Trade-in block (MUVERA / Query Fan-Out + Near-Duplicate < 50%)
 * - 5–6 verbatim FAQs per page (100% HTML <-> JSON-LD FAQPage parity)
 * - Clean Schema.org 2027 (WebSite + AutoDealer priceRange "$$" + 3-level BreadcrumbList + Model-specific Service + FAQPage)
 * - SSR-safe social proof counters (1.245 / 50 Tỷ instead of 0) & consistent 45+ xe / Auto 28 copy
 * - Preserves Consent Mode v2, GTM Gateway (/metrics/gtm.js), Meta/TikTok/OpenAI oaiq pixels, Speculation Rules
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

const HUB_CONFIG = {
  title: 'Thu Mua Xe VinFast Cũ – Giá Mua Lại Cao | Auto 28',
  metaDesc: 'Định giá & thu mua xe VinFast cũ giá cao hơn thị trường 10–20 triệu tại TP.HCM. Xem bảng giá mua lại 12 dòng xe, thu cũ đổi mới (trade-in), giải ngân 30 phút.',
  h1Html: 'Định Giá &amp; Bán Xe VinFast Cũ Trong 2 Phút –<br>\n                    <span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
  heroSub: 'Auto 28 chuyên định giá, thu mua xe VinFast cũ lướt và thu cũ đổi mới (trade-in) tận nhà tại TP.HCM, Bình Dương, Đồng Nai, Long An. Xem bảng giá mua lại 12 dòng xe minh bạch trong 2 phút, hỗ trợ tất toán ngân hàng trong 1 giờ và giải ngân chuyển khoản 100% ngay khi công chứng.',
  breadcrumbName: 'Thu Mua & Định Giá Xe VinFast Cũ',
  serviceName: 'Dịch Vụ Định Giá, Thu Mua Xe VinFast Cũ & Thu Cũ Đổi Mới Giá Cao',
  serviceType: 'Thu mua, định giá và thu cũ đổi mới (trade-in) xe VinFast cũ',
  serviceDesc: 'Auto 28 định giá trực tuyến và thu mua xe VinFast cũ tận nhà với giá mua lại cao hơn thị trường 10–20 triệu VNĐ tại TP.HCM và các tỉnh miền Nam. Hỗ trợ tất toán dư nợ ngân hàng trong 1 giờ, chuyển nhượng hợp đồng thuê pin VinFast chính hãng và thu cũ đổi mới lên đời xe trong ngày.',
  faqHeading: 'Giải đáp thắc mắc khi bán xe VinFast cũ &amp; tính giá mua lại',
  faqs: [
    {
      q: 'Giá mua lại xe VinFast cũ tại Auto 28 được tính theo công thức nào?',
      a: 'Auto 28 tính giá mua lại xe VinFast cũ dựa trên 4 yếu tố minh bạch: năm sản xuất đúng vòng đời từng dòng xe, số km ODO thực tế, tình trạng pin SOH đọc từ hệ thống BMS (phân tách rõ xe mua pin và xe thuê pin) cùng chất lượng sơn zin, khung gầm và gói phụ kiện đã nâng cấp. Nhờ bán trực tiếp cho khách hàng cuối không qua trung gian, mức giá mua lại luôn cao hơn thị trường tự do từ 10 – 20 triệu VNĐ.'
    },
    {
      q: 'Auto 28 có hỗ trợ thu cũ đổi mới (trade-in) lên đời xe VinFast không?',
      a: 'Có. Khách hàng bán xe VinFast cũ (xe xăng Fadil, Lux A2.0, Lux SA2.0 hoặc xe điện VF 3, VF 5, VF e34, LIMO Green, MPV 7) để thu cũ đổi mới (trade-in) sang dòng xe điện đời cao hơn tại kho Auto 28 sẽ được ưu tiên khung giá mua lại tốt nhất, chỉ cần bù chênh lệch hoặc kết hợp vay ngân hàng 70% và nhận xe ngay trong ngày.'
    },
    {
      q: 'Xe đang vay trả góp ngân hàng có bán được không?',
      a: 'Hoàn toàn được! Auto 28 hỗ trợ tất toán toàn bộ dư nợ khoản vay ngân hàng hoặc hợp đồng vay tài chính VinFast Finance chỉ trong 1 giờ, rút hồ sơ xe bản gốc nhanh chóng để làm hợp đồng mua bán sang tên hợp pháp.'
    },
    {
      q: 'Tôi có mất chi phí kiểm định nếu không đồng ý bán xe?',
      a: 'Tuyệt đối KHÔNG. Mọi hoạt động tư vấn, định giá và kiểm tra xe tận nơi (kể cả kiểm định tận nhà) đều hoàn toàn MIỄN PHÍ 100%. Bạn chỉ bán xe khi thực sự hài lòng với mức giá thu mua cuối cùng.'
    },
    {
      q: 'Quy trình xử lý hợp đồng thuê pin xe điện thế nào?',
      a: 'Auto 28 đã xây dựng quy trình phối hợp trực tiếp với các trung tâm dịch vụ VinFast để xử lý chuyển nhượng hợp đồng thuê pin. Bạn chỉ cần ký hợp đồng mua bán công chứng, Auto 28 sẽ đại diện hoàn tất các thủ tục chuyển đổi pin cho chủ xe mới trong 24 giờ.'
    },
    {
      q: 'Xe điện VinFast bán lại có bị mất giá nhiều không?',
      a: 'Mức khấu hao xe điện VinFast phụ thuộc vào đời xe, ODO và tình trạng pin SOH. Nhờ có quỹ thu mua chuyên biệt dành riêng cho xe điện và hệ sinh thái khách hàng B2B/B2C rộng lớn, Auto 28 luôn đưa ra mức giá mua lại cao hơn mặt bằng chung thị trường tự do từ 10 – 20 triệu VNĐ cho các dòng xe điện VinFast.'
    }
  ]
};

const MODELS = {
  'vf3': {
    name: 'VinFast VF 3',
    segment: 'Mini e-SUV đô thị',
    isGas: false,
    title: 'Bán VinFast VF 3 Cũ Lướt – Giá 180–210Tr | Auto 28',
    metaDesc: 'Bán xe VinFast VF 3 cũ lướt (xe mua pin 2024–2027) tận nhà TP.HCM, giá mua lại 180–210 triệu VNĐ, cộng giá trị phụ kiện. Định giá 2 phút, giải ngân 30 phút.',
    h1Html: 'Bán &amp; Định Giá VinFast VF 3 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua xe điện VinFast VF 3 cũ lướt (đời 2024–2027, xe mua pin chính hãng) tận nhà tại TP.HCM, Bình Dương, Đồng Nai. Khung giá mua lại dự kiến 180 – 210 triệu VNĐ, cộng thêm giá trị đồ chơi nâng cấp, giải ngân 100% trong 30 phút.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF 3 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF 3 cũ lướt',
    serviceDesc: 'Thu mua xe điện VinFast VF 3 cũ đời 2024–2027 tận nhà tại TP.HCM và các tỉnh miền Nam với khung giá mua lại 135 – 210 triệu VNĐ, cộng giá trị phụ kiện, giải ngân trong 30 phút.',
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
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF 3 cũ lướt (xe mua pin chính hãng, đời 2024–2027) tại TP.HCM, Bình Dương, Đồng Nai, Long An với mức giá mua lại 135 – 210 triệu VNĐ tùy đời xe, ODO và gói phụ kiện đã lên. Thẩm định tận nhà miễn phí trong 30 phút, giải ngân chuyển khoản 100% ngay khi công chứng.',
    buybackFormula: 'VinFast VF 3 là mẫu mini e-SUV có tính thanh khoản nhanh nhất phân khúc đô thị. Giá mua lại VF 3 cũ tại Auto 28 được tính từ khung chuẩn đời xe (giảm đều 6%/năm đời) nhân hệ số ODO thực tế, sau đó cộng trực tiếp giá trị các gói phụ kiện hữu ích (màn hình Android, camera 360, ghế da, mâm đúc, cốp trước) và trừ nhẹ nếu vỏ hộp pin gầm bị trầy móp. Chủ xe VF 3 muốn thu cũ đổi mới (trade-in) lên VF 5 Plus hoặc VF 6 được cộng thêm ưu đãi thẩm định trực tiếp tại showroom.',
    valueDrivers: ['Thanh khoản cực nhanh trong ngày', 'Cộng tiền phụ kiện nâng cấp thực tế', 'Trade-in lên VF 5 / VF 6 ưu đãi'],
    criteria: [
      'Tình trạng pin LFP (đọc SOH thực tế từ cổng OBD-II/BMS, ưu tiên SOH ≥ 94% cho xe siêu lướt).',
      'Hình thức sở hữu: Xe mua pin có hóa đơn/chứng nhận đầy đủ được cộng thêm biên độ định giá cao và thanh khoản nhanh trong ngày.',
      'Phụ kiện nâng cấp giá trị cao: màn hình Android/camera 360, ghế da, mâm đúc, phim cách nhiệt 3M, cốp trước được tính cộng thêm vào giá thu mua.',
      'Khung gầm, sơn zin nguyên bản, không móp vỏ hộp pin dưới gầm và đầy đủ 2 chìa khóa cùng bộ sạc theo xe.'
    ],
    faqs: [
      {
        q: 'Giá mua lại xe VinFast VF 3 cũ tại Auto 28 hiện nay bao nhiêu?',
        a: 'Auto 28 thu mua VinFast VF 3 cũ lướt với giá mua lại từ 180 – 210 triệu VNĐ cho xe đời 2027 ODO dưới 10.000 km (đời 2026 từ 169 – 197 triệu VNĐ, đời 2025 từ 158 – 185 triệu VNĐ), điều chỉnh sát thị trường theo ODO thực tế cùng gói phụ kiện đã lắp đặt. Mức giá thu mua luôn cao hơn mặt bằng tự do từ 10 – 15 triệu VNĐ.'
      },
      {
        q: 'Xe VinFast VF 3 đã độ màn hình, ghế da, mâm đúc có được cộng thêm tiền khi bán không?',
        a: 'Có. Khác với nhiều đơn vị ép trừ tiền phụ kiện, Auto 28 cộng thêm giá trị thực tế cho các hạng mục hữu dụng trên VF 3 như màn hình giải trí, camera lùi/360, bọc ghế da, cốp trước và bộ sạc chính hãng còn hoạt động ổn định.'
      },
      {
        q: 'Bán xe VinFast VF 3 đang trả góp ngân hàng mất bao lâu để nhận đủ tiền?',
        a: 'Auto 28 ứng vốn tất toán 100% dư nợ khoản vay ngân hàng của xe VF 3 trong vòng 1 giờ, rút cà vẹt gốc giải chấp và chuyển khoản phần tiền chênh lệch cho chủ xe ngay sau khi ký công chứng mua bán.'
      },
      {
        q: 'Bán lại VinFast VF 3 cũ sau 1 năm sử dụng mất giá khoảng bao nhiêu %?',
        a: 'Nhờ mức giá đầu tư ban đầu thấp và nhu cầu xe điện đi phố rất lớn tại TP.HCM, VinFast VF 3 cũ giữ giá tốt, mức khấu hao thực tế khoảng 15% – 25% so với tổng chi phí lăn bánh tùy ODO và phụ kiện. Xe mua pin còn bảo hành hãng 7 năm / 160.000 km (pin 8 năm) luôn đạt giá mua lại cao nhất.'
      },
      {
        q: 'Tôi có thể thu cũ đổi mới từ VinFast VF 3 lên VF 5 Plus hoặc VF 6 tại Auto 28 không?',
        a: 'Được. Auto 28 hỗ trợ thu cũ đổi mới (trade-in) trực tiếp từ VF 3 lên VF 5 Plus, VF 6 hoặc VF 7 sẵn kho, hoàn tất song song thủ tục sang tên, thu hồi biển định danh và hỗ trợ vay ngân hàng đến 70% phần chênh lệch trong ngày.'
      }
    ]
  },
  'vf5': {
    name: 'VinFast VF 5 Plus',
    segment: 'A-SUV điện đô thị',
    isGas: false,
    title: 'Bán VinFast VF 5 Cũ Lướt – Giá 310–370Tr | Auto 28',
    metaDesc: 'Bán xe VinFast VF 5 Plus cũ lướt (xe mua pin & xe thuê pin, đời 2023–2027) giá mua lại 310–370 triệu VNĐ. Thẩm định tận nhà 0đ TP.HCM, tất toán ngân hàng 1h.',
    h1Html: 'Bán &amp; Định Giá VinFast VF 5 Plus Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 thu mua xe điện VinFast VF 5 Plus cũ lướt (đời 2023–2027, đủ cả xe mua pin, xe thuê pin, biển trắng & biển vàng) tận nhà TP.HCM và các tỉnh miền Nam. Khung giá mua lại dự kiến 310 – 370 triệu VNĐ, hỗ trợ sang tên hợp đồng pin 24h.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF 5 Plus Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF 5 Plus cũ lướt',
    serviceDesc: 'Thu mua xe VinFast VF 5 Plus cũ lướt đời 2023–2027 (cả xe mua pin và xe thuê pin, biển trắng và biển vàng) tận nhà TP.HCM với khung giá mua lại 210 – 370 triệu VNĐ.',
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
    related: ['vf3', 'vf6', 'vfe34', 'limo'],
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF 5 Plus cũ lướt (đời 2023–2027, đủ cả xe mua pin và xe thuê pin, xe gia đình lẫn xe biển vàng) tại TP.HCM và các tỉnh lân cận với khung giá mua lại 210 – 370 triệu VNĐ. Cam kết định giá minh bạch trong 2 phút, hỗ trợ sang tên hợp đồng pin và tất toán ngân hàng trong 1 giờ.',
    buybackFormula: 'Khi bán VF 5 lướt tại Auto 28, giá mua lại được tách riêng theo 3 tiêu chí thực tế: hình thức xe mua pin hay xe thuê pin, mục đích sử dụng biển trắng gia đình hay biển vàng chạy dịch vụ (kể cả Herio Green), và chỉ số sức khỏe pin SOH đo từ cổng OBD-II/BMS. Xe VF 5 Plus gia đình chạy dưới 25.000 km, sơn zin và còn nguyên bảo hành chính hãng 7 năm (pin 8 năm) luôn nhận mức giá mua lại cao nhất khung.',
    valueDrivers: ['Nhận cả biển trắng & biển vàng', 'Xử lý trọn gói xe mua pin / xe thuê pin', 'Hỗ trợ tất toán bank 1 giờ'],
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
        q: 'Chênh lệch giá mua lại giữa VF 5 Plus xe mua pin và xe thuê pin là bao nhiêu?',
        a: 'Giá mua lại VF 5 Plus xe mua pin thường cao hơn xe thuê pin cùng đời và cùng ODO tùy theo thời điểm và chính sách giá pin hiện hành của hãng. Chuyên viên Auto 28 sẽ báo chính xác cả 2 khung giá minh bạch sau 2 phút nhận thông tin xe.'
      },
      {
        q: 'Bán xe VF 5 Plus tận nhà tại Bình Dương, Đồng Nai có mất phí thẩm định không?',
        a: 'Hoàn toàn miễn phí 100%. Kỹ thuật viên Auto 28 di chuyển tận nhà tại TP.HCM, Bình Dương, Đồng Nai, Long An, Vũng Tàu và Tây Ninh để kiểm định 176 hạng mục và chốt giá trực tiếp mà không thu bất kỳ chi phí nào ngay cả khi bạn chưa bán.'
      },
      {
        q: 'Bán VF 5 lướt ODO trên 40.000 km hoặc đã chạy dịch vụ có bị ép giá không?',
        a: 'Không. Auto 28 có nguồn khách tìm mua VF 5 chạy dịch vụ rất lớn nên định giá công khai theo đúng thực tế ODO, chỉ số pin SOH và tình trạng khung gầm — tuyệt đối không báo giá ảo qua điện thoại rồi ép trừ giá khi xuống xem xe.'
      },
      {
        q: 'Đổi VF 5 Plus cũ lên VF 6 hoặc LIMO Green 7 chỗ (trade-in) mất bao lâu?',
        a: 'Chỉ trong 1 ngày làm việc. Bạn mang xe VF 5 Plus đến showroom Auto 28 (hoặc hẹn kỹ thuật viên tới tận nhà) để chốt giá thu cũ, chọn xe VF 6 hoặc LIMO Green sẵn kho và ký công chứng đổi xe song song, hỗ trợ vay trả góp 70%.'
      }
    ]
  },
  'vf6': {
    name: 'VinFast VF 6',
    segment: 'B-SUV gia đình thông minh',
    isGas: false,
    title: 'Bán VinFast VF 6 Cũ Lướt – Giá 490–560Tr | Auto 28',
    metaDesc: 'Bán xe VinFast VF 6 Eco & Plus cũ lướt (đời 2023–2027) tận nhà TP.HCM, giá mua lại 490–560 triệu VNĐ. Kiểm định pin SOH miễn phí, giải ngân trong 30 phút.',
    h1Html: 'Bán &amp; Định Giá VinFast VF 6 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua VinFast VF 6 cũ lướt (bản Eco & Plus đời 2023–2027, xe mua pin & xe thuê pin) tận nhà TP.HCM, Bình Dương, Đồng Nai. Khung giá mua lại dự kiến 490 – 560 triệu VNĐ, thẩm định pin SOH & ADAS miễn phí.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF 6 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF 6 Eco và Plus cũ lướt',
    serviceDesc: 'Thu mua xe điện VinFast VF 6 Eco và VF 6 Plus cũ lướt đời 2023–2027 tận nhà tại TP.HCM với khung giá mua lại 335 – 560 triệu VNĐ, giải ngân 100% trong 30 phút.',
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
    related: ['vf5', 'vf7', 'vfe34', 'mpv'],
    answerFirst: 'Auto 28 chuyên thu mua VinFast VF 6 cũ lướt (bản Eco & Plus đời 2023–2027) tận nhà với khung giá mua lại từ 335 – 560 triệu VNĐ tại TP.HCM, Bình Dương, Đồng Nai. Kiểm định pin SOH và gói ADAS tận nơi miễn phí, nhận tiền chuyển khoản 100% trong 30 phút.',
    buybackFormula: 'Giá mua lại VinFast VF 6 cũ phân tách rõ giữa bản VF 6 Eco (174 HP) và VF 6 Plus (201 HP, gói trợ lái ADAS, màn hình HUD, cửa sổ trời). Với nhóm xe siêu lướt ODO dưới 15.000 km, pin SOH ≥ 95%, sơn zin nguyên bản và còn thời hạn bảo hiểm thân vỏ, Auto 28 áp dụng biên độ thu mua cao hơn mặt bằng thị trường từ 10 – 20 triệu VNĐ và hỗ trợ đổi lên VF 7 / VF 8 / MPV 7 ngay trong ngày.',
    valueDrivers: ['Định giá tách riêng Eco & Plus ADAS', 'Ưu tiên VF 6 siêu lướt ODO < 15.000 km', 'Cộng giá trị bảo hiểm thân vỏ & phụ kiện'],
    criteria: [
      'Phân biệt chính xác phiên bản VF 6 Eco và VF 6 Plus (công suất 201 mã lực, gói trợ lái ADAS, màn hình HUD, cửa sổ trời).',
      'Kiểm tra hoạt động cảm biến radar, camera 360, hệ thống giữ làn ADAS và phiên bản phần mềm (Firmware) mới nhất.',
      'Đo dung lượng pin SOH thực tế từ hệ thống BMS, kiểm tra lịch sử sạc nhanh DC và tình trạng bảo hành pin 8 năm / 160.000 km chính hãng trên Sổ bảo hành điện tử.',
      'Tình trạng sơn zin, nội thất da và lốp nguyên bản theo xe; xe ODO dưới 15.000 km, chưa sơn dặm luôn được trả mức giá cao nhất khung.'
    ],
    faqs: [
      {
        q: 'Giá mua lại VinFast VF 6 Eco và VF 6 Plus cũ lướt chênh nhau bao nhiêu?',
        a: 'Tùy năm sản xuất và ODO thực tế, VinFast VF 6 Plus thường có giá mua lại cao hơn bản VF 6 Eco từ 50 – 75 triệu VNĐ nhờ trang bị gói ADAS đầy đủ, công suất động cơ lớn hơn và nội thất cao cấp hơn.'
      },
      {
        q: 'Xe VF 6 đời 2025–2027 chạy dưới 15.000 km có được định giá cao hơn thị trường không?',
        a: 'Có. Với các xe VF 6 siêu lướt ODO dưới 15.000 km, sơn zin nguyên bản và pin SOH trên 95%, Auto 28 luôn áp dụng quỹ thu mua ưu tiên cao hơn thị trường tự do từ 10 – 20 triệu VNĐ để bổ sung kho xe tuyển chọn.'
      },
      {
        q: 'Bán xe VinFast VF 6 đang còn bảo hiểm vật chất và phụ kiện chính hãng được tính thế nào?',
        a: 'Auto 28 ghi nhận đầy đủ các giá trị đi kèm như thời hạn bảo hiểm thân vỏ còn dài, phim cách nhiệt cao cấp, camera hành trình và bộ sạc di động theo xe để tối ưu mức giá thu mua cuối cùng cho chủ xe.'
      },
      {
        q: 'Bán lại VinFast VF 6 cũ sau 1–2 năm sử dụng giữ giá được khoảng bao nhiêu %?',
        a: 'VF 6 là dòng B-SUV điện bán chạy nhất của VinFast cho gia đình trẻ nên độ thanh khoản rất cao, thường giữ lại khoảng 75% – 85% giá trị lăn bánh trong 1–2 năm đầu tùy bản Eco/Plus, ODO và tình trạng xe mua pin.'
      },
      {
        q: 'Tôi muốn bán VF 6 cũ để đổi sang VF 7 hoặc MPV 7 (thu cũ đổi mới) có được ưu đãi không?',
        a: 'Có. Chủ xe VF 6 thực hiện thu cũ đổi mới (trade-in) lên VF 7, VF 8 hoặc các dòng 7 chỗ MPV 7 / LIMO Green tại Auto 28 được ưu tiên định giá sát trần, miễn phí kiểm định 176 hạng mục xe mới và hỗ trợ thủ tục sang tên trọn gói.'
      }
    ]
  },
  'vf7': {
    name: 'VinFast VF 7',
    segment: 'C-SUV thể thao & AWD',
    isGas: false,
    title: 'Bán VinFast VF 7 Cũ Lướt – Giá 540–680Tr | Auto 28',
    metaDesc: 'Bán xe VinFast VF 7 Eco, Plus AWD & Hỏa Long cũ lướt (2024–2027) tận nhà TP.HCM, giá mua lại 540–680 triệu VNĐ. Định giá 2 phút, tất toán ngân hàng 1 giờ.',
    h1Html: 'Bán &amp; Định Giá VinFast VF 7 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 thu mua VinFast VF 7 cũ lướt (Eco, Plus AWD 2 cầu, trần kính toàn cảnh & Hỏa Long Độc Bản đời 2024–2027) tận nhà TP.HCM, Bình Dương, Đồng Nai. Khung giá mua lại dự kiến 540 – 680 triệu VNĐ, giải ngân ngay khi công chứng.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF 7 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF 7 Eco, Plus AWD và Hỏa Long cũ lướt',
    serviceDesc: 'Thu mua xe điện VinFast VF 7 cũ lướt đời 2024–2027 (Eco, Plus AWD, trần kính, Hỏa Long Độc Bản) tận nhà TP.HCM với khung giá mua lại 400 – 680 triệu VNĐ.',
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
    related: ['vf6', 'vf8', 'vf5', 'mpv'],
    answerFirst: 'Auto 28 thu mua VinFast VF 7 cũ lướt (đời 2024–2027: Eco, Plus AWD, trần kính toàn cảnh và bản giới hạn Hỏa Long Độc Bản) với khung giá mua lại 400 – 680 triệu VNĐ. Thẩm định 176 hạng mục tận nhà tại TP.HCM & miền Nam, giải ngân tức thì ngay khi công chứng.',
    buybackFormula: 'Biên độ giá mua lại VinFast VF 7 cũ trải rộng do khác biệt lớn giữa cấu hình Eco cầu trước (174 HP) và Plus 2 cầu AWD (349 HP), cùng tùy chọn trần kính toàn cảnh và phiên bản giới hạn Hỏa Long Độc Bản. Auto 28 kiểm tra chính xác số khung, cấu hình pin CATL/LFP, chỉ số SOH BMS và độ nguyên bản mâm 19–20 inch để chốt mức giá mua lại cao nhất không qua trung gian.',
    valueDrivers: ['Định giá ưu tiên bản Plus AWD & Hỏa Long', 'Báo giá sát thực tế cho xe siêu lướt < 5.000 km', 'Tất toán ngân hàng lớn trong 1 giờ'],
    criteria: [
      'Định giá tách biệt chuẩn xác theo từng phiên bản: VF 7 Eco, VF 7 Plus 2 cầu AWD (349 mã lực), tùy chọn trần kính toàn cảnh và bản Hỏa Long Độc Bản.',
      'Kiểm tra hệ truyền động 2 mô-tơ AWD, cân bằng cell pin cao áp LFP/CATL, hệ thống phanh tái sinh và bộ sạc tích hợp OBC.',
      'Quét lỗi ECU, kiểm tra toàn bộ tính năng trợ lái ADAS, màn hình HUD kính lái và lịch sử bảo dưỡng định kỳ chính hãng VinFast.',
      'Đo độ dày sơn vi kế kiểm tra keo chỉ, khung gầm và tình trạng mâm 19–20 inch không cạ vỉa, biến dạng.'
    ],
    faqs: [
      {
        q: 'Auto 28 thu mua VinFast VF 7 Plus AWD và bản Hỏa Long Độc Bản giá bao nhiêu?',
        a: 'Với VinFast VF 7 đời 2027 ODO dưới 10.000 km, khung giá mua lại dự kiến từ 540 – 680 triệu VNĐ (đời 2026 từ 508 – 639 triệu VNĐ, đời 2025 từ 475 – 598 triệu VNĐ) tùy phiên bản Eco hay Plus AWD và tùy chọn trần kính. Bản Hỏa Long Độc Bản siêu lướt sẽ được định giá ưu tiên theo độ hiếm.'
      },
      {
        q: 'Xe VinFast VF 7 mới mua vài tháng, ODO dưới 2.000 km bán lại có bị ép giá không?',
        a: 'Tuyệt đối không. Auto 28 chuyên thu mua các dòng VF 7 siêu lướt và cam kết định giá sát giá giao dịch thực tế nhất, không kỳ kèo hạ giá khi xuống kiểm tra xe thực tế đúng mô tả.'
      },
      {
        q: 'Tôi cần bán gấp VF 7 đang thế chấp ngân hàng trong ngày có kịp không?',
        a: 'Kịp hoàn toàn. Auto 28 có sẵn nguồn vốn hỗ trợ tất toán ngân hàng trực tiếp trong 1 giờ, nhận giấy giải chấp và hoàn tất chuyển khoản phần tiền còn lại cho bạn ngay trong cùng buổi làm việc.'
      },
      {
        q: 'Giá mua lại VF 7 Plus trần kính và VF 7 Eco chênh lệch khoảng bao nhiêu?',
        a: 'Cùng năm sản xuất và ODO tương đương, VF 7 Plus AWD có giá mua lại cao hơn bản VF 7 Eco từ 90 – 130 triệu VNĐ nhờ hệ dẫn động 2 cầu 349 mã lực, gói ADAS nâng cao, HUD kính lái và tùy chọn trần kính toàn cảnh.'
      },
      {
        q: 'Tôi muốn thu cũ đổi mới VF 7 sang VF 8 hoặc VF 9 (trade-in) tại Auto 28 được hỗ trợ gì?',
        a: 'Chủ xe VF 7 lên đời VF 8, VF 9 hoặc đổi sang dòng 7 chỗ MPV 7 / LIMO Green tại Auto 28 được ưu tiên định giá thu mua cao hơn, hỗ trợ làm đồng thời thủ tục công chứng – rút hồ sơ biển định danh và vay ngân hàng 70%.'
      }
    ]
  },
  'vf8': {
    name: 'VinFast VF 8',
    segment: 'D-SUV 2 cầu AWD cao cấp',
    isGas: false,
    title: 'Bán VinFast VF 8 Cũ Lướt – Giá 510–710Tr | Auto 28',
    metaDesc: 'Bán xe VinFast VF 8 Eco, Plus & Lux cũ lướt (2022–2027, pin CATL & SDI) tận nhà TP.HCM, giá mua lại 510–710 triệu VNĐ. Định giá nhanh 2 phút, giải ngân ngay.',
    h1Html: 'Bán &amp; Định Giá VinFast VF 8 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 thu mua xe điện VinFast VF 8 cũ lướt (Eco, Plus AWD, VF 8S / VF 8 Lux đời 2022–2027, pin CATL & SDI, xe mua pin & xe thuê pin) tận nhà TP.HCM và miền Nam. Khung giá mua lại dự kiến 510 – 710 triệu VNĐ, giải ngân 30 phút.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF 8 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF 8 Eco, Plus và Lux cũ lướt',
    serviceDesc: 'Thu mua xe điện VinFast VF 8 cũ đời 2022–2027 (Eco, Plus, VF 8S, VF 8 Lux, cả pin CATL và SDI) tận nhà TP.HCM với khung giá mua lại 320 – 710 triệu VNĐ.',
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
    related: ['vf7', 'vf9', 'vfe34', 'mpv'],
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF 8 cũ lướt (Eco, Plus AWD, VF 8S / VF 8 Lux đời 2022–2027, cả pin SDI và pin CATL, xe mua pin & xe thuê pin) với khung giá mua lại 320 – 710 triệu VNĐ. Định giá online 2 phút, xem xe tận nhà 0đ, giải ngân 100% trong 30 phút.',
    buybackFormula: 'Định giá mua lại VinFast VF 8 cũ đòi hỏi đọc chính xác cấu hình phần cứng từng giai đoạn: bản 2022–2023 (pin SDI/CATL, xe mua pin vs xe thuê pin) và bản nâng cấp VF 8S / VF 8 Lux (2024–2027, nâng cấp giảm xóc, nội thất và phần mềm). Auto 28 đọc trực tiếp mã khối pin, dung lượng SOH và lịch sử bảo hành chính hãng 10 năm / 200.000 km để báo đúng giá trị thật của xe.',
    valueDrivers: ['Đọc chính xác mã pin CATL / SDI qua OBD-II', 'Thu mua cả VF 8 2022–2023 xe thuê pin', 'Định giá ưu tiên bản VF 8S / VF 8 Lux'],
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
        q: 'Khung giá mua lại VinFast VF 8 Lux / VF 8 Plus đời 2025–2027 hiện tại là bao nhiêu?',
        a: 'Với VF 8 Plus / VF 8 Lux đời 2027 ODO dưới 10.000 km, khung giá mua lại dự kiến đạt 510 – 710 triệu VNĐ (đời 2026 từ 479 – 667 triệu VNĐ, đời 2025 từ 449 – 625 triệu VNĐ) tùy phiên bản, hình thức xe mua pin hay xe thuê pin và chất lượng thân vỏ thực tế.'
      },
      {
        q: 'Bán lại VF 8 cũ đang có gói cước thuê pin tiên phong hoặc ưu đãi sạc miễn phí tính thế nào?',
        a: 'Chuyên viên Auto 28 kiểm tra cụ thể chính sách gói cước pin và các đặc quyền còn chuyển nhượng được theo quy định VinFast để tối ưu mức giá mua lại cho chủ xe, đồng thời xử lý quyết toán cước pin rõ ràng trước khi ký công chứng.'
      },
      {
        q: 'Đổi VF 8 cũ lên VF 9 hoặc đổi xuống VF 7 / VF 6 (trade-in) có thực hiện trong ngày được không?',
        a: 'Được. Auto 28 hỗ trợ thu cũ đổi mới linh hoạt cả chiều lên đời (VF 9) lẫn tối ưu chi phí (VF 6, VF 7, MPV 7), bù trừ tiền mặt ngay tại phòng công chứng chỉ trong 1 buổi làm việc.'
      }
    ]
  },
  'vf9': {
    name: 'VinFast VF 9',
    segment: 'E-SUV Full-size 6/7 chỗ chủ tịch',
    isGas: false,
    title: 'Bán VinFast VF 9 Cũ Lướt – Giá 915Tr–1,05Tỷ | Auto 28',
    metaDesc: 'Bán xe VinFast VF 9 Eco & Plus cũ lướt (6/7 chỗ, đời 2023–2027) tận nhà TP.HCM, giá mua lại 915 triệu – 1,05 tỷ VNĐ. Thẩm định bảo mật, giải ngân 100% 5 phút.',
    h1Html: 'Bán &amp; Định Giá VinFast VF 9 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 thu mua VinFast VF 9 cũ lướt (Eco & Plus 6 chỗ Captain / 7 chỗ, trần kính, đời 2023–2027) tận nhà bảo mật tại TP.HCM và toàn khu vực miền Nam. Khung giá mua lại dự kiến 915 triệu – 1,05 tỷ VNĐ, chuyển khoản 100% trong 5 phút.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF 9 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF 9 Eco và Plus cũ lướt',
    serviceDesc: 'Thu mua xe điện VinFast VF 9 Eco và VF 9 Plus (6 chỗ Captain / 7 chỗ) đời 2023–2027 bảo mật tận nhà với khung giá mua lại 625 triệu – 1,05 tỷ VNĐ.',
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
    answerFirst: 'Auto 28 chuyên thu mua VinFast VF 9 cũ lướt (đời 2023–2027: Eco & Plus, cấu hình 7 chỗ hoặc 6 chỗ ghế cơ trưởng Captain, trần kính toàn cảnh, xe mua pin & xe thuê pin) với giá mua lại từ 625 triệu – 1,05 tỷ VNĐ. Thẩm định bảo mật tận nhà, chuyển khoản 100% trong 5 phút.',
    buybackFormula: 'Là mẫu E-SUV đầu bảng, giá mua lại VinFast VF 9 cũ chênh lệch rõ giữa cấu hình 6 chỗ ghế cơ trưởng Captain (+30–50 triệu VNĐ so với bản 7 chỗ), gói pin 123 kWh CATL vs 92 kWh SDI, tùy chọn trần kính và trạng thái xe cá nhân hay xe xuất hóa đơn VAT công ty. Auto 28 có sẵn quỹ vốn giải ngân trực tiếp trên 1 tỷ đồng trong 5 phút và hỗ trợ thủ tục thanh lý tài sản doanh nghiệp trọn gói.',
    valueDrivers: ['Cộng 30–50 triệu cho bản 6 chỗ Captain', 'Hỗ trợ xuất VAT xe đứng tên công ty', 'Giải ngân > 1 tỷ trong 5 phút'],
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
      },
      {
        q: 'Giá mua lại VF 9 pin CATL 123 kWh và pin SDI 92 kWh chênh lệch ra sao?',
        a: 'VF 9 bản pin CATL 123 kWh có tầm di chuyển vượt trội hơn bản pin SDI 92 kWh nên luôn có giá mua lại cao hơn đáng kể ở cùng năm sản xuất và ODO. Kỹ thuật viên Auto 28 đọc trực tiếp mã pin và SOH thực tế từ BMS để báo giá chính xác nhất.'
      },
      {
        q: 'Tôi cần bảo mật tuyệt đối khi bán VF 9 và thẩm định tại văn phòng hoặc biệt thự riêng có được không?',
        a: 'Hoàn toàn được. Chuyên viên cấp cao của Auto 28 đến tận văn phòng hoặc hầm nhà riêng theo lịch hẹn kín, kiểm tra xe nhanh trong 30 phút, tuyệt đối không đăng hình biển số và không chia sẻ số điện thoại khách hàng ra bên ngoài.'
      }
    ]
  },
  'vfe34': {
    name: 'VinFast VF e34',
    segment: 'C-SUV điện gia đình & dịch vụ',
    isGas: false,
    title: 'Bán VinFast VF e34 Cũ – Giá Mua Lại 205–330Tr | Auto 28',
    metaDesc: 'Bán xe VinFast VF e34 cũ (đời 2021–2024, xe mua pin & xe thuê pin) tận nhà TP.HCM, giá mua lại 205–330 triệu VNĐ. Hỗ trợ sang tên hợp đồng pin trọn gói 24h.',
    h1Html: 'Bán &amp; Định Giá VinFast VF e34 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 thu mua xe điện VinFast VF e34 cũ (đời 2021–2024, nhận cả xe mua pin, xe thuê pin và Nerio Green) tận nhà tại TP.HCM, Bình Dương, Đồng Nai. Khung giá mua lại dự kiến 205 – 330 triệu VNĐ, sang tên hợp đồng pin trọn gói 24h.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast VF e34 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast VF e34 cũ',
    serviceDesc: 'Thu mua xe điện VinFast VF e34 cũ đời 2021–2024 (cả xe mua pin và xe thuê pin) tận nhà TP.HCM với khung giá mua lại 150 – 330 triệu VNĐ, xử lý trọn gói hợp đồng thuê pin.',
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
    answerFirst: 'Auto 28 thu mua xe điện VinFast VF e34 cũ (đời 2021–2024; từ 01/2025 đổi tên thành Nerio Green cho xe dịch vụ, nhận cả xe thuê pin và xe mua pin) với mức giá mua lại 150 – 330 triệu VNĐ tại TP.HCM và các tỉnh miền Nam. Hỗ trợ xử lý trọn gói hợp đồng thuê pin VinFast trong 24 giờ, thanh toán 100% tại chỗ.',
    buybackFormula: 'Dù đã chuyển tên sang Nerio Green từ năm 2025, VinFast VF e34 cũ đời 2021–2024 vẫn có thanh khoản tốt nhờ khoang sau rộng và chi phí sử dụng thấp. Giá mua lại VF e34 tại Auto 28 được tính tách bạch giữa xe mua pin và xe thuê pin, căn cứ chỉ số SOH pin đo qua BMS, ODO thực tế (xe gia đình dưới 40.000 km luôn có biên độ cao hơn xe chạy dịch vụ) và hỗ trợ tất toán sạch công nợ cước pin trong ngày.',
    valueDrivers: ['Chuyên xử lý hợp đồng xe thuê pin 24h', 'Tất toán cước pin tồn & dư nợ bank', 'Ưu đãi thu cũ đổi mới lên VF 6 / VF 7'],
    criteria: [
      'Đo độ chai pin SOH thực tế từ BMS và kiểm tra lịch sử đổi pin/bảo dưỡng hệ thống cao áp tại xưởng dịch vụ chính hãng VinFast.',
      'Phân biệt rõ xe sử dụng gia đình (ODO dưới 40.000 km) và xe chạy dịch vụ; kiểm tra kỹ tình trạng thước lái, giảm xóc và hệ thống điều hòa.',
      'Xác minh tình trạng cước thuê pin hiện hành (gói cố định hay linh hoạt), hỗ trợ quyết toán và chuyển nhượng hợp đồng thuê pin chính chủ.',
      'Kiểm tra thân vỏ, keo chỉ, không ngập nước thủy kích và đầy đủ phụ kiện sạc theo xe.'
    ],
    faqs: [
      {
        q: 'Xe VinFast VF e34 đời 2021–2024 đang thuê pin có bán lại được giá tốt không?',
        a: 'Có. VinFast VF e34 có không gian hàng ghế sau rộng rãi và chi phí vận hành rất thấp nên nhu cầu mua lại tại TP.HCM và các tỉnh rất ổn định. Auto 28 định giá mua lại từ 205 – 330 triệu VNĐ (mốc chuẩn đời 2024, ODO dưới 10.000 km) và điều chỉnh sát thị trường theo đời xe, ODO và hình thức pin.'
      },
      {
        q: 'Xe VF e34 đang nợ cước thuê pin hoặc chưa chuyển đổi gói cước có bán được không?',
        a: 'Hoàn toàn được. Chuyên viên Auto 28 sẽ tra cứu trực tiếp công nợ cước pin với VinFast, hỗ trợ tất toán phần cước còn tồn và làm thủ tục chuyển nhượng hợp đồng thuê pin sang chủ mới ngay trong ngày.'
      },
      {
        q: 'Bán xe VF e34 tại TP.HCM, Bình Dương, Đồng Nai mất bao lâu để hoàn tất?',
        a: 'Toàn bộ quy trình từ lúc kỹ thuật viên đến thẩm định tận nơi, ký hợp đồng công chứng mua bán đến lúc tiền nổi 100% trong tài khoản chủ xe chỉ mất khoảng 30 – 60 phút.'
      },
      {
        q: 'VF e34 đã đổi tên sang Nerio Green có làm ảnh hưởng giá mua lại xe cũ không?',
        a: 'Không làm giảm giá trị thực tế của xe gia đình. VF e34 vẫn được bảo hành chính hãng 7 năm / 160.000 km (pin 8 năm; xe thuê pin đổi mới khi SOH < 70%) nên Auto 28 thu mua liên tục với khung giá ổn định theo đúng đời 2021–2024 và chất lượng thực tế.'
      },
      {
        q: 'Thu cũ đổi mới VF e34 lên VF 6, VF 7 hoặc LIMO Green tại Auto 28 cần bù bao nhiêu?',
        a: 'Bạn chỉ cần bù phần chênh lệch giữa giá mua lại VF e34 và giá xe mới chọn tại kho Auto 28 (hoặc vay trả góp ngân hàng đến 70% phần còn lại), thủ tục chuyển đổi pin và sang tên được xử lý song song trong 1 ngày.'
      }
    ]
  },
  'limo': {
    name: 'VinFast LIMO Green',
    segment: 'MPV 7 chỗ điện chuyên nghiệp',
    isGas: false,
    title: 'Bán VinFast LIMO Green Cũ – Giá 450–550Tr | Auto 28',
    metaDesc: 'Bán xe VinFast LIMO Green cũ (đời 2025–2027, biển trắng & biển vàng) tận nhà TP.HCM, giá mua lại 450–550 triệu VNĐ. Định giá 2 phút, tất toán bank trong 1h.',
    h1Html: 'Bán &amp; Định Giá VinFast LIMO Green Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua xe điện 7 chỗ VinFast LIMO Green cũ lướt (đời 2025–2027, xe mua pin chính hãng, nhận cả biển trắng & biển vàng) tận nhà TP.HCM và miền Nam. Khung giá mua lại dự kiến 450 – 550 triệu VNĐ, giải ngân ngay trong ngày.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast LIMO Green Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast LIMO Green 7 chỗ cũ lướt',
    serviceDesc: 'Thu mua xe điện 7 chỗ VinFast LIMO Green cũ đời 2025–2027 (biển trắng và biển vàng) tận nhà tại TP.HCM với khung giá mua lại 355 – 550 triệu VNĐ, hỗ trợ tất toán ngân hàng 1 giờ.',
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
    answerFirst: 'Auto 28 chuyên thu mua xe điện 7 chỗ VinFast LIMO Green cũ lướt (đời 2025–2027, xe mua pin chính hãng) với khung giá mua lại cao 355 – 550 triệu VNĐ tại TP.HCM và toàn khu vực miền Nam. Thẩm định tận nhà miễn phí, hỗ trợ tất toán ngân hàng và giải ngân trong ngày.',
    buybackFormula: 'Khi bán LIMO Green cũ tại Auto 28, giá mua lại được xác định rõ theo 4 thông số: đời xe (2025, 2026, 2027), ODO thực tế và tỷ lệ sạc nhanh DC của khối pin LFP 60,13 kWh (đo SOH trực tiếp từ BMS), loại biển số (biển trắng gia đình thường nhỉnh hơn biển vàng kinh doanh cùng ODO) cùng gói phụ kiện đã trang bị (ghế da, sàn 5D, màn hình, phim cách nhiệt). Auto 28 cũng thu mua số lượng lớn cho đối tác vận tải cần xoay vòng vốn nhanh.',
    valueDrivers: ['Thu mua cả biển trắng & biển vàng dịch vụ', 'Đo SOH pin LFP 60,13 kWh minh bạch', 'Hỗ trợ đổi lên MPV 7 / VF 7 / VF 8'],
    criteria: [
      'Xác minh hồ sơ xe mua pin chính hãng, kiểm tra chỉ số SOH pin thực tế qua cổng chẩn đoán BMS và lịch sử sạc nhanh DC.',
      'Đánh giá đúng thực tế ODO và tình trạng nội thất 3 hàng ghế (7 chỗ), hệ thống điều hòa 2 giàn lạnh và cửa gió hàng ghế sau.',
      'Kiểm tra khung gầm, hệ thống treo sau chịu tải, lốp xe và thân vỏ nguyên bản không cấn đụng.',
      'Hỗ trợ nhanh cả xe cá nhân biển trắng lẫn xe kinh doanh vận tải/biển vàng, bao gồm rút hồ sơ biển định danh.'
    ],
    faqs: [
      {
        q: 'Giá mua lại VinFast LIMO Green cũ đời 2025–2027 tại Auto 28 bao nhiêu?',
        a: 'Với VinFast LIMO Green xe mua pin đời 2027 ODO dưới 10.000 km, khung giá mua lại tại Auto 28 dao động 450 – 550 triệu VNĐ (đời 2026 từ 423 – 517 triệu VNĐ, đời 2025 từ 396 – 484 triệu VNĐ) tùy thực tế thân vỏ, lịch sử sạc và gói phụ kiện đã trang bị.'
      },
      {
        q: 'Auto 28 có thu mua VinFast LIMO Green biển vàng chạy dịch vụ không?',
        a: 'Có. Auto 28 thu mua cả LIMO Green biển trắng cá nhân lẫn biển vàng kinh doanh dịch vụ, hỗ trợ đầy đủ thủ tục thu hồi biển số định danh, công chứng mua bán và tất toán khoản vay ngân hàng trong ngày.'
      },
      {
        q: 'Thời gian thẩm định và nhận tiền khi bán VinFast LIMO Green mất bao lâu?',
        a: 'Sau khi gửi thông tin online, bạn nhận khoảng giá trong 2 phút. Kỹ thuật viên đến kiểm định tận nhà miễn phí trong 30 – 60 phút và chuyển khoản 100% tiền mua xe ngay sau khi hoàn tất công chứng.'
      },
      {
        q: 'Giá mua lại LIMO Green cũ khác gì so với VinFast MPV 7 cũ?',
        a: 'Cả hai dùng chung nền tảng 7 chỗ và pin LFP 60,13 kWh (xe mua pin), nhưng VinFast MPV 7 hướng tới khách gia đình với trang bị ngoại thất và nội thất cao cấp hơn nên khung giá mua lại MPV 7 thường nhỉnh hơn LIMO Green cùng ODO khoảng 10 – 25 triệu VNĐ.'
      },
      {
        q: 'Xe LIMO Green chạy dịch vụ ODO trên 50.000 km hoặc đang vay trả góp có bán nhanh được không?',
        a: 'Hoàn toàn được. Miễn xe không đâm đụng khung gầm, không ngập nước và còn SOH pin tốt, Auto 28 định giá thu mua công khai theo ODO thực tế và ứng vốn tất toán toàn bộ dư nợ ngân hàng trong vòng 1 giờ để bạn nhận phần chênh lệch ngay.'
      }
    ]
  },
  'mpv': {
    name: 'VinFast MPV 7',
    segment: 'MPV 7 chỗ điện đa dụng gia đình',
    isGas: false,
    title: 'Bán VinFast MPV 7 Cũ – Giá Mua Lại 460–550Tr | Auto 28',
    metaDesc: 'Bán VinFast MPV 7 (MPV7) cũ tận nhà tại TP.HCM, giá mua lại 460–550 triệu VNĐ tùy đời 2026–2027 & ODO. Định giá nhanh 2 phút, giải ngân 100% trong 30 phút.',
    h1Html: 'Bán &amp; Định Giá VinFast MPV 7 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua xe điện 7 chỗ VinFast MPV 7 (VF MPV 7 / MPV7) cũ lướt tận nhà tại TP.HCM, Bình Dương, Đồng Nai. Khung giá mua lại dự kiến 460 – 550 triệu VNĐ (đời 2026–2027, xe mua pin). Hỗ trợ tất toán ngân hàng 1 giờ và thu hồi biển định danh trọn gói.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast MPV 7 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast MPV 7 (MPV7) 7 chỗ cũ lướt',
    serviceDesc: 'Thu mua xe điện 7 chỗ VinFast MPV 7 (MPV7) cũ đời 2026–2027 tận nhà tại TP.HCM và miền Nam với khung giá mua lại 390 – 550 triệu VNĐ, thẩm định 176 hạng mục miễn phí, giải ngân 30 phút.',
    yearRange: '2026–2027',
    years: ['2027', '2026'],
    defaultYear: '2027',
    subtitle: 'Áp dụng xe đời 2027, ODO dưới 10.000 km',
    lifecycleNote: 'Vòng đời sản xuất: VinFast VF MPV 7 (MPV7) chính thức ra mắt ngày 20/01/2026, bắt đầu bàn giao tháng 02/2026 và đang tiếp tục sản xuất (đời 2026 – 2027).',
    yearRows: [
      { label: 'Đời 2027', mult: 1.0 },
      { label: 'Đời 2026', mult: 0.94 }
    ],
    base: { min: 460, max: 550 },
    related: ['limo', 'vf6', 'vf7'],
    answerFirst: 'Auto 28 chuyên thu mua xe điện 7 chỗ VinFast MPV 7 (MPV7) cũ lướt (đời 2026–2027, xe mua pin chính hãng) với khung giá mua lại 390 – 550 triệu VNĐ tại TP.HCM, Bình Dương, Đồng Nai, Long An. Kiểm định 176 hạng mục tận nhà miễn phí, nhận đủ 100% tiền chuyển khoản trong 30 phút.',
    buybackFormula: 'Do nguồn cung xe lướt trên thị trường còn rất khan hiếm, nhu cầu bán MPV 7 cũ (VF MPV 7 / MPV7) tại Auto 28 luôn được ưu tiên quỹ thu mua cao hơn thị trường 10 – 20 triệu VNĐ. Giá mua lại MPV 7 cũ được tính từ khung chuẩn đời 2026–2027 nhân hệ số ODO thực tế, kết hợp chỉ số SOH khối pin LFP 60,13 kWh (xe mua pin), tình trạng nội thất da 3 hàng ghế và gói phụ kiện gia đình đã lắp (phim 3M, thảm sàn, camera hành trình). Chủ xe muốn thu cũ đổi mới (trade-in) sang VF 7, VF 8 hoặc VF 9 được xử lý song song ngay trong ngày.',
    valueDrivers: ['Quỹ thu mua ưu tiên cao hơn thị trường 10–20Tr', 'Định giá công khai cho cả VF MPV 7 / MPV7 đời 2026–2027', 'Hỗ trợ tất toán bank 1h & trade-in lên VF 7/VF 8'],
    criteria: [
      'Đọc dung lượng pin thực tế (SOH) khối pin LFP 60,13 kWh qua hệ thống BMS chính hãng và kiểm tra chứng từ xe mua pin đầy đủ.',
      'Kiểm tra vận hành toàn bộ 3 hàng ghế 7 chỗ, hệ thống làm mát khoang hành khách, màn hình trung tâm và các cảm biến an toàn.',
      'Đo sơn zin thân vỏ bằng máy vi kế, kiểm tra gầm bảo vệ khối pin không trầy móp do leo lề hoặc ngập nước.',
      'Hỗ trợ trọn gói thủ tục tất toán ngân hàng trong 1 giờ và sang tên thu hồi biển định danh đúng quy định Thông tư 79/2024/TT-BCA.'
    ],
    faqs: [
      {
        q: 'Giá mua lại xe VinFast MPV 7 (MPV7) cũ tại Auto 28 hiện nay bao nhiêu?',
        a: 'VinFast MPV 7 (MPV7) đời 2027 xe mua pin ODO dưới 10.000 km được Auto 28 định giá mua lại trong khoảng 460 – 550 triệu VNĐ (đời 2026 từ 432 – 517 triệu VNĐ; ODO 10.000 – 30.000 km từ 411 – 523 triệu VNĐ), tùy tình trạng thân vỏ, nội thất và phụ kiện đi kèm.'
      },
      {
        q: 'Bán xe VinFast MPV 7 cũ có cần giữ lại biển số định danh không?',
        a: 'Theo quy định hiện hành, biển số định danh thuộc về chủ xe cũ. Auto 28 hỗ trợ thực hiện trọn gói thủ tục thu hồi đăng ký và biển số định danh nhanh chóng để bạn dễ dàng đăng ký sang xe mới.'
      },
      {
        q: 'Auto 28 có hỗ trợ đến tận nhà ở các tỉnh miền Nam để thu mua VinFast MPV 7 không?',
        a: 'Có. Đội ngũ kỹ thuật viên Auto 28 phục vụ thẩm định và thu mua tận nhà 24/7 tại TP.HCM, Bình Dương, Đồng Nai, Long An, Bà Rịa - Vũng Tàu, Tây Ninh và các tỉnh miền Tây mà không thu phí đi lại.'
      },
      {
        q: 'Bán lại VinFast MPV 7 cũ sau 6–12 tháng mất giá bao nhiêu và giá mua lại tính thế nào?',
        a: 'Do thuộc nhóm MPV điện 7 chỗ gia đình thế hệ mới rất ít xe lướt trên thị trường, VinFast MPV 7 cũ thường giữ giá ở mức 75% – 85% so với giá lăn bánh ban đầu trong năm đầu tiên. Auto 28 tính giá mua lại dựa trên đời xe 2026–2027, ODO thực tế, chỉ số pin SOH và cộng thêm giá trị phụ kiện gia đình đã lắp.'
      },
      {
        q: 'Bán VinFast MPV 7 cũ đang vay trả góp hoặc thu cũ đổi mới (trade-in) sang VF 7, VF 8 có được không?',
        a: 'Hoàn toàn được. Auto 28 ứng vốn tất toán 100% dư nợ ngân hàng trong 1 giờ để rút cà vẹt gốc giải chấp, đồng thời hỗ trợ thu cũ đổi mới từ MPV 7 sang VF 7, VF 8 hoặc VF 9 sẵn kho với ưu đãi định giá cao nhất và hỗ trợ vay 70%.'
      }
    ]
  },
  'lux-a': {
    name: 'VinFast Lux A2.0',
    segment: 'Sedan hạng E động cơ 2.0L Turbo',
    isGas: true,
    title: 'Bán VinFast Lux A2.0 Cũ – Giá 380–480Tr | Auto 28',
    metaDesc: 'Bán xe VinFast Lux A2.0 cũ (Base, Plus, Premium đời 2019–2022) tận nhà TP.HCM, giá mua lại 380–480 triệu VNĐ. Định giá nhanh 2 phút, giải ngân trong 30 phút.',
    h1Html: 'Bán &amp; Định Giá VinFast Lux A2.0 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua xe xăng VinFast Lux A2.0 cũ lướt (Base Tiêu Chuẩn, Plus Nâng Cao, Premium Cao Cấp đời 2019–2022) tận nhà TP.HCM và miền Nam. Khung giá mua lại dự kiến 380 – 480 triệu VNĐ, giải ngân chuyển khoản ngay 5 phút.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast Lux A2.0 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast Lux A2.0 cũ',
    serviceDesc: 'Thu mua xe xăng VinFast Lux A2.0 cũ đời 2019–2022 (Base, Plus, Premium) tận nhà TP.HCM với khung giá mua lại 325 – 480 triệu VNĐ, giải ngân trong 30 phút.',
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
    answerFirst: 'Auto 28 chuyên thu mua xe xăng VinFast Lux A2.0 cũ lướt (đủ 3 bản Base Tiêu Chuẩn, Plus Nâng Cao, Premium Cao Cấp đời 2019–2022) với giá mua lại từ 325 – 480 triệu VNĐ. Kiểm tra động cơ 2.0L Turbo & hộp số ZF 8 cấp tận nhà miễn phí, giải ngân ngay trong ngày.',
    buybackFormula: 'Là dòng sedan hạng E dùng khung gầm chuẩn Đức đã ngừng sản xuất từ 2022, VinFast Lux A2.0 có mặt bằng giá mua lại rất ổn định nhờ lượng người săn xe đẹp lớn. Auto 28 tách biệt rõ giá mua lại theo 3 phiên bản Base / Plus / Premium (chênh tới 50–75 triệu giữa Base và Premium da Nappa 228 HP), ưu tiên cộng thêm 15 – 20 triệu cho xe đời 2021–2022 đi dưới 40.000 km, full lịch sử hãng và chưa từng tháo mở máy móc.',
    valueDrivers: ['Định giá sát 3 bản Base / Plus / Premium', 'Cộng thêm 15–20Tr cho xe đẹp ODO < 40.000 km', 'Thu cũ đổi mới sang xe điện VF 6/VF 7/VF 8'],
    criteria: [
      'Định giá tách biệt chuẩn xác 3 phiên bản: Tiêu Chuẩn (174 HP), Nâng Cao Plus (cốp điện, cảm biến trước, rèm che nắng) và Cao Cấp Premium (228 HP, da Nappa, camera 360).',
      'Kiểm tra động cơ 2.0L Turbo (công nghệ BMW N20) không rò dầu nắp giàn cò, két làm mát dầu và hoạt động mượt của hộp số tự động ZF 8 cấp.',
      'Kiểm tra khung gầm chuẩn Đức, thước lái, hệ thống treo và các đường keo chỉ nắp capo/cửa/cốp nguyên bản 100%.',
      'Xe đời 2021–2022 odo chuẩn dưới 40.000 km, full lịch sử bảo dưỡng hãng VinFast luôn được thu mua cao hơn thị trường 15 – 20 triệu VNĐ.'
    ],
    faqs: [
      {
        q: 'Giá mua lại VinFast Lux A2.0 bản Tiêu Chuẩn, Plus và Premium chênh nhau bao nhiêu?',
        a: 'Cùng năm sản xuất và ODO tương đương, bản Lux A2.0 Plus thường có giá mua lại cao hơn bản Tiêu Chuẩn 25 – 35 triệu VNĐ, và bản Cao Cấp Premium (228 HP, nội thất da Nappa) cao hơn bản Tiêu Chuẩn từ 50 – 75 triệu VNĐ.'
      },
      {
        q: 'VinFast Lux A2.0 đã độ đèn bi-LED, màn hình Android hoặc phanh hiệu năng cao có được cộng giá không?',
        a: 'Auto 28 ưu tiên giữ nguyên kết cấu an toàn đăng kiểm; các nâng cấp thẩm mỹ/tiện ích hợp chuẩn đăng kiểm và đồ zin theo xe còn đầy đủ sẽ giúp chiếc Lux A2.0 của bạn đạt mức giá thu mua tốt nhất.'
      },
      {
        q: 'Xe Lux A2.0 đời 2019–2022 odo trên 60.000 km Auto 28 có thu mua không?',
        a: 'Có. Miễn xe cam kết không đâm đụng ảnh hưởng khung gầm, không ngập nước thủy kích và máy móc hộp số nguyên bản, Auto 28 thu mua tất cả đời Lux A2.0 từ 2019 đến 2022 với mức giá cạnh tranh nhất thị trường.'
      },
      {
        q: 'Bán xe Lux A2.0 cũ hiện nay có dễ mất giá nữa không?',
        a: 'Lux A2.0 đã qua giai đoạn khấu hao mạnh nhất và đang giữ mặt bằng giá mua lại rất ổn định trong phân khúc sedan dưới 500 triệu. Đặc biệt xe còn bảo hành chính hãng VinFast 10 năm / 200.000 km (đến 2029–2032) luôn thanh khoản nhanh trong ngày.'
      },
      {
        q: 'Chủ xe Lux A2.0 muốn thu cũ đổi mới (trade-in) sang xe điện VF 7 hoặc VF 8 có ưu đãi gì?',
        a: 'Khách hàng đổi Lux A2.0 sang các dòng xe điện VinFast lướt (VF 6, VF 7, VF 8, MPV 7) tại Auto 28 được ưu tiên khung giá mua lại cao nhất, hỗ trợ làm trọn gói hồ sơ rút biển định danh và vay trả góp 70% phần chênh lệch.'
      }
    ]
  },
  'lux-sa': {
    name: 'VinFast Lux SA2.0',
    segment: 'SUV 7 chỗ gầm cao 2.0L Turbo',
    isGas: true,
    title: 'Bán VinFast Lux SA2.0 Cũ – Giá 310–540Tr | Auto 28',
    metaDesc: 'Bán xe VinFast Lux SA2.0 cũ (Base, Plus, Premium AWD 2019–2022) tận nhà TP.HCM, giá mua lại 310–540 triệu VNĐ. Xem xe tận nơi 0đ, chuyển khoản ngay 5 phút.',
    h1Html: 'Bán &amp; Định Giá VinFast Lux SA2.0 Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua SUV 7 chỗ VinFast Lux SA2.0 cũ lướt (Base, Plus, Premium 2 cầu AWD đời 2019–2022) tận nhà tại TP.HCM và các tỉnh miền Nam. Khung giá mua lại dự kiến 310 – 540 triệu VNĐ, giải ngân 100% trong 30 phút.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast Lux SA2.0 Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast Lux SA2.0 7 chỗ cũ',
    serviceDesc: 'Thu mua SUV 7 chỗ VinFast Lux SA2.0 cũ đời 2019–2022 (Base, Plus, Premium AWD) tận nhà TP.HCM với khung giá mua lại 265 – 540 triệu VNĐ, thanh toán ngay 5 phút.',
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
    answerFirst: 'Auto 28 thu mua SUV 7 chỗ VinFast Lux SA2.0 cũ (Tiêu Chuẩn, Nâng Cao Plus, Cao Cấp Premium 2 cầu AWD đời 2019–2022) với khung giá mua lại 265 – 540 triệu VNĐ tại TP.HCM & các tỉnh lân cận. Xem xe tận nơi 0đ, chuyển khoản 100% trong 30 phút.',
    buybackFormula: 'Khung giá mua lại VinFast Lux SA2.0 cũ chênh lệch mạnh nhất theo phiên bản: bản Cao Cấp Premium 2 cầu AWD (mâm 20 inch, da Nappa nâu/be, treo khí nén sau) có giá mua lại vượt trội so với bản Base và Plus cầu sau. Auto 28 kiểm tra kỹ bầu hơi cầu sau, động cơ 2.0L Turbo 228 HP, hộp số ZF 8 cấp và lịch sử bảo dưỡng chính hãng để trả sát giá trị cao nhất cho xe gia đình giữ gìn kỹ.',
    valueDrivers: ['Định giá vượt trội cho bản Premium AWD Nappa', 'Thu mua tận nhà toàn khu vực miền Nam', 'Trade-in lên VF 8 / VF 9 / MPV 7 nhanh trong ngày'],
    criteria: [
      'Phân loại chuẩn xác 3 phiên bản: Base RWD, Plus RWD và Premium 2 cầu AWD (mâm 20 inch, da Nappa, cốp điện, camera 360, hệ thống treo khí nén sau).',
      'Kiểm tra hệ thống treo khí nén cầu sau (trên bản Premium), bầu hơi giảm xóc, động cơ 2.0L Turbo 228 mã lực và hộp số ZF 8 cấp.',
      'Kiểm tra khung gầm nguyên bản, keo chỉ, không thủy kích/ngập nước và xác thực ODO thực tế qua lịch sử bảo dưỡng hãng.',
      'Xe gia đình một chủ từ đầu, nội thất da Nappa màu nâu/be còn đẹp và đủ 2 chìa khóa được cộng biên độ giá thu mua ưu tiên.'
    ],
    faqs: [
      {
        q: 'Khung giá mua lại VinFast Lux SA2.0 cũ đời 2019–2022 tại Auto 28 là bao nhiêu?',
        a: 'Giá mua lại VinFast Lux SA2.0 tại Auto 28 dao động từ 310 – 540 triệu VNĐ (mốc chuẩn đời 2022) tùy thuộc vào phiên bản Tiêu Chuẩn, Plus hay Cao Cấp Premium 2 cầu AWD và tình trạng ODO thực tế.'
      },
      {
        q: 'Tôi muốn đổi VinFast Lux SA2.0 xăng lên đời xe điện VF 8 hoặc VF 9 có ưu đãi gì?',
        a: 'Khi thu cũ đổi mới từ Lux SA2.0 lên các dòng xe điện VinFast lướt tại Auto 28, bạn được cộng thêm ưu đãi định giá thu mua tối ưu, hỗ trợ làm song song thủ tục sang tên và giữ nguyên lịch sử chăm sóc tại showroom.'
      },
      {
        q: 'Xe Lux SA2.0 đang ở Đồng Nai, Bình Dương hoặc các tỉnh miền Tây có bán được tận nhà không?',
        a: 'Có. Auto 28 cử chuyên viên xuống tận nhà thẩm định miễn phí, ký công chứng tại văn phòng công chứng địa phương, chuyển khoản đủ 100% rồi mới nhận xe về showroom.'
      },
      {
        q: 'Giá mua lại Lux SA2.0 bản Premium AWD và bản Tiêu Chuẩn chênh nhau bao nhiêu?',
        a: 'Cùng năm sản xuất và ODO tương đương, bản Lux SA2.0 Cao Cấp Premium 2 cầu AWD (da Nappa, mâm 20 inch, camera 360) thường có giá mua lại cao hơn bản Tiêu Chuẩn từ 80 – 130 triệu VNĐ.'
      },
      {
        q: 'Xe Lux SA2.0 đã thay bầu hơi giảm xóc hoặc bảo dưỡng lớn tại hãng có ảnh hưởng giá bán không?',
        a: 'Không những không bị trừ giá mà xe có hóa đơn thay thế phụ tùng chính hãng định kỳ tại xưởng VinFast còn giúp chứng minh lịch sử chăm sóc tốt, giữ mức giá mua lại cao và chốt giao dịch nhanh hơn.'
      }
    ]
  },
  'fadil': {
    name: 'VinFast Fadil',
    segment: 'Hatchback hạng A động cơ 1.4L',
    isGas: true,
    title: 'Bán VinFast Fadil Cũ – Giá Mua Lại 210–260Tr | Auto 28',
    metaDesc: 'Bán xe VinFast Fadil cũ (Base, Nâng Cao, Cao Cấp đời 2019–2022) tận nhà TP.HCM, giá mua lại 210–260 triệu VNĐ. Thẩm định tận nhà 0đ, thu cũ đổi mới ưu đãi.',
    h1Html: 'Bán &amp; Định Giá VinFast Fadil Cũ Trong 2 Phút –<br><span class="text-gradient">Giá Mua Lại Cao Hơn Thị Trường 10-20 Triệu.</span>',
    heroSub: 'Auto 28 chuyên thu mua xe VinFast Fadil cũ lướt (Tiêu Chuẩn Base, Nâng Cao Plus, Cao Cấp đời 2019–2022) tận nhà TP.HCM, Bình Dương, Đồng Nai. Khung giá mua lại dự kiến 210 – 260 triệu VNĐ, hỗ trợ thu cũ đổi mới sang VF 3 / VF 5 Plus.',
    serviceName: 'Dịch Vụ Định Giá & Thu Mua Xe VinFast Fadil Cũ Giá Cao',
    serviceType: 'Thu mua và định giá xe VinFast Fadil cũ',
    serviceDesc: 'Thu mua xe VinFast Fadil cũ đời 2019–2022 (Tiêu Chuẩn, Nâng Cao, Cao Cấp) tận nhà TP.HCM với khung giá mua lại 180 – 260 triệu VNĐ, hỗ trợ thu cũ đổi mới nhanh.',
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
    answerFirst: 'Auto 28 thu mua xe VinFast Fadil cũ (bản Tiêu Chuẩn Base, Nâng Cao Plus, Cao Cấp đời 2019–2022) với giá mua lại từ 180 – 260 triệu VNĐ tại TP.HCM, Bình Dương, Đồng Nai, Long An. Kiểm định nhanh tận nhà miễn phí, thanh toán 100% trong 30 phút.',
    buybackFormula: 'VinFast Fadil là mẫu hatchback hạng A giữ giá top đầu thị trường xe cũ Việt Nam nhờ động cơ 1.4L bền bỉ và khung gầm chắc chắn. Giá mua lại Fadil cũ tại Auto 28 phân tách rõ 3 bản Base / Nâng Cao / Cao Cấp (6 túi khí, điều hòa tự động), cộng thêm 10 – 15 triệu cho xe nữ đi kỹ, ODO dưới 40.000 km, hộp số CVT êm mượt và hỗ trợ đổi thẳng sang xe điện VF 3 / VF 5 Plus với mức bù thấp nhất.',
    valueDrivers: ['Giữ giá top đầu phân khúc hạng A', 'Cộng 10–15Tr cho xe gia đình ODO < 40.000 km', 'Trade-in thẳng sang VF 3 / VF 5 Plus'],
    criteria: [
      'Xác minh chính xác phiên bản Base, Nâng Cao (Plus) và Cao Cấp (6 túi khí, điều hòa tự động, cảm biến lùi, đèn hậu LED).',
      'Kiểm tra động cơ 1.4L 4 xy-lanh nguyên bản, hộp số tự động vô cấp CVT vận hành êm ái không giật số và lịch sử thay dầu hộp số định kỳ.',
      'Kiểm tra thân vỏ, keo chỉ nguyên zin 4 cửa/capo/cốp, khung gầm không đâm va và chưa từng chạy dịch vụ cường độ cao.',
      'Xe nữ đi kỹ, ODO thấp dưới 40.000 km, biển số TP.HCM/tỉnh sạch pháp lý được thu mua cao hơn thị trường tự do 10 – 15 triệu VNĐ.'
    ],
    faqs: [
      {
        q: 'VinFast Fadil đời 2019–2022 hiện có giá mua lại tại Auto 28 là bao nhiêu?',
        a: 'Auto 28 thu mua VinFast Fadil đời 2019–2022 với khung giá mua lại từ 210 – 260 triệu VNĐ (mốc chuẩn đời 2022, ODO thấp) tùy phiên bản Tiêu Chuẩn, Nâng Cao hay Cao Cấp và tình trạng sơn zin, nội thất thực tế.'
      },
      {
        q: 'Bán xe VinFast Fadil để lên đời VinFast VF 3 hoặc VF 5 Plus có được hỗ trợ thu cũ đổi mới không?',
        a: 'Có. Rất nhiều chủ xe Fadil đang đổi sang VF 3 hoặc VF 5 Plus tại Auto 28. Bạn chỉ cần bù phần chênh lệch (hoặc kết hợp vay trả góp ngân hàng 70%) và nhận xe mới ngay trong ngày.'
      },
      {
        q: 'Hồ sơ bán xe VinFast Fadil chính chủ cần những giấy tờ gì?',
        a: 'Bạn chỉ cần chuẩn bị Cà vẹt xe bản gốc, Sổ đăng kiểm còn hạn, CCCD gắn chip của chủ xe và Giấy đăng ký kết hôn (hoặc Giấy xác nhận tình trạng độc thân). Auto 28 lo trọn gói lịch công chứng và thủ tục thu hồi biển số.'
      },
      {
        q: 'Giá mua lại Fadil bản Cao Cấp và bản Tiêu Chuẩn (Base) chênh lệch bao nhiêu?',
        a: 'Ở cùng đời và ODO tương đương, bản Fadil Cao Cấp (6 túi khí, điều hòa tự động, đèn LED) thường có giá mua lại cao hơn bản Tiêu Chuẩn từ 15 – 25 triệu VNĐ, còn bản Nâng Cao (Plus) nhỉnh hơn 8 – 15 triệu VNĐ.'
      },
      {
        q: 'Xe Fadil biển số tỉnh khi bán tại TP.HCM có bị trừ phí rút hồ sơ nhiều không?',
        a: 'Không. Auto 28 định giá thu mua minh bạch theo chất lượng xe thực tế và tự xử lý trọn gói thủ tục thu hồi đăng ký – biển số định danh liên tỉnh mà không ép trừ chi phí vô lý của chủ xe.'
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

function formatOgImage(url) {
  if (!url || url.includes('og-banner')) return DEFAULT_OG_BANNER;
  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    const clean = url.replace(/\/upload\/(?:[^\/]+\/)?(v\d+\/)/, '/upload/$1');
    return clean.replace('/upload/', '/upload/w_1200,h_630,c_fill,g_auto,f_jpg,q_auto/');
  }
  return url;
}

function escapeHtmlAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildValuationHubSectionHtml() {
  const cardsHtml = Object.entries(MODELS).map(([slug, m]) => {
    const badge = m.isGas ? '⛽ Xe xăng' : '⚡ Xe điện';
    const priceLabel = formatPriceRange(m.base.min, m.base.max) + ' VNĐ';
    return `                <a href="/dinh-gia-${slug}" style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.45rem; padding: 1.15rem 1.25rem; background: #F8FAFC; border: 1px solid #E1E9F6; border-radius: 18px; text-decoration: none; transition: transform 0.2s ease, box-shadow 0.2s ease; min-height: 48px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                        <strong style="font-family: var(--font-display); font-size: 1rem; color: #020B14;">Bán ${m.name} cũ</strong>
                        <span style="font-size: 0.72rem; font-weight: 700; color: #2563EB; background: rgba(37,99,235,0.08); padding: 0.2rem 0.55rem; border-radius: 9999px; white-space: nowrap;">${badge}</span>
                    </div>
                    <div style="font-size: 0.82rem; color: #334155;">${m.segment} · Đời ${m.yearRange}</div>
                    <div style="font-family: var(--font-display); font-size: 0.92rem; font-weight: 800; color: #1D4ED8;">Giá mua lại: ${priceLabel} ➜</div>
                </a>`;
  }).join('\n');

  return `    <!-- 📊 SECTION 1B: DANH MỤC ĐỊNH GIÁ 12 DÒNG XE VINFAST (HUB INTERNAL LINKS & GEO 2027) -->
    <section id="valuation-model-hub" class="reveal" style="max-width: 1120px; margin: 0 auto; padding: 2rem 1.5rem;">
        <div style="background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid #E1E9F6; border-radius: 28px; padding: 2rem 1.75rem; box-shadow: 0 16px 36px -14px rgba(37, 99, 235, 0.08);">
            <div style="text-align: center; max-width: 50rem; margin: 0 auto 1.75rem;">
                <span class="hero__badge" style="background: rgba(37,99,235,0.08); color: #2563EB; border: 1px solid rgba(37,99,235,0.18);">BẢNG GIÁ MUA LẠI CHUYÊN BIỆT 2027</span>
                <h2 style="font-family: var(--font-display); font-size: clamp(1.5rem, 3.2vw, 2.1rem); font-weight: 900; color: #020B14; letter-spacing: -0.03em; margin: 0.65rem 0 0.5rem;">Bảng Giá Mua Lại &amp; Thu Mua 12 Dòng Xe VinFast Cũ</h2>
                <p style="font-size: 0.95rem; color: #1E293B; line-height: 1.6;">Chọn đúng dòng xe VinFast của bạn để xem bảng khung giá mua lại theo từng năm sản xuất, mốc ODO thực tế, tiêu chí thẩm định riêng và ưu đãi thu cũ đổi mới (trade-in) tại Auto 28.</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.9rem;">
${cardsHtml}
            </div>

            <div style="margin-top: 1.75rem; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 22px; padding: 1.5rem;">
                <h3 style="font-family: var(--font-display); font-size: 1.15rem; font-weight: 800; color: #020B14; margin-bottom: 0.65rem;">Cách Auto 28 Tính Giá Mua Lại Xe VinFast Cũ &amp; Thu Cũ Đổi Mới (Trade-in)</h3>
                <p style="font-size: 0.92rem; color: #1E293B; line-height: 1.65; margin-bottom: 0.95rem;">Khác với các đơn vị báo giá ảo rồi ép trừ khi xem xe, Auto 28 công khai khung giá mua lại dựa trên 4 tiêu chí kiểm chứng được: <strong>đời xe đúng vòng đời sản xuất</strong>, <strong>số ODO thực tế</strong>, <strong>tình trạng pin SOH đo từ BMS</strong> (tách riêng xe mua pin và xe thuê pin) cùng <strong>chất lượng khung gầm, sơn zin và phụ kiện nâng cấp</strong>. Khách hàng thu cũ đổi mới (trade-in) sang xe khác tại kho Auto 28 được ưu tiên định giá sát trần và hỗ trợ vay ngân hàng đến 70% phần chênh lệch trong ngày.</p>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.75rem;">
                    <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; padding: 0.9rem 1rem;">
                        <div style="font-weight: 800; color: #1D4ED8; font-size: 0.88rem; margin-bottom: 0.25rem;">1. Khấu Hao Đời Xe &amp; ODO</div>
                        <div style="font-size: 0.83rem; color: #334155; line-height: 1.5;">Tính theo từng năm sản xuất thực tế và mốc ODO (&lt;10k, 10–30k, 30–60k km), ưu tiên xe gia đình 1 chủ.</div>
                    </div>
                    <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; padding: 0.9rem 1rem;">
                        <div style="font-weight: 800; color: #1D4ED8; font-size: 0.88rem; margin-bottom: 0.25rem;">2. SOH Pin &amp; Xe Mua Pin</div>
                        <div style="font-size: 0.83rem; color: #334155; line-height: 1.5;">Đọc SOH thực tế bằng máy chẩn đoán OBD-II; thu mua trọn gói cả xe mua pin lẫn xe thuê pin.</div>
                    </div>
                    <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; padding: 0.9rem 1rem;">
                        <div style="font-weight: 800; color: #1D4ED8; font-size: 0.88rem; margin-bottom: 0.25rem;">3. Cộng Giá Trị Phụ Kiện</div>
                        <div style="font-size: 0.83rem; color: #334155; line-height: 1.5;">Ghi nhận cộng thêm giá trị phim 3M, ghế da, camera 360, màn hình và bảo hiểm vật chất còn hạn.</div>
                    </div>
                    <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; padding: 0.9rem 1rem;">
                        <div style="font-weight: 800; color: #1D4ED8; font-size: 0.88rem; margin-bottom: 0.25rem;">4. Trade-in &amp; Tất Toán 1 Giờ</div>
                        <div style="font-size: 0.83rem; color: #334155; line-height: 1.5;">Ứng vốn tất toán ngân hàng trong 1h, làm song song thủ tục đổi xe cũ lấy xe mới trong 1 buổi.</div>
                    </div>
                </div>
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

  const driversHtml = m.valueDrivers.map(d =>
    `                    <span style="display: inline-flex; align-items: center; padding: 0.35rem 0.8rem; border-radius: 9999px; background: #FFFFFF; border: 1px solid #BFDBFE; color: #1D4ED8; font-size: 0.82rem; font-weight: 700;">✓ ${d}</span>`
  ).join('\n');

  const criteriaHtml = m.criteria.map(c => `                    <li style="margin-bottom: 0.6rem; color: #1E293B; line-height: 1.6;">${c}</li>`).join('\n');

  const relatedLinksHtml = m.related.map(rSlug => {
    const rm = MODELS[rSlug];
    return `                <a href="/dinh-gia-${rSlug}" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0.5rem 1rem; border-radius: 9999px; background: #F8FAFC; border: 1px solid #CBD5E1; color: #020B14; font-weight: 700; font-size: 0.85rem; text-decoration: none;">Bán &amp; định giá ${rm.name}</a>`;
  }).join('\n');
  const compareTarget = COMPARE_SLUG_MAP[slug] || { url: '/so-sanh-xe', label: 'So sánh phiên bản xe VinFast' };

  return `    <!-- 📊 SECTION 1B: BẢNG GIÁ MUA LẠI & TIÊU CHÍ THẨM ĐỊNH RIÊNG CHO ${m.name.toUpperCase()} (SEO & GEO 2027) -->
    <section id="model-valuation-guide" class="reveal" style="max-width: 1080px; margin: 0 auto; padding: 2rem 1.5rem;">
        <div style="background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid #E1E9F6; border-radius: 28px; padding: 2rem 1.75rem; box-shadow: 0 16px 36px -14px rgba(37, 99, 235, 0.08);">
            <span class="hero__badge" style="background: rgba(37,99,235,0.08); color: #2563EB; border: 1px solid rgba(37,99,235,0.18);">CHUYÊN MỤC GIÁ MUA LẠI ${m.name.toUpperCase()}</span>
            <h2 style="font-family: var(--font-display); font-size: clamp(1.45rem, 3vw, 2rem); font-weight: 900; color: #020B14; letter-spacing: -0.03em; margin: 0.65rem 0 0.75rem;">Bảng Giá Mua Lại &amp; Thu Mua ${m.name} Cũ Theo Đời Xe &amp; ODO (2027)</h2>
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
            <p style="font-size: 0.84rem; color: #334155; line-height: 1.55; margin-bottom: 1.45rem;">📌 ${m.lifecycleNote}</p>

            <div style="background: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 20px; padding: 1.35rem 1.5rem; margin-bottom: 1.25rem;">
                <h3 style="font-family: var(--font-display); font-size: 1.12rem; font-weight: 800; color: #020B14; margin-bottom: 0.6rem;">Cách Tính Giá Mua Lại ${m.name} Cũ &amp; Thu Cũ Đổi Mới (Trade-in)</h3>
                <p style="font-size: 0.93rem; color: #1E293B; line-height: 1.65; margin-bottom: 0.9rem;">${m.buybackFormula}</p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
${driversHtml}
                </div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 20px; padding: 1.35rem 1.5rem; margin-bottom: 1.5rem;">
                <h3 style="font-family: var(--font-display); font-size: 1.12rem; font-weight: 800; color: #020B14; margin-bottom: 0.75rem;">4 Tiêu Chí Thẩm Định Quyết Định Giá Mua Lại ${m.name} Tại Auto 28</h3>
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

function buildFaqHtml(heading, faqs) {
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
            <h2>${heading}</h2>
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
  const cfg = model || HUB_CONFIG;

  if (cfg.title.length > 60) {
    throw new Error(`Title exceeds 60 chars (${cfg.title.length}) on ${fileName}: ${cfg.title}`);
  }
  if (cfg.metaDesc.length > 160) {
    throw new Error(`Meta description exceeds 160 chars (${cfg.metaDesc.length}) on ${fileName}: ${cfg.metaDesc}`);
  }

  // 1. Sync <title>, meta description, OG & Twitter titles/descriptions + 1200x630 OG image
  const safeTitle = escapeHtmlAttr(cfg.title);
  const safeDesc = escapeHtmlAttr(cfg.metaDesc);
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(/<meta\s+name="description"[\s\S]*?content="[^"]*"/i, `<meta name="description"\n        content="${safeDesc}"`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/i, `<meta property="og:title" content="${safeTitle}"`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/i, `<meta property="og:description" content="${safeDesc}"`);
  html = html.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"/i, `<meta property="og:image:alt" content="${safeTitle}"`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"/i, `<meta name="twitter:title" content="${safeTitle}"`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"/i, `<meta name="twitter:description" content="${safeDesc}"`);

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

  // 4. Update JSON-LD: 3-level BreadcrumbList, AutoDealer priceRange "$$", WebSite, Model-specific Service, verbatim FAQPage
  const ldRegex = /(<script\s+type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i;
  const ldMatch = html.match(ldRegex);
  if (ldMatch) {
    const schemaObj = JSON.parse(ldMatch[2]);
    let graph = Array.isArray(schemaObj['@graph']) ? schemaObj['@graph'] : [schemaObj];
    graph = graph.filter(n => n['@type'] !== 'HowTo' && n['@type'] !== 'WebSite');

    for (const node of graph) {
      const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
      if (types.includes('BreadcrumbList')) {
        if (model) {
          node['@id'] = `https://www.auto28.com.vn/dinh-gia-${slug}#breadcrumb`;
          node.itemListElement = [
            { '@type': 'ListItem', position: 1, name: 'Auto 28', item: 'https://www.auto28.com.vn/' },
            { '@type': 'ListItem', position: 2, name: HUB_CONFIG.breadcrumbName, item: 'https://www.auto28.com.vn/dinh-gia-ban-xe' },
            { '@type': 'ListItem', position: 3, name: `Bán & Định Giá ${model.name} Cũ`, item: `https://www.auto28.com.vn/dinh-gia-${slug}` }
          ];
        } else {
          node['@id'] = 'https://www.auto28.com.vn/dinh-gia-ban-xe#breadcrumb';
          node.itemListElement = [
            { '@type': 'ListItem', position: 1, name: 'Auto 28', item: 'https://www.auto28.com.vn/' },
            { '@type': 'ListItem', position: 2, name: HUB_CONFIG.breadcrumbName, item: 'https://www.auto28.com.vn/dinh-gia-ban-xe' }
          ];
        }
      }
      if (types.includes('AutoDealer')) {
        node.image = DEFAULT_OG_BANNER;
        node.priceRange = '$$';
        node.sameAs = SAME_AS_SCHEMA;
        node.areaServed = AREA_SERVED_SCHEMA;
        node.knowsAbout = KNOWS_ABOUT_SCHEMA;
      }
      if (types.includes('Service')) {
        node['@id'] = model
          ? `https://www.auto28.com.vn/dinh-gia-${slug}#service`
          : 'https://www.auto28.com.vn/dinh-gia-ban-xe#service';
        node.name = cfg.serviceName;
        node.serviceType = cfg.serviceType;
        node.description = cfg.serviceDesc;
      }
      if (types.includes('FAQPage')) {
        node.mainEntity = cfg.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }));
      }
    }

    const adIdx = graph.findIndex(n => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']]).includes('AutoDealer'));
    graph.splice(adIdx >= 0 ? adIdx + 1 : 0, 0, WEBSITE_SCHEMA_NODE);
    schemaObj['@graph'] = graph;
    const prettyJson = JSON.stringify(schemaObj, null, 2).split('\n').map(l => '    ' + l).join('\n');
    html = html.replace(ldRegex, (_, open, _body, close) => `${open}\n${prettyJson}\n    ${close}`);
  }

  // 5. Update non-blocking third-party pixel loader (PV dedup + 600ms timeout + early interaction trigger)
  html = html.replace(
    /\s*<!-- ⚡ NON-BLOCKING THIRD-PARTY TRACKING[\s\S]*?<\/script>/i,
    `\n${PIXEL_LOADER_SNIPPET}`
  );

  // 6. Sync Hero H1 & Hero Subtitle (consistent 2 Phút + keyword-rich)
  html = html.replace(
    /(<h1\s+class="hero__headline">)[\s\S]*?(<\/h1>)/i,
    `$1\n                    ${cfg.h1Html}\n                $2`
  );
  html = html.replace(
    /(<p\s+class="hero__sub">)[\s\S]*?(<\/p>)/i,
    `$1\n                    ${cfg.heroSub}\n                $2`
  );

  // 7. Insert or update unique valuation hub (ban-xe) or model valuation guide (12 model pages)
  html = html.replace(/\s*<!-- 📊 SECTION 1B:[\s\S]*?<\/section>\s*/i, '\n');
  const section1b = model ? buildModelGuideSectionHtml(slug, model) : buildValuationHubSectionHtml();
  html = html.replace(
    /(\s*<!-- 💎 SECTION 2:|\s*<section id="values")/,
    `\n\n${section1b}\n$1`
  );

  // 8. Sync static year dropdown, badge price/subtitle (all 13 pages, hub defaults to VF 8) & verbatim FAQs (all 13 pages)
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

  const faqHeading = model ? `Giải đáp thắc mắc khi bán xe ${model.name} cũ` : HUB_CONFIG.faqHeading;
  html = html.replace(
    /[ \t]*<section id="faq" class="faq">[\s\S]*?<\/section>/i,
    buildFaqHtml(faqHeading, cfg.faqs)
  );

  // 9. Fix SSR counters (avoid Googlebot seeing "0 Xe Đã Thu Mua"), standardize "Auto 28", "45+ xe", and heading hierarchy
  html = html.replace(
    /(<span\s+id="counter-cars"\s+class="counter-number">)[^<]*(<\/span>)/i,
    '$11.245$2'
  );
  html = html.replace(
    /(<span\s+id="counter-billion"\s+class="counter-number">)[^<]*(<\/span>)/i,
    '$150 Tỷ$2'
  );
  html = html.replace(/Tại sao nên bán xe cho Auto28\?/g, 'Tại sao nên bán xe cho Auto 28?');
  html = html.replace(/Hệ thống Showroom Auto28/g, 'Hệ thống Showroom Auto 28');
  html = html.replace(/đề\s*\n\s*xuất giá từ Auto28!/g, 'đề xuất giá từ Auto 28!');
  html = html.replace(/Auto28 định giá dựa trên/g, 'Auto 28 định giá dựa trên');
  html = html.replace(/Auto28\s*\n\s*sẽ chuyển khoản 100%/g, 'Auto 28 sẽ chuyển khoản 100%');
  html = html.replace(/anh em Auto28/g, 'anh em Auto 28');
  html = html.replace(/các bạn ở Auto28/g, 'các bạn ở Auto 28');
  html = html.replace(/xem hơn 38\+ xe tại showroom/g, 'xem hơn 45+ xe tại showroom');
  html = html.replace(
    /<h3(\s+style="font-family: var\(--font-display\); font-size: 1\.3rem; font-weight: 800; color: var\(--color-text-primary\); margin-bottom: 16px;">)\s*Khám Phá Thêm Dịch Vụ Tại Auto 28\s*<\/h3>/i,
    '<h2$1\n                Khám Phá Thêm Dịch Vụ Tại Auto 28\n            </h2>'
  );

  // 10. Sync Header Nav & Footer link to /so-sanh-xe (idempotent, matches src/components/nav.html & footer.html)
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

  // 11. Remove truly unused showroom scripts (keep hero-slideshow.js!), keep versions synced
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
  console.log(`✅ Synchronized ${updated.length} valuation pages to v2.9.8 (${updated.join(', ')})`);
}

main();
