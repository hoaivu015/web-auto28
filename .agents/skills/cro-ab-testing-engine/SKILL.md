---
name: cro-ab-testing-engine
description: >
  Quy trình tối ưu hóa chuyển đổi (CRO) và thử nghiệm biến thể chuẩn 2027 cho Landing Page
  bán ô tô/xe điện lướt tĩnh (Vanilla HTML/JS). Bao gồm Cổng quyết định lưu lượng thấp
  (Low-Traffic Qualitative Gate với Microsoft Clarity & CXL ResearchXL), Strategic Friction +
  Offline Conversion Tracking (OCT), AI Traffic Continuity, Anti-Dark-Pattern Guard và
  Flicker-Free A/B Testing đồng bộ DataLayer/CRM.
  Kích hoạt khi: thiết kế chiến dịch tối ưu chuyển đổi/A/B testing, chẩn đoán rớt form/funnel,
  thử nghiệm tiêu đề/CTA/layout mới, đo lường tỷ lệ chuyển đổi (CRO) hoặc tối ưu hành trình mua xe.
---

# 🎯 CRO & Experimentation Engine Skill (Automotive 2027 — v2.0)

> Chuẩn thực chiến 2027 (CXL ResearchXL, Speero, Baymard, Unbounce, Cox Automotive 16th CBJ, `r/PPC` & `r/conversionrate`): **Chẩn đoán định tính trước — Thử nghiệm có kiểm soát sau — Tối ưu theo chất lượng lead CRM (Lead-to-Sale), không chạy theo lead rác.**

## Khi Nào Kích Hoạt

Bắt buộc áp dụng skill này khi:
- Đánh giá, chẩn đoán rớt chuyển đổi (drop-off) trên trang chủ, 12 trang dòng xe (`/vf3`..`/fadil`), 9 trang so sánh (`/so-sanh-*`) hoặc 13 trang định giá thu mua (`/dinh-gia-*`).
- Thiết kế và triển khai thay đổi CRO ("Big Swings") hoặc thử nghiệm phân tách A/B/n (Hero Banner, tiêu đề `<h1>`, bố cục Modal/Form, Objection-Snapping Microcopy, cấu trúc bộ lọc).
- Đảm bảo kiểm soát **Flicker Mitigation**, **INP ≤ 200ms**, **CLS ≤ 0.02** và đồng bộ `ab_test_exposure` / `ai_referral` tới DataLayer & CRM.

---

## Rào Chắn Bắt Buộc Của Auto 28 (CẤM Vi Phạm Trong Mọi Biến Thể)

1. **CẤM thử nghiệm Mobile Sticky CTA Bar (`sticky_footer_mobile.html`)** và **CẤM widget xoay 360°**.
2. **CẤM Dark Patterns / Fake Urgency**: Không chạy biến thể đồng hồ đếm ngược tự reset khi F5, thông báo ảo (*"X người đang xem"*), voucher ảo cộng giá, hay ẩn xe `SOLD` không đồng bộ.
3. **Thuật ngữ & Chính sách cứng**: 100% dùng **"Xe mua pin"** / **"Xe thuê pin"** (CẤM "Xe sở hữu pin"/"Mua đứt pin"); vay tối đa **70%**; pháp lý ghi **"Hỗ trợ sang tên"**.
4. **Filter Data Parity**: Trước khi test bộ lọc/CTA Hero, kiểm chứng dữ liệu thật trong `cars_data.js` (CẤM lọc số học trên xe có `data-price="0"`).
5. **Neural Expressive 2.0**: Mọi biến thể UI phải giữ nguyên 4 ADN (Light Bento Glass, Super Ellipse Radius, Bold-First Typography, Spring Physics, Vertical Stacked Card mobile `≤ 639px`, uniform `2rem` spacing).

---

## Bước 0 — Cổng Quyết Định Lưu Lượng (Low-Traffic Gate 2027)

> **Quy tắc CXL / Speero**: A/B test thống kê tần suất (frequentist 95% confidence) cần hàng trăm chuyển đổi mỗi nhánh. Chạy test đổi màu nút trên trang đại lý lưu lượng thấp sẽ kéo dài 6–12 tháng vô nghĩa.

| Lưu lượng trang đích | Chế độ CRO bắt buộc | Hành động thực thi |
|---|---|---|
| **Thấp / Trung bình** (`< 50.000 phiên/tháng` hoặc `< 300 chuyển đổi/tháng/trang`) | **Qualitative-First CRO & Magnitude Optimization ("Big Swings")** | 1. Cài **Microsoft Clarity** (nạp non-blocking sau FCP/idle, gắn `data-clarity-mask="true"` trên ô SĐT/Họ tên) để lọc **Rage Clicks**, **Dead Clicks**, Scroll Map & Form Drop-off.<br>2. Khai thác 5 câu hỏi & 5 rào cản lặp lại nhiều nhất từ chat **Zalo / cuộc gọi Sales** → đưa thành **Objection-Snapping Microcopy** ngay sát nút CTA.<br>3. Đóng gói các cải thiện độ tin cậy cao (vá bộ lọc, minh bạch giá/SoH pin từng xe, ảnh bàn giao thực, thông điệp kỳ vọng `< 5 phút`) → **triển khai thẳng (All-in)** và theo dõi xu hướng CVR + Lead-to-Sale trong GA4/CRM qua **30–60 ngày**. |
| **Cao** (`≥ 50.000 phiên/tháng` và `≥ 300–500 chuyển đổi/tháng` trên trang thử nghiệm) | **Flicker-Free A/B/n Testing (Bước 1–4 bên dưới)** | Chạy thử nghiệm phân tách 1 biến số lớn (Value Prop, Progressive Form 2 bước vs 1 bước, Pricing Display, CTA copy) có **CRM Lead Quality Guardrail** (không chọn biến thể tăng lead rác làm giảm tỷ lệ chốt). |

