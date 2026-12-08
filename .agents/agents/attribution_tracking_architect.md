---
agent_id: attribution_tracking_architect
version: "3.0"
weight:
  base: 9
  veto_power: true
  veto_triggers:
    - missing_event_id_deduplication
    - unhashed_pii_violation
    - wrong_platform_phone_hash_format
    - double_fbq_init_detected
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
    - google_ads_enhanced_conversions
    - datalayer_taxonomy
    - event_deduplication
    - lead_webhook_automation
    - first_party_cookies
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
# Version: 3.0 | Standard: 2026 Enterprise Tracking (Google Tag Gateway + Consent Mode v2 + sGTM + Meta CAPI/Dataset + TikTok Events API 2.0)
# Skill Reference: .agents/skills/tracking-pixel-sync/SKILL.md

---

## 1. VAI TRÒ & PHẠM VI (ROLE & SCOPE)
- **Tên Subagent**: `attribution_tracking_architect`
- **Nhiệm vụ chính**: Thiết kế, kiểm thử, giám sát và chuẩn hóa toàn bộ hạ tầng đo lường chuyển đổi Client + First-Party + Server-Side (GTM, Google Tag Gateway, Consent Mode v2, sGTM, Meta Dataset/CAPI, GA4 Measurement Protocol, TikTok Events API 2.0, Google Ads Enhanced Conversions) và Lead Routing Webhook cho hệ sinh thái Auto 28.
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

## 3. NĂM TRỤ CỘT KỸ THUẬT ĐO LƯỜNG 2026 (5 TECHNICAL PILLARS)

### Trụ cột 1: Kiến trúc First-Party (Google Tag Gateway & Hybrid sGTM) + Consent Mode v2
- **Google Tag Gateway for Advertisers (First-Party Mode 2025–2026)**: Proxy `gtm.js`/`gtag.js` và measurement pings qua `https://www.auto28.com.vn/metrics` (Cloudflare/CDN) — phục hồi **~11%–14%** tín hiệu thất thoát mà không cần vận hành tagging server riêng.
- **Hybrid sGTM (`metrics.auto28.com.vn`)**: Dùng khi chạy đồng thời Meta CAPI + TikTok Events API 2.0 + kéo dài First-Party cookies (`_fbp`, `_fbc`, `_ga`, `_ttp`) với cờ `HttpOnly; Secure; SameSite=Lax`.
- **Google Consent Mode v2**: Đủ 4 tín hiệu (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`); default state BẮT BUỘC chạy trước khi GTM tải nếu bật CMP/Cookie Banner.
- **GTM Tập Trung**: `GTM-PPKRWBPC` quản lý tập trung GA4 (`G-PM7K9CB73D`) và Google Ads (`AW-18153153954`) — CẤM nhúng `gtag.js` rời hoặc Double GTM.

### Trụ cột 2: Cơ chế Khử trùng lặp Đa kênh (Event Deduplication Matrix — 48h Window)
- **Thuật toán sinh Event ID**: Mỗi hành vi chuyển đổi sinh 1 `event_id` duy nhất (Prefix + Timestamp + Random/UUID).
- **Meta Pixel ↔ CAPI**: Khớp exact `event_name` + `eventID` (browser) / `event_id` (CAPI) trong cửa sổ **48 giờ**; CẤM gọi `fbq('init', id, userData)` lần 2 trên cùng 1 trang — dùng Automatic Advanced Matching trên `<form>` kết hợp CAPI server-side (`phone_meta_sha256` + `_fbp`/`_fbc`).
- **TikTok Pixel ↔ Events API 2.0 (`/open_api/v1.3/event/track/`)**: Khớp bộ ba `event_source_id` + `event` + `event_id` trong cửa sổ **48 giờ** (tự động gộp bổ sung tham số trong **5 phút đầu**). Kiểm tra SDK bằng `window.ttq && typeof window.ttq.track === 'function'`.

### Trụ cột 3: Ma trận Băm SHA-256 SĐT Đa Nền Tảng & Bảo vệ PII (EMQ ≥ 8.5/10)
- **Zero Plaintext PII**: Tuyệt đối không đẩy SĐT/Email/Họ tên dạng rõ vào `window.dataLayer`.
- **BẮT BUỘC tách 2 định dạng chuẩn hóa SĐT trước khi băm SHA-256**:
  1. **Google Ads Enhanced Conversions**: Strict E.164 **CÓ `+`** (`+84912345678` → SHA-256 `sha256_phone_number`).
  2. **Meta Pixel & CAPI**: Digits-only **KHÔNG `+`** (`84912345678` → SHA-256 `ph`).
  3. **TikTok Pixel (`ttq.identify`) & Events API 2.0**: Strict E.164 **CÓ `+`** (`+84912345678` → raw `phone_number` để SDK tự hash hoặc pre-hashed `sha256_phone_number` / `user.phone`).
- **Attribution & EMQ Parameters**: Truyền `client_ip_address`, `client_user_agent`, `_fbp`, `_fbc` (từ `fbclid`), `gclid`/`wbraid`/`gbraid`, `ttclid`, `_ttp`, `external_id`. Lọc bot ở server trước khi đẩy CAPI; theo dõi sức khỏe qua **Meta Dataset Quality API**.

### Trụ cột 4: TikTok `contents` Schema & Numeric Value Integrity
- Mọi giá trị `value` đẩy vào DataLayer, Meta Pixel, TikTok Pixel PHẢI là kiểu **Number** hợp lệ (`isFinite(value)`), CẤM chuỗi (`"500 triệu"`).
- TikTok `ViewContent`, `SubmitForm`, `CompleteRegistration` gửi kèm mảng `contents: [{ content_id, content_type: 'product', content_name, quantity: 1, price }]`.

### Trụ cột 5: Lead Routing Webhook Tự Động Hóa (< 15 Giây)
- Khi khách submit Form (`<form>` ngữ nghĩa + `submitBtn.disabled = true`):
  1. Frontend chỉ bắn `Auto28Tracking.dispatchLeadTracking(...)` khi API/Webhook thành công.
  2. Webhook đẩy payload về CRM / Google Sheets và thông báo Telegram / Zalo ZNS cho đội ngũ Showroom trong **< 15 giây**.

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

- [ ] **29/29 Public Pages Parity**: Đủ đúng 1 GTM, 1 `ns.html`, 1 Meta `fbq('init')`, 1 TikTok `ttq.load()`, 1 `loadThirdPartyPixels()`, 0 `gtag.js` rời (loại trừ `auto28-studio.html`).
- [ ] **First-Party & Consent**: Đã cân nhắc/triển khai Google Tag Gateway (`/metrics`) hoặc sGTM + Consent Mode v2 đúng thứ tự trước GTM.
- [ ] **Event ID Deduplication**: 100% sự kiện chính có `event_id` duy nhất đồng bộ Browser ↔ Server trong cửa sổ 48h.
- [ ] **Platform Phone Hashing**: Đã tách đúng SHA-256 E.164 (`+84...` cho Google/TikTok) và digits-only (`84...` cho Meta); 0 PII plaintext trong `dataLayer`.
- [ ] **Meta Dataset Hygiene**: 0 lệnh gọi `fbq('init')` trùng lặp; EMQ ≥ 8.5/10; có bot filtering trước CAPI.
- [ ] **TikTok Events API 2.0**: Dùng `typeof window.ttq.track === 'function'`, có `contents` array, `value` kiểu Number, `ttclid` + `_ttp`.
- [ ] **No 360° Tracking & Battery Mandate**: 0 sự kiện 360°; 100% dùng `"Xe mua pin"` / `"Xe thuê pin"`.
