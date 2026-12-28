# TIÊU CHUẨN KỸ THUẬT & NGHIỆM THU CHI TIẾT LANDING PAGE AUTO 28 (INTERNATIONAL STANDARD 2026)

Tài liệu này chứa các quy tắc nghiệp vụ, giải pháp thiết kế và bộ tiêu chuẩn kiểm thử kỹ thuật cao cấp dành cho Landing Page tuân thủ các chuẩn mực công nghiệp quốc tế mới nhất 2026.

---

## 🏗️ 1. TIÊU CHUẨN HTML FORM, DATALAYER & META CAPI DEDUPLICATION (30%)

### HTML Form Ngữ nghĩa & UX Input (Semantic Form)
*   **Bắt buộc**: Bọc toàn bộ các trường nhập liệu trong thẻ `<form>` ngữ nghĩa có thuộc tính `id` và `name` độc bản.
*   **Nút Submit**: Phải là thẻ `<button type="submit">` thực tế. Tuyệt đối không bắt sự kiện click trên các thẻ `<div>` giả lập nút bấm.
*   **Autofill**: Đảm bảo các thuộc tính `autocomplete="tel"`, `autocomplete="name"`, `autocomplete="email"` hoạt động để tăng tỷ lệ điền form trên di động.
*   **Trạng thái Phản hồi (Input Validation)**: Áp dụng CSS `:user-valid` và `:user-invalid` để hiển thị lỗi sau khi người dùng blur/tương tác, tránh báo lỗi sớm khi khách chưa nhập xong.

