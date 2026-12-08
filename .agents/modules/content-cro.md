# Module: Content & CRO — Auto 28 Agent System
# Nguồn: AGENTS.md §9 + §10
# Load khi: viết content, SEO/schema, tối ưu CTA, A/B test

---

## §9. AEO & GEO 2026 — ANSWER & GENERATIVE ENGINE OPTIMIZATION

> Chuẩn 2026: Google AI Overviews / AI Mode (RAG + Query Fan-out từ chỉ mục Googlebot), ChatGPT Search, Perplexity và Claude ưu tiên trang có thực thể rõ ràng, dữ liệu kiểm chứng được và HTML tĩnh đọc được ngay.

### Entity-First JSON-LD (Chuẩn 2026)
- Dùng `@id` URIs ổn định với domain canonical có `www.`: `"@id": "https://www.auto28.com.vn/#autodealer"` và `"@id": "https://www.auto28.com.vn/#website"` *(CẤM dùng `auto28.vn`)*.
- Hotline Schema chuẩn E.164 `+84888813838`, tọa độ Maps `10.843539, 106.776187`, `logo.jpg` (512×512), `og-banner.jpg` (1024×380).
- `sameAs`: liên kết tới Bonbanh (`auto28.bonbanh.com`), Facebook (`otoluotsaigon9`), TikTok (`@auto.2828`).
- JSON-LD phải khớp **100% nguyên văn (verbatim)** với visible text — không được mâu thuẫn.
- Validate sau mỗi thay đổi: https://validator.schema.org/
- Schema priority stack 2026:
  - **Rich Results hoạt động**: `AutoDealer` / `LocalBusiness` → `WebSite` (Site Name `"Auto 28"`, CẤM `SearchAction`) → `BreadcrumbList` (`@id` độc bản) → `Article` (trang cẩm nang).
  - **Entity / AI Grounding (Google đã ngừng Rich Results)**: `ItemList` + `Car` + `Offer` (Vehicle Listing retired giữa 2025 → Lựa chọn B: bỏ `offers`/`price` khi `sale_price === 0`) → `FAQPage` (FAQ Rich Results retired 07/05/2026 → chỉ giữ khi khớp 100% verbatim visible HTML). **KHÔNG bắt buộc `HowTo`** (retired 09/2023).

### Answer-First & Direct Answer Block (Bắt buộc)
- **50-Word Rule / 150 words đầu tiên**: 2 câu đầu dưới mỗi heading câu hỏi và đoạn mở đầu phải chứa câu trả lời trực diện + số liệu kiểm chứng được (176 hạng mục, SOH pin BMS, đổi trả 7 ngày).
- Dùng declarative statements — KHÔNG dùng: "có vẻ", "có thể", "nên".
- Ví dụ đúng: *"Auto 28 cung cấp xe VinFast lướt tại TP.HCM, Bình Dương, Đồng Nai với giá từ 240 triệu. Bao test hãng 176 hạng mục, đo pin SOH thực tế, giao xe trong 24h."*
- Cấu trúc `<main>` + H1 → H2 → H3 — KHÔNG skip level (`H2 → H4`).

### JavaScript Accessibility, AI Crawlers & `llms.txt`
- Critical content (tên xe, giá, địa chỉ, hotline) KHÔNG render thuần bằng JS; phải có fallback HTML tĩnh (`curl -s http://localhost:5000/ | grep -i "vinfast"` có output).
- `robots.txt` mở cho **AI Search Indexers** (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) & **Live Fetchers** (`ChatGPT-User`, `Claude-User`, `Perplexity-User`).
- Duy trì `llms.txt` & `llms-full.txt` đồng bộ với `cars_data.js` (dành cho AI Agents ngoài Google) và **IndexNow** cho Bing/Copilot/ChatGPT Search.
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
