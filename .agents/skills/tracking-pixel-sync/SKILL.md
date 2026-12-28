---
name: tracking-pixel-sync
description: >
  Kiểm tra, đồng bộ và chuẩn hóa toàn bộ hệ thống Tracking Pixels & Server-Side Conversion
  (GTM quản lý GA4 & Google Ads Enhanced Conversions, Consent Mode v2, Google Tag Gateway First-Party Mode,
  Meta Dataset/Pixel + CAPI + EMQ, TikTok Pixel + Events API 2.0, OpenAI / ChatGPT Ads Measurement Pixel oaiq + CAPI,
  chuẩn hóa SHA-256 E.164/digits-only theo từng nền tảng) trên TẤT CẢ 38 entry points công khai của dự án Auto 28 trước khi deploy.
  Kích hoạt khi: thêm pixel mới, sửa tag ID, cấu hình GTM/CAPI/Tag Gateway/OpenAI Pixel, sửa form/sự kiện chuyển đổi,
  hoặc thêm trang HTML mới.
---

# 🎯 Tracking Pixel, CAPI & First-Party Gateway 2026 — Auto 28
# Version: 2.1 | Chuẩn: Google Tag Gateway + Consent Mode v2 + Meta CAPI/EMQ + TikTok Events API 2.0 + OpenAI/ChatGPT Ads Pixel & CAPI (2026)

---

## 1. KHI NÀO KÍCH HOẠT

