/**
 * 📡 AUTO 28 - ENTERPRISE SERVER-SIDE TRACKING & ATTRIBUTION PIPELINE (2026 TIER-1)
 * Standard: Event ID Deduplication, Cross-Platform SHA-256 E.164/Meta/OpenAI Hashing, TikTok EAPI 2.0, OpenAI oaiq/CAPI & sGTM Hybrid Support
 * Version: 2.7.0
 */

(function (window) {
    'use strict';

    // 1. Bit-Perfect Pure JS SHA-256 implementation (FIPS 180-4 Standard)
    function sha256Sync(ascii) {
        function rightRotate(value, amount) {
            return (value >>> amount) | (value << (32 - amount));
        }

        var i, j;
        var result = '';
        var words = [];

        var hash = [
            0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
            0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
        ];

        var k = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
            0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
            0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
            0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
            0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
            0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
            0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
            0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
        ];

        var utf8 = unescape(encodeURIComponent(String(ascii || '')));
        var utf8BitLength = utf8.length * 8;

        for (i = 0; i < utf8.length; i++) {
            words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << ((3 - (i % 4)) * 8);
        }

        words[utf8.length >> 2] |= 0x80 << ((3 - (utf8.length % 4)) * 8);
        words[(((utf8.length + 8) >> 6) + 1) * 16 - 1] = utf8BitLength;

        for (j = 0; j < words.length; j += 16) {
            var w = [];
            for (i = 0; i < 16; i++) {
                w[i] = words[j + i] | 0;
            }
            for (i = 16; i < 64; i++) {
                var s0 = rightRotate(w[i - 15], 7) ^ rightRotate(w[i - 15], 18) ^ (w[i - 15] >>> 3);
                var s1 = rightRotate(w[i - 2], 17) ^ rightRotate(w[i - 2], 19) ^ (w[i - 2] >>> 10);
                w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
            }

            var a = hash[0], b = hash[1], c = hash[2], d = hash[3];
            var e = hash[4], f = hash[5], g = hash[6], h = hash[7];

            for (i = 0; i < 64; i++) {
                var S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
                var ch = (e & f) ^ ((~e) & g);
                var temp1 = (h + S1 + ch + k[i] + w[i]) | 0;
                var S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
                var maj = (a & b) ^ (a & c) ^ (b & c);
                var temp2 = (S0 + maj) | 0;

                h = g;
                g = f;
                f = e;
                e = (d + temp1) | 0;
                d = c;
                c = b;
                b = a;
                a = (temp1 + temp2) | 0;
            }

            hash[0] = (hash[0] + a) | 0;
            hash[1] = (hash[1] + b) | 0;
            hash[2] = (hash[2] + c) | 0;
            hash[3] = (hash[3] + d) | 0;
            hash[4] = (hash[4] + e) | 0;
            hash[5] = (hash[5] + f) | 0;
            hash[6] = (hash[6] + g) | 0;
            hash[7] = (hash[7] + h) | 0;
        }

        for (i = 0; i < 8; i++) {
            for (j = 3; j >= 0; j--) {
                var byteVal = (hash[i] >>> (j * 8)) & 255;
                result += (byteVal < 16 ? '0' : '') + byteVal.toString(16);
            }
        }
        return result;
    }

    // 2. Normalization functions (Platform-Specific Standards 2026)
    // Meta Pixel/CAPI: digits-only WITHOUT leading '+' (e.g. '84888813838')
    function normalizePhone(phone) {
        if (!phone) return '';
        var cleaned = String(phone).replace(/\D/g, '');
        if (cleaned.startsWith('840') && cleaned.length === 12) {
            cleaned = '84' + cleaned.substring(3);
        } else if (cleaned.startsWith('0')) {
            cleaned = '84' + cleaned.substring(1);
        } else if (cleaned.startsWith('84')) {
            // Already standard 84
        } else if (cleaned.length === 9) {
            cleaned = '84' + cleaned;
        }
        return cleaned;
    }

    // Google Ads Enhanced Conversions & TikTok Pixel/EAPI 2.0: strict E.164 WITH leading '+' (e.g. '+84888813838')
    function normalizePhoneE164(phone) {
        var digits = normalizePhone(phone);
        return digits ? ('+' + digits) : '';
    }

    function normalizeEmail(email) {
        if (!email) return '';
        return String(email).trim().toLowerCase();
    }

    function normalizeName(name) {
        if (!name) return '';
        return String(name).trim().toLowerCase();
    }

    function cleanNameToken(token) {
        return String(token || '')
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\u00C0-\u024F\u1E00-\u1EFF]/g, '');
    }

    // Meta CAPI fn/ln chuẩn hóa: bỏ dấu cách & ký tự đặc biệt, tách Họ (ln) và Tên (fn) theo tên tiếng Việt
    function splitNormalizedName(name) {
        var norm = normalizeName(name);
        if (!norm) return { firstName: '', lastName: '' };
        var parts = norm.split(/\s+/).map(cleanNameToken).filter(Boolean);
        if (parts.length === 0) return { firstName: '', lastName: '' };
        if (parts.length === 1) return { firstName: parts[0], lastName: '' };
        return {
            lastName: parts[0],
            firstName: parts[parts.length - 1]
        };
    }

    // 2b. First-Party Attribution & Click-ID Capture (Zero PII — for sGTM / CAPI / TikTok EAPI 2.0 / Google Ads)
    function readCookie(name) {
        if (typeof document === 'undefined' || !document.cookie) return '';
        var parts = document.cookie.split(';');
        for (var i = 0; i < parts.length; i++) {
            var item = parts[i].trim();
            if (item.indexOf(name + '=') === 0) {
                return decodeURIComponent(item.substring(name.length + 1));
            }
        }
        return '';
    }

    function readQueryParam(name) {
        if (typeof window === 'undefined' || !window.location || !window.location.search) return '';
        try {
            if (typeof URLSearchParams === 'function') {
                return new URLSearchParams(window.location.search).get(name) || '';
            }
        } catch (e) {}
        var match = window.location.search.match(new RegExp('[?&]' + name + '=([^&]+)'));
        return match ? decodeURIComponent(match[1]) : '';
    }

    function readOrPersistClickId(paramName, storageKey) {
        var val = readQueryParam(paramName);
        try {
            if (val && typeof window !== 'undefined' && window.sessionStorage) {
                window.sessionStorage.setItem(storageKey, val);
            } else if (!val && typeof window !== 'undefined' && window.sessionStorage) {
                val = window.sessionStorage.getItem(storageKey) || '';
            }
        } catch (e) {}
        return val;
    }

    function resolveStableFbc(cookieFbc, fbclidFromQuery, fbclidPersisted) {
        if (cookieFbc) return cookieFbc;
        var activeFbclid = fbclidFromQuery || fbclidPersisted;
        if (!activeFbclid) return '';
        try {
            if (typeof window !== 'undefined' && window.sessionStorage) {
                var storedFbc = window.sessionStorage.getItem('auto28_fbc') || '';
                if (!fbclidFromQuery && storedFbc && storedFbc.indexOf('.' + activeFbclid) !== -1) {
                    return storedFbc;
                }
                if (storedFbc && storedFbc.endsWith('.' + activeFbclid)) {
                    return storedFbc;
                }
                var created = 'fb.1.' + Date.now() + '.' + activeFbclid;
                window.sessionStorage.setItem('auto28_fbc', created);
                return created;
            }
        } catch (e) {}
        return 'fb.1.' + Date.now() + '.' + activeFbclid;
    }

    function getAttributionData() {
        var attr = {};
        try {
            var fbp = readCookie('_fbp');
            var cookieFbc = readCookie('_fbc');
            var fbclidFromQuery = readQueryParam('fbclid');
            var fbclid = readOrPersistClickId('fbclid', 'auto28_fbclid');
            var fbc = resolveStableFbc(cookieFbc, fbclidFromQuery, fbclid);
            var ttp = readCookie('_ttp');
            var ttclid = readOrPersistClickId('ttclid', 'auto28_ttclid');
            var oppref = readOrPersistClickId('oppref', 'auto28_oppref') || readCookie('__oppref');
            var obref = readCookie('__obref');
            var gclid = readOrPersistClickId('gclid', 'auto28_gclid');
            var wbraid = readOrPersistClickId('wbraid', 'auto28_wbraid');
            var gbraid = readOrPersistClickId('gbraid', 'auto28_gbraid');
            var utmSource = readOrPersistClickId('utm_source', 'auto28_utm_source');
            var utmMedium = readOrPersistClickId('utm_medium', 'auto28_utm_medium');
            var utmCampaign = readOrPersistClickId('utm_campaign', 'auto28_utm_campaign');

            if (fbp) attr.fbp = fbp;
            if (fbc) attr.fbc = fbc;
            if (ttp) attr.ttp = ttp;
            if (ttclid) attr.ttclid = ttclid;
            if (oppref) attr.oppref = oppref;
            if (obref) attr.obref = obref;
            if (gclid) attr.gclid = gclid;
            if (wbraid) attr.wbraid = wbraid;
            if (gbraid) attr.gbraid = gbraid;
            if (utmSource) attr.utm_source = utmSource;
            if (utmMedium) attr.utm_medium = utmMedium;
            if (utmCampaign) attr.utm_campaign = utmCampaign;
        } catch (e) {}
        return attr;
    }

    // Persist click IDs & UTM immediately on initial landing page load so multi-page navigation never loses attribution
    function captureAttributionOnLoad() {
        return getAttributionData();
    }

    // 3. Unique Event ID Generator for Deduplication
    function generateEventId(prefix) {
        prefix = prefix || 'evt';
        var rand = Math.random().toString(36).substring(2, 11);
        return prefix + '_' + Date.now() + '_' + rand;
    }

    // 4. SHA-256 Hasher
    function hashSHA256(text) {
        if (!text) return '';
        return sha256Sync(String(text).trim());
    }

    // 4b. Ensure Meta & TikTok pixel command queues are initialized before early interactions (0–1.5s guard)
    function ensurePixelsReady() {
        if (typeof window.loadThirdPartyPixels === 'function' && !window._thirdPartyPixelsLoaded) {
            try {
                window.loadThirdPartyPixels();
            } catch (e) {}
        }
    }

    // 4c. First-Party Server-Side Relay (/api/track -> Meta CAPI + TikTok Events API 2.0)
    function sendServerEvent(payload) {
        if (!payload || typeof window === 'undefined' || !window.location) return false;
        var isProdHttps = window.location.protocol === 'https:';
        if (!isProdHttps && !window.AUTO28_ENABLE_LOCAL_CAPI) return false;

        var endpoint = window.AUTO28_CAPI_ENDPOINT || '/api/track';
        var bodyStr;
        try {
            bodyStr = JSON.stringify(payload);
        } catch (e) {
            return false;
        }

        if (typeof window.fetch === 'function') {
            try {
                Promise.resolve(window.fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: bodyStr,
                    keepalive: true,
                    credentials: 'same-origin'
                })).then(function (res) {
                    return res && typeof res.text === 'function' ? res.text() : null;
                }).catch(function () {});
                return true;
            } catch (e) {}
        }

        if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            try {
                var blob = new Blob([bodyStr], { type: 'application/json' });
                return navigator.sendBeacon(endpoint, blob);
            } catch (e) {}
        }
        return false;
    }

    // 5. Unified Enterprise Lead Dispatcher
    function dispatchLeadTracking(options) {
        options = options || {};
        var rawPhone = options.phone || '';
        var rawName = options.name || '';
        var rawEmail = options.email || '';
        var carName = options.carName || options.vehicleName || 'VinFast Lướt';
        var formId = options.formId || 'lead_form';
        var formType = options.formType || 'car_inquiry';
        var leadType = options.leadType || 'tu_van_xe';
        var value = (typeof options.value === 'number' && isFinite(options.value)) ? options.value : 0;

        // 1. Generate single event ID for multi-platform deduplication
        var eventId = options.eventId || generateEventId('lead');

        // 2. Normalize and hash PII per platform specification (2026)
        var normPhone = normalizePhone(rawPhone);           // Meta: '84xxxxxxxxx' (no '+')
        var normPhoneE164 = normalizePhoneE164(rawPhone);   // Google Ads & TikTok: '+84xxxxxxxxx' (with '+')
        var normEmail = normalizeEmail(rawEmail);
        var normName = normalizeName(rawName);
        var nameParts = splitNormalizedName(rawName);

        var phoneHashMeta = normPhone ? hashSHA256(normPhone) : '';
        var phoneHashE164 = normPhoneE164 ? hashSHA256(normPhoneE164) : '';
        var emailHash = normEmail ? hashSHA256(normEmail) : '';
        var nameHash = normName ? hashSHA256(normName) : '';
        var firstNameHash = nameParts.firstName ? hashSHA256(nameParts.firstName) : '';
        var lastNameHash = nameParts.lastName ? hashSHA256(nameParts.lastName) : '';
        var externalIdHash = phoneHashE164 || emailHash || '';
        var attribution = getAttributionData();
        var contentId = String(options.vehicleId || options.carId || formId);

        // 3. Push to DataLayer with Structured Hashed User Data, Attribution & Event ID (Zero Plaintext PII)
        window.dataLayer = window.dataLayer || [];
        var dataLayerPayload = {
            event: 'generate_lead',
            event_id: eventId,
            form_id: formId,
            form_type: formType,
            lead_type: leadType,
            vehicle_name: carName,
            value: value,
            currency: 'VND',
            user_data: {
                sha256_phone_number: phoneHashE164,
                phone_meta_sha256: phoneHashMeta,
                phone_sha256: phoneHashE164,
                sha256_email_address: emailHash,
                email_sha256: emailHash,
                name_sha256: nameHash,
                first_name_sha256: firstNameHash,
                last_name_sha256: lastNameHash,
                external_id: externalIdHash,
                country: 'VN'
            },
            attribution: attribution,
            timestamp: new Date().toISOString()
        };

        window.dataLayer.push(dataLayerPayload);

        // Backward compatibility events for existing GTM triggers
        window.dataLayer.push({
            event: 'lead_form_submitted',
            event_id: eventId,
            form_id: formId,
            form_type: formType,
            vehicle_name: carName
        });

        window.dataLayer.push({
            event: 'form_lead_success',
            event_id: eventId,
            vehicle_name: carName
        });

        // 4. Fire Meta Pixel with Deduplication EventID (NO duplicate fbq('init') — CAPI uses user_data.phone_meta_sha256 + event_id)
        ensurePixelsReady();
        if (typeof window.fbq === 'function') {
            try {
                window.fbq('track', 'Lead', {
                    content_ids: [contentId],
                    content_type: 'product',
                    content_name: carName,
                    content_category: 'VinFast Xe Lướt',
                    value: value,
                    currency: 'VND'
                }, {
                    eventID: eventId
                });
            } catch (e) {
                console.warn('[TrackingPipeline] Meta Pixel tracking error:', e.message);
            }
        }

        // 5. Fire TikTok Pixel with Pre-Hashed E.164 Identity (Official Web SDK keys: phone_number, email, external_id)
        if (window.ttq && typeof window.ttq.track === 'function') {
            try {
                var ttqIdentity = {};
                if (phoneHashE164) ttqIdentity.phone_number = phoneHashE164;
                if (emailHash) ttqIdentity.email = emailHash;
                if (externalIdHash) ttqIdentity.external_id = externalIdHash;
                if (Object.keys(ttqIdentity).length > 0 && typeof window.ttq.identify === 'function') {
                    window.ttq.identify(ttqIdentity);
                }

                window.ttq.track('CompleteRegistration', {
                    contents: [{
                        content_id: contentId,
                        content_type: 'product',
                        content_name: carName,
                        quantity: 1,
                        price: value
                    }],
                    content_name: carName,
                    value: value,
                    currency: 'VND'
                }, {
                    event_id: eventId
                });
            } catch (e) {
                console.warn('[TrackingPipeline] TikTok Pixel tracking error:', e.message);
            }
        }

        // 5b. Fire OpenAI / ChatGPT Ads Measurement Pixel (oaiq) with Deduplication event_id
        if (typeof window.oaiq === 'function') {
            try {
                window.oaiq('measure', 'lead_created', {
                    type: 'customer_action'
                }, {
                    event_id: eventId
                });
            } catch (e) {
                console.warn('[TrackingPipeline] OpenAI Pixel tracking error:', e.message);
            }
        }

        // 6. Relay Server-Side Conversion to /api/track (Meta CAPI + TikTok Events API 2.0 + OpenAI CAPI with identical event_id)
        sendServerEvent({
            event_name: 'generate_lead',
            event_id: eventId,
            content_name: carName,
            content_id: contentId,
            value: value,
            source_url: (typeof window.location !== 'undefined' && window.location.href) ? window.location.href : 'https://www.auto28.com.vn/',
            referrer: (typeof document !== 'undefined' && document.referrer) ? document.referrer : '',
            user_data: {
                phone_meta_sha256: phoneHashMeta,
                sha256_phone_number: phoneHashE164,
                sha256_email_address: emailHash,
                name_sha256: nameHash,
                first_name_sha256: firstNameHash,
                last_name_sha256: lastNameHash,
                external_id: externalIdHash
            },
            attribution: attribution
        });

        // GA4 (G-PM7K9CB73D) & Google Ads (AW-18153153954) được quản lý tập trung qua GTM (GTM-PPKRWBPC) từ dataLayer

        return {
            eventId: eventId,
            phoneHash: phoneHashMeta,
            phoneHashMeta: phoneHashMeta,
            phoneHashE164: phoneHashE164,
            emailHash: emailHash,
            nameHash: nameHash,
            firstNameHash: firstNameHash,
            lastNameHash: lastNameHash,
            externalIdHash: externalIdHash,
            normPhone: normPhone,
            normPhoneE164: normPhoneE164,
            attribution: attribution
        };
    }

    // 6. Unified Funnel Event Helper (with Event ID Deduplication)
    function trackEvent(eventName, params) {
        if (!eventName) return null;
        params = params || {};
        var eventId = params.event_id || generateEventId(eventName);
        var payload = {
            event: eventName,
            event_id: eventId,
            timestamp: new Date().toISOString()
        };
        for (var key in params) {
            if (Object.prototype.hasOwnProperty.call(params, key) && key !== 'event_id') {
                payload[key] = params[key];
            }
        }

        var attribution = getAttributionData();
        if (Object.keys(attribution).length > 0) {
            payload.attribution = attribution;
        }

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(payload);

        var standardMap = {
            'view_item': { fb: 'ViewContent', ttq: 'ViewContent', oaiq: 'contents_viewed', oaiqShape: 'contents' },
            'verified_phone_call': { fb: 'Contact', ttq: 'Contact', oaiq: 'lead_created', oaiqShape: 'customer_action' },
            'zalo_click': { fb: 'Contact', ttq: 'Contact', oaiq: 'lead_created', oaiqShape: 'customer_action' },
            'calculate_loan': { fb: null, ttq: null, oaiq: 'custom', oaiqShape: 'custom', oaiqCustomName: 'calculate_loan' },
            'loan_script_copied': { fb: null, ttq: null, oaiq: 'custom', oaiqShape: 'custom', oaiqCustomName: 'loan_script_copied' },
            'directions_click': { fb: 'FindLocation', ttq: 'Contact', oaiq: 'custom', oaiqShape: 'custom', oaiqCustomName: 'directions_click' }
        };
        var mapped = standardMap[eventName];
        if (mapped) {
            ensurePixelsReady();
            var contentName = params.vehicle_name || params.car_model || eventName;
            var contentId = String(params.vehicle_id || params.car_id || eventName);
            var numericValue = (typeof params.value === 'number' && isFinite(params.value)) ? params.value : 0;
            if (mapped.fb && typeof window.fbq === 'function') {
                try {
                    window.fbq('track', mapped.fb, {
                        content_ids: [contentId],
                        content_type: 'product',
                        content_name: contentName,
                        content_category: 'VinFast Xe Lướt',
                        value: numericValue,
                        currency: 'VND'
                    }, { eventID: eventId });
                } catch (e) {}
            }
            if (mapped.ttq && window.ttq && typeof window.ttq.track === 'function') {
                try {
                    window.ttq.track(mapped.ttq, {
                        contents: [{
                            content_id: contentId,
                            content_type: 'product',
                            content_name: contentName,
                            quantity: 1,
                            price: numericValue
                        }],
                        content_name: contentName,
                        value: numericValue,
                        currency: 'VND'
                    }, { event_id: eventId });
                } catch (e) {}
            }
            if (mapped.oaiq && typeof window.oaiq === 'function') {
                try {
                    if (mapped.oaiqShape === 'contents') {
                        var oaiItem = {
                            id: contentId,
                            name: contentName,
                            content_type: 'product',
                            quantity: 1
                        };
                        var roundedVnd = Math.round(numericValue);
                        if (roundedVnd > 0) {
                            oaiItem.amount = roundedVnd;
                            oaiItem.currency = 'VND';
                        }
                        window.oaiq('measure', mapped.oaiq, {
                            type: 'contents',
                            contents: [oaiItem]
                        }, { event_id: eventId });
                    } else if (mapped.oaiqShape === 'custom') {
                        window.oaiq('measure', 'custom', {
                            type: 'custom'
                        }, {
                            custom_event_name: mapped.oaiqCustomName || eventName,
                            event_id: eventId
                        });
                    } else {
                        window.oaiq('measure', mapped.oaiq, {
                            type: 'customer_action'
                        }, { event_id: eventId });
                    }
                } catch (e) {}
            }
            sendServerEvent({
                event_name: eventName,
                event_id: eventId,
                content_name: contentName,
                content_id: contentId,
                value: numericValue,
                source_url: (typeof window.location !== 'undefined' && window.location.href) ? window.location.href : 'https://www.auto28.com.vn/',
                referrer: (typeof document !== 'undefined' && document.referrer) ? document.referrer : '',
                attribution: attribution
            });
        }
        return eventId;
    }

    // 7. Server-Side PageView Relay (Meta CAPI Dedup with <head> window.__auto28_pv_id — zero duplicate browser PageView)
    function sendServerPageView() {
        if (typeof window === 'undefined' || window.__auto28_pv_sent_server) return false;
        window.__auto28_pv_sent_server = true;
        var pvId = window.__auto28_pv_id || generateEventId('pv');
        window.__auto28_pv_id = pvId;
        var attribution = getAttributionData();
        return sendServerEvent({
            event_name: 'PageView',
            event_id: pvId,
            content_name: (typeof document !== 'undefined' && document.title) ? document.title : 'Auto 28',
            content_id: (window.location && window.location.pathname) ? window.location.pathname : '/',
            value: 0,
            source_url: (window.location && window.location.href) ? window.location.href : 'https://www.auto28.com.vn/',
            referrer: (typeof document !== 'undefined' && document.referrer) ? document.referrer : '',
            attribution: attribution
        });
    }

    // Immediate Click-ID & UTM capture on script load (survives cross-page navigation)
    captureAttributionOnLoad();

    // Schedule single server-side Meta CAPI PageView after pixel loader (or on pagehide for fast bouncers)
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        var schedulePageViewRelay = function () {
            if (window.__auto28_pv_sent_server) return;
            setTimeout(sendServerPageView, 250);
        };
        window.__auto28_onPixelsLoaded = schedulePageViewRelay;
        if (window._thirdPartyPixelsLoaded) {
            schedulePageViewRelay();
        } else {
            setTimeout(sendServerPageView, 1200);
        }
        window.addEventListener('pagehide', sendServerPageView, { once: true });
    }

    // Export Global API
    window.Auto28Tracking = {
        generateEventId: generateEventId,
        hashSHA256: hashSHA256,
        normalizePhone: normalizePhone,
        normalizePhoneE164: normalizePhoneE164,
        normalizeEmail: normalizeEmail,
        normalizeName: normalizeName,
        splitNormalizedName: splitNormalizedName,
        getAttributionData: getAttributionData,
        captureAttributionOnLoad: captureAttributionOnLoad,
        sendServerEvent: sendServerEvent,
        sendServerPageView: sendServerPageView,
        dispatchLeadTracking: dispatchLeadTracking,
        trackEvent: trackEvent
    };

    // Global helper shortcuts
    window.generateEventId = generateEventId;
    window.hashSHA256 = hashSHA256;
    window.dispatchLeadTracking = dispatchLeadTracking;
    window.trackEvent = trackEvent;

})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