### DataLayer, Signal Recovery 2026 & Multi-Platform Deduplication
*   **Cơ chế Bắt Sự Kiện**: Tuyệt đối không bắt sự kiện tracking qua Class nút bấm (DOM Scraping). Chỉ phát sự kiện khi gửi form thành công (`200 OK`) với `value` kiểu **Number** (CẤM chuỗi) và **Zero Plaintext PII** trong `dataLayer`.
*   **Bối cảnh 2026 & First-Party Signal Recovery**: Chrome giữ 3P cookie (04/2025) và khai tử Privacy Sandbox Ad APIs (10/2025), nhưng Safari ITP / Firefox ETP / AdBlock vẫn gây mất 20–40% tín hiệu → ưu tiên **Google Tag Gateway (First-Party Mode `/metrics`)** hoặc **sGTM** kết hợp **Consent Mode v2** (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`).
*   **Chuẩn hóa SĐT & SHA-256 theo từng nền tảng (CỰC QUAN TRỌNG)**:
    *   **Google Ads Enhanced Conversions**: E.164 **CÓ `+`** (`+84888813838` → SHA-256 `sha256_phone_number`).
    *   **Meta Pixel/CAPI**: Digits-only **KHÔNG `+`** (`84888813838` → SHA-256 `ph`). **CẤM gọi `fbq('init')` 2 lần** trên 1 trang (dùng Automatic Advanced Matching + CAPI server-side).
    *   **TikTok Pixel (`ttq.identify`) & Events API 2.0**: E.164 **CÓ `+`** (`+84888813838`), `contents` array, `ttclid`/`_ttp`, cửa sổ dedup 48h (gộp tham số 5 phút), kiểm tra SDK bằng `window.ttq && typeof window.ttq.track === 'function'`.
    *   **OpenAI / ChatGPT Ads Pixel (`oaiq`) & CAPI (`bzr.openai.com/v1/events`)**: Digits-only **KHÔNG `+`** giống Meta (`84888813838` → `user.phone_numbers_sha256`), tắt `debug: true` trên production, gọi tường minh `oaiq("measure", "page_viewed", ...)` sau `init`, bắt buộc `type` (`contents`/`customer_action`), `amount` VND giữ nguyên số nguyên (zero-decimal), bảo toàn `?oppref=` (`__oppref` 30 ngày, `__obref` 365 ngày), dedup 48h qua `event_id` ↔ CAPI `id`, và tách UTM Paid Ads khỏi Organic `utm_source=chatgpt.com` trong GA4.
*   **Mã Khử Trùng Lặp (Deduplication Event ID — 48h Window)**:
    ```javascript
    const eventId = 'lead_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11);
    
    // 1. Browser-side DataLayer Push (GTM -> GA4 / Google Ads) — Zero Plaintext PII
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        'event': 'generate_lead',
        'form_id': 'car-lead-form',
        'vehicle_name': 'VinFast VF 8 Plus',
        'value': 680000000,
        'currency': 'VND',
        'event_id': eventId
    });

    // 2. Meta Browser Pixel (eventID) <-> Meta CAPI (event_id) | TikTok Pixel <-> Events API 2.0 (event_id)
    ```
*   **Anti-Spam**: Vô hiệu hóa nút gửi (`submitBtn.disabled = true; submitBtn.textContent = 'Đang xử lý...'`) ngay khi click để tránh đệ trình trùng lặp.

---

## ⚡ 2. CORE WEB VITALS 2026 & TỐI ƯU HIỆU NĂNG TẢI TRANG (30%)

### Chỉ số vàng Core Web Vitals (CWV - 75th Percentile Field Data)
*   **LCP (Largest Contentful Paint)**: Tải thành phần hình ảnh / văn bản lớn nhất dưới **2.5 giây**.
    *   Thẻ Hero LCPCandidate phải chứa `fetchpriority="high"`.
    *   Dùng `<link rel="preload" as="image" href="...">` cho ảnh nền/hero chính.
*   **INP (Interaction to Next Paint - Đã thay thế FID từ 2024)**: Phản hồi tương tác trực quan dưới **200 miligiây** (CrUX 75th Percentile 28 ngày trên cả Mobile & Desktop).
    *   Dùng **Long Animation Frames (LoAF) API** để tìm chính xác script gây frame > 50ms làm nghẽn Main-Thread.
    *   Tách biệt các tác vụ nặng / 3rd-party pixels qua `requestIdleCallback()`.
*   **CLS (Cumulative Layout Shift)**: Độ dịch chuyển bố cục xấp xỉ **0** (< 0.1).
    *   Set rõ thuộc tính `width`, `height` hoặc CSS `aspect-ratio` cho tất cả ảnh và thẻ container chứa nội dung động.

### Tối ưu hóa tài nguyên tĩnh & Điều hướng (Assets & Speculation Rules)
*   **Định dạng hình ảnh**: Chuyển toàn bộ sang **WebP** hoặc **AVIF**, nén dung lượng file dưới 250KB.
*   **Lazy Loading**: Thêm thuộc tính `loading="lazy"` cho tất cả ảnh nằm bên dưới nếp gấp màn hình (Below the Fold).
*   **Resource Hints & Speculation Rules API**: Kích hoạt `<link rel="preconnect">`, `<link rel="dns-prefetch">`, và áp dụng **Speculation Rules API** (`prefetch` cho các trang đích nội bộ) thay cho `rel="prefetch"` cũ để tối ưu LCP điều hướng.
*   **Immutable Cache Busting**: `vercel.json` gắn `Cache-Control: public, max-age=31536000, immutable` cho mọi `.css`/`.js` và `max-age=0, must-revalidate` cho HTML, nên mỗi khi sửa CSS/JS bắt buộc tăng `?v=X.Y.Z` đồng bộ với `sw.js` và `package.json`.

---

## 🤖 3. GENERATIVE ENGINE OPTIMIZATION - TỐI ƯU HÓA SEO AI (GEO) (20%)

Các mô hình tìm kiếm AI (ChatGPT Search, Gemini, Perplexity, Google AI Overviews) ưu tiên trích xuất nội dung từ các trang web có tính máy đọc cao và thông tin thực tế.

### Tính Khả Đọc Máy (Machine Readability & SSR/Static Content)
*   Nội dung cốt lõi của Landing Page phải hiển thị trực tiếp trên HTML tĩnh (Static HTML / SSR), không phụ thuộc vào JS Client-Side render chậm làm AI Bot bỏ qua.

### Cấu trúc Answer-First (50-Word Rule) & Dữ liệu Độc quyền
*   2 câu đầu tiên dưới mỗi heading câu hỏi trả lời trực diện bằng câu khẳng định (cốt lõi giá bán, tình trạng xe, bảo hành ở 150–200 từ đầu trang).
*   Đưa số liệu kiểm chứng được (+30–40% tỷ lệ trích dẫn AI): kiểm định 176 hạng mục, SOH pin thực tế BMS, thời gian giao xe 24h, đổi trả 7 ngày.

### Schema JSON-LD 2026, Google Sitelinks & AI Search Ecosystem
*   Khai báo đầy đủ dữ liệu cấu trúc thực thể (dùng domain canonical `https://www.auto28.com.vn` và Site Name đồng nhất `"Auto 28"`):
    *   **Rich Results còn hiệu lực**: `AutoDealer`/`LocalBusiness` (`#autodealer` — Thủ Đức TP.HCM, hotline E.164 `+84888813838`, tọa độ Maps `10.843539, 106.776187`, `logo.jpg` 512×512, `og-banner.jpg` 1024×380, giờ mở cửa `08:00-19:30`), `WebSite` (`#website` — `name: "Auto 28"`, **KHÔNG dùng `SearchAction`**), `BreadcrumbList` (`@id` độc bản từng trang), `Article` (trang cẩm nang).
    *   **Entity / AI Grounding (đã ngừng Google Rich Results)**: `ItemList`/`Car`/`Offer` (Vehicle Listing retired giữa 2025 → giữ theo **Lựa chọn B**: sinh động từ `cars_data.js`, bỏ `offers`/`price` khi `sale_price === 0`, 0 Microdata `Car` lỗi); `FAQPage` (FAQ Rich Results retired 07/05/2026 → chỉ giữ khi **khớp 100% verbatim** với visible HTML); **KHÔNG bắt buộc `HowTo`** (retired 09/2023).
