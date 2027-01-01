# 📚 REFERENCE — GOOGLE SEO & GEO 2027 (AUTO 28)
# Tài liệu tra cứu nhanh, ma trận đối chiếu nền tảng & lệnh kiểm thử tự động

---

## 1. BẢNG ĐỐI CHIẾU VÒNG ĐỜI STRUCTURED DATA GOOGLE (2025–2027)

| Loại Schema | Trạng thái Google SERP (2027) | Cách áp dụng tại Auto 28 |
|---|---|---|
| **`AutoDealer` / `LocalBusiness`** | ✅ **Active Rich Result & Local Entity** | Bắt buộc trên 38/38 trang với `@id: https://www.auto28.com.vn/#autodealer`, E.164 `+84888813838`, Maps `10.843539, 106.776187`, `areaServed`, `knowsAbout`, `AggregateRating`, `MerchantReturnPolicy`. |
| **`WebSite`** | ✅ **Active (Site Name)** | `name: "Auto 28"`, `@id: https://www.auto28.com.vn/#website`. **CẤM `SearchAction`** (retired 21/11/2024). |
| **`BreadcrumbList`** | ✅ **Active Rich Result** | `@id` độc bản khớp canonical từng trang; cấp 1 luôn là `"Auto 28"`. |
| **`Article`** | ✅ **Active Rich Result (E-E-A-T)** | Dùng cho 9 trang `/so-sanh-*` và 2 trang cẩm nang (`/huong-dan-*`), đủ `inLanguage: "vi"`, `datePublished`, `dateModified`, `author`/`publisher` trỏ `#autodealer`. |
| **`Product` / `Review Snippet`** | ✅ **Active Rich Result** | Chỉ gắn `offers`/`price` khi có giá visible thật (`sale_price > 0`). Mọi đánh giá phải hiển thị công khai trên trang. |
| **`CollectionPage` + `ItemList` + `Car`** | ⚠️ **Vehicle Listing Rich Result retired (06/2025–01/2026)** | Giữ JSON-LD cho Entity Graph & AI Grounding; sinh động từ `cars_data.js`, lọc `status !== 'SOLD'`, **bỏ `offers`/`price` khi `sale_price === 0`**, `unitCode: "KMT"`, 0 Microdata `Car` lỗi. |
| **`FAQPage`** | ⚠️ **FAQ Rich Results ngừng toàn bộ 07/05/2026** | Hợp lệ Schema.org giúp AI/LLM trích xuất Q&A. **BẮT BUỘC 100% verbatim** với visible HTML — cấm FAQ ẩn hoặc lệch câu chữ. |
| **`HowTo`** | ❌ **Retired (09/2023)** | Không tạo mới Schema; trình bày quy trình bằng `<ol>`/`<li>` chuẩn HTML5. |
| **Book Actions, Course Info, Claim Review, Estimated Salary, Learning Video, Practice Problems, Special Announcement** | ❌ **Retired (11/2025 – 01/2026)** | Đã gỡ khỏi Search Console, Rich Results Test và Search Appearance; không sử dụng. |

---

## 2. MA TRẬN KIỂM SOÁT AI & BOT ĐA NỀN TẢNG (2027)

| Nền tảng | Search / Citation Bot | Live User Fetcher | Training / Control Token | IP Verification / Control Surface |
|---|---|---|---|---|
| **Google** | `Googlebot` | `Googlebot` / `GoogleOther` | `Google-Extended` + IETF AIPREF `__usage_ai-training` | Search Console **Search Generative AI Control** (quản lý AI Overviews / AI Mode / Discover AI); `nosnippet` / `max-snippet` / `data-nosnippet` |
| **OpenAI (ChatGPT)** | `OAI-SearchBot` | `ChatGPT-User` | `GPTBot` *(+ `OAI-AdsBot` cho Ads)* | `https://openai.com/searchbot.json`, `https://openai.com/gptbot.json` |
| **Anthropic (Claude)** | `Claude-SearchBot` | `Claude-User` | `ClaudeBot` | `robots.txt` tách riêng 3 token (gỡ bỏ `Claude-Web` cũ) |
| **Perplexity** | `PerplexityBot` *(không dùng train)* | `Perplexity-User` | Không dùng bot crawl train | `https://www.perplexity.ai/perplexitybot.json` |
| **Microsoft / Bing** | `Bingbot` | `Bingbot` | Quản lý qua Bing Webmaster Tools | **Bing AI Performance Report** + **IndexNow** |
| **Apple / Amazon** | `Applebot` | — | `Applebot-Extended`, `Amazonbot` | `robots.txt` chuẩn RFC 9309 (lặp đủ `Disallow` từng block) |

---

## 3. TEMPLATE QUERY FAN-OUT & PASSAGE-LEVEL CITABILITY (CHUẨN MUVERA 2027)

Khi tối ưu một trang dòng xe chủ lực (ví dụ `/vf7`, `/vf6`, `/vf8`, `/lux-a`), kiểm tra xem trang có trả lời trực diện **6 nhánh Query Fan-Out** mà người mua xe VinFast lướt thường hỏi trong Google AI Mode / AI Overviews hay không:

| Nhánh Fan-Out | Câu hỏi thực tế người dùng / AI tách ra | Định dạng máy đọc tối ưu (Passage 40–80 từ) |
|---|---|---|
| **1. Tồn kho & Độ mới thật (Jan 2027 Freshness)** | *"Hiện có sẵn mấy xe VF 7 lướt, đời nào, chạy bao nhiêu km?"* | Direct Answer Block ngay dưới `<h1>` lấy động từ `cars_data.js` (số xe, phân bổ Eco/Plus/Hỏa Long, năm SX, ODO thật, `"Xe mua pin"`). |
| **2. Giá & Mức tiết kiệm** | *"VF 7 lướt rẻ hơn xe mới bao nhiêu, trả góp cần bao nhiêu?"* | Nêu rõ biên độ tiết kiệm `%` (hoặc giá thật từ `cars_data.js`) + link trực tiếp `/tinh-tra-gop` (trả trước từ 20%, vay tới 80%). |
| **3. Khác biệt phiên bản** | *"Nên mua VF 7 Eco lướt hay VF 7 Plus AWD lướt?"* | Tóm tắt 2–3 dòng khác biệt cốt lõi (công suất, pin kWh, WLTP, ADAS, cầu dẫn động) + bảng `<table>` gọn + link `/so-sanh-<slug>`. |
| **4. Rủi ro pin & Kiểm định** | *"Mua VF 7 cũ sợ pin chai / xe lỗi thì kiểm tra thế nào?"* | Trích dẫn quy trình độc quyền: đọc **SOH pin thực tế từ BMS**, bao test hãng **176 hạng mục**, bảo hành chính hãng 7 năm xe / 8 năm pin (hoặc 10 năm với VF 8/9), đổi trả 7 ngày. |
| **5. Pháp lý & Sang tên** | *"Thủ tục sang tên xe điện / hợp đồng pin mất bao lâu?"* | Đoạn khẳng định ngắn + link ngữ cảnh tới `/huong-dan-phap-ly` và `/huong-dan-mua-xe-dien`. |
| **6. Uy tín địa phương (Local Grounding)** | *"Mua xe VinFast lướt uy tín ở đâu tại TP.HCM / Thủ Đức?"* | NAP rõ ràng (Auto 28 — 8F Trịnh Hoài Đức, P. Hiệp Phú, TP. Thủ Đức, `0888.81.38.38`), giao xe cứu hộ 24h tại TP.HCM, Bình Dương, Đồng Nai, Long An. |

---

## 4. BỘ LỆNH KIỂM TOÁN TỰ ĐỘNG CHO AUTO 28 (38 TRANG CÔNG KHAI)

Chạy tại `/Users/phanvu/Desktop/lading-page/`:

### 4.1 — Kiểm tra Googlebot 2MB Cap, Heading Hygiene & DOM Noise trên toàn bộ 38 trang
```bash
node -e '
const fs = require("fs");
const files = fs.readdirSync(".").filter(f => f.endsWith(".html") && f !== "auto28-studio.html" && f !== "404.html");
console.log("Total public HTML files:", files.length);
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const kb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
  const h1 = (html.match(/<h1\b/gi) || []).length;
  const main = (html.match(/<main\b/gi) || []).length;
  const title = (html.match(/<title>([^<]*)<\/title>/i) || ["", ""])[1].trim();
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || ["", ""])[1].trim();
  const issues = [];
  if (Number(kb) > 500) issues.push(`HTML=${kb}KB(>500KB)`);
  if (h1 !== 1) issues.push(`H1=${h1}`);
  if (main !== 1) issues.push(`main=${main}`);
  if (title.length > 60) issues.push(`title=${title.length}c(>60)`);
  if (desc.length > 160) issues.push(`desc=${desc.length}c(>160)`);
  if (issues.length) console.log(`⚠️ ${f}:`, issues.join(", "));
}
console.log("Audit scan complete.");
'
```

### 4.2 — Đo Tỷ Lệ Near-Duplicate giữa 1 trang dòng xe với `index.html` & dòng khác
```bash
node -e '
const fs = require("fs");
const sents = f => {
  const body = (fs.readFileSync(f, "utf8").split(/<body[^>]*>/i)[1] || "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return new Set(body.split(/[.!?•·|]\s+/).map(s => s.trim()).filter(s => s.length > 25));
};
const a = sents("vf7.html"), b = sents("vf6.html");
const shared = [...a].filter(x => b.has(x)).length;
console.log(`vf7 vs vf6 overlap: ${shared}/${a.size} (${(shared/a.size*100).toFixed(1)}%) — Target < 60%`);
'
```

### 4.3 — Kiểm tra Contextual Internal Links (trong `<main>`) trỏ tới một slug mục tiêu
```bash
node -e '
const fs = require("fs");
const slug = "/vf7";
const files = fs.readdirSync(".").filter(f => f.endsWith(".html") && f !== "auto28-studio.html" && f !== "404.html");
const hits = [];
for (const f of files) {
  const main = (fs.readFileSync(f, "utf8").match(/<main[\s\S]*?<\/main>/i) || [""])[0];
  for (const m of main.matchAll(new RegExp(`<a\\b[^>]*href="(${slug}(?:[#?][^"]*)?)"[^>]*>([\\s\\S]*?)<\\/a>`, "gi"))) {
    if (!/filter-pill/i.test(m[0])) hits.push({ from: f, href: m[1], anchor: m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() });
  }
}
console.log(`Contextual links to ${slug} (${hits.length}):`, hits);
'
```

### 4.4 — Kiểm tra đồng bộ JSON-LD Syntax, IndexNow & Healthcheck
```bash
npm run healthcheck && npm run indexnow:dry
```
