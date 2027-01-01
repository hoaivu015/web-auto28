---
name: seo-schema-autogen
description: >
  Quy trình tự động tạo, đồng bộ và kiểm thử dữ liệu có cấu trúc Schema.org JSON-LD 2027
  (AutoDealer, WebSite, BreadcrumbList, CollectionPage/ItemList/Car/Offer, FAQPage verbatim, Article),
  tối ưu Google Sitelinks / Clean URLs trên 38 trang công khai, và đồng bộ thực thể cho hệ thống
  Google SEO & GEO 2027 (liên kết chéo với skill `google-seo-geo`).
  Kích hoạt khi: tạo trang xe mới, sửa bảng giá xe, tối ưu Sitelinks/canonical/robots.txt/llms.txt,
  kiểm tra Schema JSON-LD hoặc chống Schema Drift.
---

# 🔍 SEO Schema AutoGen, Sitelinks & Entity Graph 2027 — Auto 28
# Version: 5.0 | Chuẩn: Google Search Central 2027 + Schema.org + E-E-A-T + GEO/AEO 2027 + CWV 2027
# Nguồn: Google Search Central (2025–2027) + Schema.org + WHATWG + W3C + llms.txt + IndexNow
# Companion Skill: Chiến lược Google SEO & GEO 2027 chuyên sâu (MUVERA, Query Fan-Out, Jan 2027 Core Update, 3-Layer AI Controls, GSC/Bing AI) xem `.agents/skills/google-seo-geo/SKILL.md`

---

## 1. KHI NÀO KÍCH HOẠT

Bắt buộc chạy skill này khi:
- Thêm hoặc chỉnh sửa thông tin xe trong `cars_data.js` hoặc `build_landing.js`.
- Cập nhật giá bán, số lượng xe kho, tiêu đề `<title>`, meta description, ảnh `og:image`, hoặc JSON-LD.
- Tối ưu Google Sitelinks, Clean URLs, Canonical, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, hoặc `vercel.json`.
- Kiểm tra tính tuân thủ dữ liệu có cấu trúc với Google Rich Results Test / Schema Validator.
- Tối ưu khả năng xuất hiện & được trích dẫn trong **Google AI Overviews / AI Mode**, **ChatGPT Search**, **Perplexity**, **Claude**, và **Microsoft Copilot**.

---

## 2. THÔNG TIN THỰC THỂ GỐC (SINGLE SOURCE OF TRUTH — AUTO 28 v2.7.2)

> [!IMPORTANT]
> **Tuyệt đối không tự bịa số điện thoại, địa chỉ, tọa độ, tên miền hoặc đường dẫn ảnh mẫu.** Mọi Schema và thẻ meta PHẢI khớp 100% với thông tin chính thức sau:

| Trường | Giá trị chính thức |
|---|---|
| **Domain chuẩn (Canonical)** | `https://www.auto28.com.vn` *(luôn có `www.`, HTTPS, CẤM dùng `auto28.vn`)* |
| **Site Name chuẩn** | `Auto 28` *(đồng nhất trên `WebSite.name`, `og:site_name`, `application-name`, `apple-mobile-web-app-title`, Breadcrumb cấp 1)* |
| **Entity `@id` chính** | `https://www.auto28.com.vn/#autodealer` và `https://www.auto28.com.vn/#website` |
| **Hotline (Schema E.164)** | `+84888813838` *(hiển thị UI: `0888.81.38.38`, `tel:0888813838`, `https://zalo.me/0888813838`)* |
| **Địa chỉ Showroom** | `8F Đường Trịnh Hoài Đức, Phường Hiệp Phú, TP. Thủ Đức, TP. Hồ Chí Minh` (`postalCode: 700000`, `VN`) |
| **Tọa độ Geo (Maps đồng bộ)** | `10.843539, 106.776187` (`geo.region: VN-SG`, `geo.position: 10.843539;106.776187`) |
| **Giờ mở cửa** | `08:00 - 19:30` (Thứ 2 – Chủ Nhật) |
| **Logo / Favicon / Apple Icon** | `https://www.auto28.com.vn/assets/logos/logo.jpg` (`512×512 px`) |
| **OG Banner mặc định** | `https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg` (`1200×630 px`; trang dòng xe dùng Cloudinary `w_1200,h_630,c_fill,g_auto,f_jpg,q_auto` đúng dòng xe) |
| **Ngôn ngữ & Locale** | `<html lang="vi">`, `og:locale: vi_VN` |
| **Mạng xã hội (`sameAs`)** | `https://auto28.bonbanh.com/`, `https://www.facebook.com/otoluotsaigon9/`, `https://www.tiktok.com/@auto.2828` |
| **Đánh giá & Đổi trả** | `ratingValue: "4.9"`, `reviewCount: "168"`, `merchantReturnDays: 7` |
| **Thuật ngữ Pin bắt buộc** | `"Xe mua pin"` / `"Xe thuê pin"` *(CẤM `"Xe sở hữu pin"`, `"Mua đứt pin"`)* |

