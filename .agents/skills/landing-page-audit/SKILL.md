---
name: landing-page-audit
description: Phân tích, đánh giá, kiểm thử và chấm điểm chất lượng kỹ thuật Landing Page theo Tiêu chuẩn Công nghiệp Quốc tế 2027. Bao gồm Core Web Vitals (LCP, INP/LoAF, CLS, Speculation Rules, Soft Navigations), Hybrid Conversion Tracking (DataLayer, Meta CAPI, TikTok EAPI, OpenAI oaiq), Google SEO & GEO 2027 (AI Overviews, AI Mode, MUVERA/Query Fan-Out, Googlebot 2MB Cap), WCAG 2.2 Accessibility và Mobile UX 8pt Grid Spacing System. Use when analyzing landing page code, assessing HTML/CSS/JS form structure, checking SEO elements, validating analytics event tracking, or when user mentions auditing landing pages.
---

# Landing Page Audit Skill (International Standard 2027)

Kỹ năng này giúp AI phân tích mã nguồn thực tế của Landing Page, phát hiện lỗi cấu trúc và chấm điểm dựa trên bộ tiêu chuẩn công nghiệp quốc tế mới nhất 2027 (CWV, Hybrid Tracking/OCT, Google SEO & GEO 2027, Automotive CRO 2027 & WCAG 2.2).

## Quick Start

Để tự động quét và đánh giá mã nguồn Landing Page hiện tại, hãy chạy script NodeJS hỗ trợ:

```bash
node .agents/skills/landing-page-audit/scripts/audit-helper.js
```

## Workflow 5 Bước Chuyên Sâu

AI Agent thực hiện quy trình phân tích Landing Page theo 5 bước tiêu chuẩn quốc tế:

### Bước 1: Quét cấu trúc Semantic HTML5, Clean URLs & SEO Thực Thể 2027 (Semantic & Entity Auditing)
*   [ ] Kiểm tra cặp thẻ `<form>` ngữ nghĩa (kể cả modal `#car-lead-form`), nút bấm `<button type="submit">`, thuộc tính `autocomplete`, thẻ `<main>` trên 100% trang và thứ tự Heading chuẩn (`H1 → H2 → H3`, không nhảy cấp `H2 → H4`, không để `<h2>` placeholder dòng xe khác trong modal).
*   [ ] Xác minh thẻ meta viewport, `<title>` độc bản **≤ 60 ký tự**, `meta description` độc bản **≤ 160 ký tự**, `og:locale="vi_VN"`, `og:image` `1200×630` (`og-banner-1200x630.jpg` hoặc Cloudinary `w_1200,h_630,c_fill,g_auto,f_jpg,q_auto` đúng dòng xe), HTML `< 250 KB` (tránh **Googlebot 2MB uncompressed cap**), và Schema Markup JSON-LD 2027:
    *   **Rich Results hoạt động**: `AutoDealer`/`LocalBusiness` (E.164 `+84888813838`, tọa độ Maps `10.843539, 106.776187`, `areaServed`, `knowsAbout`, `AggregateRating`, `MerchantReturnPolicy`), `WebSite` (`name: "Auto 28"`, **KHÔNG dùng `SearchAction`** đã khai tử 21/11/2024), `BreadcrumbList` (`@id` độc bản theo từng trang), `Article` (`inLanguage: "vi"` trên 9 trang `/so-sanh-*` & 2 trang cẩm nang).
    *   **Entity / AI Grounding (Google đã ngừng Rich Results)**: `CollectionPage`/`ItemList`/`Car` (Vehicle Listing retired 06/2025–01/2026 → giữ theo **Lựa chọn B**: sinh động từ `cars_data.js`, lọc `SOLD`, bỏ `offers`/`price` khi `sale_price === 0`, 0 Microdata `Car` lỗi); `FAQPage` (Google ngừng FAQ Rich Results 07/05/2026 → chỉ giữ khi **khớp 100% verbatim** với visible HTML); **KHÔNG tạo mới** `HowTo` (09/2023) và 7 loại khai tử 11/2025–01/2026 (`Practice Problems`, `Course Info`, `Claim Review`, `Estimated Salary`, `Learning Video`, `Special Announcement`, `Book Actions`).
