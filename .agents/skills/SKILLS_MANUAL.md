# 🛡️ CẨM NĂNG SỬ DỤNG HỆ THỐNG SKILLS — AUTO 28 LANDING PAGE (v3.0)

Chào mừng bạn đến với **Cẩm nang Vận hành Kỹ thuật** của dự án **Auto 28 Standalone Landing Page**. Tài liệu này tổng hợp 22 core skills chuyên sâu dành riêng cho phát triển web tĩnh/landing page cao cấp.

---

## 🗺️ BẢN ĐỒ TỔNG QUAN 22 CORE SKILLS

```mermaid
graph TD
    subgraph "🧠 NHÓM TƯ DUY & CHẨN ĐOÁN"
        TP["Thinking Protocol & Risk Analysis"]
        CR["Counterfactual Reasoning (So sánh A/B)"]
        RC["Deep Root Cause Analysis (5 Whys)"]
        KP["Andrej Karpathy (Simplicity & Surgical Precision)"]
        SC["Scout (Bug Investigation)"]
        JD["Judge (Code Review & AI Hallucination Check)"]
    end

    subgraph "🚀 NHÓM TỐI ƯU & KIỂM THỬ LANDING PAGE"
        LA["Landing Page Audit (Form, DataLayer, GEO/SEO AI, CWV)"]
        VA["Visual & WCAG 2.2 Audit (Headless Screenshots & Contrast)"]
        SA["AI Code & Spacing Audit (4px/8px Grid, Zero Ghost Spacing)"]
        TPX["Tracking Pixel Sync (GTM, Meta CAPI, TikTok, ChatGPT Ads oaiq)"]
        RF["Refactor Codebase & Safe Splitting Engine"]
    end

    subgraph "⚡ NHÓM NÂNG CAO ENTERPRISE & CRO"
        AB["CRO A/B Testing Engine (Flicker-Free Variant & Analytics)"]
        IMG["Image Optimization Pipeline (WebP/AVIF, Srcset, LCP Hero)"]
        FWE["Form Lead E2E & Webhook Tester (Anti-Spam & Webhook Validation)"]
        SEO["SEO Schema AutoGen (Car, Vehicle, AutoDealer, FAQPage JSON-LD)"]
        GEO["Geo Personalization (Local Phone & Showroom Address)"]
    end

    subgraph "🎨 NHÓM TRẢI NGHIỆM & GIAO DIỆN DI ĐỘNG"
        DS["Design System Guide (Neural Expressive 2.0)"]
        IP["iPhone Native UI Enforcer (Touch Target >= 48px, No Sticky Bar)"]
        UD["Update Docs (Đồng bộ tài liệu & Mermaid)"]
    end

    TP --> LA
    RC --> CR
    LA --> VA
    VA --> SA
    SA --> IP
    TPX --> LA
    AB --> LA
    IMG --> LA
    FWE --> LA
    SEO --> LA
    GEO --> DS
    LA --> UD
```

---

## 🛠️ CHI TIẾT 22 CORE SKILLS DỰ ÁN

### 1. 🚀 `landing-page-audit` (Trọng tâm Đánh giá Landing Page 2026)
* **Mục tiêu**: Kiểm thử tự động và chấm điểm chất lượng kỹ thuật Landing Page chuẩn 2026 (HTML5 Form, Zero Plaintext PII DataLayer, Cross-Platform Phone SHA-256, Google Tag Gateway & Consent Mode v2, Core Web Vitals CrUX/LoAF/Speculation Rules, Schema Lifecycle 2026, GEO/AEO AI Overviews & AI Mode, `llms.txt`, 3-tier AI Crawlers).
* **Script thực thi**: `node .agents/skills/landing-page-audit/scripts/audit-helper.js` (Yêu cầu đạt 90 - 100đ).

### 2. 👁️ `visual-wcag-audit` (Kiểm thử Thị giác & Accessibility Đa Thiết bị)
* **Mục tiêu**: Engine kiểm thử thị giác Headless Chrome – Tự động chụp ảnh Full-Page & Viewport trên Mobile/Tablet/Desktop, đo đạc WCAG 2.2 Color Contrast Ratio và Touch Target Size (>= 48px).

### 3. 📐 `ai-code-spacing-audit` (Chuẩn hóa Spacing & Giao diện)
* **Mục tiêu**: Triệt tiêu các lỗi Spacing số lẻ (chỉ dùng bội số 4px/8px), loại bỏ khoảng trống ma (Ghost Spacing), tình trạng lồng thẻ thừa (`div-itis`) và lộ API keys.

