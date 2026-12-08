---
name: file-structure-standard
description: >
  Tiêu chuẩn quốc tế về đặt tên file và cấu trúc thư mục cho dự án Auto 28 Landing Page (Static Vanilla HTML/CSS/JS).
  Kích hoạt khi: thêm file mới, tạo module mới, tái cấu trúc thư mục, review naming, hoặc khi agent/user hỏi về
  cách đặt tên hoặc tổ chức thư mục trong dự án. Bao gồm bộ quy tắc cứng (hard rules), bảng đối chiếu
  đúng/sai, checklist pre-commit, và cấu trúc chuẩn của dự án Auto 28.
---

# 📁 FILE STRUCTURE STANDARD — Auto 28 Landing Page
# Version: 1.0 | Chuẩn: ISO 9660 + W3C URL Spec + Google File Naming + Feature-Sliced Design Lite
# Áp dụng: Mọi tác vụ tạo/đổi tên file hoặc thư mục trong `/Users/phanvu/Desktop/lading-page/`

---

## 1. NGUỒN GỐC TIÊU CHUẨN (Standards Provenance)

| Tiêu chuẩn | Nguồn | Áp dụng cho |
|---|---|---|
| **ISO 9660** | International Organization for Standardization | Ký tự hợp lệ trong tên file |
| **W3C URL Specification** | World Wide Web Consortium | URL-safe characters, no spaces |
| **Google Web Fundamentals** | Google Developer Docs | Lowercase, hyphens for web files |
| **RFC 3986** | IETF (Internet Engineering Task Force) | URI character encoding |
| **ISO 8601** | ISO Date/Time Standard | Date format trong tên file |
| **Feature-Sliced Design (FSD)** | feature-sliced.design | Cấu trúc thư mục theo feature/module |
| **POSIX Standard** | IEEE Std 1003.1 | Tên file portable cross-platform |

---

## 2. QUY TẮC ĐẶT TÊN FILE (File Naming Hard Rules)

### 2.1 — BẮT BUỘC (MUST)

```
✅ Luôn dùng chữ THƯỜNG (lowercase)       →  car-modal.js   NOT  Car-Modal.js
✅ Dùng dấu GẠCH NGANG (-) thay dấu cách →  hero-banner.css NOT  hero banner.css
✅ Ký tự hợp lệ: [a-z0-9-_.]              →  cars_data.js    OK
✅ Phần mở rộng luôn viết thường          →  style.css       NOT  style.CSS
✅ Tên mô tả chức năng, không mô tả trạng thái → car-modal.js NOT car-modal-final-v2.js
✅ Ngày tháng dùng ISO 8601               →  2026-08-09-report.md
```

### 2.2 — CẤM TUYỆT ĐỐI (MUST NOT)

```
❌ Dấu cách trong tên file                →  car modal.js    ← FAIL (URL encode thành %20)
❌ Ký tự đặc biệt: ! @ # $ % ^ & * ( )  →  car!modal.js    ← FAIL
❌ Dấu chấm (.) ngoài phần mở rộng       →  car.modal.js    ← FAIL (gây nhầm extension)
❌ Chữ HOA trong tên file/thư mục web    →  CarModal.js     ← FAIL (case-sensitive Linux server)
❌ Tiền tố vô nghĩa: final, new, copy    →  style-final.css ← FAIL
❌ Chữ Việt có dấu trong tên file        →  danh-gia.html   ← FAIL (encoding issues)
❌ Tên quá dài (>64 chars)              →  super-long...js  ← FAIL (POSIX limit)
❌ Bắt đầu bằng số                      →  1-main.js       ← TRÁNH (gây lỗi import)
❌ Dấu gạch dưới (_) cho file HTML/CSS  →  hero_banner.css  ← TRÁNH (Google SEO penalize)
```

### 2.3 — QUY ƯỚC THEO LOẠI FILE