---

## 3. BẢN ĐỒ VÒNG ĐỜI STRUCTURED DATA GOOGLE 2025–2027

> [!WARNING]
> Google đã tinh gọn mạnh hệ thống Rich Results qua chiến dịch *"Simplifying the search results page"* (2025–2026). Agent PHẢI phân biệt rạch ròi giữa **Rich Results còn hiệu lực trên Google SERP 2027** và **Schema.org giữ lại cho Entity Graph & AI/GEO**:

| Loại Schema | Trạng thái Google Rich Results (2027) | Quy tắc áp dụng tại Auto 28 |
|---|---|---|
| **`AutoDealer` / `LocalBusiness`** | ✅ **Hoạt động mạnh** (Local Entity, Review, Return Policy) | **BẮT BUỘC** dùng `@id: #autodealer`, `telephone` chuẩn E.164 `+84888813838`, `geo` chuẩn Maps, `areaServed` (7 khu vực), `knowsAbout` (19 thực thể), `sameAs`. |
| **`WebSite` (Site Name)** | ✅ **Hoạt động mạnh** (`name` + `alternateName`) | **BẮT BUỘC** `name: "Auto 28"`. **CẤM `SearchAction`** (đã khai tử 21/11/2024). |
| **`BreadcrumbList`** | ✅ **Hoạt động mạnh** (SERP Breadcrumb Path) | **BẮT BUỘC** `@id` độc bản khớp đúng canonical của từng trang. |
| **`Article` / `ProfilePage`** | ✅ **Hoạt động mạnh** (E-E-A-T, Author/Publisher transparency) | Dùng trên 9 trang `/so-sanh-*` và 2 trang cẩm nang (`huong-dan-mua-xe-dien`, `huong-dan-phap-ly`) kèm `inLanguage: "vi"`, `datePublished`, `dateModified`, `publisher: { "@id": "#autodealer" }`. |
| **`CollectionPage` + `ItemList` + `Car` + `Offer`** | ⚠️ **Google Vehicle Listing Rich Results đã khai tử (06/2025–01/2026)** | **Vẫn giữ JSON-LD** cho Entity Graph & AI/GEO grounding theo **Lựa chọn B**: sinh động từ `cars_data.js` (lọc `status !== 'SOLD'`), **bỏ `offers`/`price` khi `sale_price === 0` ("Liên hệ")**, dùng `unitCode: "KMT"` cho ODO, URL `#car-<id>`. **CẤM** trộn Microdata `Car` thiếu thuộc tính lên thẻ HTML. |
| **`FAQPage`** | ⚠️ **Google ngừng hoàn toàn FAQ Rich Results ngày 07/05/2026** (gỡ khỏi GSC & Rich Results Test giữa 2026) | Không còn hiển thị dropdown trên Google SERP, nhưng vẫn hợp lệ Schema.org giúp AI/LLM trích xuất Q&A. **BẮT BUỘC khớp 100% nguyên văn (verbatim) với HTML hiển thị trên trang** — CẤM schema ẩn hoặc lệch câu chữ. |
| **`HowTo`** | ❌ **Đã khai tử từ tháng 09/2023** | **KHÔNG tạo mới** cho Featured Snippet. Trình bày quy trình bằng thẻ `<ol>`/`<li>` ngữ nghĩa chuẩn HTML5 trên trang. |
| **Book Actions, Course Info, Claim Review, Estimated Salary, Learning Video, Practice Problems, Special Announcement** | ❌ **Đã khai tử (11/2025 – 01/2026)** | Đã gỡ khỏi Search Console, Rich Results Test và Search Appearance; không sử dụng. |
| **`Sitelinks Search Box` (`SearchAction`)** | ❌ **Đã khai tử 21/11/2024** | **CẤM DÙNG** tuyệt đối. |

---

## 4. CÁC MẪU SCHEMA JSON-LD CHUẨN AUTO 28 (2026)

