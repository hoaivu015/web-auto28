/**
 * Auto 28 — Server-Side Conversions Relay (Vercel Serverless Function)
 * Supports: Meta Conversions API (Graph API v21.0) + TikTok Events API 2.0 + OpenAI / ChatGPT Ads CAPI (bzr.openai.com/v1/events)
 * Security: Zero hardcoded secrets (Env Vars only), strict Origin check, Bot UA filter, SHA-256 validation
 */

'use strict';

const crypto = require('crypto');

const DEFAULT_META_PIXEL_ID = '537471081061777';
const DEFAULT_TIKTOK_PIXEL_ID = 'D802OM3C77UEKU3Q3HPG';
const DEFAULT_OPENAI_PIXEL_ID = 'K4dFYDnpJkUwqmoPvid4Hj';
const META_API_VERSION = 'v21.0';
const TIKTOK_EAPI_ENDPOINT = 'https://business-api.tiktok.com/open_api/v1.3/event/track/';
const OPENAI_CAPI_ENDPOINT = 'https://bzr.openai.com/v1/events';
const UPSTREAM_TIMEOUT_MS = 4500;
const MAX_BODY_BYTES = 16384;

const ALLOWED_ORIGINS = new Set([
  'https://www.auto28.com.vn',
  'https://auto28.com.vn',
  'http://localhost:5000',
  'http://127.0.0.1:5000'
]);

const EVENT_MAP = {
  PageView: { meta: 'PageView', tiktok: null, openai: null },
  generate_lead: { meta: 'Lead', tiktok: 'CompleteRegistration', openai: 'lead_created' },
  Lead: { meta: 'Lead', tiktok: 'CompleteRegistration', openai: 'lead_created' },
  CompleteRegistration: { meta: 'Lead', tiktok: 'CompleteRegistration', openai: 'lead_created' },
  SubmitForm: { meta: 'Lead', tiktok: 'SubmitForm', openai: 'lead_created' },
  view_item: { meta: 'ViewContent', tiktok: 'ViewContent', openai: 'contents_viewed' },
  ViewContent: { meta: 'ViewContent', tiktok: 'ViewContent', openai: 'contents_viewed' },
  verified_phone_call: { meta: 'Contact', tiktok: 'Contact', openai: 'lead_created' },
  zalo_click: { meta: 'Contact', tiktok: 'Contact', openai: 'lead_created' },
  Contact: { meta: 'Contact', tiktok: 'Contact', openai: 'lead_created' },
  calculate_loan: { meta: null, tiktok: null, openai: 'custom', openaiCustomName: 'calculate_loan' },
  loan_script_copied: { meta: null, tiktok: null, openai: 'custom', openaiCustomName: 'loan_script_copied' },
  directions_click: { meta: 'FindLocation', tiktok: 'Contact', openai: 'custom', openaiCustomName: 'directions_click' }
};

const BOT_UA_REGEX = /(googlebot|bingbot|oai-searchbot|gptbot|chatgpt-user|claudebot|claude-searchbot|claude-user|perplexitybot|perplexity-user|applebot|amazonbot|bytespider|facebookexternalhit|petalbot|semrushbot|ahrefsbot|mj12bot|dotbot|yandexbot|baiduspider|duckduckbot|slurp|headlesschrome|phantomjs|puppeteer|playwright|selenium|lighthouse|pagespeed|curl\/|wget\/|python-requests|go-http-client|axios\/|node-fetch)/i;

const SHA256_HEX_REGEX = /^[a-f0-9]{64}$/;

function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

const META_COUNTRY_HASH = sha256Hex('vn');
const VERCEL_PREVIEW_REGEX = /^https:\/\/webauto28(?:-[a-z0-9-]+)?\.vercel\.app$/i;

function isValidSha256(val) {
  return typeof val === 'string' && SHA256_HEX_REGEX.test(val);
}

function isAllowedOrigin(origin) {
  if (!origin || typeof origin !== 'string') return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (VERCEL_PREVIEW_REGEX.test(origin)) return true;
  return false;
}

function isAllowedRequest(req) {
  const headers = (req && req.headers) || {};
  const origin = headers.origin;
  if (origin) return isAllowedOrigin(origin);

  const secFetchSite = headers['sec-fetch-site'];
  if (secFetchSite === 'same-origin') return true;

  const referer = headers.referer;
  if (typeof referer === 'string' && referer) {
    try {
      const refOrigin = new URL(referer).origin;
      return isAllowedOrigin(refOrigin);
    } catch (e) {
      return false;
    }
  }
  return false;
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return map;
  const pairs = cookieHeader.split(';');
  for (let i = 0; i < pairs.length; i++) {
    const idx = pairs[i].indexOf('=');
    if (idx <= 0) continue;
    const key = pairs[i].slice(0, idx).trim();
    const val = pairs[i].slice(idx + 1).trim();
    try {
      map[key] = decodeURIComponent(val);
    } catch (e) {
      map[key] = val;
    }
  }
  return map;
}