| Loại file | Convention | Ví dụ đúng |
|---|---|---|
| HTML pages | `kebab-case.html` | `index.html`, `vf8.html`, `dinh-gia-ban-xe.html`, `tinh-tra-gop.html` |
| CSS modules | `kebab-case.css` | `car-grid.css`, `hero-banner.css` |
| JS modules | `kebab-case.js` | `car-modal.js`, `form-handler.js` |
| JS data files | `snake_case.js` | `cars_data.js` *(ngoại lệ — đã tồn tại)* |
| Config files | Giữ nguyên theo tool | `package.json`, `server.js`, `.env.local` |
| Image assets | `kebab-case.webp` | `vf8-blue-front.webp`, `hero-bg.webp` |
| Docs/Markdown | `kebab-case.md` hoặc `UPPER_CASE.md` | `AGENTS.md`, `architecture-guide.md` |
| Skill files | `SKILL.md` (uppercase) | Convention của Antigravity framework |

---

## 3. TIÊU CHUẨN CẤU TRÚC THƯ MỤC (Directory Structure Standard)

### 3.1 — CẤU TRÚC CHUẨN DỰ ÁN AUTO 28

```
lading-page/                          ← project root (Vercel outputDirectory: ".")
│
├── index.html                        ← Entry page (homepage — sinh từ build_landing.js)
├── vf3.html … fadil.html             ← 12 trang dòng xe SEO tĩnh (sinh từ build_landing.js)
├── dinh-gia-ban-xe.html              ← Trang thu mua & định giá tổng
├── dinh-gia-vf3.html … dinh-gia-fadil.html ← 12 trang định giá chuyên biệt từng dòng xe
├── tinh-tra-gop.html                 ← Công cụ tính trả góp & dự toán lăn bánh
├── huong-dan-mua-xe-dien.html        ← Cẩm nang mua xe điện lướt VinFast
├── huong-dan-phap-ly.html            ← Hướng dẫn pháp lý & sang tên
├── auto28-studio.html                ← Công cụ quản trị nội bộ (noindex, không vào sitemap)
│
├── server.js                         ← Express server PORT 5000 (KHÔNG SỬA khi chưa được phép)
├── vercel.json                       ← Cấu hình cleanUrls, rewrites (/vf3 -> /vf3.html) & immutable cache
├── build_landing.js                  ← Script build index.html + 12 trang <slug>.html
├── build_css.js                      ← Script bundle 14 file CSS trong styles/ -> style.css
├── healthcheck.js                    ← Environment & Audit Gate 10/10
├── sw.js                             ← Service Worker PWA (đồng bộ version ?v=X.Y.Z)
├── package.json                      ← Dependencies, scripts & version chuẩn
├── cars_data.js                      ← NGUỒN DỮ LIỆU XE DUY NHẤT (CẤM dùng Supabase)
├── main.js                           ← Entry orchestrator JS
├── style.css                         ← Master CSS bundle (không sửa trực tiếp, sửa trong styles/)
├── robots.txt                        ← Cấu hình crawler & AI bots (root level)
├── sitemap.xml                       ← 29 URL công khai chuẩn canonical (không có auto28-studio)
├── llms.txt & llms-full.txt          ← Tài liệu GEO/AEO cho AI Search
│
├── src/components/                   ← HTML partials cho build_landing.js (nav, footer, hero, grid, sell/)
├── assets/                           ← Static assets (logos, images, icons)
├── modules/                          ← Vanilla JS modules (kebab-case)
│   ├── ai-valuation.js               ← Định giá xe & điều hướng clean URL /dinh-gia-<slug>
│   ├── car-filter.js                 ← Lọc dòng xe, URL sạch /<slug>, trạng thái trống
│   ├── car-modal.js                  ← Modal chi tiết xe
│   ├── hero-slideshow.js             ← Slideshow hero
│   ├── loan-calculator.js            ← Tính trả góp & copy Zalo
│   ├── tracking-pipeline.js          ← DataLayer / conversion tracking
│   └── ui-effects.js                 ← Smart Capsule Nav, Call Guard, Scroll Reveal
│
├── styles/                           ← 14 CSS modules (tokens, base, nav, hero, cards-vehicle, ...)
├── .agents/                          ← Agent system v3.1 (AGENTS.md, modules/, agents/, skills/, scratch/)
└── scratch/                          ← Temporary files (KHÔNG commit, đã có trong .gitignore)
```