### 4.1 — Schema `AutoDealer` + `LocalBusiness` với `@id` Entity

```json
{
  "@type": ["AutoDealer", "LocalBusiness"],
  "@id": "https://www.auto28.com.vn/#autodealer",
  "name": "Auto 28 - Hệ Thống Xe VinFast Lướt Uy Tín TP.HCM & Lân Cận",
  "alternateName": "Ô Tô Lướt Sài Gòn Auto 28",
  "description": "Auto 28 là hệ thống chuyên mua bán, ký gửi và định giá xe VinFast lướt uy tín hàng đầu tại TP.HCM và các tỉnh lân cận (Bình Dương, Đồng Nai, Long An...).",
  "telephone": "+84888813838",
  "url": "https://www.auto28.com.vn/",
  "logo": "https://www.auto28.com.vn/assets/logos/logo.jpg",
  "image": "https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg",
  "priceRange": "$$",
  "currenciesAccepted": "VND",
  "paymentAccepted": "Tiền mặt, Chuyển khoản, Hỗ trợ trả góp ngân hàng",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8F Đường Trịnh Hoài Đức",
    "addressLocality": "Phường Hiệp Phú",
    "addressRegion": "TP. Thủ Đức, TP. Hồ Chí Minh",
    "postalCode": "700000",
    "addressCountry": "VN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "10.843539",
    "longitude": "106.776187"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "08:00",
      "closes": "19:30"
    }
  ],
  "sameAs": [
    "https://auto28.bonbanh.com/",
    "https://www.facebook.com/otoluotsaigon9/",
    "https://www.tiktok.com/@auto.2828"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "168",
    "bestRating": "5",
    "worstRating": "1"
  },
  "hasMerchantReturnPolicy": {
    "@type": "MerchantReturnPolicy",
    "applicableCountry": "VN",
    "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
    "merchantReturnDays": 7
  }
}
```

### 4.2 — Schema `WebSite` (Site Name chuẩn Google 2026 — KHÔNG dùng `SearchAction`)

```json
{
  "@type": "WebSite",
  "@id": "https://www.auto28.com.vn/#website",
  "url": "https://www.auto28.com.vn/",
  "name": "Auto 28",
  "alternateName": [
    "Auto28",
    "Auto28.com.vn",
    "Auto 28 - Mua Bán Xe VinFast Lướt",
    "https://www.auto28.com.vn"
  ],
  "description": "Nền tảng mua bán, định giá và kiểm định xe VinFast lướt chất lượng cao.",
  "publisher": { "@id": "https://www.auto28.com.vn/#autodealer" }
}
```

### 4.3 — Schema `BreadcrumbList` (Độc bản `@id` theo từng trang)

- Mỗi trang PHẢI có `@id` Breadcrumb riêng khớp đúng URL canonical (ví dụ `https://www.auto28.com.vn/dinh-gia-vf3#breadcrumb`, KHÔNG dùng chung `dinh-gia-ban-xe#breadcrumb`).
- Phần tử cấp 1 dùng `"name": "Auto 28"`, `"item": "https://www.auto28.com.vn/"`.

### 4.4 — Schema `ItemList` + `Car` + `Offer` (Lựa chọn B — Chống lỗi giá 0đ)

- Sinh động 100% từ `cars_data.js` trong `build_landing.js` — không hardcode tay.
- **Xe có giá niêm yết (`sale_price > 0`)**: Gắn đầy đủ `offers: { "@type": "Offer", "price": <number>, "priceCurrency": "VND", "itemCondition": "https://schema.org/UsedCondition", "availability": "https://schema.org/InStock", "seller": { "@id": "https://www.auto28.com.vn/#autodealer" } }`.
- **Xe giá "Liên hệ" (`sale_price === 0` hoặc chưa công bố)**: **BỎ hẳn block `offers`/`price`** trong `ItemList` (tuyệt đối KHÔNG xuất `"price": 0`).
- **Thông số ODO chuẩn Schema.org**: `mileageFromOdometer: { "@type": "QuantitativeValue", "value": <number>, "unitCode": "KMT" }`.
- **CẤM Microdata trùng lặp**: Không gắn `itemscope itemtype="https://schema.org/Car"` thiếu trường bắt buộc lên các card HTML; quản lý thống nhất qua JSON-LD.

---

## 5. GEO / AEO 2026 — TỐI ƯU TÌM KIẾM AI (AI OVERVIEWS, AI MODE, CHATGPT, PERPLEXITY)