Bắt buộc chạy skill này khi:
- Thêm tracking pixel mới hoặc sửa ID (GTM, GA4, Google Ads, Meta Dataset/Pixel, TikTok Pixel, OpenAI/ChatGPT Ads `oaiq`).
- Cấu hình **Google Tag Gateway (First-Party Mode)**, **Server-Side GTM (sGTM)**, **Consent Mode v2**, **Meta CAPI**, **TikTok Events API 2.0**, hoặc **OpenAI Conversions API (`bzr.openai.com/v1/events`)**.
- Sửa logic gửi sự kiện trong [modules/tracking-pipeline.js](file:///Users/phanvu/Desktop/lading-page/modules/tracking-pipeline.js) hoặc form/CTA chuyển đổi.
- Tạo trang HTML công khai mới (`*.html`) hoặc chạy `build_landing.js`.
- Nhận cảnh báo "Tag not found", "Duplicate event", "Phone num format invalid", hoặc điểm EMQ < 8.5 từ nền tảng quảng cáo.

---

## 2. BỐI CẢNH ĐO LƯỜNG & QUYỀN RIÊNG TƯ 2026

> [!IMPORTANT]
> **Cập nhật 2025–2026 về Cookie & Privacy Sandbox:**
> - **Tháng 04/2025**: Google Chrome chính thức hủy kế hoạch khai tử Third-Party Cookies (chuyển sang mô hình người dùng tự chọn trong cài đặt).
> - **Tháng 10/2025**: Google khai tử phần lớn Privacy Sandbox Ad APIs (`Topics`, `Protected Audience`, `Attribution Reporting`, `IP Protection`); chỉ giữ hạ tầng `CHIPS`, `FedCM`, `Private State Tokens`.
> - **Hệ quả thực tế 2026**: Dù Chrome giữ 3P cookie, **Safari ITP (iOS chiếm tỷ trọng lớn khách mua ô tô tại VN), Firefox ETP và AdBlockers** vẫn chặn 20–40% client-side pixel. Vì vậy kiến trúc **First-Party (Google Tag Gateway / sGTM) + Server-Side CAPI + Event Deduplication + SHA-256 Enhanced/Advanced Matching** vẫn là **BẮT BUỘC**.

---

## 3. QUY TRÌNH ĐỒNG BỘ 38 ENTRY POINTS CÔNG KHAI

### Bước 1 — Danh sách 38 trang HTML công khai bắt buộc đủ 3 cụm Pixel (và `oaiq` nếu bật trực tiếp)

Thư mục dự án: `/Users/phanvu/Desktop/lading-page/`

1. **Trang chủ & 12 trang dòng xe SEO** (sinh tự động từ `build_landing.js`):
   - `index.html`
   - `vf3.html`, `vf5.html`, `vf6.html`, `vf7.html`, `vfe34.html`, `vf8.html`, `vf9.html`, `limo.html`, `mpv.html`, `lux-a.html`, `lux-sa.html`, `fadil.html`
2. **Trang thu mua & 12 trang định giá dòng xe** (đồng bộ qua `scripts/sync_valuation_pages.js`):
   - `dinh-gia-ban-xe.html`
   - `dinh-gia-vf3.html`, `dinh-gia-vf5.html`, `dinh-gia-vf6.html`, `dinh-gia-vf7.html`, `dinh-gia-vfe34.html`, `dinh-gia-vf8.html`, `dinh-gia-vf9.html`, `dinh-gia-limo.html`, `dinh-gia-mpv.html`, `dinh-gia-lux-a.html`, `dinh-gia-lux-sa.html`, `dinh-gia-fadil.html`
3. **9 trang cụm So sánh phiên bản Hub & Spoke** (sinh tự động từ `scripts/build_compare_pages.js`):
   - `so-sanh-xe.html`
   - `so-sanh-lux-a.html`, `so-sanh-lux-sa.html`, `so-sanh-fadil.html`, `so-sanh-vf6.html`, `so-sanh-vf7.html`, `so-sanh-vf8.html`, `so-sanh-vf9.html`, `so-sanh-limo-mpv7.html`
4. **3 trang công cụ & cẩm nang chính**:
   - `tinh-tra-gop.html`
   - `huong-dan-mua-xe-dien.html`
   - `huong-dan-phap-ly.html`

> [!NOTE]
> Ngoại lệ: `auto28-studio.html` (trang quản trị nội bộ `noindex`) và `404.html` **KHÔNG** gắn pixel quảng cáo để tránh nhiễu dữ liệu chuyển đổi.

### Bước 2 — Script Kiểm Tra Tự Động Toàn Diện (Chống thiếu pixel, trùng GTM, thiếu `ttq.load`, trùng `gtag.js`, rò `oaiq` `debug:true`)

```bash
node -e '
const fs = require("fs");
const files = fs.readdirSync(".").filter(f => f.endsWith(".html") && f !== "auto28-studio.html" && f !== "404.html").sort();
let failed = 0;
for (const f of files) {
  const c = fs.readFileSync(f, "utf8");
  const issues = [];
  const gtmScripts = (c.match(/googletagmanager\.com\/gtm\.js/g) || []).length;
  const gtmNoscript = (c.match(/googletagmanager\.com\/ns\.html\?id=GTM-PPKRWBPC/g) || []).length;
  const fbInit = (c.match(/fbq\(\x27init\x27,\s*\x27537471081061777\x27/g) || []).length;
  const ttqLoad = (c.match(/ttq\.load\(\x27D802OM3C77UEKU3Q3HPG\x27\)/g) || []).length;
  const oaiqInit = (c.match(/oaiq\(\x27init\x27,\s*\{\s*pixelId:\s*\x27K4dFYDnpJkUwqmoPvid4Hj\x27\s*\}\)/g) || []).length;
  const oaiqPv = (c.match(/oaiq\(\x27measure\x27,\s*\x27page_viewed\x27/g) || []).length;
  const loadFn = (c.match(/function\s+loadThirdPartyPixels\s*\(/g) || []).length;
  const strayGtag = /googletagmanager\.com\/gtag\/js/.test(c);
  const oaiqDebug = /oaiq\s*\(\s*["\x27]init["\x27][^)]*debug\s*:\s*true/.test(c);
  if (gtmScripts !== 1) issues.push(`gtm.js=${gtmScripts}`);
  if (gtmNoscript !== 1) issues.push(`ns.html=${gtmNoscript}`);
  if (fbInit !== 1) issues.push(`fbInit=${fbInit}`);
  if (ttqLoad !== 1) issues.push(`ttqLoad=${ttqLoad}`);
  if (oaiqInit !== 1) issues.push(`oaiqInit=${oaiqInit}`);
  if (oaiqPv !== 1) issues.push(`oaiqPageViewed=${oaiqPv}`);
  if (loadFn !== 1) issues.push(`loadThirdPartyPixels=${loadFn}`);
  if (strayGtag) issues.push("stray-gtag.js");
  if (oaiqDebug) issues.push("oaiq-debug-true-in-prod");
  if (issues.length) { console.error("❌", f, "->", issues.join(", ")); failed++; }
}
console.log(failed === 0 ? `✅ ${files.length}/${files.length} trang PASS kiểm tra pixel chuẩn` : `❌ ${failed} trang lỗi`);
'
```

---

## 4. KIẾN TRÚC PIXEL CHUẨN CWV 2026 & SIGNAL RECOVERY

### 4.1 — Quản lý tập trung qua GTM & Non-Blocking Loader (INP < 150ms)
- **Google Tag Manager (`GTM-PPKRWBPC`)** quản lý tập trung **GA4 (`G-PM7K9CB73D`)** và **Google Ads (`AW-18153153954`)**. **CẤM** nhúng trùng thẻ `<script src=".../gtag/js">` bên ngoài GTM và **CẤM** nhúng 2 container GTM trên cùng 1 trang.
- **Meta Dataset/Pixel (`537471081061777`)** và **TikTok Pixel (`D802OM3C77UEKU3Q3HPG`)** tải non-blocking qua `requestIdleCallback(..., { timeout: 2000 })` (fallback `DOMContentLoaded`) — mỗi trang chỉ khai báo duy nhất 1 hàm `loadThirdPartyPixels()`.
- Ngay đầu `<body>` phải có `<noscript>` cho GTM và Meta Pixel `PageView`.

### 4.2 — Google Tag Gateway for Advertisers (First-Party Mode 2025–2026) & Consent Mode v2
- **Google Tag Gateway (First-Party Mode)**: Nâng cấp nhẹ thay cho sGTM đầy đủ bằng cách proxy script GTM/GA4/Ads qua chính đường dẫn trên domain Auto 28 (ví dụ `https://www.auto28.com.vn/metrics` thông qua Cloudflare/CDN). Do request cùng origin, vượt qua bộ lọc chặn 3P phổ biến và **phục hồi ~11%–14% tín hiệu chuyển đổi bị thất thoát** mà không cần vận hành máy chủ Cloud Run riêng.
- **Server-Side GTM (`metrics.auto28.com.vn`)**: Áp dụng khi triển khai đồng thời Meta CAPI + TikTok Events API + Google Ads Server-Side và kéo dài tuổi thọ First-Party cookies (`_fbp`, `_fbc`, `_ga`, `_ttp`) với cờ `HttpOnly; Secure; SameSite=Lax`.
- **Google Consent Mode v2 (4 tín hiệu bắt buộc)**:
  - `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`.
  - Lệnh `gtag('consent', 'default', ...)` **BẮT BUỘC** chạy **trước khi script GTM tải** nếu triển khai CMP/Cookie Banner; khi người dùng từ chối `ad_user_data`, Enhanced Conversions không được dùng cho cá nhân hóa quảng cáo.

---

## 5. MA TRẬN CHUẨN HÓA SĐT & BĂM SHA-256 ĐA NỀN TẢNG (BẪY KỸ THUẬT LỚN NHẤT 2026)

> [!CAUTION]
> **KHÔNG ĐƯỢC DÙNG CHUNG 1 CHUỖI HASH SĐT DUY NHẤT CHO CẢ GOOGLE ADS, META VÀ TIKTOK!**
> Quy tắc có dấu `+` (E.164) hay bỏ dấu `+` trước khi băm SHA-256 **khác nhau giữa Meta và Google/TikTok**. Sai 1 ký tự `+` sẽ tạo ra mã SHA-256 hoàn toàn khác và làm tụt điểm Match / lỗi Enhanced Conversions.

| Nền tảng | Chuẩn trước khi băm SHA-256 | Ví dụ VN (`0888.81.38.38`) | Tên tham số truyền đi |
|---|---|---|---|
| **Google Ads Enhanced Conversions** | **Strict E.164 — BẮT BUỘC CÓ dấu `+`** | `+84888813838` → SHA-256 hex lowercase | `user_data.sha256_phone_number` (hoặc `phone_number` raw E.164 nếu GTM tự băm) |
| **Meta Pixel Advanced Matching & CAPI** | **Digits-only — BẮT BUỘC BỎ dấu `+`** | `84888813838` → SHA-256 hex lowercase | `ph` |
| **TikTok Pixel (`ttq.identify`) & Events API 2.0** | **Strict E.164 — BẮT BUỘC CÓ dấu `+`** | `+84888813838` → SHA-256 hex lowercase | `ttq.identify({ phone_number, email, external_id })` (truyền chuỗi SHA-256 hex lowercase vào đúng tên key `phone_number`/`email` của TikTok Web SDK) và EAPI `user.phone` (đã hash từ `+84...`) |
| **OpenAI / ChatGPT Ads Pixel (`oaiq`) & CAPI (`bzr.openai.com`)** | **Digits-only — BẮT BUỘC BỎ dấu `+` và số `0` sau mã quốc gia** (8–15 chữ số, **giống Meta**) | `84888813838` → SHA-256 hex lowercase | CAPI `user.phone_numbers_sha256: [...]` (mảng hex lowercase 64 ký tự) |

**Quy chuẩn Code khi băm trong `modules/tracking-pipeline.js`:**
- Luôn tách rõ 2 biến:
  - `phoneHashMeta = sha256('84' + local9Digits)` → dùng cho **Meta `ph`** và **OpenAI/ChatGPT Ads CAPI `phone_numbers_sha256`** (đều bỏ `+`, giữ mã quốc gia `84`).
  - `phoneHashE164 = sha256('+84' + local9Digits)` → dùng riêng cho **Google Ads Enhanced Conversions (`sha256_phone_number`)** và **TikTok Events API / `ttq.identify`** (bắt buộc có `+`).
- **Email**: Cả 4 nền tảng đều chuẩn hóa `trim().toLowerCase()` → SHA-256 hex lowercase (`emails_sha256: [...]` trên OpenAI CAPI).
- **Zero Plaintext PII trong `dataLayer`**: Tuyệt đối không đẩy số điện thoại/email/họ tên dạng rõ (plaintext) vào `window.dataLayer`.

---

## 6. CHUẨN ĐO LƯỜNG CHUYÊN SÂU THEO TỪNG NỀN TẢNG (2026)

### 6.1 — Meta Datasets (Pixel) + Conversions API (CAPI) 2026
- **Thuật ngữ 2026**: Meta chuyển "Pixel" thành **Dataset** và cung cấp **Dataset Quality API** để theo dõi tự động EMQ, tỷ lệ overlap khử trùng lặp và cảnh báo payload.
- **CẤM gọi `fbq('init', id, userData)` lần thứ 2 trên cùng một trang**: Sau khi base code đã gọi `fbq('init', '537471081061777')` lúc tải trang, lần gọi `fbq('init', ...)` thứ hai khi user gửi form sẽ bị Meta Pixel bỏ qua hoặc cảnh báo trùng init (và `fbevents.js` cũng **không** hỗ trợ cú pháp chính thức `fbq('set', 'userData', ...)`). Thay vào đó: bật **Automatic Advanced Matching** trong Events Manager (bắt tự động từ `<form>`) và gửi đầy đủ `user_data.phone_meta_sha256` + `_fbp`/`_fbc` qua **Conversions API (CAPI)** khớp `event_id`.
- **Event Deduplication (Cửa sổ 48 giờ)**:
  - Browser Pixel truyền `{ eventID: eventId }` ở đối số thứ 4 của `fbq('track', 'Lead', payload, { eventID: eventId })`.
  - Server CAPI truyền `event_id: eventId` và khớp **chính xác `event_name`** (`Lead`, `ViewContent`, `Contact`).
- **Tối ưu EMQ ≥ 8.5/10**: Đính kèm tối đa tham số: `ph` (hash digits-only), `em`, `fn`, `ct`, `country` (`vn`), `external_id`, `_fbp`, `_fbc` (bắt từ query `fbclid`), và từ server: `client_ip_address`, `client_user_agent`. Lọc bot traffic ở tầng server trước khi đẩy CAPI để tránh làm lệch máy học Advantage+.

### 6.2 — TikTok Pixel + Events API 2.0 (`/open_api/v1.3/event/track/`) 2026
- **Kiểm tra SDK an toàn**: `window.ttq` là Array/Object — **LUÔN** kiểm tra `if (window.ttq && typeof window.ttq.track === 'function')` (**CẤM** `typeof window.ttq === 'function'`).
- **Standard Events 2026**:
  - Gửi Form Lead: `SubmitForm` (khớp trực tiếp Lead) và/hoặc `CompleteRegistration` (nhất quán với mục tiêu tối ưu chiến dịch TikTok Ads).
  - Xem chi tiết xe: `ViewContent`; Gọi điện / Zalo: `Contact`.
- **Cấu trúc `contents` chuẩn 2026**: Luôn gửi mảng `contents: [{ content_id, content_type: 'product', content_name, quantity: 1, price }]` kèm `value` (kiểu **Number**, CẤM string!) và `currency: 'VND'`.
- **Bộ ba Khử trùng lặp (Deduplication Triad)**: `event_source_id` (Pixel ID) + `event` + `event_id` trong cửa sổ **48 giờ** (TikTok tự động gộp bổ sung tham số trong **5 phút đầu** nếu 2 nguồn tới lệch nhịp).
- **Attribution Anchors**: Bắt và truyền `ttclid` (từ URL đích) + cookie first-party `_ttp` lên Events API 2.0.

### 6.3 — OpenAI / ChatGPT Ads Measurement Pixel (`oaiq`) & Conversions API (CAPI) 2026
> **Nguồn cập nhật (12/2026)**: Tổng hợp và kiểm chứng tam giác từ tài liệu chính thức OpenAI Ads (`openai.com`), Stape sGTM/Web GTM Templates, cộng đồng Reddit / GitHub GTM Templates và các hệ thống CMP/Analytics 2026.

- **Hạ tầng chính thức**:
  - **Browser SDK CDN**: `https://bzrcdn.openai.com/sdk/oaiq.min.js` (hàm hàng đợi toàn cục `window.oaiq`).
  - **Conversions API (CAPI)**: `POST https://bzr.openai.com/v1/events?pid=<PIXEL-ID>` với header `Authorization: Bearer <CONVERSIONS-API-KEY>` và `Content-Type: application/json` (hỗ trợ `"validate_only": true` để test schema/key không ghi dữ liệu thật).
  - **Pixel ID Auto 28 đang chạy production**: `K4dFYDnpJkUwqmoPvid4Hj` (đã đồng bộ 38/38 trang công khai v2.9.4 + `modules/tracking-pipeline.js` v2.6.0 + `api/track.js` sẵn sàng CAPI khi cấu hình Env Var `OPENAI_CAPI_ACCESS_TOKEN`).
- **3 Quy tắc sống còn khi khởi tạo `oaiq`**:
  1. **CẤM để `debug: true` trên production**: `debug: true` chỉ dùng khi kiểm thử để in log validation/payload/drop ra Console trình duyệt. Lên production bắt buộc bỏ `debug: true`.
  2. **KHÔNG tự động bắn `page_viewed` khi `init`**: Lệnh `oaiq("init", { pixelId: "..." })` chỉ nạp SDK và đọc `oppref` — **BẮT BUỘC gọi tường minh** `oaiq("measure", "page_viewed", { type: "contents", contents: [{ id: location.pathname, name: document.title, content_type: "page" }] })` sau `init` (và trên SPA phải gọi lại mỗi lần chuyển route).
  3. **Consent mặc định là `true`**: Khác nhiều SDK khác, `oaiq` mặc định cho phép đo lường ngay khi `init`. Nếu triển khai CMP / thị trường GDPR phải gọi `oaiq("consent", false)` **TRƯỚC** `oaiq("init", ...)` và chỉ gọi `oaiq("consent", true)` khi khách đồng ý (`oaiq("consent", false)` sẽ xóa cookie `__oppref`).
- **Taxonomy sự kiện chuẩn & Data Shape bắt buộc (`type`)**:
  - **BẮT BUỘC truyền `type`** trong object payload — thiếu `type` sẽ khiến OpenAI Ads Manager drop sự kiện âm thầm hoặc báo `Invalid event payload`:
    - `type: "contents"`: `page_viewed`, `contents_viewed`, `items_added`, `checkout_started`, `order_created`.
    - `type: "customer_action"`: `lead_created`, `registration_completed`, `appointment_scheduled`.
    - `type: "plan_enrollment"`: `subscription_created`, `trial_started`.
    - `type: "custom"`: sự kiện tùy chỉnh (**CẢNH BÁO thực chiến 2026**: `custom` event **KHÔNG** chọn làm mục tiêu tối ưu oCPC được — với Auto 28 phải map chuyển đổi chính về `lead_created` / `appointment_scheduled` và xem xe về `contents_viewed`).
- **Quy chuẩn `amount` & `currency` (ISO 4217 Minor Units)**:
  - Tiền tệ 2 chữ số thập phân (`USD`, `EUR`): truyền số nguyên nhân 100 (`$25.99` → `amount: 2599`).
  - **Tiền tệ không thập phân (`VND`, `JPY` — Zero-Decimal)**: truyền **trực tiếp số nguyên** (`680.000.000₫` → `amount: 680000000, currency: "VND"`), **KHÔNG nhân 100** và **CẤM truyền chuỗi**.
- **Cơ chế Attribution (`oppref` / `__oppref` / `__obref` / `__obi`) & Safari ITP**:
  - Click quảng cáo ChatGPT gắn `?oppref=...` vào URL đích → SDK lưu vào 1P cookie `__oppref` (tối đa **30 ngày**, tách biệt với cửa sổ phân bổ chiến dịch 7/14/30 ngày click-through & 1 ngày view-through trong Ads Manager) và sinh browser ID `__obref` (**365 ngày**); cross-site sync dùng `__obi`.
  - **Bẫy mất attribution**: Các lệnh redirect 301/308 PHẢI giữ nguyên query `?oppref=...`; đồng thời phải chạy `oaiq("init")` trên **toàn bộ 38 trang công khai** (không chỉ trang đích). Riêng **CAPI không tự đọc `oppref`**, server/client phải chủ động đọc từ URL/cookie `__oppref` và `sessionStorage` để truyền top-level `"oppref"` kèm `"user": { "obref", "phone_numbers_sha256", "emails_sha256", "ip_address", "user_agent" }` và `"action_source": "web"`.
  - **Chống Safari ITP (giới hạn JS cookie 1–7 ngày) & AdBlock chặn `bzrcdn.openai.com`**: Triển khai mô hình **Hybrid (Browser Pixel + Server-Side CAPI)** qua `/api/track` hoặc **GTM + sGTM Stape Template** (*OpenAI Ads Pixel by Stape* + *OpenAI Ads Conversions API Tag*).
- **Khử trùng lặp Browser ↔ CAPI (Cửa sổ 48 giờ)**:
  - Khớp 3 khóa: `Pixel ID (pid)` + `Event Name (type)` + `Event ID` — trên browser truyền ở **đối số thứ 4**: `oaiq("measure", "lead_created", { type: "customer_action" }, { event_id: eventId })`; trên CAPI truyền trường top-level `"id": eventId` (OpenAI giữ bản đến đầu tiên và tự bỏ bản trùng).
- **CSP Headers bắt buộc (nếu website bật Content Security Policy)**:
  - `script-src`: `https://bzrcdn.openai.com`
  - `connect-src`: `https://bzr.openai.com https://bzrcdn.openai.com`
  - `img-src`: `https://bzr.openai.com`
- **Phân tách ChatGPT Organic vs ChatGPT Ads trong GA4 (Chuẩn cộng đồng 2026)**:
  - **Organic AI Citation** (ChatGPT Search tự gắn): `utm_source=chatgpt.com` (hoặc referrer `chatgpt.com` / `chat.openai.com`).
  - **Paid ChatGPT Ads**: Bắt buộc gắn UTM chuẩn trên URL quảng cáo (`utm_source=chatgpt&utm_medium=cpc` hoặc `paid_ai`, `utm_campaign`, `utm_id`) và **không xóa `?oppref=...`** (GA4 không tự đọc `oppref`); tạo **Custom Channel Group** trong GA4 tách `Paid AI` khỏi `Organic AI / Referral`, đồng thời có thể bật **Native GA4 ↔ ChatGPT Ads Manager Integration** (khớp qua `utm_id`).
- **5 Bẫy thực tế phổ biến nhất từ diễn đàn & cộng đồng (Reddit / GitHub / Ads Manager Beta 2026)**:
  1. **Copy-paste từ OpenAI Ads Manager Beta bị thiếu thẻ `<script>...</script>`**: Dán thẳng vào HTML sẽ hiển thị chữ thô ra màn hình hoặc không chạy.
  2. **Quên tắt `debug: true` trước khi deploy**: Rò log kỹ thuật ra Console người dùng.
  3. **Chỉ dán đoạn `init` mà quên gọi `oaiq("measure", "page_viewed", ...)`**: Ads Manager không ghi nhận page view.
  4. **Thiếu `type` (`contents` / `customer_action`) trong payload hoặc gửi `custom` event làm mục tiêu tối ưu**: Sự kiện bị drop hoặc không dùng chạy oCPC được.
  5. **Băm SHA-256 SĐT giữ nguyên dấu `+` (`+84...`)**: Sai định dạng digits-only của OpenAI CAPI làm rớt match rate.

### 6.4 — Pipeline Chuẩn Auto 28 (`modules/tracking-pipeline.js`)
- Dùng thống nhất `window.Auto28Tracking`:
  - `dispatchLeadTracking({ phone, name, email, carName, formId, formType, leadType, value })` → bắn `generate_lead`, `lead_form_submitted`, `form_lead_success` kèm `event_id` duy nhất và đồng bộ Meta `Lead` + TikTok.
  - `trackEvent(eventName, params)` → bắn các sự kiện phễu `view_item`, `calculate_loan`, `loan_script_copied`, `verified_phone_call`, `zalo_click` kèm `event_id` và map chuẩn sang Meta (`ViewContent`, `Contact`) & TikTok.
- **Form Semantic Mandate**: Mọi form thu thập lead (kể cả modal `#car-lead-form`) phải là thẻ `<form>` thật với `<button type="submit">` và khóa chống double-submit (`disabled = true`), chỉ bắn conversion khi gửi thành công.
- **CẤM 360° Events**: Không bao giờ thêm sự kiện liên quan ảnh 360° (`interact_360_view`, `spin_360_car`).

---

## 7. VERIFY TRÊN PRODUCTION SAU DEPLOY

```bash
for path in "" "vf8" "dinh-gia-ban-xe" "tinh-tra-gop" "huong-dan-mua-xe-dien" "huong-dan-phap-ly"; do
  echo "=== /$path ==="
  curl -sL "https://www.auto28.com.vn/$path" | grep -oE "GTM-PPKRWBPC|537471081061777|D802OM3C77UEKU3Q3HPG" | sort -u
done
```
Mỗi đường dẫn phải trả về đủ 3 mã: `GTM-PPKRWBPC`, `537471081061777`, `D802OM3C77UEKU3Q3HPG`.

Kiểm thử công cụ trình duyệt sau mỗi thay đổi tracking:
1. **Google Tag Assistant** (`tagassistant.google.com`): xác minh GTM bắn 1 lần, `dataLayer` có `event_id`, không có PII plaintext, Consent state hợp lệ.
2. **Meta Events Manager → Test Events & Deduplication Tab**: xác minh không có cảnh báo duplicate `init`, có `eventID`, EMQ ≥ 8.5 (khi chạy kèm CAPI).
3. **TikTok Pixel Helper**: xác minh không báo `"Phone num format invalid"`, có `event_id`, `contents` và `value` dạng số.
4. **OpenAI / ChatGPT Ads Pixel Verification** (khi bật `oaiq` qua Codebase hoặc GTM):
   - Chrome DevTools → **Network** lọc `bzrcdn` / `bzr` / `oaiq`: xác nhận `oaiq.min.js` trả `200 OK` và request POST tới `bzr.openai.com` không bị CSP/AdBlock chặn.
   - Extension **ChatGPT Pixel Helper**: xác nhận `page_viewed` và `lead_created` có đúng `type` (`contents` / `customer_action`), `event_id`, không bật `debug: true` trên production, và URL redirect giữ nguyên `?oppref=...` (lưu cookie `__oppref`).
   - Kiểm thử CAPI bằng payload `"validate_only": true` trước khi mở ghi nhận thật.

> [!WARNING]
> **Human-in-the-Loop Gate (AGENTS.md §8):** Mọi thay đổi trực tiếp vào mã tracking pixel (`modules/tracking-pipeline.js`, thẻ `<script>` pixel trên HTML) hoặc luồng chuyển đổi thuộc mức **HIGH RISK** — phải báo cáo rủi ro và được người dùng xác nhận trước khi sửa code production.