function extractClientIp(req) {
  const xff = req.headers && req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  const realIp = req.headers && (req.headers['x-real-ip'] || req.headers['cf-connecting-ip']);
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return (req.socket && req.socket.remoteAddress) || '';
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      return resolve(req.body);
    }
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return reject(new Error('PAYLOAD_TOO_LARGE'));
      }
      try {
        return resolve(JSON.parse(req.body));
      } catch (e) {
        return reject(new Error('INVALID_JSON'));
      }
    }
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        if (typeof req.destroy === 'function') req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', () => reject(new Error('READ_ERROR')));
  });
}

function sanitizeString(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen || 256);
}

function buildMetaPayload(input, context) {
  const userData = {};
  if (isValidSha256(input.user_data.phone_meta_sha256)) {
    userData.ph = [input.user_data.phone_meta_sha256];
  }
  if (isValidSha256(input.user_data.email_sha256)) {
    userData.em = [input.user_data.email_sha256];
  }
  if (isValidSha256(input.user_data.first_name_sha256)) {
    userData.fn = [input.user_data.first_name_sha256];
  } else if (isValidSha256(input.user_data.name_sha256)) {
    userData.fn = [input.user_data.name_sha256];
  }
  if (isValidSha256(input.user_data.last_name_sha256)) {
    userData.ln = [input.user_data.last_name_sha256];
  }
  if (isValidSha256(input.user_data.external_id)) {
    userData.external_id = [input.user_data.external_id];
  }
  if (isValidSha256(input.user_data.city_sha256)) {
    userData.ct = [input.user_data.city_sha256];
  }
  userData.country = [META_COUNTRY_HASH];

  if (context.clientIp) userData.client_ip_address = context.clientIp;
  if (context.userAgent) userData.client_user_agent = context.userAgent;
  if (context.fbp) userData.fbp = context.fbp;
  if (context.fbc) userData.fbc = context.fbc;

  const eventPayload = {
    event_name: input.mapped.meta,
    event_time: context.eventTime,
    event_id: input.eventId,
    action_source: 'website',
    event_source_url: context.sourceUrl,
    user_data: userData
  };

  if (input.mapped.meta !== 'PageView') {
    eventPayload.custom_data = {
      content_name: input.contentName,
      content_category: 'VinFast Xe Lướt',
      content_ids: [input.contentId],
      content_type: 'product',
      value: input.value,
      currency: 'VND'
    };
  }

  const body = { data: [eventPayload] };
  const testCode = process.env.META_TEST_EVENT_CODE;
  if (testCode) body.test_event_code = testCode;
  return body;
}

function buildTikTokPayload(input, context, tiktokPixelId) {
  const user = {};
  if (isValidSha256(input.user_data.phone_e164_sha256)) {
    user.phone = input.user_data.phone_e164_sha256;
  }
  if (isValidSha256(input.user_data.email_sha256)) {
    user.email = input.user_data.email_sha256;
  }
  if (isValidSha256(input.user_data.external_id)) {
    user.external_id = input.user_data.external_id;
  }
  if (context.ttp) user.ttp = context.ttp;
  if (context.ttclid) user.ttclid = context.ttclid;
  if (context.clientIp) user.ip = context.clientIp;
  if (context.userAgent) user.user_agent = context.userAgent;

  const page = { url: context.sourceUrl };
  if (context.referrer) page.referrer = context.referrer;

  const eventObj = {
    event: input.mapped.tiktok,
    event_time: context.eventTime,
    event_id: input.eventId,
    user: user,
    page: page,
    properties: {
      contents: [
        {
          content_id: input.contentId,
          content_type: 'product',
          content_name: input.contentName,
          quantity: 1,
          price: input.value
        }
      ],
      value: input.value,
      currency: 'VND'
    }
  };

  const body = {
    event_source: 'web',
    event_source_id: tiktokPixelId,
    data: [eventObj]
  };
  const testCode = process.env.TIKTOK_TEST_EVENT_CODE;
  if (testCode) body.test_event_code = testCode;
  return body;
}