### 5.1 — Nguyên tắc Google AI Overviews & AI Mode (RAG + Query Fan-out)
- **Nền tảng Organic bắt buộc**: Google AI Overviews & AI Mode dùng **RAG + Query Fan-out** trực tiếp trên chỉ mục tìm kiếm cốt lõi của Google (`Googlebot`). Đa số URL được trích dẫn đều nằm trong Top 10 kết quả tự nhiên.
- **Theo dõi riêng trên Google Search Console (2026)**: Kiểm tra **Generative AI Performance Report** trong GSC để tách riêng AI Clicks, CTR, Query Groups và **AI Impression Share** của AI Overviews / AI Mode khỏi traffic blue-link truyền thống.

### 5.2 — Kỹ thuật Nội dung Được AI Trích Dẫn (Citation Engineering)
1. **Quy tắc Answer-First (50 từ đầu tiên)**: Ngay dưới mỗi tiêu đề H2/H3 dạng câu hỏi tự nhiên, 2 câu đầu tiên phải trả lời trực diện, khách quan, dùng câu khẳng định (CẤM từ mơ hồ *"có vẻ"*, *"có thể"*, *"nên"*).
2. **Dữ liệu Độc quyền & Kiểm chứng được (+30–40% tỷ lệ trích dẫn AI)**: Ưu tiên thông số thực tế thay vì văn mẫu mà LLM đã có sẵn: kết quả kiểm định **176 hạng mục**, chỉ số **SOH pin thực tế từ BMS**, biên độ giá kho cập nhật theo tháng, chính sách đổi trả 7 ngày.
3. **Cấu trúc máy đọc chuẩn HTML5**:
   - Đủ thẻ `<main>` bao bọc nội dung chính trên 100% trang (kể cả 13 trang Showroom).
   - Heading chặt chẽ: duy nhất 1 `<h1>`, không nhảy cấp (`H2 → H3`, CẤM `H2 → H4`).
   - Bảng so sánh phiên bản/giá dùng thẻ `<table>` ngữ nghĩa; quy trình dùng `<ol>`/`<ul>`.
   - SSR/Static HTML fallback cho 100% thông tin quan trọng (xe, giá, địa chỉ, hotline) — kiểm chứng bằng `curl`.

### 5.3 — Phân Tầng AI Crawlers trong `robots.txt` (Chuẩn 2026)
Phân biệt rõ **3 nhóm bot AI** để không vô tình chặn hiển thị tìm kiếm:

| Nhóm Bot | User-Agents (2026) | Vai trò | Khuyến nghị cho Auto 28 |
|---|---|---|---|
| **1. AI Search / Retrieval Indexers** | `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot` | Thu thập chỉ mục để **trích dẫn & gắn link** trong câu trả lời AI Search | **BẮT BUỘC `Allow: /`** (chặn = mất hiển thị trên ChatGPT/Claude/Perplexity/Google/Copilot) |
| **2. Live User-Triggered Fetchers** | `ChatGPT-User`, `Claude-User`, `Perplexity-User` | Truy cập live khi người dùng hỏi trực tiếp trong phiên chat *(lưu ý: có thể bỏ qua robots.txt hoặc bị chặn bởi WAF/CDN)* | **`Allow: /`** và đảm bảo Cloudflare/Vercel WAF không trả 403/429 |
| **3. Training Crawlers & Control Tokens** | `GPTBot`, `ClaudeBot`, `Applebot-Extended`, `Google-Extended` | Huấn luyện mô hình nền tảng *(Lưu ý: `Google-Extended` là **control token**, không phải bot độc lập; chặn nó không ảnh hưởng Google Search hay AI Overviews)* | Auto 28 hiện **`Allow: /`** để tối đa nhận diện thương hiệu; có thể tách chặn riêng nếu muốn bảo vệ dữ liệu độc quyền |

> [!NOTE]
> Lưu ý gỡ bỏ các user-agent cũ/không còn duy trì như `Claude-Web` và bổ sung đủ `Claude-SearchBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User` khi cập nhật `robots.txt`.