### 3.2 — QUY TẮC THƯ MỤC (Directory Rules)

```
✅ Luôn dùng lowercase cho tên thư mục
✅ Dùng kebab-case nếu tên gồm nhiều từ: car-cards/, hero-section/
✅ Mỗi thư mục có 1 trách nhiệm rõ ràng (Single Responsibility Principle)
✅ Tên thư mục mô tả LOẠI NỘI DUNG, không mô tả trạng thái

❌ Không tạo thư mục: temp/, new-stuff/, old/, backup/
❌ Không lồng quá 4 cấp (deep nesting = anti-pattern)
❌ Không đặt file HTML ở thư mục con (chỉ để root level, trừ khi có route handling)
```

---

## 4. QUY TẮC CỤ THỂ CHO AUTO 28 (Project-Specific Rules)

### 4.1 — Đặt tên file HTML (Pages) & Clean URLs
```
Pattern: {chuc-nang-ngan}.html   (kebab-case, đặt tại root level)

✅ index.html             ← Trang chủ (Clean URL: /)
✅ vf3.html … fadil.html  ← 12 trang dòng xe SEO tĩnh (Clean URL: /vf3 … /fadil)
✅ dinh-gia-ban-xe.html   ← Thu mua & định giá (Clean URL: /dinh-gia-ban-xe)
✅ dinh-gia-<slug>.html   ← 12 trang định giá theo dòng xe (Clean URL: /dinh-gia-<slug>)
✅ tinh-tra-gop.html      ← Bảng tính trả góp (Clean URL: /tinh-tra-gop)
✅ huong-dan-phap-ly.html ← Pháp lý sang tên (Clean URL: /huong-dan-phap-ly)
✅ huong-dan-mua-xe-dien.html ← Cẩm nang xe điện (Clean URL: /huong-dan-mua-xe-dien)
❌ trang-chu.html         ← KHÔNG (dùng index.html)
❌ SellPage.html          ← KHÔNG (uppercase)
❌ sell_page.html         ← KHÔNG (underscore trong URL SEO penalty)
```
> **Quy tắc đường dẫn (URL vs Asset):**
> - **Link điều hướng `<a href>`**: Luôn dùng Clean URL (`/vf8`, `/tinh-tra-gop`, `/dinh-gia-ban-xe`), KHÔNG gắn `.html` hoặc `?filter=`.
> - **CSS / JS assets**: Luôn dùng đường dẫn tương đối (`./style.css?v=X.Y.Z`, `./modules/car-filter.js?v=X.Y.Z`) và tăng `?v=` đồng bộ với `package.json` + `sw.js` sau mỗi lần sửa CSS/JS.

### 4.2 — Đặt tên file JS (Modules)
```
Pattern: {feature}-{role}.js   (kebab-case, mô tả rõ chức năng)

✅ car-modal.js       ← Modal cho xe
✅ form-handler.js    ← Xử lý form
✅ filter-engine.js   ← Engine lọc xe
✅ tracking.js        ← Đủ ngắn, rõ nghĩa
❌ modal.js           ← Quá chung chung
❌ carModal.js        ← CamelCase (không phải convention web file)
❌ Car_Modal.js       ← FAIL cả uppercase lẫn underscore
```

