/**
 * Auto 28 Landing Page - Service Worker (SW 2026 PWA Core)
 * Strategy: Stale-While-Revalidate with Cache Quota Safety & Search Normalization
 */

const CACHE_NAME = 'auto28-v2.9.8-cache';
const MAX_IMAGE_CACHE_ITEMS = 30;
const PRECACHE_ASSETS = [
    '/',
    '/style.css?v=2.9.7',
    '/main.js?v=2.8.0',
    '/modules/tracking-pipeline.js?v=2.9.6',
    '/modules/hero-slideshow.js?v=2.8.0',
    '/modules/ai-valuation.js?v=2.9.5',
    '/modules/car-filter.js?v=2.9.7',
    '/modules/ui-effects.js?v=2.9.6',
    '/modules/car-modal.js?v=2.9.7',
    '/modules/loan-calculator.js?v=2.9.7',
    '/modules/trim-compare.js?v=2.9.0',
    '/assets/logos/logo.jpg',
    '/assets/logos/og-banner-1200x630.jpg'
];

// ⚡ Helper: Trim cache to max allowed items (LRU Eviction with while loop)
async function trimCache(cacheName, maxItems) {
    try {
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        const imageKeys = keys.filter(req => req.url.includes('cloudinary.com'));
        let excessCount = imageKeys.length - maxItems;
        let idx = 0;
        while (excessCount > 0 && idx < imageKeys.length) {
            await cache.delete(imageKeys[idx]);
            excessCount--;
            idx++;
        }
    } catch (e) {
        console.warn('SW Trim Cache Error:', e);
    }
}

// ⚡ Install Event: Pre-cache core app shell assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(PRECACHE_ASSETS);
        }).then(() => self.skipWaiting())
    );
});

// 🧹 Activate Event: Clean up legacy caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// 🚀 Fetch Event: Stale-While-Revalidate strategy for sub-second response
self.addEventListener('fetch', (event) => {
    // Only handle GET requests
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);

    // Never intercept First-Party Google Tag Gateway (/metrics) or Server-Side CAPI (/api/)
    if (url.origin === location.origin && (url.pathname.startsWith('/metrics') || url.pathname.startsWith('/api/'))) {
        return;
    }

    // Don't intercept analytics or external trackers
    if (url.origin !== location.origin && !url.hostname.includes('cloudinary.com')) {
        return;
    }

    // Network-first for HTML documents, navigation routes (/lux-a, /vf5, etc.) & dynamic inventory cars_data.js
    if (
        event.request.mode === 'navigate' ||
        (event.request.headers.get('accept') || '').includes('text/html') ||
        (url.origin === location.origin && url.pathname === '/cars_data.js')
    ) {
        event.respondWith(
            fetch(event.request).then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200) {
                    const clone = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                }
                return networkResponse;
            }).catch(() => caches.match(event.request))
        );
        return;
    }

    event.respondWith(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.match(event.request).then((cachedResponse) => {
                const fetchPromise = fetch(event.request).then((networkResponse) => {
                    if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
                        cache.put(event.request, networkResponse.clone());
                        if (url.hostname.includes('cloudinary.com')) {
                            trimCache(CACHE_NAME, MAX_IMAGE_CACHE_ITEMS);
                        }
                    }
                    return networkResponse;
                }).catch(() => {
                    return cachedResponse;
                });

                return cachedResponse || fetchPromise;
            });
        })
    );
});
