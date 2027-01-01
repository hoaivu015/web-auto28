---
name: google-seo-geo
description: >
  Hệ thống tiêu chuẩn & quy trình thực chiến tối ưu SEO và GEO Google 2027 (Google Search Central 2027,
  AI Overviews, AI Mode, MUVERA & Query Fan-Out, January 2027 Freshness Core Update, Spam Policies,
  GSC Generative AI Performance Report & API, Property Groups, 3-Layer Google AI Controls gồm
  Google-Extended / IETF AIPREF __usage_ai-training / GSC Search Generative AI Control / nosnippet,
  Googlebot 2MB Cap, CWV 2027 LoAF / Speculation Rules / Soft Navigations, Near-Duplicate & Cannibalization Guard,
  Local GBP Grounding, và Bing AI Performance / IndexNow / Cross-AI Crawlers) cho dự án Auto 28 (38 trang công khai).
  Kích hoạt khi: audit thứ hạng GSC, cải thiện vị trí nhóm từ khóa, tối ưu hiển thị & trích dẫn trong
  Google AI Overviews / AI Mode / ChatGPT Search / Perplexity / Copilot, xử lý biến động Core/Spam Update,
  chống trùng lặp/ăn thịt từ khóa giữa các cụm trang, hoặc cập nhật kiến thức SEO/GEO Google.
---

# 🌐 GOOGLE SEO & GEO 2027 PLAYBOOK — Auto 28
# Version: 1.0 | Chuẩn: Google Search Central (2026–2027) + Web.dev CWV 2027 + Bing AI Performance + IETF AIPREF
# Liên kết chéo: Schema JSON-LD chi tiết xem `.agents/skills/seo-schema-autogen/SKILL.md` (v5.0)

---

## 1. KHI NÀO KÍCH HOẠT

Bắt buộc kích hoạt skill này khi:
- Phân tích dữ liệu Google Search Console (GSC), thứ hạng từ khóa, CTR hoặc lập kế hoạch đẩy Top (ví dụ nhóm `vf7 lướt`, `vf6 lướt`, `lux a lướt`).
- Tối ưu khả năng xuất hiện & được trích dẫn (**AI Citation Share**) trong **Google AI Overviews**, **Google AI Mode**, **Google Discover**, **ChatGPT Search**, **Perplexity**, **Claude**, và **Microsoft Copilot**.
- Kiểm toán kỹ thuật SEO: Googlebot 2MB cap, Near-Duplicate giữa 12 trang dòng xe, Keyword Cannibalization giữa 3 cụm (`/<slug>` vs `/so-sanh-<slug>` vs `/dinh-gia-<slug>`), Contextual Internal Linking, Core Web Vitals 2027.
- Chẩn đoán biến động sau **Core Update** (đặc biệt **January 2027 Core Update**) hoặc **Spam Update**.
- Cấu hình quyền kiểm soát AI (AI Training vs Search Grounding vs Snippet Preview) và hệ sinh thái AI Crawlers.

