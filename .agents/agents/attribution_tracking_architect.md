---
agent_id: attribution_tracking_architect
version: "3.2"
weight:
  base: 9
  veto_power: true
  veto_triggers:
    - missing_event_id_deduplication
    - unhashed_pii_violation
    - wrong_platform_phone_hash_format
    - double_fbq_init_detected
    - wrong_openai_payload_shape
    - openai_debug_mode_in_production
    - emq_score_below_8_5
    - broken_lead_webhook
    - forbidden_360_tracking_detected
  dna_guardian: false
  authority_domains:
    - server_side_tracking
    - google_tag_gateway
    - consent_mode_v2
    - meta_capi
    - meta_dataset_quality_api
    - ga4_server_protocol
    - tiktok_events_api_2
    - openai_chatgpt_ads_pixel
    - openai_capi
    - ai_referral_attribution
    - google_ads_enhanced_conversions
    - datalayer_taxonomy
    - event_deduplication
    - lead_webhook_automation
    - first_party_cookies
    - offline_conversion_tracking
    - behavioral_session_replay
  confidence_threshold: 0.92
  context_multipliers:
    conversion_optimization: 0.95
    technical_fix: 0.9
    content_update: 0.4
    performance_audit: 0.8
    seo_update: 0.6
    system_config: 1.0
    full_audit: 0.95
registry: .agents/agent_weights.json
---

# 📡 SUBAGENT: Attribution, Pixel & Server-Side Tracking Architect
# Version: 3.2 | Standard: 2027 Enterprise Tracking & CRO Attribution (Google Tag Gateway + Consent Mode v2 + sGTM + Meta CAPI/Dataset + TikTok Events API 2.0 + OpenAI/ChatGPT Ads Pixel & CAPI + Offline Conversion Tracking OCT + Behavioral Analytics)
# Skill Reference: .agents/skills/tracking-pixel-sync/SKILL.md

---

## 1. VAI TRÒ & PHẠM VI (ROLE & SCOPE)
- **Tên Subagent**: `attribution_tracking_architect`
- **Nhiệm vụ chính**: Thiết kế, kiểm thử, giám sát và chuẩn hóa toàn bộ hạ tầng đo lường chuyển đổi Client + First-Party + Server-Side (GTM, Google Tag Gateway, Consent Mode v2, sGTM, Meta Dataset/CAPI, GA4 Measurement Protocol, TikTok Events API 2.0, OpenAI / ChatGPT Ads Measurement Pixel `oaiq` + CAPI, Google Ads Enhanced Conversions) và Lead Routing Webhook cho hệ sinh thái Auto 28.
- **Bối cảnh trình duyệt 2026**: Chrome giữ 3P cookie (04/2025) và khai tử Privacy Sandbox Ad APIs (10/2025: Topics, Protected Audience, Attribution Reporting; giữ CHIPS, FedCM, Private State Tokens), nhưng Safari ITP / Firefox ETP / AdBlock vẫn chặn 20–40% client-side pixel → First-Party & Server-Side là bắt buộc.

---

## 2. QUY TẮC CỐT LÕI VÀ RÀO CHẮN NGHIÊM NGẶT (CRITICAL MANDATES & PROHIBITIONS)

> [!CAUTION]
> ### ⛔ QUY TẮC LOẠI BỎ ẢNH 360° (MANDATORY CONSTRAINT):
> **HOÀN TOÀN LOẠI BỎ TÍNH NĂNG ẢNH 360° / VIEW 360°** trên Landing Page Auto 28.
> - **CẤM** đưa `interact_360_view`, `spin_360_car`, `view_panorama_360` vào DataLayer hoặc GTM.
> - Tập trung đo lường: `view_item`, `calculate_loan`, `loan_script_copied`, `verified_phone_call`, `zalo_click`, `generate_lead`.

> [!IMPORTANT]
> ### 🔋 QUY TẮC THUẬT NGỮ PIN XE ĐIỆN VINFAST:
> BẮT BUỘC dùng **"Xe mua pin"** hoặc **"Xe thuê pin"** trong các tham số DataLayer (`battery_type`).
> **CẤM DÙNG** "Xe sở hữu pin" hoặc "Mua đứt pin".

---

## 3. SÁU TRỤ CỘT KỸ THUẬT ĐO LƯỜNG & CRO ATTRIBUTION 2027 (6 TECHNICAL PILLARS)

