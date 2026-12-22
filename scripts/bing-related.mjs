#!/usr/bin/env node
// Bing keyword ideas (US, en-US) for one or more seeds, from GetRelatedKeywords.
//
//   node scripts/bing-related.mjs "mattress topper" "cooling mattress" [--days 90] [--json out.json]
//
// Prints exact-match and broad impressions per related query. Exit codes: 0 ok, 2 no key,
// 3 every seed failed. Reads the key from BING_WEBMASTER_API_KEY or `apikey`; never print it.
import { writeFileSync } from 'node:fs';
const KEY = (process.env.BING_WEBMASTER_API_KEY || process.env.apikey || '').trim();
if (!KEY) { console.log('[bing-related] No Bing key found (BING_WEBMASTER_API_KEY or apikey).'); process.exit(2); }
const args = process.argv.slice(2);
const take = (flag, dflt) => { const i = args.indexOf(flag); return i < 0 ? dflt : args.splice(i, 2)[1]; };
const days = Number(take('--days', 90));
const out = take('--json', '');
if (!args.length) { console.log('Usage: node scripts/bing-related.mjs "<seed>" [...] [--days 90] [--json out.json]'); process.exit(1); }
const iso = (d) => d.toISOString().slice(0, 10);
const end = new Date();
const start = new Date(end - days * 864e5);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const result = {};
let ok = 0;
for (const [i, seed] of args.entries()) {
  if (i) await sleep(3000);
  const url = `https://ssl.bing.com/webmaster/api.svc/json/GetRelatedKeywords?q=${encodeURIComponent(seed)}&country=us&language=en-US&startDate=${iso(start)}&endDate=${iso(end)}&apikey=${encodeURIComponent(KEY)}`;
  let rows = null, why = '';
  for (let t = 0; t < 3 && !rows; t++) {
    if (t) await sleep(5000 * t);
    try {
      const res = await fetch(url);
      const text = await res.text();
      if (res.ok) rows = JSON.parse(text).d || []; else why = `HTTP ${res.status}`;
    } catch { why = 'network or parse error'; }
  }
  if (!rows) { console.log(`\n## ${seed}: failed (${why})`); continue; }
  ok++;
  result[seed] = rows.map((r) => ({ q: r.Query, imp: r.Impressions || 0, broad: r.BroadImpressions || 0 })).sort((a, b) => b.imp - a.imp);
  console.log(`\n## ${seed} (${rows.length} related, last ${days} days)`);
  for (const r of result[seed].slice(0, 40)) console.log(`${String(r.imp).padStart(8)} ${String(r.broad).padStart(8)}  ${r.q}`);
}
if (out) writeFileSync(out, JSON.stringify(result, null, 1) + '\n');
process.exit(ok ? 0 : 3);