function buildOpenAIPayload(input, context) {
  const user = {};
  if (context.obref) user.obref = context.obref;
  // OpenAI CAPI requires digits-only WITHOUT leading '+' (same normalization as Meta phone_meta_sha256)
  if (isValidSha256(input.user_data.phone_meta_sha256)) {
    user.phone_numbers_sha256 = [input.user_data.phone_meta_sha256];
  }
  if (isValidSha256(input.user_data.email_sha256)) {
    user.emails_sha256 = [input.user_data.email_sha256];
  }
  if (context.clientIp) user.ip_address = context.clientIp;
  if (context.userAgent) user.user_agent = context.userAgent;

  let data;
  if (input.mapped.openai === 'contents_viewed') {
    const item = {
      id: input.contentId,
      name: input.contentName,
      content_type: 'product',
      quantity: 1
    };
    const roundedVnd = Math.round(input.value);
    if (roundedVnd > 0) {
      item.amount = roundedVnd;
      item.currency = 'VND';
    }
    data = {
      type: 'contents',
      contents: [item]
    };
  } else if (input.mapped.openai === 'custom') {
    data = {
      type: 'custom'
    };
  } else {
    data = {
      type: 'customer_action'
    };
  }

  const eventObj = {
    id: input.eventId,
    type: input.mapped.openai,
    timestamp_ms: context.eventTimeMs,
    source_url: context.sourceUrl,
    action_source: 'web',
    data: data
  };
  if (input.mapped.openai === 'custom' && input.mapped.openaiCustomName) {
    eventObj.custom_event_name = input.mapped.openaiCustomName;
  }
  if (context.oppref) eventObj.oppref = context.oppref;
  if (Object.keys(user).length > 0) eventObj.user = user;

  const body = { events: [eventObj] };
  if (process.env.OPENAI_CAPI_VALIDATE_ONLY === 'true') {
    body.validate_only = true;
  }
  return body;
}

async function postJsonWithTimeout(url, headers, body, fetchImpl) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const text = await res.text().catch(() => '');
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch (e) {}
    if (!res.ok) {
      return { ok: false, status: res.status, detail: (parsed && parsed.error && parsed.error.message) ? String(parsed.error.message).slice(0, 200) : text.slice(0, 200) };
    }
    if (parsed && typeof parsed.code === 'number' && parsed.code !== 0) {
      return { ok: false, status: res.status, code: parsed.code, detail: String(parsed.message || text).slice(0, 200) };
    }
    if (parsed && parsed.error) {
      return { ok: false, status: res.status, detail: String(parsed.error.message || text).slice(0, 200) };
    }
    return { ok: true, status: res.status, detail: 'sent' };
  } catch (err) {
    return { ok: false, status: 0, detail: err && err.name === 'AbortError' ? 'timeout' : 'network_error' };
  } finally {
    clearTimeout(timer);
  }
}