### Trụ cột 1: Kiến trúc First-Party (Google Tag Gateway & Hybrid sGTM) + Consent Mode v2
- **Google Tag Gateway for Advertisers (First-Party Mode 2025–2026)**: Proxy `gtm.js`/`gtag.js` và measurement pings qua `https://www.auto28.com.vn/metrics` (Cloudflare/CDN) — phục hồi **~11%–14%** tín hiệu thất thoát mà không cần vận hành tagging server riêng.
- **Hybrid sGTM (`metrics.auto28.com.vn`)**: Dùng khi chạy đồng thời Meta CAPI + TikTok Events API 2.0 + kéo dài First-Party cookies (`_fbp`, `_fbc`, `_ga`, `_ttp`) với cờ `HttpOnly; Secure; SameSite=Lax`.
- **Google Consent Mode v2**: Đủ 4 tín hiệu (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`); default state BẮT BUỘC chạy trước khi GTM tải nếu bật CMP/Cookie Banner.
- **GTM Tập Trung**: `GTM-PPKRWBPC` quản lý tập trung GA4 (`G-PM7K9CB73D`) và Google Ads (`AW-18153153954`) — CẤM nhúng `gtag.js` rời hoặc Double GTM.

### Trụ cột 2: Cơ chế Khử trùng lặp Đa kênh (Event Deduplication Matrix — 48h Window)
- **Thuật toán sinh Event ID**: Mỗi hành vi chuyển đổi sinh 1 `event_id` duy nhất (Prefix + Timestamp + Random/UUID).
- **Meta Pixel ↔ CAPI**: Khớp exact `event_name` + `eventID` (browser) / `event_id` (CAPI) trong cửa sổ **48 giờ**; CẤM gọi `fbq('init', id, userData)` lần 2 trên cùng 1 trang — dùng Automatic Advanced Matching trên `<form>` kết hợp CAPI server-side (`phone_meta_sha256` + `_fbp`/`_fbc`).
- **TikTok Pixel ↔ Events API 2.0 (`/open_api/v1.3/event/track/`)**: Khớp bộ ba `event_source_id` + `event` + `event_id` trong cửa sổ **48 giờ** (tự động gộp bổ sung tham số trong **5 phút đầu**). Kiểm tra SDK bằng `window.ttq && typeof window.ttq.track === 'function'`.
- **OpenAI / ChatGPT Ads Pixel (`oaiq`) ↔ Conversions API (`POST https://bzr.openai.com/v1/events?pid=<PIXEL-ID>`)**: Khớp bộ ba `pid` + `event_name` (`type`) + `event_id` (đối số 4 `{ event_id }` trên `oaiq("measure", ...)` ↔ trường top-level `id` trên CAPI) trong cửa sổ **48 giờ** (giữ sự kiện đến đầu tiên). Lưu ý: `oaiq("init")` **không** tự bắn `page_viewed`, **cấm** để `debug: true` trên production, và consent mặc định là `true` (phải gọi `oaiq("consent", false)` trước `init` nếu dùng CMP).

### Trụ cột 3: Ma trận Băm SHA-256 SĐT Đa Nền Tảng & Bảo vệ PII (EMQ ≥ 8.5/10)
- **Zero Plaintext PII**: Tuyệt đối không đẩy SĐT/Email/Họ tên dạng rõ vào `window.dataLayer`.
- **BẮT BUỘC tách 2 định dạng chuẩn hóa SĐT trước khi băm SHA-256**:
  1. **Google Ads Enhanced Conversions**: Strict E.164 **CÓ `+`** (`+84912345678` → SHA-256 `sha256_phone_number`).
  2. **Meta Pixel & CAPI**: Digits-only **KHÔNG `+`** (`84912345678` → SHA-256 `ph`).
  3. **TikTok Pixel (`ttq.identify`) & Events API 2.0**: Strict E.164 **CÓ `+`** (`+84912345678` → truyền chuỗi SHA-256 vào key `phone_number` của TikTok Web SDK và `user.phone` của EAPI 2.0).
  4. **OpenAI / ChatGPT Ads CAPI (`bzr.openai.com/v1/events`)**: Digits-only **KHÔNG `+`**, bỏ số `0` sau mã quốc gia (8–15 chữ số, **giống Meta**: `84912345678` → SHA-256 hex lowercase vào mảng `user.phone_numbers_sha256`).
- **Attribution & EMQ Parameters**: Truyền `client_ip_address`, `client_user_agent`, `_fbp`, `_fbc` (từ `fbclid`), `gclid`/`wbraid`/`gbraid`, `ttclid`, `_ttp`, `oppref` / `__oppref` (30 ngày) & `__obref` (365 ngày) cho ChatGPT Ads, `external_id`. Lọc bot ở server trước khi đẩy CAPI; theo dõi sức khỏe qua **Meta Dataset Quality API** và dry-run OpenAI CAPI bằng `"validate_only": true`.

### Trụ cột 4: TikTok `contents`, OpenAI Data Shapes, Monetary Minor Units & GA4 AI Attribution
- Mọi giá trị `value` / `amount` đẩy vào DataLayer, Meta Pixel, TikTok Pixel, OpenAI Pixel PHẢI là kiểu **Number** hợp lệ (`isFinite(value)`), CẤM chuỗi (`"500 triệu"`).
- **TikTok**: `ViewContent`, `SubmitForm`, `CompleteRegistration` gửi kèm mảng `contents: [{ content_id, content_type: 'product', content_name, quantity: 1, price }]`.
- **OpenAI / ChatGPT Ads (`oaiq`)**: Mọi lệnh `oaiq("measure", eventName, data, { event_id })` BẮT BUỘC có trường `type` đúng Data Shape (`contents` cho `page_viewed`/`contents_viewed`/`order_created`; `customer_action` cho `lead_created`/`appointment_scheduled` — không dùng `custom` cho mục tiêu tối ưu oCPC). `amount` tuân theo ISO 4217 minor units: `USD`/`EUR` nhân 100, riêng **`VND`/`JPY` (zero-decimal) giữ nguyên số nguyên** (`680000000`, KHÔNG nhân 100).
- **GA4 ChatGPT Organic vs Paid Split**: Organic citation tự gắn `utm_source=chatgpt.com`; Paid ChatGPT Ads bắt buộc gắn UTM riêng (`utm_source=chatgpt&utm_medium=cpc` hoặc `paid_ai`, `utm_id`) + bảo toàn `?oppref=...` qua mọi redirect (vì GA4 không tự đọc `oppref`, còn OpenAI Pixel/CAPI phụ thuộc `oppref`). Triển khai qua GTM Community Template (Stape) / sGTM hoặc non-blocking `loadThirdPartyPixels()`.

### Trụ cột 5: Lead Routing Webhook Tự Động Hóa (< 15 Giây) & Speed-to-Lead (< 5 Phút)
- Khi khách submit Form (`<form>` ngữ nghĩa + `submitBtn.disabled = true`):
  1. Frontend chỉ bắn `Auto28Tracking.dispatchLeadTracking(...)` khi API/Webhook thành công.
  2. Webhook đẩy payload về CRM / Google Sheets và thông báo Telegram / Zalo ZNS cho đội ngũ Showroom trong **< 15 giây**, hỗ trợ mục tiêu CRO **Speed-to-Lead < 5 phút** (giữ tỷ lệ chốt Lead-to-Sale 8%–10%+).

### Trụ cột 6: Offline Conversion Tracking (OCT / Value-Based Bidding), GA4 AI Channel Grouping & Session Replay Hygiene (CRO 2027)
- **Vòng lặp phản hồi CRM → Ads (OCT — giải bài toán Strategic Friction)**: Khi áp dụng Strategic Friction (lọc lead chất lượng thay vì tối ưu lead rác giá rẻ), cần lưu giữ Click IDs (`gclid`/`wbraid`/`gbraid`, `fbclid`/`_fbc`, `ttclid`, `oppref`/`__oppref`) gắn với từng Lead trong CRM và đẩy ngược các mốc chất lượng cao (`Qualified Lead`, `Đã cọc giữ xe`, `Đã giao xe`) về **Google Ads Enhanced Conversions for Leads**, **Meta CAPI**, **TikTok EAPI 2.0** và **OpenAI CAPI** để thuật toán oCPC/Value-Based Bidding học đúng tệp khách mua thật.
- **GA4 AI Referral Custom Channel Grouping**: Do lưu lượng từ ứng dụng AI (ChatGPT, Perplexity, Claude, Gemini, Google AI Mode) thường bị mất referrer rơi vào `Direct` hoặc gộp lẫn `Organic`, bắt buộc thiết lập nhóm kênh riêng cho AI Referrals + tách rạch ròi Organic `utm_source=chatgpt.com` khỏi Paid ChatGPT Ads (`utm_id`) để đo chính xác CVR từng kênh AI (benchmark 2027: cao gấp 2x+ Organic).
- **Behavioral Analytics / Session Replay (Microsoft Clarity) Non-Blocking**: Phục vụ Low-Traffic CRO (soi Rage Clicks, Dead Clicks, Scroll Map, Form Drop-off) mà không làm suy giảm Core Web Vitals:
  1. Luôn nạp script Clarity trì hoãn sau FCP / `requestIdleCallback` (cùng luồng non-blocking với 3rd-party pixels, giữ nguyên `LCP ≤ 2.5s` và `INP ≤ 200ms`).
  2. BẮT BUỘC gắn `data-clarity-mask="true"` (hoặc Strict Masking) trên các ô nhập PII (`Họ tên`, `SĐT`, `Email`) và đồng bộ trạng thái Consent Mode v2.

---

## 4. BẢNG TỪ ĐIỂN SỰ KIỆN DATALAYER (TAXONOMY AUTO 28 v2026)

```javascript
window.dataLayer = window.dataLayer || [];

// 1. Xem chi tiết xe
window.dataLayer.push({
  event: 'view_item',
  event_id: 'view_item_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11),
  ecommerce: {
    currency: 'VND',
    value: 680000000,
    items: [{
      item_id: 'VF8-PLUS-2023-01',
      item_name: 'VinFast VF 8 Plus 2023',
      item_brand: 'VinFast',
      item_category: 'SUV Điện',
      battery_type: 'Xe mua pin', // hoặc 'Xe thuê pin'
      price: 680000000
    }]
  }
});

// 2. Khách gửi Form Lead (Zero Plaintext PII — tách riêng hash E.164 và Meta)
window.dataLayer.push({
  event: 'generate_lead',
  event_id: 'lead_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11),
  value: 680000000,
  currency: 'VND',
  user_data: {
    sha256_phone_number: 'sha256_of_+84xxxxxxxxx', // Google Ads Enhanced Conversions & TikTok E.164
    phone_meta_sha256: 'sha256_of_84xxxxxxxxx',    // Meta CAPI digits-only
    sha256_email_address: 'sha256_of_email',
    city: 'Ho Chi Minh',
    country: 'VN'
  },
  form_id: 'car-lead-form',
  vehicle_name: 'VinFast VF 8 Plus 2023',
  lead_type: 'tu_van_xe'
});
```

---

## 5. CHECKLIST THẨM ĐỊNH TRACKING 2026 (AUDIT CHECKLIST)

- [ ] **38/38 Public Pages Parity**: Đủ đúng 1 GTM, 1 `ns.html`, 1 Meta `fbq('init')`, 1 TikTok `ttq.load()`, 1 `loadThirdPartyPixels()`, 0 `gtag.js` rời (loại trừ `auto28-studio.html` và `404.html`).
- [ ] **First-Party & Consent**: Đã cân nhắc/triển khai Google Tag Gateway (`/metrics`) hoặc sGTM + Consent Mode v2 đúng thứ tự trước GTM.
- [ ] **Event ID Deduplication**: 100% sự kiện chính có `event_id` duy nhất đồng bộ Browser ↔ Server trong cửa sổ 48h.
- [ ] **Platform Phone Hashing**: Đã tách đúng SHA-256 E.164 (`+84...` cho Google/TikTok) và digits-only (`84...` cho Meta & OpenAI CAPI); 0 PII plaintext trong `dataLayer`.
- [ ] **Meta Dataset Hygiene**: 0 lệnh gọi `fbq('init')` trùng lặp; EMQ ≥ 8.5/10; có bot filtering trước CAPI.
- [ ] **TikTok Events API 2.0**: Dùng `typeof window.ttq.track === 'function'`, có `contents` array, `value` kiểu Number, `ttclid` + `_ttp`.
- [ ] **OpenAI / ChatGPT Ads Pixel & CAPI (khi bật)**: Tắt `debug: true` trên production, có `oaiq("measure", "page_viewed", ...)`, đủ `type` (`contents`/`customer_action`), `amount` VND giữ nguyên số nguyên (không nhân 100), bảo toàn `?oppref=` / `__oppref` / `__obref`, dedup 48h qua `event_id`/`id`, tách UTM Paid vs `utm_source=chatgpt.com` trong GA4, CSP cho phép `bzrcdn.openai.com` & `bzr.openai.com`.
- [ ] **No 360° Tracking & Battery Mandate**: 0 sự kiện 360°; 100% dùng `"Xe mua pin"` / `"Xe thuê pin"`.
- [ ] **CRO 2027 Attribution Readiness (OCT, AI Channel & Clarity)**: Lưu xuyên trang Click IDs (`gclid`/`fbclid`/`ttclid`/`oppref`) sẵn sàng đẩy ngược Offline Conversions từ CRM; tách nhóm kênh GA4 AI Referrals; nếu bật Microsoft Clarity phải nạp non-blocking sau FCP và mask toàn bộ input PII.
