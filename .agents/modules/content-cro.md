# Module: Content & CRO — Auto 28 Agent System
# Nguồn: AGENTS.md §9 + §10
# Load khi: viết content, SEO/schema, tối ưu CTA, A/B test

---

## §9. SEO, AEO & GEO GOOGLE 2027 — ANSWER & GENERATIVE ENGINE OPTIMIZATION

> Chuẩn 2027 (tham chiếu đầy đủ tại [google-seo-geo/SKILL.md](file:///Users/phanvu/Desktop/lading-page/.agents/skills/google-seo-geo/SKILL.md)): Google AI Overviews & AI Mode chạy trên Core Ranking Systems + **MUVERA (Multi-Vector Retrieval / FDE)** + **Query Fan-Out** (tách 5–20 truy vấn phụ); **January 2027 Core Update** đánh giá **Factual Freshness** (độ mới thực chất từ `cars_data.js`, CẤM fake date churn).

### Entity-First JSON-LD (Chuẩn 2027 — 38 Trang Công Khai)
- Dùng `@id` URIs ổn định với domain canonical có `www.`: `"@id": "https://www.auto28.com.vn/#autodealer"` và `"@id": "https://www.auto28.com.vn/#website"` *(CẤM dùng `auto28.vn`)*.
- Hotline Schema chuẩn E.164 `+84888813838`, tọa độ Maps `10.843539, 106.776187`, `logo.jpg` (`512×512`), `og-banner-1200x630.jpg` (`1200×630` hoặc Cloudinary `w_1200,h_630,c_fill,g_auto,f_jpg,q_auto`).
- `sameAs`: liên kết tới Bonbanh (`auto28.bonbanh.com`), Facebook (`otoluotsaigon9`), TikTok (`@auto.2828`), đồng bộ NAP tuyệt đối với **Google Business Profile (GBP Thủ Đức)**.
- JSON-LD đặt sớm trong `<head>` (tránh ngưỡng **Googlebot 2MB uncompressed cap**), khớp **100% nguyên văn (verbatim)** với visible text — không được mâu thuẫn.
- Validate sau mỗi thay đổi: https://validator.schema.org/
- Schema priority stack 2027:
  - **Rich Results hoạt động**: `AutoDealer` / `LocalBusiness` → `WebSite` (Site Name `"Auto 28"`, CẤM `SearchAction`) → `BreadcrumbList` (`@id` độc bản) → `Article` (`inLanguage: "vi"` trên 9 trang `/so-sanh-*` & 2 trang cẩm nang) → `Product`/`Review` (chỉ khi có giá & review visible).
  - **Entity / AI Grounding (Google đã ngừng Rich Results)**: `CollectionPage` + `ItemList` + `Car` (Vehicle Listing retired 06/2025–01/2026 → Lựa chọn B: lọc `SOLD`, bỏ `offers`/`price` khi `sale_price === 0`) → `FAQPage` (FAQ Rich Results ngừng toàn bộ 07/05/2026 → chỉ giữ khi khớp 100% verbatim visible HTML). **KHÔNG dùng**: `HowTo` (09/2023), `SearchAction` (11/2024), `Practice Problems`/`Course Info`/`Claim Review`/`Estimated Salary`/`Learning Video`/`Special Announcement`/`Book Actions` (11/2025–01/2026).

### Answer-First, Passage-Level Citability & Query Fan-Out (Bắt buộc)
- **50–150 từ đầu tiên + Đoạn độc lập 40–80 từ**: Dưới `<h1>` và mỗi heading câu hỏi phải trả lời trực diện bằng câu khẳng định, tự đứng độc lập + số liệu kiểm chứng từ `cars_data.js` (số xe thật, phiên bản, ODO, `"Xe mua pin"`/`"Xe thuê pin"`, mức tiết kiệm `%`, kiểm định 176 hạng mục, SOH pin BMS, đổi trả 7 ngày).
- Phủ các nhánh **Query Fan-Out** (giá/tiết kiệm `%`, so sánh phiên bản, kiểm định pin, bảo hành 7–10 năm, pháp lý sang tên, trả góp) và giữ **tỷ lệ trùng lặp Near-Duplicate < 60%** giữa 12 trang dòng xe để tránh rủi ro *Scaled Content Abuse*.
- Dùng declarative statements — KHÔNG dùng: "có vẻ", "có thể", "nên".
- Ví dụ đúng: *"Cập nhật từ kho xe thực tế Auto 28 TP.HCM: sẵn xe VinFast VF 7 lướt (Eco / Plus AWD / Hỏa Long, 100% Xe mua pin), tiết kiệm 15% – 25% so với giá lăn bánh xe mới. Bao test hãng 176 hạng mục, đo pin SOH BMS, giao xe 24h."*
- Cấu trúc đúng 1 `<main>` + đúng 1 `<h1>` → `<h2>` → `<h3>` (KHÔNG skip level `H2 → H4`, không đặt `<h2>` placeholder dòng xe khác trong modal).

### JavaScript Accessibility, 3-Layer AI Controls, Crawlers & Telemetry 2027
- Critical content (tên xe, phiên bản, địa chỉ, hotline) KHÔNG render thuần bằng JS; HTML tĩnh < 250 KB (`curl -s http://localhost:5000/ | grep -i "vinfast"` có output).
- Phân biệt rõ **3 lớp kiểm soát AI của Google**: (1) `Google-Extended` + IETF AIPREF `__usage_ai-training` (chỉ kiểm soát training, không ảnh hưởng Search), (2) **GSC Search Generative AI Control** (kiểm soát AI Overviews/AI Mode), (3) `nosnippet`/`max-snippet`/`data-nosnippet` (kiểm soát trích đoạn — không gắn `nosnippet` lên trang SEO).
- `robots.txt` chuẩn RFC 9309 mở Tier 1 (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) & Tier 2 (`ChatGPT-User`, `Claude-User`, `Perplexity-User`).
- Duy trì `llms.txt` & `llms-full.txt` (38 URLs), chạy `npm run indexnow` nuôi Bing/Copilot/ChatGPT Search, và theo dõi **GSC Generative AI Performance Report / API (`scope: "generativeAi"`)** + **Bing AI Performance Report**.
- KHÔNG deploy trang có JSON-LD lỗi syntax.

### Schema Semantic Consistency
- `name`, `address`, `telephone` trong JSON-LD = giá trị visible trên trang
- Nếu giá thay đổi → cập nhật cả schema lẫn HTML cùng lúc

---

## §10. CRO RULES — CONVERSION RATE OPTIMIZATION

### Single-Objective Rule
- 1 landing page = 1 mục tiêu = 1 primary CTA
- KHÔNG thêm navigation links, mega-menu, footer links
- KHÔNG thêm social media icons (phân tâm = giảm CVR)
- Mỗi section phải dẫn về 1 hành động: điền form / gọi hotline

### Form Design (Cứng)
- Tối đa **3 fields**: Họ tên + Số điện thoại + (optional) Ghi chú
- KHÔNG thêm field khi chưa có A/B test chứng minh cần thiết
- `submitBtn.disabled = true` trước fetch → chống double-submit
- Form phải visible above-the-fold trên mobile 375px
- Placeholder: `"Nhập số điện thoại (VD: 0901 234 567)"`

### Message Match
- Headline phải phản ánh nguồn traffic (Ad copy → Page headline)
- Ví dụ: Ad *"Xe VinFast lướt giá tốt"* → H1 *"Xe VinFast Lướt — Giá Tốt Nhất TP.HCM"*
- KHÔNG dùng headline chung chung: "Chào mừng đến Auto 28"

---

## Từ Điển Ngôn Ngữ Mua Bán Xe — Tra Cứu Nhanh

| ❌ CẤM DÙNG | ✅ BẮT BUỘC DÙNG |
|---|---|
| "Mua đứt pin", "Xe sở hữu pin" | "Xe mua pin" |
| "Coi gầm", "Check gầm" | "Kiểm tra khung gầm" |
| "Đòi chủ cũ" | "Yêu cầu bên bán cung cấp" |
| "Ngon", "Khá hời" | "Đạt tiêu chuẩn tối ưu", "Lựa chọn kinh tế tối ưu" |
| "Siêu phẩm", "Đỉnh cao", "Tuyệt phẩm" | Mô tả thực tế, cụ thể |
| "Hãy đến với chúng tôi" | Tên showroom + địa chỉ cụ thể |
| "Đăng ký ngay", "Click vào đây" | "Nhận Báo Giá Lăn Bánh", "Xem Xe Trực Tiếp" |

### Từ Ngữ Thực Chiến Chuẩn

**Chất lượng xe:**
> "Xe lướt", "Odo chuẩn", "Bao test hãng", "Sơn zin", "Sổ bảo hành hãng", "Chính chủ", "Cam kết không đâm đụng / ngập nước"

**Giao dịch & Giá cả:**
> "Chốt cọc", "Giữ xe", "Báo giá lăn bánh", "Sang tên trọn gói", "Thương lượng nhẹ", "Hỗ trợ vay 80%", "Giao xe 24h"

**CTA thực chiến:**
> "Nhận Báo Giá Lăn Bánh" | "Xem Xe Trực Tiếp" | "Chốt Cọc Giữ Xe" | "Bao Test Hãng"

**Micro-copy giảm lo âu (bắt buộc gắn dưới CTA):**
> "Bao test hãng toàn quốc" | "Cọc trước 5tr giữ xe 48h - Hoàn 100% nếu không mua" | "Thủ tục sang tên trong ngày"