### 4. 🎯 `tracking-pixel-sync` (Đồng bộ Pixel, CAPI, Tag Gateway, Consent Mode v2 & ChatGPT Ads — 2026)
* **Mục tiêu**: Đảm bảo GTM (`GTM-PPKRWBPC` quản lý tập trung GA4 & Google Ads, 0 `gtag.js` rời, 0 Double GTM), Meta Dataset/Pixel (`537471081061777`, CẤM gọi trùng `fbq('init')`, CAPI + Dataset Quality API), TikTok Pixel (`D802OM3C77UEKU3Q3HPG`, Events API 2.0 + `contents`) và chuẩn tích hợp **OpenAI / ChatGPT Ads Measurement Pixel (`oaiq` — `bzrcdn.openai.com/sdk/oaiq.min.js`) + CAPI (`bzr.openai.com/v1/events`)** (tắt `debug: true`, gọi tường minh `page_viewed`, bắt buộc Data Shape `type`, VND zero-decimal `amount`, `oppref`/`__oppref`/`__obref`, dedup 48h, tách GA4 Organic `utm_source=chatgpt.com` vs Paid Ads) đồng bộ trên cả **38 trang HTML công khai**; chuẩn hóa **Google Tag Gateway (First-Party Mode)**, **Consent Mode v2**, và **Ma trận băm SHA-256 SĐT đa nền tảng** (`+84` cho Google/TikTok vs `84` cho Meta & OpenAI CAPI).

### 5. ⚡ `cro-ab-testing-engine` (Thử nghiệm Biến thể & CRO)
* **Mục tiêu**: Thiết lập và quản lý các thử nghiệm biến thể A/B/n (Hero Banner, tiêu đề, màu nút CTA, layout Form), ngăn ngừa nhấp nháy giao diện (Flicker-Free) và đồng bộ sự kiện `ab_test_exposure` tới DataLayer.

### 6. 🖼️ `image-optimization-pipeline` (Tối ưu Ảnh WebP/AVIF & LCP)
* **Mục tiêu**: Tự động chuyển đổi và nén ảnh sang định dạng WebP/AVIF (< 250KB), sinh thẻ `<picture>` đa độ phân giải (`srcset`), gắn `fetchpriority="high"` cho Hero Image để đạt chỉ số LCP < 2.5s.

### 7. 🧪 `form-e2e-webhook-tester` (Kiểm thử Form Lead & Webhook CRM)
* **Mục tiêu**: Quy trình kiểm thử liên hoàn End-to-End từ khi khách điền Form đến khi dữ liệu bắn về Webhook CRM / Google Sheets, xác minh Anti-Spam và Modal cảm ơn.

### 8. 🔍 `seo-schema-autogen` (SEO, Schema.org 2026, Sitelinks & GEO/AEO AI Search)
* **Mục tiêu**: Chuẩn hóa vòng đời Schema.org 2026 (`AutoDealer` E.164 `+84888813838` & Maps `10.843539, 106.776187`, `WebSite` Site Name `"Auto 28"`, `BreadcrumbList` `@id` độc bản, `Article`, `ItemList`/`Car` Lựa chọn B bỏ giá 0đ, `FAQPage` 100% verbatim sau mốc Google khai tử FAQ Rich Results 07/05/2026 & Vehicle Listing giữa 2025, loại bỏ `SearchAction` & không bắt buộc `HowTo`), GEO/AEO 2026 (AI Overviews/AI Mode, Answer-First 50 từ, 3-tier AI Crawlers, `llms.txt`, IndexNow, CWV LoAF & Speculation Rules), Clean URLs, 301 aliases và chống Soft 404.

### 9. 📍 `geo-personalization` (Cá nhân hóa Theo Vị trí Địa lý)
* **Mục tiêu**: Tự động cập nhật thông tin giao xe tận nhà và Showroom chính Auto 28 TP. Thủ Đức, TP.HCM (`0888 813 838`) theo khu vực khách hàng (TP.HCM, Bình Dương, Đồng Nai & Toàn Quốc).

### 10. 🛡️ `safe-file-refactor` (Safe File Refactoring & Splitting Engine)
* **Mục tiêu**: Engine phân tách tệp lớn (`main.js`, `style.css`, `cars_data.js`) theo chuẩn Martin Fowler 2026 với 3 tầng verification gate không sơ suất.

### 11. 📱 `iphone-native-ui-enforcer` (Giao diện Di động Cao cấp)
* **Mục tiêu**: Đảm bảo giao diện di động mượt mà như app iPhone native: Vùng chạm (Touch Target) >= 48px, Safe Area Padding (`env(safe-area-inset-bottom)`). CẤM Mobile Sticky CTA Bar.