### 4.3 — Đặt tên Assets (Images)
```
Pattern: {model-name}-{variant}-{angle}.{ext}

✅ vf8-eco-plus-blue-front.webp
✅ vf3-white-side.webp
✅ hero-background.webp
❌ IMG_1234.jpg        ← Camera output, không mô tả
❌ VF8_xanh.png        ← Uppercase + underscore
❌ xe_vinfast_moi.jpg  ← Tiếng Việt không dấu tạo confusion
```

---

## 5. CHECKLIST PRE-COMMIT (Bắt buộc trước mọi file creation)

```
━━━ FILE NAMING CHECKLIST ━━━
[ ] Tên file hoàn toàn lowercase?
[ ] Không có dấu cách hay ký tự đặc biệt?
[ ] Dùng kebab-case (không phải camelCase hay underscore)?
[ ] Tên mô tả chức năng (không phải "final", "new", "copy")?
[ ] Phần mở rộng đúng và lowercase (.js, .css, .html, .webp)?
[ ] Thư mục đặt đúng theo cấu trúc chuẩn?
[ ] Không tạo duplicate của file đã tồn tại?
[ ] Nếu là data file → chỉ dùng cars_data.js làm nguồn?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 6. AUDIT COMMANDS (Kiểm tra naming violations)

```bash
# Tìm file có chữ hoa trong tên (trừ exceptions)
find /Users/phanvu/Desktop/lading-page -name "*[A-Z]*" \
  -not -name "AGENTS.md" -not -name "SKILL.md" -not -name "SKILLS_MANUAL.md" \
  -not -name "*.pptx" -not -name "*.pdf" \
  -not -path "*/node_modules/*" -not -path "*/.git/*"

# Tìm file có dấu cách trong tên
find /Users/phanvu/Desktop/lading-page -name "* *" \
  -not -path "*/node_modules/*" -not -path "*/.git/*"

# Tìm file có underscore (ngoại trừ known exceptions)
find /Users/phanvu/Desktop/lading-page -name "*_*" \
  -not -name "cars_data.js" -not -name ".env.local" \
  -not -name "*.resolved" \
  -not -path "*/node_modules/*" -not -path "*/.git/*" \
  -not -path "*/.agents/*" -not -path "*/.agent/*"
```

---

## 7. KNOWN EXCEPTIONS (Ngoại lệ được phép)

| File | Lý do ngoại lệ |
|---|---|
| `cars_data.js` | Snake_case — đã tồn tại, nguồn dữ liệu duy nhất, KHÔNG đổi tên |
| `build_landing.js`, `build_css.js` | Snake_case — script build đã tồn tại ở root |
| `src/components/*_*.html` | Snake_case — HTML partials nội bộ dùng bởi `build_landing.js` |
| `AGENTS.md` | Uppercase — convention của Antigravity agent framework |
| `SKILL.md` | Uppercase — convention của Antigravity skill system |
| `SKILLS_MANUAL.md` | Uppercase — convention của framework |
| `Car_Sale_Essentials_(6).pptx` | File upload từ bên ngoài, KHÔNG thuộc codebase |
| `*.resolved` | Generated files từ tool, KHÔNG thay đổi |
| `package.json` | Convention chuẩn npm, KHÔNG đổi tên |
| `.env.local` | Convention chuẩn environment files |
| `server.js` | Convention Express.js, KHÔNG đổi tên |

---

## 8. REFERENCES

- [W3C URL Living Standard](https://url.spec.whatwg.org/)
- [Google Search Central: URL Structure](https://developers.google.com/search/docs/crawling-indexing/url-structure)
- [Feature-Sliced Design Official](https://feature-sliced.design/)
- [RFC 3986 — URI Generic Syntax](https://datatracker.ietf.org/doc/html/rfc3986)
- [ISO 8601 Date Format](https://www.iso.org/iso-8601-date-and-time-format.html)
- [POSIX IEEE Std 1003.1](https://pubs.opengroup.org/onlinepubs/9699919799/)
- [Google File Naming Best Practices](https://developers.google.com/style/filenames)