async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const origin = req.headers && req.headers.origin;
  if (!isAllowedRequest(req)) {
    return res.status(403).json({ ok: false, error: 'forbidden_origin' });
  }
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  const userAgent = sanitizeString(req.headers && req.headers['user-agent'], 512);
  if (userAgent && BOT_UA_REGEX.test(userAgent)) {
    return res.status(200).json({ ok: true, skipped: 'bot_filtered' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const status = err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    return res.status(status).json({ ok: false, error: err.message.toLowerCase() });
  }

  const rawEvent = sanitizeString(body.event_name || body.event, 64);
  const mapped = EVENT_MAP[rawEvent];
  if (!mapped) {
    return res.status(400).json({ ok: false, error: 'unsupported_event' });
  }

  const eventId = sanitizeString(body.event_id, 128);
  if (!eventId) {
    return res.status(400).json({ ok: false, error: 'missing_event_id' });
  }

  const rawUserData = (body.user_data && typeof body.user_data === 'object') ? body.user_data : {};
  const rawAttr = (body.attribution && typeof body.attribution === 'object') ? body.attribution : {};
  const cookies = parseCookies(req.headers && req.headers.cookie);

  const numericValue = (typeof body.value === 'number' && Number.isFinite(body.value) && body.value >= 0)
    ? body.value
    : 0;

  const input = {
    mapped: mapped,
    eventId: eventId,
    contentName: sanitizeString(body.content_name || body.vehicle_name || 'VinFast Lướt', 180) || 'VinFast Lướt',
    contentId: sanitizeString(String(body.content_id || body.vehicle_id || rawEvent), 120) || rawEvent,
    value: numericValue,
    user_data: {
      phone_meta_sha256: rawUserData.phone_meta_sha256 || '',
      phone_e164_sha256: rawUserData.sha256_phone_number || rawUserData.phone_e164_sha256 || '',
      email_sha256: rawUserData.sha256_email_address || rawUserData.email_sha256 || '',
      name_sha256: rawUserData.name_sha256 || '',
      first_name_sha256: rawUserData.first_name_sha256 || '',
      last_name_sha256: rawUserData.last_name_sha256 || '',
      city_sha256: rawUserData.city_sha256 || '',
      external_id: rawUserData.external_id || ''
    }
  };

  const sourceUrl = sanitizeString(body.source_url, 1024)
    || sanitizeString(req.headers && req.headers.referer, 1024)
    || 'https://www.auto28.com.vn/';

  const nowMs = Date.now();
  const context = {
    eventTime: Math.floor(nowMs / 1000),
    eventTimeMs: nowMs,
    clientIp: extractClientIp(req),
    userAgent: userAgent,
    sourceUrl: sourceUrl,
    referrer: sanitizeString(body.referrer, 1024),
    fbp: sanitizeString(rawAttr.fbp || cookies._fbp, 128),
    fbc: sanitizeString(rawAttr.fbc || cookies._fbc, 256),
    ttp: sanitizeString(rawAttr.ttp || cookies._ttp, 128),
    ttclid: sanitizeString(rawAttr.ttclid, 256),
    oppref: sanitizeString(rawAttr.oppref || cookies.__oppref, 256),
    obref: sanitizeString(rawAttr.obref || cookies.__obref, 128)
  };

  const fetchImpl = (typeof handler._fetch === 'function') ? handler._fetch : global.fetch;
  const metaToken = process.env.META_CAPI_ACCESS_TOKEN || '';
  const metaPixelId = process.env.META_PIXEL_ID || DEFAULT_META_PIXEL_ID;
  const tiktokToken = process.env.TIKTOK_EVENTS_API_TOKEN || '';
  const tiktokPixelId = process.env.TIKTOK_PIXEL_ID || DEFAULT_TIKTOK_PIXEL_ID;
  const openaiToken = process.env.OPENAI_CAPI_ACCESS_TOKEN || '';
  const openaiPixelId = process.env.OPENAI_PIXEL_ID || DEFAULT_OPENAI_PIXEL_ID;

  const tasks = [];

  if (!mapped.meta) {
    tasks.push(Promise.resolve({ platform: 'meta', result: { ok: true, status: 0, detail: 'skipped_browser_only_event' } }));
  } else if (metaToken) {
    const metaBody = buildMetaPayload(input, context);
    const metaUrl = `https://graph.facebook.com/${META_API_VERSION}/${encodeURIComponent(metaPixelId)}/events`;
    tasks.push(
      postJsonWithTimeout(
        metaUrl,
        {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${metaToken}`
        },
        metaBody,
        fetchImpl
      ).then((r) => ({ platform: 'meta', result: r }))
    );
  } else {
    tasks.push(Promise.resolve({ platform: 'meta', result: { ok: true, status: 0, detail: 'skipped_missing_token' } }));
  }

  if (!mapped.tiktok) {
    tasks.push(Promise.resolve({ platform: 'tiktok', result: { ok: true, status: 0, detail: 'skipped_browser_only_event' } }));
  } else if (tiktokToken) {
    const ttBody = buildTikTokPayload(input, context, tiktokPixelId);
    tasks.push(
      postJsonWithTimeout(
        TIKTOK_EAPI_ENDPOINT,
        {
          'Content-Type': 'application/json',
          'Access-Token': tiktokToken
        },
        ttBody,
        fetchImpl
      ).then((r) => ({ platform: 'tiktok', result: r }))
    );
  } else {
    tasks.push(Promise.resolve({ platform: 'tiktok', result: { ok: true, status: 0, detail: 'skipped_missing_token' } }));
  }

  if (!mapped.openai) {
    tasks.push(Promise.resolve({ platform: 'openai', result: { ok: true, status: 0, detail: 'skipped_browser_only_event' } }));
  } else if (openaiToken) {
    const oaiBody = buildOpenAIPayload(input, context);
    const oaiUrl = `${OPENAI_CAPI_ENDPOINT}?pid=${encodeURIComponent(openaiPixelId)}`;
    tasks.push(
      postJsonWithTimeout(
        oaiUrl,
        {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiToken}`
        },
        oaiBody,
        fetchImpl
      ).then((r) => ({ platform: 'openai', result: r }))
    );
  } else {
    tasks.push(Promise.resolve({ platform: 'openai', result: { ok: true, status: 0, detail: 'skipped_missing_token' } }));
  }

  const settled = await Promise.all(tasks);
  const allOk = settled.every((item) => item && item.result && item.result.ok);
  const summary = { ok: allOk, event_id: eventId };
  for (let i = 0; i < settled.length; i++) {
    summary[settled[i].platform] = settled[i].result;
  }

  return res.status(200).json(summary);
}

handler._buildMetaPayload = buildMetaPayload;
handler._buildTikTokPayload = buildTikTokPayload;
handler._buildOpenAIPayload = buildOpenAIPayload;

module.exports = handler;
