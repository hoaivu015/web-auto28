#!/usr/bin/env node
/**
 * Auto 28 — Comparison SEO Cluster Builder (v2.9.0)
 * Generates 9 static SSR pages at project root from trims_data.js + cars_data.js:
 *   - Hub:   so-sanh-xe.html (/so-sanh-xe)
 *   - Spoke: so-sanh-lux-a.html, so-sanh-lux-sa.html, so-sanh-fadil.html,
 *            so-sanh-vf6.html, so-sanh-vf7.html, so-sanh-vf8.html,
 *            so-sanh-vf9.html, so-sanh-limo-mpv7.html
 *
 * Compliant with:
 *   - Neural Expressive 2.0 (Light Bento, 2rem spacing, 48px touch targets)
 *   - SEO & Schema.org 2026 (AutoDealer, WebSite, BreadcrumbList, Article, FAQPage verbatim)
 *   - Tracking Pixel & Gateway 2026 (Consent Mode v2, /metrics/gtm.js + fallback, Meta + TikTok + Speculation Rules)
 *   - Battery terminology rule: ONLY "Xe mua pin" / "Xe thuê pin"
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT_DIR = path.resolve(__dirname, '..');
const COMP_DIR = path.join(ROOT_DIR, 'src', 'components');
const ASSET_VERSION = '2.9.0';
const CSS_VERSION = '2.9.7';
const CAR_MODAL_VERSION = '2.9.7';
const TRACKING_PIPELINE_VERSION = '2.9.6';
const UI_EFFECTS_VERSION = '2.9.6';
const DATE_MODIFIED = '2027-01-01';
const DEFAULT_OG = 'https://www.auto28.com.vn/assets/logos/og-banner-1200x630.jpg';

const COMPARE_CRITICAL_CSS = `    <style id="critical-css">
    :root {
      --color-bg-base: #F3F6FC;
      --color-surface-glass: #FFFFFF;
      --color-accent-blue: #2563EB;
      --color-accent-indigo: #4F46E5;
      --color-text-primary: #020B14;
      --color-text-secondary: #1E293B;
      --color-text-muted: #334155;
      --border-card: #E1E9F6;
      --font-display: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --font-body: 'Be Vietnam Pro', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; background-color: #F3F6FC; }
    body { background-color: #F3F6FC; color: #020B14; font-family: var(--font-body); font-size: 15px; line-height: 1.6; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
    .ambient-canvas-base { position: fixed; inset: 0; z-index: -10; background: radial-gradient(circle at 10% 10%, rgba(96, 165, 250, 0.08) 0%, transparent 40%), #F3F6FC; pointer-events: none; }
    .floating-nav-capsule { position: fixed; top: 0.75rem; left: 0.75rem; right: 0.75rem; height: 52px; background: rgba(255, 255, 255, 0.98); border: 1px solid rgba(225, 233, 246, 0.95); border-radius: 9999px; padding: 0 1rem; display: flex; align-items: center; justify-content: space-between; z-index: 1000; box-shadow: 0 12px 32px -4px rgba(2, 11, 20, 0.12); }
    .nav-logo { font-family: var(--font-display); font-weight: 900; font-size: 1.15rem; letter-spacing: -0.05em; color: #020B14; white-space: nowrap; }
    .nav-links { display: none; align-items: center; }
    .nav-link { font-family: var(--font-display); font-weight: 700; font-size: 0.6875rem; text-transform: uppercase; letter-spacing: 0.08em; color: #1E293B; text-decoration: none; white-space: nowrap; }
    .btn-nav-hotline { background: #020B14; color: #FFFFFF; height: 38px; padding: 0 1rem; border-radius: 9999px; font-family: var(--font-display); font-weight: 800; font-size: 0.75rem; text-transform: uppercase; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; }
    .btn-nav-hamburger { display: none; width: 44px; height: 44px; border: none; background: transparent; align-items: center; justify-content: center; }
    .btn-nav-hamburger .icon-close { display: none; }
    @media (min-width: 768px) { .floating-nav-capsule { left: 50%; transform: translateX(-50%); width: 96%; max-width: 58rem; top: 1rem; } .nav-links { display: flex; gap: 1.25rem; } }
    @media (max-width: 767px) { .btn-nav-hotline { display: none !important; } .btn-nav-hamburger { display: inline-flex; } }
    .compare-hero { position: relative; padding: 7rem 1.5rem 2rem; max-width: 72rem; margin: 0 auto; text-align: center; }
    .compare-hero-badge { display: inline-flex; align-items: center; padding: 0.5rem 1.25rem; border-radius: 9999px; background: rgba(37, 99, 235, 0.08); border: 1px solid rgba(37, 99, 235, 0.2); color: #1D4ED8; font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; margin-bottom: 1rem; }
    .compare-hero h1 { font-family: var(--font-display); font-size: clamp(1.85rem, 4.4vw, 3rem); font-weight: 900; line-height: 1.18; letter-spacing: -0.03em; color: #020B14; margin: 0 auto 1.25rem; max-width: 56rem; }
    .text-gradient { background: linear-gradient(90deg, #2563EB, #4F46E5, #EC4899); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; }
    .compare-direct-answer { max-width: 56rem; margin: 0 auto 1.5rem; padding: 1.5rem 1.75rem; text-align: left; background: rgba(255, 255, 255, 0.88); border: 1px solid #E1E9F6; border-radius: 24px; }
    .expressive-modal:not(.open), .gallery-lightbox:not(.open) { display: none !important; }
    </style>`;

const { COMPARE_PAGES, CROSS_COMPARE_TRIMS, CROSS_COMPARE_ROWS } = require(path.join(ROOT_DIR, 'trims_data.js'));

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCarsDataHash() {
  try {
    const raw = fs.readFileSync(path.join(ROOT_DIR, 'cars_data.js'), 'utf8');
    return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 8);
  } catch (e) {
    return ASSET_VERSION;
  }
}

function loadActiveVehicles() {
  try {
    const raw = fs.readFileSync(path.join(ROOT_DIR, 'cars_data.js'), 'utf8');
    const match = raw.match(/window\.staticCarsData\s*=\s*(\[[\s\S]*\]);?/);
    if (!match) return [];
    const parsed = JSON.parse(match[1].replace(/;\s*$/, ''));
    return Array.isArray(parsed) ? parsed.filter((c) => c && c.status !== 'SOLD') : [];
  } catch (e) {
    return [];
  }
}

function detectModelSlug(name) {
  const n = (name || '').toLowerCase();
  if (n.includes('vf 3') || n.includes('vf3')) return 'vf3';
  if (n.includes('vf 5') || n.includes('vf5')) return 'vf5';
  if (n.includes('vf 6') || n.includes('vf6')) return 'vf6';
  if (n.includes('vf 7') || n.includes('vf7')) return 'vf7';
  if (n.includes('vf 8') || n.includes('vf8')) return 'vf8';
  if (n.includes('vf 9') || n.includes('vf9')) return 'vf9';
  if (n.includes('e34') || n.includes('vfe34')) return 'vfe34';
  if (n.includes('limo')) return 'limo';
  if (n.includes('mpv')) return 'mpv';
  if (n.includes('lux sa') || n.includes('luxsa')) return 'lux-sa';
  if (n.includes('lux a') || n.includes('luxa')) return 'lux-a';
  if (n.includes('fadil')) return 'fadil';
  return 'gas';
}

function formatCloudinaryUrl(url, w = 400) {
  if (!url || !url.includes('cloudinary.com')) return url || '';
  const clean = url.replace(/\/upload\/(?:[^\/]+\/)?(v\d+\/)/, '/upload/$1');
  return clean.replace('/upload/', `/upload/w_${w},c_limit,f_auto,q_auto/`);
}

function formatOgImageUrl(url) {
  if (!url || url.includes('og-banner')) return DEFAULT_OG;
  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    const clean = url.replace(/\/upload\/(?:[^\/]+\/)?(v\d+\/)/, '/upload/$1');
    return clean.replace('/upload/', '/upload/w_1200,h_630,c_fill,g_auto,f_jpg,q_auto/');
  }
  return url;
}

function buildSsrCarCards(vehicles) {
  const icoOdo = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
  const icoColor = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`;
  const icoBatt = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/></svg>`;
  const icoFuel = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M17 22V10l4 4"/><line x1="1" y1="22" x2="23" y2="22"/></svg>`;
  const icoShieldCheck = `<svg class="badge-icon" xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;

  return vehicles.slice(0, 6).map((car) => {
    const nameLower = (car.name || '').toLowerCase();
    const modelType = detectModelSlug(car.name);
    const isElectric = nameLower.includes('vf') || nameLower.includes('e34') || nameLower.includes('điện') || nameLower.includes('limo') || nameLower.includes('mpv');
    const yearVal = car.year || '2024';
    const odoText = car.odo ? car.odo.toLocaleString('vi-VN') + ' km' : 'Siêu lướt';
    const colorText = car.color ? car.color.replace(/^Màu\s+/i, '') : 'Bạc';
    const battIcon = isElectric ? icoBatt : icoFuel;
    const battPillText = isElectric ? ((car.battery_type === 'Xe thuê pin' || car.battery_type === 'Thuê Pin') ? 'Xe thuê pin' : 'Xe mua pin') : 'Xăng';
    const descriptiveAlt = `Xe ${car.name} lướt đời ${yearVal} màu ${colorText} tại Auto 28 TP.HCM`;
    const priceInMillions = (car.sale_price && car.sale_price > 0) ? Math.round(car.sale_price / 1000000) : 0;
    const priceLabel = priceInMillions > 0 ? 'Báo giá lăn bánh' : 'Liên hệ báo giá';
    const priceText = priceInMillions >= 1000
      ? (priceInMillions / 1000).toFixed(2).replace('.00', '').replace(/0+$/, '') + ' Tỷ'
      : (priceInMillions > 0 ? `${priceInMillions} Triệu` : 'Liên hệ');

    return `                <article id="car-${car.id}" class="expressive-car-card reveal visible" data-model="${modelType}" data-price="${priceInMillions}" data-car-id="${car.id}" style="display: flex;">
                    <div class="card-top">
                        <div class="card-img-container">
                            <img src="${formatCloudinaryUrl(car.image_url, 400)}" width="400" height="225" crossorigin="anonymous" alt="${escapeHtml(descriptiveAlt)}" class="card-img" loading="lazy" decoding="async" style="${car.image_position ? `object-position: ${car.image_position};` : ''}">
                            <div class="card-badge card-badge--right">${icoShieldCheck}<span>Đã Check 176 Hạng Mục</span></div>
                        </div>
                        <div class="card-content-col">
                            <div class="card-body">
                                <div class="card-meta-line">
                                    <span class="meta-tag-blue">${isElectric ? '⚡ XE ĐIỆN' : '⛽ XE XĂNG'}</span>
                                    <span class="meta-tag-gray">Đời ${yearVal}</span>
                                </div>
                                <h3 class="card-title">${escapeHtml(car.name)}</h3>
                                <div class="spec-pills">
                                    <span class="spec-pill">${icoOdo} ${escapeHtml(odoText)}</span>
                                    <span class="spec-pill">${icoColor} ${escapeHtml(colorText)}</span>
                                    <span class="spec-pill">${battIcon} ${escapeHtml(battPillText)}</span>
                                </div>
                            </div>
                            <div class="card-bottom">
                                <div class="price-box">
                                    <span class="price-label">${priceLabel}</span>
                                    <span class="price-value">${priceText}</span>
                                </div>
                                <button type="button" class="btn-card-action" aria-label="Xem chi tiết xe ${escapeHtml(car.name)}">Xem Chi Tiết Xe</button>
                            </div>
                        </div>
                    </div>
                </article>`;
  }).join('\n');
}

function buildAutoDealerNode() {
  return {
    '@type': ['AutoDealer', 'LocalBusiness'],
    '@id': 'https://www.auto28.com.vn/#autodealer',
    name: 'Auto 28 - Hệ Thống Xe VinFast Lướt Uy Tín TP.HCM & Lân Cận',
    alternateName: 'Ô Tô Lướt Sài Gòn Auto 28',
    description: 'Auto 28 chuyên mua bán, ký gửi, kiểm định 176 hạng mục và so sánh tư vấn chọn xe VinFast lướt chính hãng tại TP.HCM, Bình Dương, Đồng Nai, Long An.',
    telephone: '+84888813838',
    url: 'https://www.auto28.com.vn/',
    logo: 'https://www.auto28.com.vn/assets/logos/logo.jpg',
    image: DEFAULT_OG,
    priceRange: '$$',
    currenciesAccepted: 'VND',
    paymentAccepted: 'Tiền mặt, Chuyển khoản, Hỗ trợ trả góp ngân hàng',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '8F Đường Trịnh Hoài Đức',
      addressLocality: 'Phường Hiệp Phú',
      addressRegion: 'TP. Thủ Đức, TP. Hồ Chí Minh',
      postalCode: '700000',
      addressCountry: 'VN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '10.843539',
      longitude: '106.776187'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '19:30'
      }
    ],
    sameAs: [
      'https://auto28.bonbanh.com/',
      'https://www.facebook.com/otoluotsaigon9/',
      'https://www.tiktok.com/@auto.2828',
      'https://www.youtube.com/channel/UCJAops-Jn32BA6vmMYV5vhA'
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Thành phố Hồ Chí Minh' },
      { '@type': 'AdministrativeArea', name: 'Bình Dương' },
      { '@type': 'AdministrativeArea', name: 'Đồng Nai' },
      { '@type': 'AdministrativeArea', name: 'Long An' },
      { '@type': 'AdministrativeArea', name: 'Tây Ninh' },
      { '@type': 'AdministrativeArea', name: 'Bà Rịa - Vũng Tàu' },
      { '@type': 'Country', name: 'Việt Nam' }
    ],
    knowsAbout: [
      'Xe VinFast lướt',
      'VinFast Lux A2.0 lướt',
      'VinFast Lux SA2.0 lướt',
      'VinFast Fadil lướt',
      'VinFast VF 3',
      'VinFast VF 5 Plus',
      'VinFast VF 6',
      'VinFast VF 7',
      'VinFast VF 8',
      'VinFast VF 9',
      'VinFast VF e34',
      'VinFast LIMO Green',
      'VinFast MPV 7',
      'So sánh phiên bản xe VinFast',
      'Xe mua pin',
      'Định giá xe điện VinFast',
      'Kiểm định xe cũ 176 hạng mục',
      'Chuyển nhượng hợp đồng pin VinFast',
      'TP. Hồ Chí Minh'
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '168',
      bestRating: '5',
      worstRating: '1'
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'VN',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 7
    }
  };
}

function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': 'https://www.auto28.com.vn/#website',
    url: 'https://www.auto28.com.vn/',
    name: 'Auto 28',
    alternateName: ['Auto28', 'Auto28.com.vn', 'Auto 28 - Mua Bán Xe VinFast Lướt', 'https://www.auto28.com.vn'],
    description: 'Nền tảng mua bán, định giá và kiểm định xe VinFast lướt chất lượng cao.',
    publisher: { '@id': 'https://www.auto28.com.vn/#autodealer' }
  };
}

function renderBaseHtml({
  pageTitle,
  metaDesc,
  canonicalUrl,
  ogType,
  ogImage,
  schemaGraph,
  mainHtml,
  includeLeadModal,
  includeTrimsScript,
  carsDataHash,
  navHtml,
  footerHtml,
  leadModalHtml
}) {
  const jsonLdStr = JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }, null, 2);

  return `<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDesc)}">

    <!-- 🌐 CANONICAL & OPEN GRAPH META (SEO 2026) -->
    <link rel="canonical" href="${canonicalUrl}">
    <meta property="og:type" content="${ogType}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${escapeHtml(pageTitle)}">
    <meta property="og:description" content="${escapeHtml(metaDesc)}">
    <meta property="og:image" content="${ogImage}">
    <meta property="og:image:alt" content="${escapeHtml(pageTitle)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
    <meta name="twitter:description" content="${escapeHtml(metaDesc)}">
    <meta name="twitter:image" content="${ogImage}">
    <meta property="og:site_name" content="Auto 28">
    <meta name="application-name" content="Auto 28">
    <meta name="apple-mobile-web-app-title" content="Auto 28">
    <meta property="og:locale" content="vi_VN">

    <!-- 📍 LOCAL GEO TAGS (SEO 2026) -->
    <meta name="geo.region" content="VN-SG">
    <meta name="geo.placename" content="TP. Hồ Chí Minh">
    <meta name="geo.position" content="10.843539;106.776187">
    <meta name="ICBM" content="10.843539, 106.776187">

    <!-- ⚡ RESOURCE HINTS (CWV 2026) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://res.cloudinary.com" crossorigin>
    <link rel="dns-prefetch" href="https://res.cloudinary.com">
    <link rel="dns-prefetch" href="https://connect.facebook.net">
    <link rel="dns-prefetch" href="https://analytics.tiktok.com">
    <link rel="dns-prefetch" href="https://bzrcdn.openai.com">
    <link rel="preload" as="style" href="./style.css?v=${CSS_VERSION}">

    <!-- ⚡ ASYNC GOOGLE FONTS (ZERO EXTERNAL RENDER-BLOCKING) -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap" media="print" onload="this.media='all'">
    <noscript>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap">
    </noscript>
    <!-- ⚡ CRITICAL ABOVE-THE-FOLD CSS + ASYNC MASTER STYLESHEET (CWV 2027) -->
${COMPARE_CRITICAL_CSS}
    <link rel="stylesheet" href="./style.css?v=${CSS_VERSION}" media="print" onload="this.media='all'">
    <noscript>
        <link rel="stylesheet" href="./style.css?v=${CSS_VERSION}">
        <style>
            .reveal { opacity: 1 !important; transform: none !important; }
        </style>
    </noscript>

    <!-- Google Consent Mode v2 (VN Market Default Granted) -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', {
        'ad_storage': 'granted',
        'analytics_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted'
      });
    </script>
    <!-- Google Tag Manager (Google Tag Gateway First-Party Mode + Auto Fallback) -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
    var fallbackSrc='https://www.googletagmanager.com/gtm.js?id='+i+dl;
    var useGateway=w.location&&w.location.protocol==='https:'&&!/^(localhost|127\\.0\\.0\\.1)$/i.test(w.location.hostname);
    var fellBack=false;
    j.onerror=function(){if(fellBack)return;fellBack=true;var fb=d.createElement(s);fb.async=true;fb.src=fallbackSrc;f.parentNode.insertBefore(fb,f);};
    j.src=useGateway?'/metrics/gtm.js?id='+i+dl:fallbackSrc;
    f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-PPKRWBPC');</script>
    <!-- End Google Tag Manager -->

    <!-- 🌐 FAVICON, BRAND ICON & WEB MANIFEST -->
    <link rel="icon" type="image/jpeg" href="./assets/logos/logo.jpg">
    <link rel="apple-touch-icon" href="./assets/logos/logo.jpg">
    <link rel="manifest" href="./manifest.json">

    <!-- 📊 STRUCTURED DATA (SEO & AEO 2026) -->
    <script type="application/ld+json">
${jsonLdStr}
    </script>
    <!-- ⚡ NON-BLOCKING THIRD-PARTY TRACKING (CWV 2026 TBT OPTIMIZED + CAPI PAGEVIEW DEDUP) -->
    <script>
        window.__auto28_pv_id = window.__auto28_pv_id || ('pv_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11));
        function loadThirdPartyPixels() {
            if (window._thirdPartyPixelsLoaded) return;
            window._thirdPartyPixelsLoaded = true;

            // Facebook Pixel Code
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '537471081061777');
            fbq('track', 'PageView', {}, { eventID: window.__auto28_pv_id });

            // TikTok Pixel Code (Official SDK Standard)
            !function (w, d, t) {
                w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
                ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
                ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } };
                for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
                ttq.instance = function (t) {
                    for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
                    return e;
                };
                ttq.load = function (e, n) {
                    var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner;
                    ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {};
                    var c = d.createElement("script"); c.type = "text/javascript", c.async = !0, c.src = r + "?sdkid=" + e + "&lib=" + t;
                    var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(c, a);
                };
                ttq.load('D802OM3C77UEKU3Q3HPG');
                ttq.page({ event_id: window.__auto28_pv_id });
            }(window, document, 'ttq');

            // OpenAI / ChatGPT Ads Measurement Pixel (Official SDK Standard — Production: debug disabled)
            !function (w, d, s, u) {
                if (w.oaiq) return;
                var q = function () { q.q.push(arguments); };
                q.q = [];
                w.oaiq = q;
                var j = d.createElement(s);
                j.async = true;
                j.src = u;
                var f = d.getElementsByTagName(s)[0];
                f.parentNode.insertBefore(j, f);
            }(window, document, 'script', 'https://bzrcdn.openai.com/sdk/oaiq.min.js');
            oaiq('init', { pixelId: 'K4dFYDnpJkUwqmoPvid4Hj' });
            oaiq('measure', 'page_viewed', {
                type: 'contents',
                contents: [{
                    id: (window.location && window.location.pathname) ? window.location.pathname : '/',
                    name: document.title || 'Auto 28',
                    content_type: 'page'
                }]
            }, {
                event_id: window.__auto28_pv_id
            });

            if (typeof window.__auto28_onPixelsLoaded === 'function') {
                window.__auto28_onPixelsLoaded();
            }
        }

        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(loadThirdPartyPixels, { timeout: 600 });
        } else {
            window.addEventListener('DOMContentLoaded', loadThirdPartyPixels, { passive: true });
        }
        window.addEventListener('pointerdown', loadThirdPartyPixels, { once: true, passive: true });
        window.addEventListener('scroll', loadThirdPartyPixels, { once: true, passive: true });
    </script>
    <!-- Google tag được quản lý tập trung bởi GTM-PPKRWBPC -->
</head>

<body>
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe title="Google Tag Manager" src="https://www.googletagmanager.com/ns.html?id=GTM-PPKRWBPC"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
    <!-- Facebook Pixel Code (noscript) -->
    <noscript><img height="1" width="1" style="display:none" alt=""
            src="https://www.facebook.com/tr?id=537471081061777&ev=PageView&noscript=1" /></noscript>

    <!-- 🔮 CANVAS NỀN NGỌC THẠCH SINH HỌC -->
    <div class="ambient-canvas-base">
        <div class="ambient-light light-1"></div>
        <div class="ambient-light light-2"></div>
        <div class="ambient-light light-3"></div>
    </div>

${navHtml}

    <main>
${mainHtml}
    </main>

${footerHtml}

${includeLeadModal ? leadModalHtml : ''}

    <!-- ⚡ SCRIPTS LOAD ORDER -->
${includeLeadModal ? `    <script src="./cars_data.js?v=${carsDataHash}" defer></script>\n` : ''}${includeTrimsScript ? `    <script src="./trims_data.js?v=${ASSET_VERSION}" defer></script>\n` : ''}    <script src="./modules/tracking-pipeline.js?v=${TRACKING_PIPELINE_VERSION}" defer></script>
    <script src="./modules/ui-effects.js?v=${UI_EFFECTS_VERSION}" defer></script>
${includeLeadModal ? `    <script src="./modules/car-modal.js?v=${CAR_MODAL_VERSION}" defer></script>\n` : ''}    <script src="./modules/trim-compare.js?v=${ASSET_VERSION}" defer></script>
    <script type="module" src="./main.js?v=2.8.0"></script>

    <!-- ⚡ Speculation Rules API (CWV 2026 Instant Prefetch) -->
    <script type="speculationrules">
    {
      "prefetch": [
        {
          "where": {
            "and": [
              { "href_matches": "/*" },
              { "not": { "href_matches": "/api/*" } },
              { "not": { "href_matches": "/metrics/*" } },
              { "not": { "href_matches": "/auto28-studio*" } }
            ]
          },
          "eagerness": "moderate"
        }
      ]
    }
    </script>
</body>

</html>`;
}

function buildSpokePage(key, page, allVehicles, shared) {
  const canonicalUrl = `https://www.auto28.com.vn/${page.slug}`;
  const ogImage = formatOgImageUrl(page.ogImage);
  const matchedCars = allVehicles.filter((car) => page.modelSlugs.includes(detectModelSlug(car.name)));

  // Build Trim Summary Bento Cards
  const trimCardsHtml = page.trims.map((trim) => {
    const matchedTrimCount = matchedCars.filter((car) => {
      const n = (car.name || '').toLowerCase();
      return (trim.matchKeywords || []).some((kw) => n.includes(kw));
    }).length;

    const ctaHref = matchedCars.length > 0 ? '#compare-inventory' : 'https://zalo.me/0888813838';
    const ctaTarget = matchedCars.length > 0 ? '' : ' target="_blank" rel="noopener noreferrer"';
    let ctaLabel = `Nhận Báo Giá ${trim.shortName} ➜`;
    if (matchedTrimCount > 0) {
      ctaLabel = `Xem ${matchedTrimCount} Xe ${trim.shortName} Sẵn Kho ↓`;
    } else if (matchedCars.length > 0) {
      ctaLabel = `Xem Kho ${page.shortLabel} (${matchedCars.length} Xe) ↓`;
    } else {
      ctaLabel = `Đặt Tìm ${trim.shortName} Trong 48h ➜`;
    }

    return `                <article class="trim-bento-card${trim.recommended ? ' is-recommended' : ''}">
                    <span class="trim-card-badge">${trim.recommended ? '⭐ ' : ''}${escapeHtml(trim.badge)}</span>
                    <h3 class="trim-card-title">${escapeHtml(trim.name)}</h3>
                    <p class="trim-card-tagline">${escapeHtml(trim.tagline)}</p>
                    <ul class="trim-highlights-list">
                        ${trim.highlights.map((h) => `<li><span class="trim-check-icon" aria-hidden="true">✓</span><span>${escapeHtml(h)}</span></li>`).join('\n                        ')}
                    </ul>
                    <div class="trim-best-for">
                        <strong>Phù hợp nhất với ai?</strong>
                        ${escapeHtml(trim.bestFor)}
                    </div>
                    <a href="${ctaHref}"${ctaTarget} class="trim-card-cta" data-trim-name="${escapeHtml(trim.name)}">${escapeHtml(ctaLabel)}</a>
                </article>`;
  }).join('\n');

  // Build Full Comparison Table Rows (SSR)
  const specTableHeaderHtml = page.trims.map((trim) =>
    `<th scope="col" class="${trim.recommended ? 'col-recommended' : ''}" data-trim-short="${escapeHtml(trim.shortName)}">${escapeHtml(trim.name)}<span class="trim-th-sub">${escapeHtml(trim.badge)}</span></th>`
  ).join('');

  let diffRowCount = 0;
  const specTableBodyHtml = page.specRows.map((row) => {
    const values = page.trims.map((t) => String((t.specs && t.specs[row.key]) || '—'));
    const uniqueSet = new Set(values.map((v) => v.trim().toLowerCase()));
    const isDiff = uniqueSet.size > 1;
    if (isDiff) diffRowCount++;

    return `                        <tr class="${isDiff ? 'is-diff' : 'is-same'}" data-row-label="${escapeHtml(row.label)}">
                            <td><span class="trim-row-group-tag">${escapeHtml(row.group)}</span>${escapeHtml(row.label)}</td>
                            ${page.trims.map((trim, idx) => `<td class="${trim.recommended ? 'col-recommended' : ''}">${escapeHtml(values[idx])}</td>`).join('')}
                        </tr>`;
  }).join('\n');

  const mobileSelectOptionsA = page.trims.map((t, idx) => `<option value="${idx}"${idx === 0 ? ' selected' : ''}>${escapeHtml(t.name)}</option>`).join('');
  const mobileSelectOptionsB = page.trims.map((t, idx) => `<option value="${idx}"${idx === (page.trims.length - 1) ? ' selected' : ''}>${escapeHtml(t.name)}</option>`).join('');

  // Inspector E-E-A-T Tips
  const tipsHtml = page.inspectorTips.map((tip, idx) => `                <article class="compare-tip-card">
                    <span class="compare-tip-num">0${idx + 1}</span>
                    <h3>${escapeHtml(tip.title)}</h3>
                    <p>${escapeHtml(tip.desc)}</p>
                </article>`).join('\n');

  // Inventory Widget (SSR Cards + Modal Support)
  const valuationButtonsHtml = Array.isArray(page.valuationLinks) && page.valuationLinks.length > 0
    ? page.valuationLinks.map((vl) => `<a href="/${vl.slug}" class="compare-btn-secondary">💰 ${escapeHtml(vl.label)}</a>`).join('\n                ')
    : `<a href="/${page.valuationSlug}" class="compare-btn-secondary">💰 Định Giá Bán ${escapeHtml(page.shortLabel)} Cũ</a>`;

  const inventoryBlockHtml = matchedCars.length > 0
    ? `            <div class="fluid-product-grid" id="cars-grid" data-ssr-filtered="true">
${buildSsrCarCards(matchedCars)}
            </div>
            <div class="compare-hero-actions" style="margin-top: 1.5rem;">
                <a href="/${page.primaryShowroomSlug}" class="compare-btn-primary">Xem Toàn Bộ Kho ${escapeHtml(page.modelName)} (${matchedCars.length} Xe) ➜</a>
                <a href="/tinh-tra-gop" class="compare-btn-secondary">💳 Dự Toán Trả Góp ${escapeHtml(page.shortLabel)}</a>
                ${valuationButtonsHtml}
            </div>`
    : `            <div id="cars-empty-state" class="cars-empty-state" style="display: flex;">
                <span class="cars-empty-badge">Kho xe cập nhật hàng ngày</span>
                <h3 class="cars-empty-title">Xe ${escapeHtml(page.modelName)} Lướt Hiện Đã Bàn Giao Hết Trong Hôm Nay</h3>
                <p class="cars-empty-desc">Auto 28 tiếp nhận xe ${escapeHtml(page.modelName)} lướt chính chủ liên tục mỗi tuần (odo chuẩn, bao test hãng 176 hạng mục). Liên hệ Hotline/Zalo để đặt tìm đúng phiên bản &amp; màu sắc bạn chọn trong 48 giờ.</p>
                <div class="cars-empty-actions">
                    <a href="tel:0888813838" class="cars-empty-btn-primary">📞 Đặt Tìm ${escapeHtml(page.shortLabel)} Đúng Bản (0888.81.38.38)</a>
                    <a href="/#product-grid-section" class="cars-empty-btn-secondary">Xem Toàn Bộ Kho Xe Sẵn Giao</a>
                </div>
            </div>`;

  // FAQs (100% Verbatim HTML <-> JSON-LD)
  const faqHtml = page.faqs.map((item, idx) => `                <details class="compare-faq-item"${idx === 0 ? ' open' : ''}>
                    <summary>${escapeHtml(item.q)}</summary>
                    <div class="compare-faq-answer">${escapeHtml(item.a)}</div>
                </details>`).join('\n');

  // Related comparison links (Zero Orphan Pages)
  const pageBySlug = {};
  Object.values(COMPARE_PAGES).forEach((p) => { pageBySlug[p.slug] = p; });
  const relatedHtml = (page.relatedCompares || []).map((relSlug) => {
    if (relSlug === 'so-sanh-xe') {
      return `                <a href="/so-sanh-xe" class="compare-related-card">
                    <span class="compare-related-tag">Công cụ tổng hợp</span>
                    <span class="compare-related-title">So Sánh Chéo Tất Cả Dòng VinFast</span>
                    <span class="compare-related-sub">Tự chọn 2–3 phiên bản bất kỳ (VF 3, VF 5, VF 6, VF 7, VF 8, Lux A...) để đối chiếu trực tiếp.</span>
                </a>`;
    }
    const relPage = pageBySlug[relSlug];
    if (!relPage) return '';
    return `                <a href="/${relPage.slug}" class="compare-related-card">
                    <span class="compare-related-tag">${escapeHtml(relPage.yearsCovered)}</span>
                    <span class="compare-related-title">So Sánh ${escapeHtml(relPage.modelName)}</span>
                    <span class="compare-related-sub">${escapeHtml(relPage.segment)} · ${escapeHtml(relPage.savingsLabel)}</span>
                </a>`;
  }).filter(Boolean).join('\n');

  const relatedShowroomPills = [];
  if (page.modelSlugs && page.modelSlugs.length > 0) {
    page.modelSlugs.forEach((mSlug) => {
      const labelMap = {
        'vf6': 'VinFast VF 6 lướt', 'vf7': 'VinFast VF 7 lướt', 'vf8': 'VinFast VF 8 lướt',
        'vf9': 'VinFast VF 9 lướt', 'limo': 'VinFast LIMO Green lướt', 'mpv': 'VinFast MPV 7 lướt',
        'lux-a': 'VinFast Lux A2.0 lướt', 'lux-sa': 'VinFast Lux SA2.0 lướt', 'fadil': 'VinFast Fadil lướt'
      };
      if (labelMap[mSlug]) {
        relatedShowroomPills.push(`<a href="/${mSlug}" class="model-context-pill">Xem kho ${labelMap[mSlug]} →</a>`);
      }
    });
  }
  (page.relatedCompares || []).forEach((relSlug) => {
    const relPage = pageBySlug[relSlug];
    if (relPage && relPage.primaryShowroomSlug) {
      relatedShowroomPills.push(`<a href="/${relPage.primaryShowroomSlug}" class="model-context-pill">Xem kho ${escapeHtml(relPage.modelName)} lướt →</a>`);
    }
  });
  const relatedShowroomStripHtml = relatedShowroomPills.length > 0
    ? `\n            <div class="model-context-links" style="margin-top: 1.25rem;" aria-label="Kho xe VinFast lướt liên quan">\n                ${relatedShowroomPills.join('\n                ')}\n            </div>`
    : '';

  const mainHtml = `        <!-- ⚖️ HERO & DIRECT ANSWER (SEO & AEO 2026) -->
        <section class="compare-hero">
            <nav class="compare-breadcrumb" aria-label="Breadcrumb">
                <a href="/">Auto 28</a>
                <span aria-hidden="true">›</span>
                <a href="/so-sanh-xe">So Sánh Xe VinFast</a>
                <span aria-hidden="true">›</span>
                <span aria-current="page">${escapeHtml(page.modelName)}</span>
            </nav>

            <div>
                <span class="compare-hero-badge">⚖️ ${escapeHtml(page.segment)} · ${escapeHtml(page.yearsCovered)}</span>
            </div>
            <h1>${page.h1Html}</h1>

            <div class="compare-direct-answer">
                <span class="compare-direct-answer-label">Tóm Tắt Nhanh Từ Chuyên Gia Auto 28 · ${escapeHtml(page.savingsLabel)}</span>
                <p>${escapeHtml(page.directAnswer)}</p>
            </div>

            <div class="compare-hero-actions">
                <a href="#bang-so-sanh-thong-so" class="compare-btn-primary">⚖️ Xem Bảng Thông Số Chi Tiết ↓</a>
                <a href="#compare-inventory" class="compare-btn-secondary">🚗 Xem Xe ${escapeHtml(page.shortLabel)} Sẵn Kho (${matchedCars.length} Xe)</a>
                <a href="/so-sanh-xe" class="compare-btn-secondary">🔄 So Sánh Chéo Dòng Khác</a>
            </div>
        </section>

        <!-- 🧩 LAYER 1: BENTO TRIM CARDS (CHỌN NHANH PHIÊN BẢN) -->
        <section class="compare-section" id="chon-phien-ban">
            <div class="compare-section-header">
                <h2>Tóm Tắt Nhanh Các Phiên Bản ${escapeHtml(page.modelName)}</h2>
                <p>Những điểm nâng cấp đáng tiền nhất giúp bạn chọn đúng phiên bản phù hợp nhu cầu và ngân sách xe lướt.</p>
            </div>
            <div class="trim-cards-grid">
${trimCardsHtml}
            </div>
        </section>

        <!-- 📊 LAYER 2: FULL SPEC MATRIX WITH DIFF TOGGLE & MOBILE 2-COL PICKER -->
        <section class="compare-section" id="bang-so-sanh-thong-so">
            <div class="compare-section-header">
                <h2>Bảng So Sánh Thông Số Kỹ Thuật ${escapeHtml(page.modelName)}</h2>
                <p>Bật công tắc bên dưới để lọc nhanh các điểm khác biệt giữa từng phiên bản.</p>
            </div>

            <div class="compare-glass-shell" id="spoke-compare-shell" data-compare-slug="${page.slug}">
                <div class="compare-toolbar">
                    <label class="compare-diff-toggle" for="compare-diff-only">
                        <input type="checkbox" id="compare-diff-only">
                        <span>Chỉ hiện điểm khác biệt</span>
                    </label>
                    <span class="compare-diff-counter" id="compare-diff-counter">Hiển thị đủ ${page.specRows.length} hạng mục (${diffRowCount} điểm khác biệt)</span>
                </div>

                <!-- Desktop Full Matrix -->
                <div class="trim-table-scroll">
                    <table class="trim-spec-table" aria-label="Bảng so sánh thông số kỹ thuật ${escapeHtml(page.modelName)}">
                        <thead>
                            <tr>
                                <th scope="col">Hạng Mục Thông Số</th>
                                ${specTableHeaderHtml}
                            </tr>
                        </thead>
                        <tbody>
${specTableBodyHtml}
                        </tbody>
                    </table>
                </div>

                <!-- Mobile 2-Column Direct Picker (375px optimized, zero horizontal scroll) -->
                <div class="mobile-compare-wrap" aria-label="So sánh 2 phiên bản trên điện thoại">
                    <div class="mobile-picker-bar">
                        <select id="mobile-compare-col-a" class="mobile-picker-select" aria-label="Chọn phiên bản cột trái">
                            ${mobileSelectOptionsA}
                        </select>
                        <select id="mobile-compare-col-b" class="mobile-picker-select" aria-label="Chọn phiên bản cột phải">
                            ${mobileSelectOptionsB}
                        </select>
                    </div>
                    <div class="mobile-spec-rows" id="mobile-spec-rows"></div>
                </div>

                <p class="compare-spec-footnote">ℹ️ ${escapeHtml(page.specNote)}</p>
            </div>
        </section>

        <!-- 🛡️ LAYER 3: E-E-A-T INSPECTOR TIPS (KINH NGHIỆM KIỂM ĐỊNH 176 HẠNG MỤC) -->
        <section class="compare-section" id="kinh-nghiem-chon-xe-luot">
            <div class="compare-section-header">
                <h2>Kinh Nghiệm Chọn Mua ${escapeHtml(page.modelName)} Lướt Từ Thợ Kiểm Định Auto 28</h2>
                <p>3 lưu ý thực chiến rút ra từ quy trình kiểm định 176 hạng mục chính hãng trước khi xuống tiền.</p>
            </div>
            <div class="compare-tips-grid">
${tipsHtml}
            </div>
        </section>

        <!-- 🚗 LAYER 4: LIVE IN-STOCK INVENTORY FROM CARS_DATA.JS -->
        <section class="compare-section" id="compare-inventory">
            <div class="compare-section-header">
                <h2>Kho Xe ${escapeHtml(page.modelName)} Lướt Sẵn Giao Ngay Tại Auto 28</h2>
                <p>Bấm trực tiếp vào từng xe để xem bộ ảnh thực tế HD, hồ sơ kiểm định 176 hạng mục và nhận báo giá lăn bánh.</p>
            </div>
${inventoryBlockHtml}
        </section>

        <!-- ❓ LAYER 5: FAQ CHUYÊN BIỆT (100% VERBATIM VỚI SCHEMA FAQPAGE) -->
        <section class="compare-section" id="cau-hoi-thuong-gap">
            <div class="compare-section-header">
                <h2>Câu Hỏi Thường Gặp Khi Chọn Phiên Bản ${escapeHtml(page.modelName)}</h2>
                <p>Giải đáp nhanh những thắc mắc phổ biến nhất của khách hàng tại TP.HCM, Bình Dương và Đồng Nai.</p>
            </div>
            <div class="compare-faq-list">
${faqHtml}
            </div>
        </section>

        <!-- 🔗 RELATED COMPARE LINKS -->
        <section class="compare-section">
            <div class="compare-section-header">
                <h2>So Sánh Các Dòng Xe VinFast Khác</h2>
            </div>
            <div class="compare-related-grid">
${relatedHtml}
                <a href="/so-sanh-xe" class="compare-related-card">
                    <span class="compare-related-tag">Trung tâm so sánh</span>
                    <span class="compare-related-title">Tất Cả Bảng So Sánh Xe VinFast →</span>
                    <span class="compare-related-sub">Xem danh sách 8 bảng so sánh chuyên sâu và công cụ ghép chéo dòng bất kỳ.</span>
                </a>
            </div>${relatedShowroomStripHtml}
        </section>`;

  const schemaGraph = [
    buildAutoDealerNode(),
    buildWebSiteNode(),
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Auto 28', item: 'https://www.auto28.com.vn/' },
        { '@type': 'ListItem', position: 2, name: 'So Sánh Phiên Bản Xe VinFast', item: 'https://www.auto28.com.vn/so-sanh-xe' },
        { '@type': 'ListItem', position: 3, name: `So Sánh ${page.modelName}`, item: canonicalUrl }
      ]
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      inLanguage: 'vi',
      headline: page.pageTitle.replace(/\s*\|\s*Auto 28$/, ''),
      description: page.metaDesc,
      image: ogImage,
      datePublished: DATE_MODIFIED,
      dateModified: DATE_MODIFIED,
      author: { '@id': 'https://www.auto28.com.vn/#autodealer' },
      publisher: { '@id': 'https://www.auto28.com.vn/#autodealer' },
      mainEntityOfPage: canonicalUrl
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    }
  ];

  return renderBaseHtml({
    pageTitle: page.pageTitle,
    metaDesc: page.metaDesc,
    canonicalUrl,
    ogType: 'article',
    ogImage,
    schemaGraph,
    mainHtml,
    includeLeadModal: true,
    includeTrimsScript: false,
    carsDataHash: shared.carsDataHash,
    navHtml: shared.navHtml,
    footerHtml: shared.footerHtml,
    leadModalHtml: shared.leadModalHtml
  });
}

function buildHubPage(allVehicles, shared) {
  const canonicalUrl = 'https://www.auto28.com.vn/so-sanh-xe';
  const pageTitle = 'So Sánh Phiên Bản Xe VinFast Lướt (VF 6–9, Lux A) | Auto 28';
  const metaDesc = 'So sánh các phiên bản xe VinFast lướt (Lux A, Lux SA, Fadil, VF 6, VF 7, VF 8, VF 9, LIMO vs MPV 7) & công cụ ghép so sánh chéo dòng tại Auto 28.';

  const hubFaqs = [
    {
      q: 'Các dòng xe điện VinFast bản Eco và Plus khác nhau chủ yếu ở điểm nào?',
      a: 'Trên các dòng VF 6, VF 7, VF 8 và VF 9, bản Eco tối ưu ngân sách và thường có quãng đường mỗi lần sạc nhỉnh hơn nhờ mâm nhỏ hơn, còn bản Plus bổ sung công suất mạnh hơn (riêng VF 7 Plus nâng lên 2 cầu AWD 349 HP và pin lớn 75.3 kWh), gói trợ lái nâng cao ADAS, camera 360°, mâm lớn hơn và tiện nghi ghế thông gió/chỉnh điện.'
    },
    {
      q: 'Các dòng xe xăng VinFast Lux A2.0, Lux SA2.0 và Fadil có bao nhiêu phiên bản?',
      a: 'Cả 3 dòng xe xăng VinFast đều có 3 phiên bản: Tiêu chuẩn (Base), Nâng cao (Plus) và Cao cấp (Premium/Full). Trong đó Lux A Premium mạnh hơn 54 mã lực (228 HP) cùng da Nappa, Lux SA Full có thêm dẫn động 2 cầu AWD và treo khí nén sau, còn Fadil Cao cấp nổi bật với 6 túi khí và điều hòa tự động.'
    },
    {
      q: 'Xe điện VinFast VF 3, VF 5 Plus và VF e34 chỉ có 1 phiên bản thì cần so sánh yếu tố nào khi mua lướt?',
      a: 'Với các dòng 1 phiên bản chính như VF 3, VF 5 Plus và VF e34, người mua xe lướt nên so sánh 3 yếu tố quyết định: hình thức Xe mua pin hay Xe thuê pin, chỉ số sức khỏe pin SOH thực tế từ BMS (ưu tiên trên 92%), và gói phụ kiện đã nâng cấp sẵn trên xe (màn hình, camera 360°, phim cách nhiệt, ghế da).'
    }
  ];

  // Hub Directory Cards (0 Orphan Pages -> Links to all 8 Spoke pages)
  const spokeCardsHtml = Object.values(COMPARE_PAGES).map((p) => {
    const stockCount = allVehicles.filter((car) => p.modelSlugs.includes(detectModelSlug(car.name))).length;
    const stockTag = stockCount > 0 ? `🟢 ${stockCount} xe sẵn kho` : '🔎 Nhận đặt tìm 48h';
    return `                <a href="/${p.slug}" class="compare-related-card">
                    <span class="compare-related-tag">${escapeHtml(p.yearsCovered)} · ${stockTag}</span>
                    <span class="compare-related-title">So Sánh ${escapeHtml(p.modelName)}</span>
                    <span class="compare-related-sub">${escapeHtml(p.trims.map((t) => t.shortName).join(' vs '))} · ${escapeHtml(p.savingsLabel)}</span>
                </a>`;
  }).join('\n');

  // SSR Fallback Table for Cross-Model Comparator (Default: VF 6 Plus vs VF 7 Eco vs Lux A Pre)
  const defaultIds = ['vf6-plus', 'vf7-eco', 'lux-a-pre'];
  const defaultTrims = defaultIds.map((id) => CROSS_COMPARE_TRIMS.find((t) => t.id === id)).filter(Boolean);
  const ssrHubHeadHtml = `<tr>
                                <th scope="col">Tiêu chí so sánh</th>
                                ${defaultTrims.map((t) => `<th scope="col">${escapeHtml(t.name)}<span class="trim-th-sub"><a href="${t.compareUrl}" style="color:#2563EB;text-decoration:none;font-weight:700;">Xem chi tiết →</a></span></th>`).join('')}
                            </tr>`;
  const ssrHubBodyHtml = CROSS_COMPARE_ROWS.map((row) => {
    const vals = defaultTrims.map((t) => String(t[row.key] || '—'));
    const isDiff = new Set(vals.map((v) => v.trim().toLowerCase())).size > 1;
    return `                            <tr class="${isDiff ? 'is-diff' : 'is-same'}">
                                <td>${escapeHtml(row.label)}</td>
                                ${vals.map((v) => `<td>${escapeHtml(v)}</td>`).join('')}
                            </tr>`;
  }).join('\n');

  const faqHtml = hubFaqs.map((item, idx) => `                <details class="compare-faq-item"${idx === 0 ? ' open' : ''}>
                    <summary>${escapeHtml(item.q)}</summary>
                    <div class="compare-faq-answer">${escapeHtml(item.a)}</div>
                </details>`).join('\n');

  const mainHtml = `        <!-- ⚖️ HUB HERO & DIRECT ANSWER -->
        <section class="compare-hero">
            <nav class="compare-breadcrumb" aria-label="Breadcrumb">
                <a href="/">Auto 28</a>
                <span aria-hidden="true">›</span>
                <span aria-current="page">So Sánh Phiên Bản Xe VinFast</span>
            </nav>

            <div>
                <span class="compare-hero-badge">⚖️ TRUNG TÂM SO SÁNH XE VINFAST LƯỚT 2027</span>
            </div>
            <h1>So Sánh Các Phiên Bản <span class="text-gradient">Xe VinFast Lướt</span>:<br>Chọn Đúng Bản, Đúng Ngân Sách</h1>

            <div class="compare-direct-answer">
                <span class="compare-direct-answer-label">Dữ Liệu Thực Chiến Từ Showroom Auto 28 TP.HCM</span>
                <p>Hệ thống so sánh chi tiết đầy đủ phiên bản của các dòng xe VinFast lướt (Lux A2.0, Lux SA2.0, Fadil, VF 6, VF 7, VF 8, VF 9, LIMO Green &amp; MPV 7) kèm công cụ đối chiếu chéo dòng theo ngân sách. Mọi thông số đều gắn liền kinh nghiệm kiểm định 176 hạng mục, đo pin SOH thực tế và kho xe sẵn giao ngay tại Auto 28.</p>
            </div>

            <div class="compare-hero-actions">
                <a href="#danh-muc-so-sanh" class="compare-btn-primary">📋 Chọn Dòng Xe So Sánh ↓</a>
                <a href="#cong-cu-so-sanh-cheo" class="compare-btn-secondary">🔄 So Sánh Chéo 2–3 Xe Bất Kỳ ↓</a>
            </div>
        </section>

        <!-- 📋 DIRECTORY OF 8 SPOKE COMPARISON PAGES -->
        <section class="compare-section" id="danh-muc-so-sanh">
            <div class="compare-section-header">
                <h2>Bảng So Sánh Phiên Bản Chi Tiết Theo Từng Dòng Xe</h2>
                <p>Chọn dòng xe bạn đang quan tâm để xem phân tích khác biệt giữa Base, Plus, Premium, Eco và xe đang sẵn kho.</p>
            </div>
            <div class="compare-related-grid">
${spokeCardsHtml}
            </div>
        </section>

        <!-- 🔄 INTERACTIVE CROSS-MODEL COMPARATOR TOOL -->
        <section class="compare-section" id="cong-cu-so-sanh-cheo">
            <div class="compare-section-header">
                <h2>Công Cụ So Sánh Chéo Các Dòng Xe VinFast</h2>
                <p>Đặt 2 đến 3 mẫu xe bất kỳ cạnh nhau (VD: VF 6 Plus vs VF 7 Eco vs Lux A Premium) để chọn phương án tối ưu nhất theo tầm tiền.</p>
            </div>

            <div class="hub-presets-row" aria-label="Cặp xe so sánh phổ biến">
                <button type="button" class="hub-preset-pill active" data-preset="vf6-plus,vf7-eco,lux-a-pre">VF 6 Plus vs VF 7 Eco vs Lux A Pre</button>
                <button type="button" class="hub-preset-pill" data-preset="vf3-std,vf5-plus,fadil-pre">VF 3 vs VF 5 Plus vs Fadil</button>
                <button type="button" class="hub-preset-pill" data-preset="vf7-plus,vf8-eco,lux-sa-full">VF 7 Plus vs VF 8 Eco vs Lux SA</button>
                <button type="button" class="hub-preset-pill" data-preset="limo-green,mpv-7,vf9-plus">LIMO Green vs MPV 7 vs VF 9</button>
            </div>

            <div class="compare-glass-shell" id="hub-cross-compare">
                <div class="hub-selectors-grid">
                    <div class="hub-selector-box">
                        <label for="hub-select-1">Xe thứ 1</label>
                        <select id="hub-select-1" aria-label="Chọn mẫu xe thứ 1"></select>
                    </div>
                    <div class="hub-selector-box">
                        <label for="hub-select-2">Xe thứ 2</label>
                        <select id="hub-select-2" aria-label="Chọn mẫu xe thứ 2"></select>
                    </div>
                    <div class="hub-selector-box hub-col-3">
                        <label for="hub-select-3">Xe thứ 3 (tùy chọn)</label>
                        <select id="hub-select-3" aria-label="Chọn mẫu xe thứ 3"></select>
                    </div>
                </div>

                <div class="compare-toolbar">
                    <label class="compare-diff-toggle" for="hub-diff-only">
                        <input type="checkbox" id="hub-diff-only">
                        <span>Chỉ hiện điểm khác biệt</span>
                    </label>
                    <span class="compare-diff-counter" id="hub-diff-counter">Hiển thị đủ ${CROSS_COMPARE_ROWS.length} hạng mục</span>
                </div>

                <div class="trim-table-scroll">
                    <table class="trim-spec-table" aria-label="Bảng so sánh chéo các dòng xe VinFast">
                        <thead id="hub-table-head">
                            ${ssrHubHeadHtml}
                        </thead>
                        <tbody id="hub-table-body">
${ssrHubBodyHtml}
                        </tbody>
                    </table>
                </div>

                <div class="mobile-compare-wrap">
                    <div class="mobile-spec-rows" id="hub-mobile-rows"></div>
                </div>

                <p class="compare-spec-footnote">ℹ️ Mọi dòng xe điện VinFast lướt tại Auto 28 đều minh bạch tình trạng Xe mua pin / Xe thuê pin, đo SOH pin thực tế từ BMS và bao test hãng 176 hạng mục.</p>
            </div>
        </section>

        <!-- 🔋 SINGLE-TRIM EV MODELS NOTE (VF 3, VF 5, VF e34) -->
        <section class="compare-section" id="xe-dien-don-phien-ban">
            <div class="compare-section-header">
                <h2>Cần Lưu Ý Gì Với Các Dòng 1 Phiên Bản (VF 3, VF 5 Plus, VF e34)?</h2>
                <p>Thay vì chia Eco/Plus, 3 dòng xe này khác biệt lớn nhất ở gói pin và phụ kiện thực tế trên từng chiếc xe lướt.</p>
            </div>
            <div class="compare-tips-grid">
                <article class="compare-tip-card">
                    <span class="compare-tip-num">VF3</span>
                    <h3>VinFast VF 3: Nguyên Bản vs Đã Lên Phụ Kiện</h3>
                    <p>VF 3 có 1 cấu hình tiêu chuẩn (Xe mua pin, pin 18.64 kWh). Khi chọn xe lướt tại Auto 28, nhiều xe đã lên sẵn màn hình Android, camera lùi/360°, ghế da, mâm đúc giúp tiết kiệm thêm hàng chục triệu đồng. <a href="/vf3" style="color:#2563EB;font-weight:700;">Xem kho VF 3 →</a></p>
                </article>
                <article class="compare-tip-card">
                    <span class="compare-tip-num">VF5</span>
                    <h3>VinFast VF 5 Plus: Xe Mua Pin vs Xe Thuê Pin</h3>
                    <p>VF 5 Plus lướt có cả Xe mua pin (đầy đủ hóa đơn pin, bảo hành pin 8 năm/160k km) và Xe thuê pin (giá đầu tư ban đầu thấp hơn, sang tên hợp đồng pin 24h tại Auto 28). <a href="/vf5" style="color:#2563EB;font-weight:700;">Xem kho VF 5 →</a></p>
                </article>
                <article class="compare-tip-card">
                    <span class="compare-tip-num">e34</span>
                    <h3>VinFast VF e34: Kiểm Tra SOH Pin &amp; Pháp Lý Pin</h3>
                    <p>Mẫu C-SUV điện tiết kiệm 25% – 35% so với giá ban đầu, có sẵn camera 360° và 6 túi khí. Quan trọng nhất là đọc SOH thực tế từ BMS và kiểm tra lịch sử bảo dưỡng hãng. <a href="/vfe34" style="color:#2563EB;font-weight:700;">Xem kho VF e34 lướt →</a> · <a href="/huong-dan-mua-xe-dien" style="color:#2563EB;font-weight:700;">Xem cẩm nang pin →</a></p>
                </article>
            </div>
            <div class="model-context-links" style="margin-top: 1.25rem;" aria-label="Xem nhanh kho xe VinFast lướt theo dòng">
                <a href="/vf6" class="model-context-pill">Kho VinFast VF 6 lướt →</a>
                <a href="/vf7" class="model-context-pill">Kho VinFast VF 7 lướt →</a>
                <a href="/vf8" class="model-context-pill">Kho VinFast VF 8 lướt →</a>
                <a href="/vf9" class="model-context-pill">Kho VinFast VF 9 lướt →</a>
                <a href="/limo" class="model-context-pill">Kho LIMO Green lướt →</a>
                <a href="/mpv" class="model-context-pill">Kho VinFast MPV 7 lướt →</a>
                <a href="/lux-a" class="model-context-pill">Kho Lux A2.0 lướt →</a>
                <a href="/lux-sa" class="model-context-pill">Kho Lux SA2.0 lướt →</a>
                <a href="/fadil" class="model-context-pill">Kho VinFast Fadil lướt →</a>
            </div>
        </section>

        <!-- ❓ HUB FAQ -->
        <section class="compare-section" id="cau-hoi-thuong-gap">
            <div class="compare-section-header">
                <h2>Câu Hỏi Thường Gặp Khi So Sánh Xe VinFast Lướt</h2>
            </div>
            <div class="compare-faq-list">
${faqHtml}
            </div>
        </section>`;

  const schemaGraph = [
    buildAutoDealerNode(),
    buildWebSiteNode(),
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Auto 28', item: 'https://www.auto28.com.vn/' },
        { '@type': 'ListItem', position: 2, name: 'So Sánh Phiên Bản Xe VinFast', item: canonicalUrl }
      ]
    },
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#compare-list`,
      name: 'Danh Mục Bảng So Sánh Phiên Bản Xe VinFast Lướt Auto 28',
      numberOfItems: Object.keys(COMPARE_PAGES).length,
      itemListElement: Object.values(COMPARE_PAGES).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `So Sánh ${p.modelName}`,
        url: `https://www.auto28.com.vn/${p.slug}`
      }))
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: hubFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    }
  ];

  return renderBaseHtml({
    pageTitle,
    metaDesc,
    canonicalUrl,
    ogType: 'website',
    ogImage: DEFAULT_OG,
    schemaGraph,
    mainHtml,
    includeLeadModal: false,
    includeTrimsScript: true,
    carsDataHash: shared.carsDataHash,
    navHtml: shared.navHtml,
    footerHtml: shared.footerHtml,
    leadModalHtml: ''
  });
}

function buildComparePages() {
  console.log('=========================================');
  console.log('Building Auto 28 Comparison SEO Pages (1 Hub + 8 Spoke)...');
  console.log('=========================================');

  const rawNavHtml = fs.readFileSync(path.join(COMP_DIR, 'nav.html'), 'utf8');
  const rawFooterHtml = fs.readFileSync(path.join(COMP_DIR, 'footer.html'), 'utf8');
  const shared = {
    carsDataHash: getCarsDataHash(),
    navHtml: rawNavHtml.replace(
      '<a href="/so-sanh-xe" class="nav-link">So sánh xe</a>',
      '<a href="/so-sanh-xe" class="nav-link active" style="color: var(--color-accent-blue); font-weight: 700;">So sánh xe</a>'
    ),
    footerHtml: rawFooterHtml.replace(
      '<a href="/so-sanh-xe">So Sánh Xe VinFast</a>',
      '<a href="/so-sanh-xe" style="color: var(--color-accent-blue); font-weight: 700;">So Sánh Xe VinFast</a>'
    ),
    leadModalHtml: fs.readFileSync(path.join(COMP_DIR, 'lead_modal.html'), 'utf8')
  };
  const allVehicles = loadActiveVehicles();

  // 1. Build Hub Page
  const hubHtml = buildHubPage(allVehicles, shared);
  fs.writeFileSync(path.join(ROOT_DIR, 'so-sanh-xe.html'), hubHtml, 'utf8');

  // 2. Build 8 Spoke Pages
  const builtSlugs = ['so-sanh-xe'];
  Object.entries(COMPARE_PAGES).forEach(([key, page]) => {
    const html = buildSpokePage(key, page, allVehicles, shared);
    fs.writeFileSync(path.join(ROOT_DIR, `${page.slug}.html`), html, 'utf8');
    builtSlugs.push(page.slug);
  });

  console.log(`✅ Generated ${builtSlugs.length} comparison SEO pages: ${builtSlugs.join(', ')}`);
  return builtSlugs;
}

if (require.main === module) {
  buildComparePages();
}

module.exports = { buildComparePages };
