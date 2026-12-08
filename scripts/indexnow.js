#!/usr/bin/env node
/**
 * Auto 28 — IndexNow Instant Crawl Notifier (Bing / ChatGPT Search / Microsoft Copilot)
 * Reads all canonical URLs from sitemap.xml and submits batch to https://api.indexnow.org/indexnow
 *
 * Usage:
 *   npm run indexnow:dry         # Validate key & payload without network request
 *   npm run indexnow             # Submit all 29 URLs from sitemap.xml
 *   node scripts/indexnow.js --url=https://www.auto28.com.vn/vf8
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const HOST = 'www.auto28.com.vn';
const ORIGIN = `https://${HOST}`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

function findIndexNowKey() {
  if (process.env.INDEXNOW_KEY && /^[a-zA-Z0-9-]{8,128}$/.test(process.env.INDEXNOW_KEY.trim())) {
    const key = process.env.INDEXNOW_KEY.trim();
    const expectedPath = path.join(ROOT_DIR, `${key}.txt`);
    if (!fs.existsSync(expectedPath)) {
      throw new Error(`INDEXNOW_KEY set in env, but verification file ${key}.txt is missing at project root.`);
    }
    return key;
  }

  const keyFile = fs.readdirSync(ROOT_DIR).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (!keyFile) {
    throw new Error('No 32-char hex IndexNow key file (<key>.txt) found at project root.');
  }
  const keyFromName = keyFile.replace(/\.txt$/, '');
  const keyFromContent = fs.readFileSync(path.join(ROOT_DIR, keyFile), 'utf8').trim();
  if (keyFromName !== keyFromContent) {
    throw new Error(`Key mismatch: filename "${keyFromName}" !== content "${keyFromContent}".`);
  }
  return keyFromName;
}

function loadSitemapUrls() {
  const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...xml.matchAll(/<loc>(https:\/\/www\.auto28\.com\.vn[^<]*)<\/loc>/g)];
  const urls = [...new Set(matches.map((m) => m[1].trim()))];
  if (!urls.length) {
    throw new Error('No canonical URLs found in sitemap.xml.');
  }
  return urls;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const urlArg = args.find((a) => a.startsWith('--url='));

  const key = findIndexNowKey();
  const keyLocation = `${ORIGIN}/${key}.txt`;
  const urlList = urlArg
    ? [urlArg.slice('--url='.length).trim()]
    : loadSitemapUrls();

  const invalidUrls = urlList.filter((u) => !u.startsWith(`${ORIGIN}/`));
  if (invalidUrls.length) {
    throw new Error(`Invalid host URLs detected: ${invalidUrls.join(', ')}`);
  }

  const payload = {
    host: HOST,
    key: key,
    keyLocation: keyLocation,
    urlList: urlList
  };

  if (dryRun) {
    console.log('✅ IndexNow dry-run PASSED');
    console.log(`   Key file   : ${key}.txt`);
    console.log(`   Key URL    : ${keyLocation}`);
    console.log(`   URLs ready : ${urlList.length}`);
    console.log(`   Sample     : ${urlList.slice(0, 5).join(', ')} ...`);
    return;
  }

  console.log(`🚀 Submitting ${urlList.length} URLs to IndexNow (${INDEXNOW_ENDPOINT})...`);
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const bodyText = await res.text().catch(() => '');
  if (res.status === 200 || res.status === 202) {
    console.log(`✅ IndexNow ACCEPTED (HTTP ${res.status}) — ${urlList.length} URLs submitted.`);
    console.log(`   Verify key file live at: ${keyLocation}`);
  } else {
    console.error(`❌ IndexNow FAILED (HTTP ${res.status}): ${bodyText}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`❌ IndexNow error: ${err.message}`);
  process.exit(1);
});