### 5.4 — `llms.txt` & `llms-full.txt` (Thực tế 2026)
- **Thực tế nền tảng**: Google Search xác nhận **không dùng/không yêu cầu `llms.txt`** cho AI Overviews/AI Mode; tuy nhiên các AI Agent, trợ lý lập trình/nghiên cứu và công cụ tìm kiếm thay thế sử dụng `llms.txt` như bản đồ Markdown sạch, không nhiễu JS/nav.
- **Tiêu chuẩn duy trì**:
  - Đặt tại gốc `https://www.auto28.com.vn/llms.txt` và `llms-full.txt`.
  - Mở đầu bằng blockquote 2–3 câu mô tả thực thể + NAP chính thức.
  - Giữ gọn 30–150 liên kết canonical quan trọng (không thay thế `sitemap.xml`).
  - Tự động đồng bộ bảng giá & danh sách link mỗi khi cập nhật `cars_data.js` hoặc thêm trang mới.

### 5.5 — IndexNow & Bing Webmaster Tools (Kênh nuôi ChatGPT Search & Copilot)
- Vì **Microsoft Copilot** và **ChatGPT Search** phụ thuộc lớn vào chỉ mục Bing, cần xác minh site trên **Bing Webmaster Tools** và kích hoạt giao thức **IndexNow** để đẩy thông báo crawl tức thì mỗi khi cập nhật kho xe/bảng giá.

---

## 6. TIÊU CHUẨN GOOGLE SITELINKS, CLEAN URLs, REDIRECTS & CWV 2026