*   **3-Tier AI Crawlers, `llms.txt` & IndexNow**: `robots.txt` cho phép AI Search Indexers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) & Live Fetchers (`ChatGPT-User`, `Claude-User`, `Perplexity-User`); duy trì `llms.txt` / `llms-full.txt` đồng bộ cho AI agents; dùng **IndexNow** cho Bing/Copilot/ChatGPT Search và theo dõi **GSC Generative AI Performance Report** cho AI Overviews & AI Mode.
*   **Clean URLs & Static Model Parity**: Link nội bộ không chứa `.html` hay `?filter=`; 12 trang dòng xe `<slug>.html` được xuất tĩnh từ `build_landing.js` và khớp `vercel.json` rewrite; 6 alias cũ dùng 301 permanent redirect; `sitemap.xml` loại bỏ hoàn toàn `/auto28-studio` `noindex`; trang 0 xe hiển thị `#cars-empty-state` chống Soft 404.

### Bảng biểu, Danh sách & Conversational FAQ
*   Trình bày so sánh thông số các phiên bản xe bằng thẻ `<table>`.
*   Liệt kê quy trình thu mua / bảo hành bằng thẻ `<ul>` hoặc `<ol>`.
*   Đặt câu hỏi FAQ đúng theo các câu đàm thoại dài của người dùng trên AI Chat (Ví dụ: *"Pin xe VinFast VF8 chạy được bao nhiêu km thực tế?"*).

---

## 📱 4. MOBILE-FIRST UX/UI, SPACING GRID & ACCESSIBILITY (20%)

### Touch Targets & Mobile Navigation
*   **Kích thước Chạm (Touch Target)**: Toàn bộ nút liên hệ, nút submit, icon hotline phải đạt kích thước tối thiểu **48px x 48px** (`min-height: 48px; min-width: 48px;`) để thao tác dễ dàng trên di động.
*   **No Mobile Sticky Bar & Vertical Card**: CẤM thanh Sticky CTA Bar cố định ở đáy màn hình di động; thẻ xe trên mobile (`≤ 639px`) bắt buộc xếp dọc (`flex-direction: column`), ảnh `16:10`.

### Spacing System (8pt Grid System)
*   Triệt tiêu hoàn toàn khoảng cách số lẻ (`13px`, `17px`, `21px`).
*   Mọi kích thước `margin`, `padding`, `gap` chỉ sử dụng bội số của **4px / 8px** (`8px`, `16px`, `24px`, `32px`, `48px`, `64px`, `80px`).
*   Loại bỏ Ghost Spacing (khoảng trống thừa do `margin-bottom` của phần tử cuối cùng).

### Tiêu Chuẩn Truy Cập (WCAG 2.2 Level AA Accessibility)
*   Thẻ `<label for="input-id">` bọc rõ ràng từng ô nhập liệu form.
*   Thuộc tính `aria-label` cho tất cả các nút chỉ có icon (nút đóng modal, nút hotline).
*   Độ tương phản màu sắc văn bản / nền đạt tối thiểu **4.5:1** chuẩn WCAG Level AA.