### Khung Ưu Tiên Giả Thuyết (EPIC / Modified PXL)
Chấm điểm trước khi triển khai:
- **E / Evidence**: Có bằng chứng thực từ Clarity Rage Click, log Zalo/Sales, hay báo cáo dữ liệu (như `data-price="0"`)?
- **P / Placement**: Nằm trên Above-the-Fold, Modal chi tiết xe, hay phễu định giá có intent cao (kể cả **AI Traffic** từ ChatGPT/Perplexity/Google AI Mode)?
- **I / Impact**: Giải quyết trực diện nỗi lo lớn nhất (giá lăn bánh, sức khỏe pin SoH, bảo hành, ma sát form)?
- **C / Cost & Risk**: Thời gian triển khai thấp, không ảnh hưởng LCP/INP/CLS và không phá tín hiệu Tracking?

---

## Quy Trình Thực Thi A/B Testing Tĩnh (Khi Đạt Ngưỡng Lưu Lượng)

### Bước 1 — Khai báo thuộc tính Variant trong HTML

Gắn thuộc tính `data-ab-test` và `data-ab-variant` vào phần tử thử nghiệm (ưu tiên biến số giá trị lớn như Value Proposition, Objection Microcopy, hoặc Multi-step Strategic Friction thay vì chỉ màu nút):

```html
<!-- Ví dụ: Thử nghiệm Copy CTA & Microcopy trên Modal chi tiết xe -->
<button
  type="submit"
  class="btn-modal-submit cta-btn"
  data-ab-test="modal_cta_value_prop"
  data-ab-variant-a="NHẬN BÁO GIÁ LĂN BÁNH ➜"
  data-ab-variant-b="KIỂM TRA XE CÒN SẴN & BÁO GIÁ ➜"
>
  NHẬN BÁO GIÁ LĂN BÁNH ➜
</button>
```

### Bước 2 — Tích hợp Script Điều phối Variant (Flicker-Free Engine)

Thực thi script phân nhánh sớm nhất trong `<head>` (nhỏ gọn < 1KB, không chặn tài nguyên ngoài để bảo toàn LCP/INP/CLS):

```javascript
(function () {
  const TEST_ID = 'modal_cta_value_prop';
  const STORAGE_KEY = 'auto28_ab_' + TEST_ID;
  const urlParams = new URLSearchParams(window.location.search);
  let variant = urlParams.get('variant');

  if (variant !== 'a' && variant !== 'b') {
    variant = localStorage.getItem(STORAGE_KEY) || (Math.random() < 0.5 ? 'a' : 'b');
  }
  localStorage.setItem(STORAGE_KEY, variant);
  document.documentElement.classList.add('ab-variant-' + variant);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'ab_test_exposure',
    test_id: TEST_ID,
    variant_id: variant
  });
})();
```

### Bước 3 — Định nghĩa CSS Styling & Copy cho từng Variant

Giữ đúng kích thước khung (`min-height: 48px`, `border-radius: 9999px`) để đảm bảo **CLS = 0**:

```css
/* Variant A (Control) */
html.ab-variant-a .cta-btn {
  background: var(--color-primary, #4F46E5);
}

/* Variant B (Treatment — giữ tương phản WCAG AA >= 4.5:1) */
html.ab-variant-b .cta-btn {
  background: linear-gradient(135deg, #0052cc 0%, #1d4ed8 100%);
}
```

### Bước 4 — Đo lường Đa Tầng & CRM Lead Quality Guardrail (2027)

Không chỉ đếm số lần submit form (`generate_lead`), cần gắn `ab_test_id` + `ab_variant_id` xuyên suốt phễu và đối chiếu với **tỷ lệ Lead đủ chuẩn (Qualified / Đặt cọc / Đã bán)** trong CRM (OCT):

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'generate_lead',
  ab_test_id: 'modal_cta_value_prop',
  ab_variant_id: localStorage.getItem('auto28_ab_modal_cta_value_prop') || 'a',
  lead_quality_tier: 'pending_crm_oct'
});
```

---

## Tiêu Chuẩn Kiểm Thử & Nghiệm Thu (CRO 2027 Gate)

1. **Traffic Gate Pass**: Đã chọn đúng luồng Qualitative Big Swings (lưu lượng thấp) hay Flicker-Free A/B (lưu lượng cao).
2. **Flicker-Free & CWV Pass**: Không nhấp nháy giao diện; giữ `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.02`.
3. **Persistence & Analytics Pass**: Giữ nguyên Variant qua F5/chuyển trang; `ab_test_exposure` phát đúng 1 lần; không rò PII plaintext vào `dataLayer`.
4. **Lead Quality & Policy Guardrail Pass**: Biến thể thắng không làm tụt tỷ lệ nghe máy/chốt cọc ở CRM, không dùng Dark Pattern, tuân thủ 100% `"Xe mua pin"`/`"Xe thuê pin"`, vay 70%, CẤM Mobile Sticky Bar và CẤM ảnh 360°.