*   [ ] **Clean URLs, Redirects & Sitelinks Integrity**: 100% link điều hướng nội bộ `<a href>` dùng Clean URL (`/`, `/vf3`…`/fadil`, `/so-sanh-*`, `/dinh-gia-*`, `/tinh-tra-gop`, `/huong-dan-phap-ly`, `/huong-dan-mua-xe-dien`), KHÔNG có `.html` hay `?filter=`. 12 trang `<slug>.html` & 9 trang `so-sanh-*.html` xuất tĩnh khớp `vercel.json` rewrite; 6 alias cũ dùng 301 permanent redirect (`permanent: true`).
*   [ ] **Sitemap, Near-Duplicate & Empty-State Guard**: `sitemap.xml` chỉ chứa **38 URL công khai** khớp canonical (KHÔNG chứa `/auto28-studio` `noindex`, không đặt link quản trị ở footer); các trang dòng xe đang có `0` xe có `#cars-empty-state` tĩnh (tránh Soft 404), ngược lại trang còn xe không in text *"Đã bàn giao hết"* gây nhiễu DOM; rà soát tỷ lệ Near-Duplicate (< 60% boilerplate) và Contextual Internal Links theo `.agents/skills/google-seo-geo/SKILL.md`.
*   [ ] **Cache Busting Parity**: Mọi thay đổi CSS/JS đã tăng phiên bản `?v=X.Y.Z` đồng bộ trong `package.json`, `sw.js`, `build_landing.js` và các trang tĩnh (vì `vercel.json` cache `.css`/`.js` dạng `immutable`, HTML `max-age=0, must-revalidate`).
*   [ ] Đối chiếu với các quy tắc kiểm thử chi tiết trong [REFERENCE.md](REFERENCE.md).

### Bước 2: Kiểm tra Hiệu năng & Core Web Vitals 2027 (CWV Field Data, LoAF & Speculation Rules)
*   [ ] **LCP ≤ 2.5s (target < 2.0s)** trên CrUX 75th Percentile (cả Mobile & Desktop): Tải ảnh Hero nhanh, hỗ trợ `fetchpriority="high"`, định dạng WebP/AVIF (< 250KB) và `loading="lazy"` cho ảnh Below the fold.
*   [ ] **INP ≤ 200ms (target < 150ms)**: Phản hồi tương tác tức thì, dùng **Long Animation Frames (LoAF) API** để soi tác vụ > 50ms và cô lập 3rd-party pixels qua `requestIdleCallback`.
*   [ ] **CLS ≤ 0.1 (target < 0.05)**: Bố cục ổn định tuyệt đối, dùng `width`/`height` hoặc `aspect-ratio` cho tất cả media.
*   [ ] **Resource Hints & Speculation Rules**: Khai báo `<link rel="preconnect">`, `dns-prefetch`, và cân nhắc **Speculation Rules API** (`prefetch`) thay `rel="prefetch"` cũ cho chuyển trang gần tức thời.

### Bước 3: Đánh giá Đo lường Chuyển đổi, Pixel 2027, OCT & Signal Recovery (Hybrid Conversion Tracking)
*   [ ] **38-Page Pixel Hygiene**: Đủ đúng 1 GTM (`GTM-PPKRWBPC` quản lý tập trung GA4 + Google Ads, 0 `gtag.js` rời, 0 Double GTM), 1 Meta Dataset/Pixel (`537471081061777`), 1 TikTok Pixel (`D802OM3C77UEKU3Q3HPG` đủ `ttq.load()` + kiểm tra `typeof window.ttq.track === 'function'`), 0 trùng `loadThirdPartyPixels()` (loại trừ `auto28-studio.html` & `404.html`).
*   [ ] **DataLayer, Zero Plaintext PII & Cross-Platform Phone Hashing**: Xác minh `window.dataLayer.push()` chỉ bắn khi gửi thành công với `value` kiểu **Number** và **KHÔNG chứa PII plaintext**. Kiểm tra tách đúng chuẩn SHA-256: **Google Ads Enhanced Conversions & TikTok** băm E.164 **CÓ `+`** (`+84...`), còn **Meta Pixel/CAPI & OpenAI/ChatGPT Ads CAPI** băm digits-only **KHÔNG `+`** (`84...`).
*   [ ] **Meta CAPI / Deduplication & Anti-Double-Init**: Xác minh `event_id` (`eventID` browser / `event_id` CAPI) đồng bộ trong cửa sổ 48h; CẤM gọi `fbq('init', id, userData)` 2 lần trên 1 trang (dùng Automatic Advanced Matching + CAPI server-side với `phone_meta_sha256`); kiểm tra lộ trình **Google Tag Gateway (First-Party Mode)** & **Consent Mode v2** (4 tín hiệu).
*   [ ] **TikTok Events API 2.0 Parity**: Kiểm tra `contents` array (`content_id`, `content_type`, `quantity`, `price`), `event_id` (48h dedup + 5p merge), `ttclid` và `_ttp`.
*   [ ] **OpenAI / ChatGPT Ads Pixel (`oaiq`) & CAPI (khi bật)**: Tắt `debug: true` trên production, gọi tường minh `oaiq("measure", "page_viewed", ...)` sau `init`, đủ `type` (`contents`/`customer_action` — không dùng `custom` cho mục tiêu oCPC), `amount` VND giữ nguyên số nguyên (không nhân 100), bảo toàn `?oppref=` / `__oppref` / `__obref` qua redirect, dedup 48h `event_id` ↔ CAPI `id` (`bzr.openai.com/v1/events`), phân tách UTM Paid Ads vs Organic `utm_source=chatgpt.com` trong GA4.
*   [ ] **Anti-Spam, Strategic Friction, OCT & Clarity Hygiene**: Vô hiệu hóa nút gửi (`submitBtn.disabled = true`) tránh Click Spamming, phản hồi `:user-valid` / `:user-invalid`, bảo toàn Click IDs phục vụ Offline Conversion Tracking (OCT), tách kênh GA4 AI Referrals; nếu cài Microsoft Clarity phải nạp non-blocking sau FCP và mask PII input.

