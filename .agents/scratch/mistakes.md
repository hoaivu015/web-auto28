# Mistakes Log — Auto 28 Agent Memory

> File này được agent đọc tự động khi bắt đầu mỗi session (§19 Memory Protocol).
> Ghi lại lỗi đã phạm để tránh tái phạm.

## Format chuẩn:
```
## [DATE] — [Tên lỗi]
- Symptom: user thấy gì
- Root Cause: nguyên nhân gốc
- Wrong fix tried: cái đã làm sai
- Correct fix: cái đúng
- Rule added: rule nào được thêm vào AGENTS.md
```

---

## [2026-08-23] — Bỏ sót lỗi tương phản màu và bất đồng bộ Theme (Dark Box trong Light Mode)
- Symptom: Khối .eeat-authority-box có nền xám đen (#0F172A) giữa trang Light Mode (#F3F6FC), text dùng var(--color-text-secondary) (#1E293B) bị tối mờ, không đọc được (WCAG < 2:1).
- Root Cause:
  1. Static Code Analysis Blindspot: Đọc code thấy có `var(--color-text-secondary)` nhưng không tính toán màu thực tế với nền `background: rgba(15,23,42,0.85)` đè phía sau.
  2. Healthcheck False Sense of Security: `npm run healthcheck` chỉ kiểm tra 10 mục file/MIME/syntax cơ bản, không có bước test WCAG Computed Color Contrast.
  3. Inline Style Override: Dùng `style="..."` trực tiếp trong HTML khiến linter CSS không rà soát được.
- Wrong fix tried: Tin tưởng kết quả healthcheck 10/10 PASS và cho rằng giao diện đã đồng bộ mà không kiểm tra thực tế trên rendered layout.
- Correct fix: Đồng bộ khối về Light Bento Card (`rgba(255,255,255,0.88)`, `backdrop-blur: 24px`, `border: 1px solid #E1E9F6`, `border-radius: 32px`, text `#020B14` và `#1E293B`).
- Rule added: Luôn kiểm tra giao thoa giữa Background inline/class với CSS variable Text color để tránh nghịch đảo tương phản (Inverted Contrast Fail).


## [2026-12-08] — Cắt mất tiền tố `/metrics` khi cấu hình rewrite Google Tag Gateway (`fps.goog`) trên Vercel
- Symptom: Trên `https://www.auto28.com.vn`, `GET /metrics/healthy` trả `"Measurement path is empty."`, GTM tự tải GA4 từ `https://www.auto28.com.vn/?id=G-PM7K9CB73D` (`text/html`), Chrome báo lỗi MIME khiến GA4 (`G-PM7K9CB73D`) không gửi được `g/collect`, và GTM Admin báo `www.auto28.com.vn: Chưa bắt đầu`.
- Root Cause: Dòng rewrite trong `vercel.json` viết `{ "source": "/metrics/:path*", "destination": "https://gtm-ppkrwbpc.fps.goog/:path*" }` đã tước mất tiền tố `/metrics` khi chuyển tiếp sang máy chủ Google `fps.goog`. Google Tag Gateway yêu cầu đích đến phải giữ nguyên measurement path (`/metrics/:path*`).
- Wrong fix tried: Dùng đích `https://gtm-ppkrwbpc.fps.goog/:path*` mà không test trực tiếp `GET /metrics/healthy` và console live sau khi deploy.
- Correct fix: Giữ nguyên tiền tố `/metrics` ở cả 2 rule trong `vercel.json`: `/metrics` → `https://gtm-ppkrwbpc.fps.goog/metrics/` và `/metrics/:path*` → `https://gtm-ppkrwbpc.fps.goog/metrics/:path*`, kiểm chứng trực tiếp `/metrics/healthy` trả `"ok"` và `/metrics/gtm.js` trả `396.9 KB` (`application/javascript`).
- Rule added: Mọi thay đổi Google Tag Gateway PHẢI kiểm chứng live `GET /metrics/healthy === "ok"` và xác nhận không có lỗi MIME `/?id=G-...` trên trình duyệt.