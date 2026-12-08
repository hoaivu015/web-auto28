---
name: geo-personalization
description: >
  Quy trình tự động hóa cá nhân hóa giao diện, Hotline tư vấn và thông tin Showroom
  dựa trên vị trí địa lý (Geo-IP / Region) của khách hàng truy cập Landing Page.
  Kích hoạt khi: bổ sung chi nhánh mới, tối ưu tỷ lệ chuyển đổi vùng miền, 
  hoặc cấu hình dynamic Hotline theo Tỉnh/Thành.
---

# 📍 Geo-Location Personalization Skill

## Khi Nào Kích Hoạt

Bắt buộc chạy skill này khi:
- Cần tự động cập nhật SĐT Hotline và Địa chỉ Showroom/Khu vực giao xe phù hợp với tỉnh/thành của khách hàng (mặc định Showroom chính TP.HCM tại Thủ Đức, mở rộng giao xe tận nhà Bình Dương, Đồng Nai, Long An, Tây Ninh, BR-VT & Toàn Quốc).
- Tăng trải nghiệm địa phương hóa (Local Trust & CRO Boost).
- Tự động điền sẵn Tỉnh/Thành vào Form đăng ký tư vấn.

---

## Kiến Trúc Xử Lý Geo Personalization Tĩnh

### Bước 1 — Module Xác định Vị trí IP (Client-Side Detection)

Sử dụng IP API nhẹ (hoặc Cloudflare Geo Headers) với cơ chế fallback an toàn:

```javascript
// modules/geo-personalization.js
(async function initGeoPersonalization() {
  const DEFAULT_REGION = 'HCM'; // Showroom chính Auto 28 đặt tại TP. Thủ Đức, TP.HCM
  let userRegion = localStorage.getItem('auto28_user_region');

  if (!userRegion) {
    try {
      const res = await fetch('https://ipapi.co/json/');
      if (res.ok) {
        const data = await res.json();
        const city = (data.city || '').toLowerCase();
        if (city.includes('binh duong')) {
          userRegion = 'BD';
        } else if (city.includes('dong nai') || city.includes('bien hoa')) {
          userRegion = 'DN';
        } else {
          userRegion = 'HCM';
        }
      }
    } catch (e) {
      userRegion = DEFAULT_REGION;
    }
    localStorage.setItem('auto28_user_region', userRegion);
  }

  applyGeoStylesAndData(userRegion);
})();
```

### Bước 2 — Áp dụng Thông tin Địa phương lên UI

Cập nhật các phần tử HTML mang thuộc tính `data-geo-phone`, `data-geo-address`:

```javascript
function applyGeoStylesAndData(region) {
  const REGION_CONFIG = {
    HCM: {
      phone: '0888 813 838',
      phoneCall: 'tel:0888813838',
      address: '8F Đường Trịnh Hoài Đức, P. Hiệp Phú, TP. Thủ Đức, TP. Hồ Chí Minh',
      showroomName: 'Auto 28 TP.HCM'
    },
    BD: {
      phone: '0888 813 838',
      phoneCall: 'tel:0888813838',
      address: 'Giao xe & xem xe tận nhà tại Bình Dương (Showroom: 8F Trịnh Hoài Đức, TP. Thủ Đức)',
      showroomName: 'Auto 28 Bình Dương'
    },
    DN: {
      phone: '0888 813 838',
      phoneCall: 'tel:0888813838',
      address: 'Giao xe & xem xe tận nhà tại Đồng Nai (Showroom: 8F Trịnh Hoài Đức, TP. Thủ Đức)',
      showroomName: 'Auto 28 Đồng Nai'
    }
  };

  const config = REGION_CONFIG[region] || REGION_CONFIG['HCM'];

  // 1. Cập nhật các nút gọi điện Hotline
  document.querySelectorAll('[data-geo-phone]').forEach(el => {
    el.innerText = config.phone;
    if (el.tagName === 'A') el.href = config.phoneCall;
  });

  // 2. Cập nhật địa chỉ hiển thị
  document.querySelectorAll('[data-geo-address]').forEach(el => {
    el.innerText = config.address;
  });
}
```

### Bước 3 — Gắn thẻ HTML Ngữ nghĩa

```html
<!-- Nút Hotline trên Header -->
<a href="tel:0888813838" class="btn-hotline" data-geo-phone>0888 813 838</a>

<!-- Chân trang Footer -->
<p class="footer-address">
  Địa chỉ Showroom: <span data-geo-address>8F Đường Trịnh Hoài Đức, P. Hiệp Phú, TP. Thủ Đức, TP. Hồ Chí Minh</span>
</p>
```

---

## Tiêu Chuẩn Nghiệm Thu

1. **Fallback Pass**: Nếu API định vị IP không phản hồi (timeout hoặc bị adblock), trang web tự động dùng thông tin Showroom chính TP. Thủ Đức, TP.HCM (`0888 813 838`) mà KHÔNG bị giật lag hay treo trang.
2. **Form Pre-fill Pass**: Selector Tỉnh/Thành trong Form Đăng Ký tự động chọn đúng khu vực tương ứng của người dùng.
3. **Performance Pass**: Script xử lý Geo IP thi hành dưới **150ms** và không ảnh hưởng đến chỉ số LCP.