### Bước 4: Phân tích Tối ưu hóa SEO AI (Google SEO & GEO 2027 — AI Overviews, AI Mode, ChatGPT, Perplexity, Copilot)
*   [ ] **Machine Readability, MUVERA & Query Fan-Out**: Nội dung cốt lõi hiển thị trực tiếp trên HTML tĩnh / SSR (< 250 KB, tránh Googlebot 2MB cap); Google AI Overviews & AI Mode dùng Core Ranking Systems + MUVERA/Query Fan-Out từ chỉ mục `Googlebot`.
*   [ ] **Answer-First, Passage Citability & Factual Freshness (Jan 2027 Core Update)**: Đoạn mở đầu 50–150 từ và từng đoạn trả lời phụ 40–80 từ tự đứng độc lập, dữ liệu cập nhật thật từ `cars_data.js` (CẤM fake date churn), kèm bằng chứng kiểm định 176 hạng mục & SOH pin BMS.
*   [ ] **3-Layer Google AI Controls, 3-Tier Crawlers, `llms.txt` & Telemetry 2027**: Không gắn `nosnippet` lên trang SEO (có thể dùng `data-nosnippet` cho UI nhiễu); `robots.txt` chuẩn RFC 9309 mở Tier 1/2 AI Search Bots & ghi nhận `Google-Extended` / IETF AIPREF `__usage_ai-training`; đồng bộ `llms.txt` & `llms-full.txt` (38 URLs); chạy **IndexNow** và theo dõi **GSC Generative AI Performance Report / API (`scope: "generativeAi"`)** + **Bing Webmaster Tools AI Performance Report**.
*   [ ] **Trích dẫn AI**: Cấu trúc thông số kỹ thuật qua thẻ `<table>`, quy trình qua `<ul>`/`<ol>` và khối FAQ hội thoại (đồng bộ 100% verbatim với JSON-LD). Chi tiết xem `.agents/skills/google-seo-geo/SKILL.md`.

### Bước 5: Kiểm định Mobile UX/UI & WCAG 2.2 Accessibility (Visual & Viewport Auditing)
*   [ ] Touch target tối thiểu `48x48px` cho tất cả các nút tương tác và liên hệ.
*   [ ] **No Mobile Sticky Bar & Vertical Card Layout**: CẤM thanh Sticky CTA Bar đáy màn hình; thẻ xe trên mobile (`≤ 639px`) bắt buộc xếp dọc (`flex-direction: column`, ảnh `16:10`), khoảng cách giữa các section & footer chuẩn `2rem` (`32px`).
*   [ ] Spacing System chuẩn bội số 4px / 8px (triệt tiêu Spacing số lẻ và Ghost Spacing).
*   [ ] Đảm bảo độ tương phản màu sắc WCAG Level AA (tỷ lệ tương phản >= 4.5:1).
*   [ ] **Visual Viewport Boundary & Reflow (WCAG 2.2 SC 1.4.10)**: Kiểm tra trực quan không bị che khuất/cắt cụt Form CTA (Button & Inputs) ở màn hình di động dọc (Mobile Viewport Clipping).
*   [ ] **Non-Overlapping Element Placement**: Đảm bảo các nút điều khiển (Close Button `X`, Navigation Arrows) không bị chèn đè lên vùng hình ảnh/nội dung sản phẩm gây xung đột thị giác.
*   [ ] **Automotive CRO 2027 Hygiene**: Không dùng Dark Patterns (countdown giả, voucher ảo, xe `SOLD` Phantom Inventory); kiểm tra **Filter Data Parity** (CẤM lọc giá số học khi xe có `data-price="0"`); đảm bảo AI Traffic Deep-Page Continuity, Objection-Snapping Microcopy ngay sát CTA, nút Zalo nạp sẵn ngữ cảnh xe, thông điệp kỳ vọng `< 5 phút` sau gửi form, chính sách vay **70%**, thuật ngữ **"Xe mua pin"/"Xe thuê pin"** và minh bạch chỉ số pin SoH trên xe điện lướt.

## Tiêu Chí Chấm Điểm & Đánh Giá (Scoring Integrity)
*   **Nguyên tắc thành thật & Khắt khe**: Đánh giá dựa 100% trên bằng chứng thực tế từ mã nguồn và script kiểm thử tự động. Tuyệt đối không nâng điểm ảo, không bỏ qua các lỗi tiềm ẩn.
*   **90 - 100đ**: Xuất sắc (Ready to Launch).
*   **75 - 89đ**: Khá (Đồng ý deploy, tinh chỉnh thêm).
*   **Dưới 75đ**: Chưa Đạt (Bắt buộc sửa lại trước khi ra mắt).