### 12. 🎨 `design-system-guide` (Neural Expressive 2.0)
* **Mục tiêu**: Áp dụng ngôn ngữ thiết kế Liquid Glassmorphic, hiệu ứng mờ kính đa tầng, typography hiện đại và màu sắc harmonious cho toàn bộ các trang dòng xe VinFast.

### 13. 🧠 `thinking-protocol` (Động Cơ Tư Duy Mở Rộng)
* **Mục tiêu**: Phân tích ẩn ý người dùng, phân loại độ phức tạp task, khai báo Confidence Scale và liệt kê 3 rủi ro kỹ thuật lớn nhất trước khi can thiệp mã nguồn.

### 14. ⚖️ `counterfactual-reasoning` (Lập luận Phản thực)
* **Mục tiêu**: Ngăn chặn "giải pháp đầu tiên xuất hiện trong đầu". Buộc AI phản biện và so sánh ít nhất 2 - 3 phương án kỹ thuật (A/B/C) kèm ưu/nhược điểm (trade-offs) trước khi chốt giải pháp.

### 15. 🔍 `deep-root-cause-analysis` (Chẩn đoán 5 Whys)
* **Mục tiêu**: Tuyệt đối cấm band-aid fixes (sửa bề mặt). Đọc log/mã thực tế, áp dụng 5 Whys tìm nguyên nhân kiến trúc gốc rễ và lập Fix Plan trước khi sửa code.

### 16. ✂️ `andrej-karpathy` (Karpathy Mode - Tối giản & Nội soi)
* **Mục tiêu**: Đề cao sự đơn giản, không over-engineering. Chỉ sửa đúng những dòng code bị ảnh hưởng (Surgical Precision), giữ nguyên style code hiện tại.

### 17. 🕵️ `scout` (Điều tra Bug & Reproduction)
* **Mục tiêu**: Tìm từng bước tái hiện bug (reproduction steps), xác định chính xác file và dòng code gây lỗi.

### 18. ⚖️ `judge` (Code Review & AI Hallucination Check)
* **Mục tiêu**: Quét code tự động để phát hiện các đoạn code ảo (hallucinated functions/variables) hoặc vi phạm luật dự án.

### 19. 🔄 `refactor-codebase` (Refactor Mã nguồn Tinh gọn)
* **Mục tiêu**: Chuẩn hóa HTML5/CSS/Vanilla JS, loại bỏ code thừa, tối ưu dung lượng trang và đảm bảo tính nhất quán giữa các trang xe.
* **⚠️ CẢNH BÁO TƯƠNG THÍCH**: Skill này chứa code mẫu React/TypeScript không phù hợp với dự án **Vanilla HTML/CSS/JS** này. Chỉ sử dụng phần workflow & checklist, **KHÔNG** áp dụng TypeScript patterns.

### 20. 📝 `update-docs` (Đồng bộ Tài liệu & Mermaid)
* **Mục tiêu**: Cập nhật file `README.md`, `SKILLS_MANUAL.md` và sơ đồ Mermaid ngay khi có thay đổi cấu trúc hoặc logic dự án.

### 21. 📁 `file-structure-standard` (Tiêu chuẩn Đặt tên File & Thư mục)
* **Mục tiêu**: Kiểm tra và thực thi tiêu chuẩn quốc tế về đặt tên file và cấu trúc thư mục. Bắt buộc sử dụng lowercase + kebab-case cho mọi file web.

### 22. 🌐 `lang-standards-guardian` (Tiêu chuẩn Ngôn ngữ Quốc tế)
* **Mục tiêu**: Kiểm tra và thực thi tiêu chuẩn ngôn ngữ cho 4 tầng kỹ thuật: HTML5, CSS W3C L4, JS ES2025, Node.js OWASP.

---

> [!IMPORTANT]
> **Vận hành tự động & Tối ưu Token**: Bộ 22 Skills này đã được tích hợp trực tiếp vào tệp quy tắc [`.agents/AGENTS.md`](file:///Users/phanvu/Desktop/lading-page/.agents/AGENTS.md) theo kiến trúc Modular v3.0 và hệ thống lưu trữ bộ nhớ `.agents/scratch/`.

> [!NOTE]
> **Cập nhật lần cuối**: 2026-12-28 — Bổ sung đặc tả **OpenAI / ChatGPT Ads Measurement Pixel (`oaiq`) + Conversions API (`bzr.openai.com/v1/events`) + GA4 AI Referral/Paid Attribution** chuẩn cuối 2026 (kiểm chứng tam giác từ tài liệu OpenAI, Stape GTM/sGTM, Reddit & cộng đồng Analytics) vào `tracking-pixel-sync` (v2.1), `attribution_tracking_architect` (v3.1), `agent_weights.json`, `landing-page-audit` và cập nhật mốc **38 trang HTML công khai** đồng bộ codebase v2.9.3.


