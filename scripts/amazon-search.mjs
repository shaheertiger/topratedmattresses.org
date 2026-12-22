#!/usr/bin/env node
// Real Amazon listings for a buyer's guide, through the Creators API.
//
//   node scripts/amazon-search.mjs "cooling mattress topper queen" [count, max 10] [--json out.json]
//   node scripts/amazon-search.mjs --asin B0D3WQC5GX,B0876HX533
//
// Prints ASIN, brand, full title, listing features and image URL. Prices, ratings and review
// counts are left out on purpose: pages never state them. Exit 2 = no credentials, 3 = API error.
import { writeFileSync } from 'node:fs';
import { ApiClient, TypedDefaultApi, SearchItemsRequestContent, GetItemsRequestContent } from 'amazon-creators-api';
const env = (n) => (process.env[n] || '').trim().replace(/^<(.*)>$/, '$1').trim();
const [id, secret, tag] = ['CLIENT_ID', 'CLIENT_SECRET', 'PARTNER_TAG'].map((k) => env(`AMAZON_CREATORS_${k}`));
if (!id || !secret || !tag) { console.log('[amazon] Missing AMAZON_CREATORS_CLIENT_ID / _CLIENT_SECRET / _PARTNER_TAG.'); process.exit(2); }
const args = process.argv.slice(2);
const take = (flag) => { const i = args.indexOf(flag); return i < 0 ? '' : args.splice(i, 2)[1]; };
const out = take('--json');
const asins = take('--asin').split(',').map((s) => s.trim()).filter(Boolean);
if (!asins.length && !args[0]) { console.log('Usage: node scripts/amazon-search.mjs "<keywords>" [count] | --asin A,B'); process.exit(1); }
const client = new ApiClient();
client.credentialId = id;
client.credentialSecret = secret;
client.version = env('AMAZON_CREATORS_VERSION') || '3.1';
client.marketplace = env('AMAZON_CREATORS_MARKETPLACE') || 'www.amazon.com';
const api = new TypedDefaultApi(client);
const resources = ['itemInfo.title', 'itemInfo.byLineInfo', 'itemInfo.features', 'images.primary.medium'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function call(fn) {
  for (let n = 1; ; n++) {
    try { return await fn(); } catch (err) {
      const throttled = (err?.type || err?.body?.type) === 'ThrottleException';
      if (!throttled || n >= 4) throw err;
      await sleep(1100 * 2 ** n);
    }
  }
}
try {
  let items;
  if (asins.length) {
    items = [];
    for (let i = 0; i < asins.length; i += 10) {
      const req = new GetItemsRequestContent();
      Object.assign(req, { partnerTag: tag, itemIds: asins.slice(i, i + 10), resources });
      items.push(...((await call(() => api.getItems(client.marketplace, req)))?.itemsResult?.items || []));
      if (i + 10 < asins.length) await sleep(1100);
    }
  } else {
    const req = new SearchItemsRequestContent();
    Object.assign(req, { partnerTag: tag, keywords: args[0], itemCount: Math.min(10, Number(args[1]) || 10), searchIndex: 'All', resources });
    items = (await call(() => api.searchItems(client.marketplace, req)))?.searchResult?.items || [];
  }
  const rows = items.map((it) => ({
    asin: it.asin,
    brand: it.itemInfo?.byLineInfo?.brand?.displayValue || '',
    title: it.itemInfo?.title?.displayValue || '',
    features: it.itemInfo?.features?.displayValues || [],
    image: it.images?.primary?.medium?.url || '',
  }));
  for (const r of rows) console.log(`\n${r.asin} | ${r.brand}\n${r.title}\n${r.features.map((f) => `  - ${f}`).join('\n')}\n  img ${r.image}`);
  const missing = asins.filter((a) => !rows.some((r) => r.asin === a));
  if (missing.length) console.log(`\nNOT FOUND: ${missing.join(', ')}`);
  console.log(`\n${rows.length} item(s)`);
  if (out) writeFileSync(out, JSON.stringify(rows, null, 1) + '\n');
} catch (err) {
  console.log(`[amazon] API error: ${typeof err?.message === 'string' ? err.message : JSON.stringify(err?.body ?? err)}`);
  process.exit(3);
}
