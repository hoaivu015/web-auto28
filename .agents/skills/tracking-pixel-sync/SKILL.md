---
name: tracking-pixel-sync
description: >
  Kiểm tra, đồng bộ và chuẩn hóa toàn bộ hệ thống Tracking Pixels & Server-Side Conversion
  (GTM quản lý GA4 & Google Ads Enhanced Conversions, Consent Mode v2, Google Tag Gateway First-Party Mode,
  Meta Dataset/Pixel + CAPI + EMQ, TikTok Pixel + Events API 2.0, chuẩn hóa SHA-256 E.164 theo từng nền tảng)
  trên TẤT CẢ 29 entry points công khai của dự án Auto 28 trước khi deploy.
  Kích hoạt khi: thêm pixel mới, sửa tag ID, cấu hình GTM/CAPI/Tag Gateway, sửa form/sự kiện chuyển đổi,
  hoặc thêm trang HTML mới.
---

# 🎯 Tracking Pixel, CAPI & First-Party Gateway 2026 — Auto 28
# Version: 2.0 | Chuẩn: Google Tag Gateway + Consent Mode v2 + Meta CAPI/EMQ + TikTok Events API 2.0 (2026)

---

## 1. KHI NÀO KÍCH HOẠT

Bắt buộc chạy skill này khi:
- Thêm tracking pixel mới hoặc sửa ID (GTM, GA4, Google Ads, Meta Dataset/Pixel, TikTok Pixel).
- Cấu hình **Google Tag Gateway (First-Party Mode)**, **Server-Side GTM (sGTM)**, **Consent Mode v2**, **Meta CAPI**, hoặc **TikTok Events API 2.0**.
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

## 3. QUY TRÌNH ĐỒNG BỘ 29 ENTRY POINTS CÔNG KHAI

### Bước 1 — Danh sách 29 trang HTML công khai bắt buộc đủ 3 cụm Pixel

Thư mục dự án: `/Users/phanvu/Desktop/lading-page/`

1. **Trang chủ & 12 trang dòng xe SEO** (sinh tự động từ `build_landing.js`):
   - `index.html`
   - `vf3.html`, `vf5.html`, `vf6.html`, `vf7.html`, `vfe34.html`, `vf8.html`, `vf9.html`, `limo.html`, `mpv.html`, `lux-a.html`, `lux-sa.html`, `fadil.html`
2. **Trang thu mua & 12 trang định giá dòng xe**:
   - `dinh-gia-ban-xe.html`
   - `dinh-gia-vf3.html`, `dinh-gia-vf5.html`, `dinh-gia-vf6.html`, `dinh-gia-vf7.html`, `dinh-gia-vfe34.html`, `dinh-gia-vf8.html`, `dinh-gia-vf9.html`, `dinh-gia-limo.html`, `dinh-gia-mpv.html`, `dinh-gia-lux-a.html`, `dinh-gia-lux-sa.html`, `dinh-gia-fadil.html`
3. **3 trang công cụ & cẩm nang chính**:
   - `tinh-tra-gop.html`
   - `huong-dan-mua-xe-dien.html`
   - `huong-dan-phap-ly.html`

> [!NOTE]
> Ngoại lệ duy nhất: `auto28-studio.html` là trang quản trị nội bộ (`noindex`), **KHÔNG** gắn pixel quảng cáo để tránh nhiễu dữ liệu chuyển đổi.

### Bước 2 — Script Kiểm Tra Tự Động Toàn Diện (Chống thiếu pixel, trùng GTM, thiếu `ttq.load`, trùng `gtag.js`)

```bash
node -e '
const fs = require("fs");
const files = fs.readdirSync(".").filter(f => f.endsWith(".html") && f !== "auto28-studio.html");
let failed = 0;
for (const f of files) {
  const c = fs.readFileSync(f, "utf8");
  const issues = [];
  const gtmScripts = (c.match(/googletagmanager\.com\/gtm\.js/g) || []).length;
  const gtmNoscript = (c.match(/googletagmanager\.com\/ns\.html\?id=GTM-PPKRWBPC/g) || []).length;
  const fbInit = (c.match(/fbq\(\x27init\x27,\s*\x27537471081061777\x27/g) || []).length;
  const ttqLoad = (c.match(/ttq\.load\(\x27D802OM3C77UEKU3Q3HPG\x27\)/g) || []).length;
  const loadFn = (c.match(/function\s+loadThirdPartyPixels\s*\(/g) || []).length;
  const strayGtag = /googletagmanager\.com\/gtag\/js/.test(c);
  if (gtmScripts !== 1) issues.push(`gtm.js=${gtmScripts}`);
  if (gtmNoscript !== 1) issues.push(`ns.html=${gtmNoscript}`);
  if (fbInit !== 1) issues.push(`fbInit=${fbInit}`);
  if (ttqLoad !== 1) issues.push(`ttqLoad=${ttqLoad}`);
  if (loadFn !== 1) issues.push(`loadThirdPartyPixels=${loadFn}`);
  if (strayGtag) issues.push("stray-gtag.js");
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

**Quy chuẩn Code khi băm trong `modules/tracking-pipeline.js`:**
- Luôn tách rõ 2 biến:
  - `phoneHashMeta = sha256('84' + local9Digits)` → dùng riêng cho Meta `ph`.
  - `phoneHashE164 = sha256('+84' + local9Digits)` → dùng riêng cho Google Ads Enhanced Conversions (`sha256_phone_number`) và TikTok Events API / `ttq.identify`.
- **Email**: Cả 3 nền tảng đều chuẩn hóa `trim().toLowerCase()` → SHA-256 hex lowercase.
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

### 6.3 — Pipeline Chuẩn Auto 28 (`modules/tracking-pipeline.js`)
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

> [!WARNING]
> **Human-in-the-Loop Gate (AGENTS.md §8):** Mọi thay đổi trực tiếp vào mã tracking pixel (`modules/tracking-pipeline.js`, thẻ `<script>` pixel trên HTML) hoặc luồng chuyển đổi thuộc mức **HIGH RISK** — phải báo cáo rủi ro và được người dùng xác nhận trước khi sửa code production.