### 6.1 — Kiến trúc Static Model SEO Pages & Production Parity
- `npm run build` (`build_landing.js`) **BẮT BUỘC** xuất tĩnh `index.html` **và 12 file dòng xe** (`vf3.html`…`fadil.html`), mỗi file có `<title>`, `<meta description>` (≤ 160 ký tự), `<link rel="canonical">`, `H1`, Direct Answer, `og:image` đúng dòng xe, `BreadcrumbList` và thẻ xe pre-filter riêng.
- [vercel.json](file:///Users/phanvu/Desktop/lading-page/vercel.json) (`cleanUrls: true`, `outputDirectory: "."`):
  - Rewrite `/<slug>` → `/<slug>.html` (CẤM rewrite về `/index.html?filter=...`).
  - 6 alias cũ (`/showroom`, `/dinh-gia`, `/sell`, `/huong-dan`, `/du-toan-tra-gop`, `/studio`) PHẢI dùng **301 permanent redirects (`permanent: true`)**, không dùng rewrite gây trùng lặp nội dung.
  - Header HTML: `Cache-Control: public, max-age=0, must-revalidate`.
- **Đếm số xe động từ `cars_data.js`** trên H2; **Empty-State `#cars-empty-state`** chống Soft 404 cho dòng xe 0 xe (`vf9`, `vfe34`, `mpv`); không auto-scroll qua Hero H1 khi vào trực tiếp `/<slug>`.

### 6.2 — Clean URLs, Title ≤ 60 Ký Tự, Meta Description ≤ 160 Ký Tự & Menu Ngắn
- **100% Clean URLs** cho link nội bộ `<a href>` (CẤM `.html` hoặc `?filter=`). *(CSS/JS giữ relative `./style.css?v=X.Y.Z`.)*
- **Title ≤ 60 ký tự** đồng bộ `og:title` / `twitter:title`; **Meta Description ≤ 160 ký tự** độc bản từng trang.
- **Menu ngắn gọn nhất quán**: `Kho xe` · `So sánh xe` · `Tính trả góp` · `Thu mua xe` · `Pháp lý` · `Cẩm nang`.
- **Footer sạch**: Không đặt link quản trị nội bộ `/auto28-studio` ở footer công khai; `sitemap.xml` chỉ gồm đúng **38 URL công khai** (13 Showroom + 9 So sánh + 13 Định giá + 3 Công cụ/Cẩm nang; loại bỏ tuyệt đối trang `noindex`).
- **Googlebot 2MB Cap**: Đặt toàn bộ JSON-LD trong `<head>` (vài chục KB đầu tiên) và giữ HTML mỗi trang `< 250 KB` để tránh bị Googlebot cắt cụt ở mốc 2 MB chưa nén.

### 6.3 — Core Web Vitals 2026 (Field Data CrUX 75th Percentile)
- **Ngưỡng bắt buộc trên cả Mobile & Desktop (CrUX 28 ngày)**: **LCP ≤ 2.5s** (target Auto 28 `< 2.0s`), **INP ≤ 200ms** (target `< 150ms`), **CLS ≤ 0.1** (target `< 0.05`), **TTFB < 600ms**.
- **Long Animation Frames (LoAF) API**: Công cụ chuẩn 2026 để tìm chính xác script/function gây frame > 50ms làm xấu INP.
- **Speculation Rules API**: Có thể dùng `<script type="speculationrules">` (`prefetch` theo `eagerness: "moderate"`) thay `rel="prefetch"` cũ để chuyển trang `/vf3`…`/dinh-gia-ban-xe` gần như tức thời (giảm LCP thực tế).
- **Immutable Cache Busting**: Mọi sửa đổi CSS/JS bắt buộc tăng `?v=X.Y.Z` đồng bộ trên `package.json`, `sw.js`, `build_landing.js` và toàn bộ HTML độc lập.

---

## 7. CHECKLIST KIỂM THỬ TRƯỚC KHI DEPLOY

```
━━━ SEO, SCHEMA & GEO 2027 VALIDATION CHECKLIST (38 TRANG) ━━━
[ ] `npm run build && npm run healthcheck` -> ✅ 10/10 PASS?
[ ] 100% JSON-LD trên cả 38 trang công khai pass `JSON.parse()` và đặt sớm trong `<head>` (HTML < 250 KB, tránh Googlebot 2MB cap)?
[ ] Không còn `SearchAction`, `HowTo`, domain `auto28.vn`, tọa độ cũ `10.8495`, hay SĐT thiếu `+84` trong Schema?
[ ] `WebSite.name`, `og:site_name`, `application-name`, Breadcrumb #1 = "Auto 28" và `og:locale` = "vi_VN"?
[ ] Mỗi trang (kể cả 12 `dinh-gia-*.html` & 9 `so-sanh-*.html`) có Breadcrumb `@id` độc bản khớp canonical?
[ ] `ItemList` sinh động từ `cars_data.js` (lọc `SOLD`), bỏ `offers`/`price` khi `sale_price === 0`, 0 Microdata `Car` lỗi?
[ ] 100% `FAQPage` JSON-LD khớp nguyên văn (verbatim) với HTML hiển thị trên trang?
[ ] `og:image` dùng `og-banner-1200x630.jpg` (`1200×630`) hoặc đúng ảnh dòng xe (`w_1200,h_630,c_fill,g_auto,f_jpg,q_auto`), `logo` dùng `logo.jpg` (`512×512`)?
[ ] Toàn bộ `<title>` ≤ 60 ký tự, `<meta description>` ≤ 160 ký tự, mỗi trang có đúng 1 `<main>` & 1 `<h1>`, không nhảy cấp Heading?
[ ] 0 link nội bộ `<a href>` còn `.html` hay `?filter=`; 6 alias trong `vercel.json` là 301 permanent?
[ ] `sitemap.xml` có đúng 38 URL khớp canonical (không có `/auto28-studio`), đồng bộ `llms.txt` & `llms-full.txt`?
[ ] `robots.txt` chuẩn RFC 9309 mở Tier 1/2 AI Search Bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User`) & ghi nhận 3 lớp AI Control (`Google-Extended` / `__usage_ai-training`, GSC Search Generative AI Control, `data-nosnippet`)?
[ ] Trang dòng xe 0 xe có `#cars-empty-state` tĩnh (chống Soft 404), còn trang đang có xe không in text "Đã bàn giao hết" gây nhiễu DOM?
[ ] Đã rà soát Near-Duplicate (< 60% boilerplate) & Cannibalization theo `.agents/skills/google-seo-geo/SKILL.md`?
[ ] Sau deploy Vercel: `curl -sL https://www.auto28.com.vn/vf7 | grep -E '<title>|canonical|og:image'` trả về đúng VF 7 & chạy `npm run indexnow`?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 8. REFERENCES

- [Google Search Central — Structured Data Updates & Simplifying Search Results (2025–2026)](https://developers.google.com/search/docs/appearance/structured-data)
- [Google Search Central — AI Features & Your Website (AI Overviews / AI Mode)](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Central — Sitelinks & Site Names](https://developers.google.com/search/docs/appearance/site-names)
- [Schema.org — AutoDealer, Car & ItemList](https://schema.org/AutoDealer)
- [Web.dev — Core Web Vitals, LoAF API & Speculation Rules API](https://web.dev/articles/vitals)
- [llms.txt Proposal Specification](https://llmstxt.org/)
- [IndexNow Protocol](https://www.indexnow.org/)
- [Google Rich Results Test](https://search.google.com/test/rich-results) | [Schema Validator](https://validator.schema.org/)