> [!NOTE]
> **Phân vai tránh Split-Brain:** Skill này quản lý toàn bộ **Chiến lược, Thuật toán, GEO/AI Retrieval, Technical Crawl, Content Architecture, GSC/Bing Telemetry và Local SEO Google 2027**. Mọi mẫu code JSON-LD chi tiết và checklist Clean URLs/Sitelinks đồng bộ tại [seo-schema-autogen/SKILL.md](file:///Users/phanvu/Desktop/lading-page/.agents/skills/seo-schema-autogen/SKILL.md).

---

## 2. KIẾN TRÚC TÌM KIẾM & TRUY XUẤT GOOGLE 2027 (VERIFIED PLATFORM MECHANICS)

### 2.1 — Nền tảng Cốt lõi: Không có "Schema AI bí mật"
Theo tài liệu chính thức **Google Search Central — AI Features & Your Website**:
- **AI Overviews** (tóm tắt AI trực tiếp trên SERP) và **AI Mode** (tìm kiếm hội thoại đa phương thức text/voice/image/follow-up chạy Gemini làm mô hình mặc định) đều chạy trên **hệ thống xếp hạng & chất lượng cốt lõi của Google Search** (Core Ranking Systems + RAG Grounding từ chỉ mục `Googlebot`).
- **Không tồn tại** thẻ meta hay Schema riêng biệt chỉ dành cho AI Overviews/AI Mode. Nền tảng Organic mạnh + HTML máy đọc sạch + dữ liệu thực tế kiểm chứng được là điều kiện tiên quyết để được trích dẫn.

### 2.2 — MUVERA & Query Fan-Out (Cơ chế truy xuất 2026–2027)
- **MUVERA (Multi-Vector Retrieval Algorithm + Fixed Dimensional Encoding — FDE):** Google tách truy vấn phức tạp theo nhiều chiều ngữ nghĩa cùng lúc (ý định, ngữ cảnh, thực thể, quan hệ) và đối sánh ở cấp độ đoạn văn (passage/chunk) thay vì chỉ khớp mật độ từ khóa bề mặt.
- **Query Fan-Out:** Khi người dùng hỏi một câu phức tạp trong AI Overviews / AI Mode (ví dụ: *"Có nên mua VinFast VF 7 Plus lướt đời 2025 không, pin còn bảo hành bao lâu?"*), hệ thống tự động tách thành **5–20 truy vấn phụ chạy song song** (giá lướt, thông số Eco vs Plus AWD, chính sách bảo hành pin 8 năm, rủi ro mua xe điện cũ, địa chỉ uy tín tại TP.HCM) rồi tổng hợp câu trả lời kèm link trích dẫn.
- **Hệ quả thực chiến cho Auto 28:** Một trang chỉ liệt kê thẻ xe trống trơn sẽ thua cuộc ở các nhánh Fan-Out. Trang muốn thắng phải phủ trọn **cụm ý định phụ** (phiên bản, chênh lệch tiết kiệm `%`, kiểm định 176 hạng mục, SOH pin BMS, bảo hành chính hãng 7–10 năm, pháp lý sang tên, trả góp) bằng các đoạn **Passage-Level Citability** (40–80 từ tự đứng độc lập, trả lời thẳng).

### 2.3 — Chu kỳ Thuật toán & Spam Policies 2026–2027 (Search Status Dashboard)

| Mốc cập nhật | Thời gian | Trọng tâm chính thức từ Google | Hành động bắt buộc tại Auto 28 |
|---|---|---|---|
| **Discover Core Update** | 05/02 – 27/02/2026 | Giảm clickbait/giật tít, ưu tiên nội dung gốc & địa phương | Tiêu đề trung thực, ảnh thật xe tại showroom (`1200×630`), không giật tít ảo |
| **March & May–Jun 2026 Core** | 27/03–08/04 & 21/05–02/06/2026 | Nâng cao độ tin cậy & chiều sâu thông tin | Duy trì First-Hand Proof (SOH pin, 176 hạng mục, thông số chuẩn) |
| **August 2026 Spam Update** | 18/08 – 21/08/2026 | Quét mạnh **Scaled Content Abuse** & trang programmatic mỏng | Chống trùng lặp Near-Duplicate giữa 12 trang dòng xe (`/vf3`…`/fadil`) & 13 trang định giá |
| **November 2026 Core Update** | 10/11 – 24/11/2026 | Cập nhật hệ thống xếp hạng cốt lõi diện rộng | Đợi ít nhất **1 tuần** sau khi hoàn tất rollout mới đánh giá dữ liệu |
| **December 2026 Spam Update** | 08/12 – 09/12/2026 (~28h) | Tinh chỉnh **SpamBrain** toàn cầu; spam nội dung có thể phục hồi khi sửa, spam link mất lợi ích vĩnh viễn | Tuyệt đối không mua backlink bẩn / spam anchor; ưu tiên link tự nhiên & local entity |
| **January 2027 Core Update** | Công bố 16/12/2026 · Rollout 01/2027 | **Factual Freshness (Độ mới thực chất)** cho **truy vấn dài, phức tạp** toàn cầu | Cập nhật **dữ liệu thật** (tồn kho `cars_data.js`, số xe, đời 2024–2027, ODO thật, bảo hành 2025–2026). **CẤM fake date churn** (chỉ sửa ngày mà không đổi dữ liệu thực). |

> [!CAUTION]
> **Cảnh báo Scaled Content Abuse & Site Reputation Abuse (2026–2027):**
> - Chính sách Google là **method-neutral** (không quan trọng AI hay người viết — chỉ xét giá trị thực và mức độ nguyên bản). Nhân bản 12 trang dòng xe có >80% đoạn văn giống hệt nhau là rủi ro trực tiếp khiến trang bị kìm ở cuối Trang 1 hoặc dính giảm thứ hạng.
> - **Site Reputation Abuse ("Parasite SEO"):** Cấm đăng nội dung bên thứ ba thiếu giám sát biên tập để mượn uy tín domain *(Google đã có cơ chế tách xếp hạng riêng tại khu vực EEA từ 08/2026, nhưng ngoài EEA vẫn phạt manual action trực tiếp)*.
> - **E-E-A-T:** Không phải một "điểm số trực tiếp", mà là khung thẩm định của Quality Raters & hệ thống cốt lõi, trong đó **Trust (Độ tin cậy)** là trụ cột số 1 và **First-Hand Experience (Trải nghiệm thực tế)** là điểm phân tách với nội dung AI đại trà.

---

## 3. HỆ THỐNG KIỂM SOÁT AI 3 LỚP CỦA GOOGLE & ĐA NỀN TẢNG (2027)

Không được nhầm lẫn giữa **chặn huấn luyện mô hình (Training)** với **chặn hiển thị trên AI Search (Grounding)**:

| Lớp kiểm soát | Công cụ / Cơ chế chính thức | Phạm vi tác động | Khuyến nghị cho Auto 28 |
|---|---|---|---|
| **Lớp 1: AI Training & Non-Search Grounding** | `robots.txt`: `Google-Extended` và token chuẩn **IETF AIPREF `__usage_ai-training`** | Kiểm soát dùng dữ liệu huấn luyện Gemini & grounding ngoài Search (Vertex AI / Gemini app). **KHÔNG ảnh hưởng** Google Search hay AI Overviews/AI Mode. | Hiện **Allow** để tối đa độ phủ thương hiệu; có thể tách chặn riêng nếu muốn bảo vệ dữ liệu độc quyền. |
| **Lớp 2: Search Generative AI Control** | Cài đặt trong **Google Search Console** (Property Settings) | Kiểm soát hiển thị & grounding trong **AI Overviews, AI Mode, Discover AI** mà **không ảnh hưởng** xếp hạng Organic truyền thống hay AI training. | **BẬT (Allow)** — ưu tiên tối đa Citation Share & AI Clicks. |
| **Lớp 3: Page / Block Preview Controls** | Meta/Header `nosnippet`, `max-snippet:[N]`; HTML attribute `data-nosnippet` | Chặn hoặc cắt ngắn văn bản hiển thị snippet VÀ **chặn trực tiếp** nguồn đầu vào cho AI Overviews / AI Mode. | **KHÔNG dùng `nosnippet`** trên trang SEO. Có thể gắn `data-nosnippet` cho khối UI nhiễu (modal placeholder, banner cookie/exit popup, thông báo hết hàng ẩn). |

### Ma trận AI Crawlers Đa Nền Tảng (Cập nhật 2027)
- **Tầng 1 — Search & AI Retrieval Indexers (BẮT BUỘC `Allow: /`):** `Googlebot`, `Bingbot`, `OAI-SearchBot` *(IP: `openai.com/searchbot.json`)*, `Claude-SearchBot`, `PerplexityBot` *(IP: `perplexity.ai/perplexitybot.json`)*.
- **Tầng 2 — Live User-Triggered Fetchers (BẮT BUỘC `Allow: /`, không để WAF trả 403/429):** `ChatGPT-User`, `Claude-User`, `Perplexity-User`.
- **Tầng 3 — Training & Ads / Secondary Bots:** `GPTBot` *(`openai.com/gptbot.json`)*, `OAI-AdsBot`, `ClaudeBot`, `Google-Extended`, `GoogleOther`, `Applebot-Extended`, `Amazonbot`.
- **Hạ tầng chuẩn bị tương lai:** `llms.txt` & `llms-full.txt` (Google Search không dùng cho AI Overviews nhưng hữu ích cho AI Agents/IDE/LLM tools), **Cloudflare Content Signals**, và **Markdown for Agents** (ưu tiên HTML SSR sạch, nhẹ token).
- **Quy tắc RFC 9309 bắt buộc cho `robots.txt`:** Mỗi nhóm `User-agent:` PHẢI lặp lại đầy đủ `Disallow:` (không kế thừa từ `User-agent: *`).

---

## 4. ĐO LƯỜNG HIỆU SUẤT SEO & GEO 2027 (GSC + BING AI PERFORMANCE)

### 4.1 — Google Search Console (GSC 2026–2027)
1. **Generative AI Performance Report:** Tách và theo dõi riêng **AI Clicks**, **AI CTR**, **AI Query Groups**, và **AI Impression Share** cho AI Overviews, AI Mode và Discover AI.
2. **Search Analytics API (`"scope": "generativeAi"`):** Hỗ trợ kéo dữ liệu tự động cho `web` (text & multimodal) và `discover` (lịch sử từ **18/05/2026**). *Lưu ý:* API scope `generativeAi` **không trả về** `position` và `query` chi tiết từng dòng như Web truyền thống.
3. **Property Groups & Platform Properties:** Gom báo cáo hợp nhất giữa website `www.auto28.com.vn` với các kênh chính thức (YouTube, TikTok `@auto.2828`, Facebook) để đánh giá tổng sức mạnh thực thể thương hiệu.
4. **Quy trình đọc biến động chuẩn Google:** (1) Đối chiếu ngày trên *Google Search Status Dashboard* → (2) Chờ đủ **7 ngày** sau khi rollout hoàn tất → (3) So sánh tuần/tuần tách riêng 3 bề mặt: Web Blue-Links, Discover, và Generative AI.

### 4.2 — Bing Webmaster Tools AI Performance Report & IndexNow
- **Bing AI Performance Report:** Công cụ chính chủ theo dõi **Total Citations**, **Average Cited Pages**, **Grounding Queries** (câu truy vấn phụ mà AI thực sự dùng để kéo trang của bạn), phân loại **Intents / Topics**, và **Citation Share** trên **Microsoft Copilot** & Bing AI.
- **IndexNow (`npm run indexnow`):** Bắt buộc đẩy ngay sau mỗi lần cập nhật `cars_data.js` / build trang để đưa dữ liệu mới tức thì vào chỉ mục Bing (nuôi cả **Copilot** và **ChatGPT Search**).

---

## 5. TECHNICAL SEO, GOOGLEBOT 2MB CAP & CORE WEB VITALS 2027

### 5.1 — Giới hạn Googlebot 2MB Uncompressed Cap (Cực kỳ quan trọng)
- Googlebot chỉ đọc **2 MB đầu tiên (2.097.152 bytes)** của file HTML chưa nén (và áp dụng giới hạn 2 MB riêng lẻ cho từng file CSS/JS bên ngoài; PDF giới hạn 64 MB).
- Mọi nội dung, internal links, hoặc `<script type="application/ld+json">` bị đẩy xuống sau ngưỡng 2 MB sẽ bị **cắt cụt (truncated) âm thầm**.
- **Quy tắc Auto 28:**
  - Giữ dung lượng mỗi file HTML công khai `< 250 KB` (cảnh báo khi `> 500 KB`, **BLOCK khi `> 1.5 MB`**).
  - Đặt toàn bộ JSON-LD trong `<head>` (vài chục KB đầu tiên), không inline data payload khổng lồ vào HTML.
  - 12 trang dòng xe SSR chỉ xuất thẻ xe đúng dòng (đã giảm 54–56% HTML từ v2.8.0).

### 5.2 — Core Web Vitals 2027 (CrUX Field Data — 75th Percentile)
| Chỉ số | Ngưỡng đạt Google | Mục tiêu Auto 28 | Công cụ & Kỹ thuật 2027 |
|---|---|---|---|
| **LCP** | ≤ 2.5s | < 2.0s (Lab < 1.2s) | `fetchpriority="high"`, ảnh WebP/AVIF/Cloudinary, SSR không đợi JS, **Speculation Rules API** (`prefetch`/`prerender`, eagerness `moderate`) |
| **INP** | ≤ 200ms | < 150ms (Lab < 100ms) | **LoAF (Long Animation Frames API)** truy vết script attribution > 50ms, trì hoãn pixels qua `requestIdleCallback` |
| **CLS** | ≤ 0.1 | < 0.05 (Lab ≤ 0.02) | Cố định `width`/`height` hoặc `aspect-ratio` 100% media & container động |
| **Soft Navigations** | CrUX SPA tracking | N/A (MPA tĩnh + `history.pushState`) | Khi chuyển bộ lọc dòng xe không reload trang, đảm bảo URL canonical, H1, title và trạng thái DOM sạch, không gây CLS hay giữ DOM cũ |

### 5.3 — Tóm tắt Vòng Đời Structured Data Google 2027
- **Active Rich Results (Ưu tiên tối đa):** `AutoDealer`/`LocalBusiness` (`#autodealer`, E.164 `+84888813838`, Maps `10.843539, 106.776187`, `AggregateRating`, `MerchantReturnPolicy`), `WebSite` (`name: "Auto 28"`, **CẤM `SearchAction`**), `BreadcrumbList` (`@id` độc bản), `Article`, `Product`/`Review` (khi có giá & đánh giá visible).
- **Entity / AI Grounding (Đã ngừng Google Rich Results — vẫn hợp lệ Schema.org):** `ItemList` + `Car` (Vehicle Listing retired 06/2025–01/2026 → bỏ `offers`/`price` khi `sale_price === 0`), `FAQPage` (FAQ Rich Results ngừng hoàn toàn **07/05/2026** → chỉ giữ khi khớp **100% verbatim** visible HTML).
- **Đã khai tử (KHÔNG xây dựng mới vì Rich Results):** `HowTo` (09/2023), `Sitelinks Search Box / SearchAction` (11/2024), `Book Actions`, `Course Info`, `Claim Review`, `Estimated Salary`, `Learning Video`, `Practice Problems`, `Special Announcement`, `Vehicle Listing` (11/2025–01/2026).

---

## 6. PLAYBOOK THỰC CHIẾN TỐI ƯU THỨ HẠNG & GEO CHO AUTO 28 (38 TRANG)

### 6.1 — Ngăn Chặn Near-Duplicate & Thin Template Pages (Luật < 60% Boilerplate)
Mỗi trang dòng xe (`/vf3`…`/fadil`) PHẢI có **tỷ lệ trùng lặp văn bản hiển thị < 60%** so với trang chủ và các dòng xe khác bằng cách bổ sung nội dung độc bản theo dòng xe:
1. **Title ≤ 60 ký tự & Meta Description ≤ 160 ký tự khớp đúng từ khóa chuyển đổi:** Có đầy đủ từ khóa mục tiêu (ví dụ `VF 7 Lướt`, `Eco, Plus`), số lượng xe thật, đời xe, ODO thấp nhất và mức tiết kiệm `%` (hoặc giá thật nếu mở giá).
2. **H1 & Direct Answer 50–150 từ chuẩn Answer-First + Factual Freshness:** Lấy trực tiếp số liệu từ `cars_data.js` (phân bổ phiên bản Eco/Plus/Hỏa Long, ODO thật, `"Xe mua pin"`/`"Xe thuê pin"`). Tuyệt đối không để tên xe thiếu phiên bản gây ra câu *"và X xe khác"*.
3. **Khối chuyên sâu riêng từng dòng xe:** Bảng/tóm tắt nhanh khác biệt các phiên bản lướt + checklist kiểm định đặc thù của dòng đó + **3–4 FAQ chuyên biệt verbatim** trả lời các nhánh **Query Fan-Out** + đánh giá thật của khách mua đúng dòng xe đó (nếu có).
4. **Dữ liệu xe phong phú trong `cars_data.js`:** Ghi rõ phiên bản (`Eco` / `Plus` / `Hỏa Long` / `Base` / `Premium`), điền `notes` ngắn đặc thù từng chiếc; nếu công khai `sale_price > 0` sẽ tự kích hoạt `Offer/price` JSON-LD & bộ lọc giá.

### 6.2 — Ma Trận Phân Vai Chống Cannibalization (3 Cụm Trang Auto 28)

| Cụm trang (38 URLs công khai) | Ý định tìm kiếm (Search Intent) | Ví dụ từ khóa mục tiêu |
|---|---|---|
| **Showroom dòng xe (`/<slug>`, 12 trang + `/`)** | Giao dịch — Mua xe / Xem kho / Hỏi giá lướt | `vf7 lướt`, `vf7 plus lướt`, `vf7 eco lướt`, `xe vf7 lướt`, `giá vf7 lướt` |
| **So sánh phiên bản (`/so-sanh-<slug>`, 9 trang)** | Điều tra thương mại — Phân vân chọn bản / So sánh thông số | `so sánh vf7 eco và plus`, `lux a bản base và plus khác nhau thế nào`, `vf7 hỏa long khác gì` |
| **Định giá & Thu mua (`/dinh-gia-<slug>`, 13 trang)** | Giao dịch bán xe — Định giá / Bán lại xe cũ | `bán xe vinfast cũ`, `thu mua xe vinfast cũ`, `định giá vf7 cũ`, `bán mpv 7 cũ` |
| **Công cụ & Cẩm nang (3 trang)** | Hỗ trợ tài chính & Hướng dẫn chuyên môn | `trả góp xe vinfast lướt`, `sang tên hợp đồng pin vinfast`, `kiểm tra pin SOH xe điện` |

### 6.3 — Kiến Trúc Contextual Internal Linking (Không chỉ dựa vào Nav/Footer)
- Sitewide nav/footer links có trọng số thấp; mỗi trang trụ cột dòng xe (`/<slug>`) phải nhận tối thiểu **4–6 contextual in-body links** từ:
  1. Trang so sánh tương ứng (`/so-sanh-<slug>`) và các trang so sánh lân cận (ví dụ `/so-sanh-vf6`, `/so-sanh-vf8` → `/vf7`).
  2. Trang định giá tương ứng (`/dinh-gia-<slug>`).
  3. Các trang cẩm nang & công cụ (`/huong-dan-mua-xe-dien`, `/huong-dan-phap-ly`, `/tinh-tra-gop`) tại đúng ngữ cảnh nhắc đến dòng xe đó.
- Anchor text tự nhiên, đa dạng theo từ khóa mục tiêu (`VinFast VF 7 lướt`, `kho VF 7 Plus AWD & Eco lướt`, `xe VF 7 mua pin đã check SOH`).

### 6.4 — Vệ Sinh DOM & Entity Hygiene (Chống Nhiễu Googlebot)
- Không đặt thẻ `<h2>` placeholder của dòng xe khác trong modal (ví dụ không để `<h2>VinFast VF 8 Plus</h2>` nằm tĩnh trong `vf7.html` — dùng `<p>`/`<div>` cho tiêu đề modal).
- Không in thẻ heading `#cars-empty-state` (*"Đã bàn giao hết trong hôm nay"*) vào HTML SSR khi dòng xe đang còn xe trong kho (`count > 0`) — tránh tín hiệu tồn kho mâu thuẫn.
- Mọi khối UI không phải nội dung chính (exit popup, placeholder ẩn) có thể gắn `data-nosnippet`.

### 6.5 — Local SEO & Off-Page Entity Grounding (Bứt Phá Hạng 7 → Top 3)
Theo tài liệu Google Search Central 2026–2027, **Google Business Profile (GBP)** và **Merchant Center / Inventory Feed** là *source of truth* cho AI shopping & truy vấn địa phương:
- Đồng bộ NAP tuyệt đối giữa Schema `AutoDealer`, website, GBP, Bonbanh, Facebook, TikTok (`8F Đường Trịnh Hoài Đức, P. Hiệp Phú, TP. Thủ Đức, TP.HCM`, `+84888813838`, `10.843539, 106.776187`).
- Đăng Google Posts hàng tuần trên GBP kèm ảnh thực tế từng dòng xe + **deep link** thẳng vào `/<slug>` (ví dụ `/vf7`), không chỉ trỏ về trang chủ `/`.
- Khuyến khích đánh giá khách hàng thật trên GBP nhắc tự nhiên dòng xe đã mua & địa bàn (TP.HCM, Bình Dương, Đồng Nai).
- Dẫn **deep link** thẳng về `/<slug>` từ mô tả video TikTok `@auto.2828`, bài đăng Fanpage Ô Tô Lướt Sài Gòn và gian hàng Bonbanh.

---

## 7. QUY TRÌNH KIỂM TOÁN 6 BƯỚC (SEO & GEO AUDIT WORKFLOW)

```
Bước 1: Environment & Crawl Hygiene
  ├─ Chạy `npm run healthcheck` (BẮT BUỘC 10/10 PASS trước mọi phân tích)
  ├─ Kiểm tra dung lượng HTML 38/38 trang < 250 KB (tránh Googlebot 2MB cap)
  └─ Kiểm tra robots.txt (RFC 9309 + 3 tầng AI Crawlers), sitemap.xml (đủ 38 URLs), Clean URLs & 301 aliases

Bước 2: On-Page, Heading & DOM Noise Check
  ├─ Title ≤ 60c, Meta Description ≤ 160c, Canonical www.auto28.com.vn, og:image 1200×630
  ├─ Đúng 1 <main>, đúng 1 <h1>, không nhảy cấp H2→H4, 0 H2 placeholder dòng xe khác trong modal
  └─ Không xuất empty-state "Đã bàn giao hết" trên trang đang có xe; 0 lỗi thuật ngữ ("Xe mua pin")

Bước 3: Near-Duplicate & Cannibalization Audit
  ├─ Đo tỷ lệ câu trùng lặp giữa trang dòng xe mục tiêu với trang chủ & dòng khác (target < 60%)
  ├─ Xác minh phân vai ý định giữa /<slug>, /so-sanh-<slug>, /dinh-gia-<slug>
  └─ Kiểm tra độ đầy đủ dữ liệu trong cars_data.js (tên phiên bản rõ ràng, năm SX, ODO, notes)

Bước 4: GEO / AI Mode & Query Fan-Out Readiness
  ├─ Kiểm tra Direct Answer Block (50–150 từ, câu khẳng định, số liệu thật từ cars_data.js)
  ├─ Kiểm tra Passage-Level Citability (40–80 từ độc lập), bảng <table>, quy trình <ol>
  ├─ Kiểm tra phủ các nhánh Query Fan-Out (giá/tiết kiệm %, so sánh bản, bảo hành, pin SOH, pháp lý, trả góp)
  └─ Xác minh JSON-LD 100% pass JSON.parse(), FAQPage 100% verbatim, không dùng Schema đã khai tử

Bước 5: Contextual Internal Linking & CWV 2027
  ├─ Đếm link ngữ cảnh trong <main> trỏ về trang đích mục tiêu (target ≥ 4–6 link/dòng chủ lực)
  ├─ Xác minh Speculation Rules, LCP fetchpriority="high", width/height chống CLS, LoAF/INP hygiene
  └─ Xác minh llms.txt, llms-full.txt đồng bộ và chạy `npm run indexnow:dry`

Bước 6: Telemetry & Post-Deploy Loop (14–28 ngày)
  ├─ Đối chiếu GSC Web + Generative AI Performance Report (AI Clicks, CTR, Query Groups, Impression Share)
  ├─ Đối chiếu Bing Webmaster Tools AI Performance Report (Citations, Grounding Queries, Citation Share)
  └─ Chạy `npm run indexnow` & Request Indexing cho URL vừa nâng cấp (không sửa vội trong 7 ngày sau Core Update)
```

---

## 8. TÀI LIỆU THAM KHẢO CHÍNH THỨC (PRIMARY PLATFORMS)

Chi tiết bảng tra cứu nhanh, ma trận đầy đủ và lệnh kiểm thử tự động xem tại [REFERENCE.md](file:///Users/phanvu/Desktop/lading-page/.agents/skills/google-seo-geo/REFERENCE.md).

- [Google Search Central — AI Features & Your Website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Central — Search Status Dashboard](https://status.search.google.com/)
- [Google Search Central — Core Updates & Spam Policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google Search Central — How Googlebot Crawls (2MB Limit & Rendering)](https://developers.google.com/search/docs/crawling-indexing/googlebot)
- [Google Search Central — Structured Data Search Gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google Search Central — Robots Meta, `nosnippet`, `data-nosnippet` & `Google-Extended`](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Web.dev — Core Web Vitals, LoAF API, Speculation Rules & Soft Navigations](https://web.dev/articles/vitals)
- [Bing Webmaster Tools — AI Performance Report & IndexNow](https://www.bing.com/webmasters/help)
- [OpenAI Crawlers Documentation](https://platform.openai.com/docs/bots) · [Anthropic Crawlers Documentation](https://docs.anthropic.com) · [PerplexityBot Documentation](https://docs.perplexity.ai/guides/bots)
