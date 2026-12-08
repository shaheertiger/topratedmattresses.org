#!/usr/bin/env node
// Builds src/data/interlinks.json, the site's internal-link plan:
//
//   pillarOf  every supporting article -> the buyer's guide it feeds. Taken from the
//             article's sticky CTA when it names a guide (the scaffolder always sets
//             one), otherwise the most topically similar guide.
//   more      every article -> the six links its "More in …" block shows: its guide
//             first, then the closest pages by topic, keeping the hand-picked links
//             that still fit and dropping the ones that do not (a Ryobi review used
//             to send readers to back shavers).
//   cluster   every guide -> its supporting articles that no other block on the
//             guide already links to, so a guide reaches every page in its cluster.
//   planQuestions  guides whose PlanTheJob box lists their questions.
//
// MoreInCategory.astro renders `more` and `cluster`; cluster-report.mjs uses
// `pillarOf` when an article has no sticky CTA. Runs as part of `npm run build`.
//
//   node scripts/build-interlinks.mjs           # write the file
//   node scripts/build-interlinks.mjs --report  # also print what changed and why
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadPages, isPillar } from './cluster-report.mjs';
import { buildModel } from './topic-model.mjs';

const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'src', 'data', 'interlinks.json');
const REPORT = process.argv.includes('--report');

const MORE_SIZE = 6; // two rows of three cards
const MAX_MORE = 9;
const EXTRA_MORE = 3; // strong-match siblings added after the block (owner, Nov 30)
// "best-" pages that answer a timing question rather than recommend products.
const NOT_A_GUIDE = new Set([]);
// Articles with no sticky CTA whose closest guide by wording is the wrong one.
const PILLAR_OVERRIDES = {};
// Pages too unlike the rest of the site in wording for the model to place, linked
// from the pages a reader would actually come from (host -> targets).
const MANUAL_LINKS = {};
// Below this similarity a guide is not a confident home for an article.
const MIN_PILLAR_SIM = 0.2;

const pages = loadPages();
const source = new Map(pages.map((p) => [p.slug, p.source]));
const model = buildModel(pages);
const { sim, shared, meta } = model;
// Links an editor or a review judged off-topic (from -> [to]). They are left out of
// every generated block, and dropped from hand-picked "More in" lists.
const BLOCKLIST = JSON.parse(readFileSync(join(import.meta.dirname, 'link-blocklist.json'), 'utf8'));
const slugs = [...meta.keys()];
const guides = new Set(slugs.filter((s) => isPillar(s) && !NOT_A_GUIDE.has(s)));

// ---------------------------------------------------------------------------
// Reading the pages
// ---------------------------------------------------------------------------

// The `const moreInCategory = [...]` array: its span in the source and its links.
function handMore(src) {
  const start = src.search(/const moreInCategory\s*(:[^=]*)?=\s*\[/);
  if (start === -1) return { span: null, links: [] };
  let i = src.indexOf('[', start);
  let depth = 0;
  let inStr = null;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (c === '\\') i++;
      else if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') inStr = c;
    else if (c === '[') depth++;
    else if (c === ']' && --depth === 0) break;
  }
  const body = src.slice(start, i + 1);
  const links = [...body.matchAll(/\{[^{}]*\}/g)].map((m) => {
    const get = (k) => (m[0].match(new RegExp(`["']?${k}["']?\\s*:\\s*(["'])((?:\\\\.|(?!\\1).)*)\\1`)) || [])[2];
    const url = get('url') || '';
    return { title: (get('title') || '').replace(/\\(.)/g, '$1'), slug: url.replace(/^\/|\/$/g, '') };
  }).filter((l) => l.title && meta.has(l.slug));
  return { span: [start, i + 1], links };
}

const LINK_RE = /(?:href|url|link)\s*[:=]\s*["'`]\/([a-z0-9-]+)\/["'`]/g;
// Pages a page links to anywhere outside its moreInCategory array.
function linkedElsewhere(slug) {
  const src = source.get(slug);
  const { span } = handMore(src);
  const rest = span ? src.slice(0, span[0]) + src.slice(span[1]) : src;
  return new Set([...rest.matchAll(LINK_RE)].map((m) => m[1]).filter((t) => t !== slug && meta.has(t)));
}

// "7 Best Deck Stains (2026): Tested" -> "7 Best Deck Stains"; keeps a question whole.
function shortTitle(slug) {
  const t = meta.get(slug).title.replace(/\s*\(?\b(in )?20\d\d\)?/g, '').trim();
  const q = t.indexOf('?');
  return (q > 0 ? t.slice(0, q + 1) : t.split(/:\s| — | \| /)[0]).trim();
}

// ---------------------------------------------------------------------------
// 1. Which guide does each article feed?
// ---------------------------------------------------------------------------
const pillarOf = {};
const ctaOf = (src) => (src.match(/stickyCta=\{\{[\s\S]*?link:\s*"\/([a-z0-9-]+)\/"/) || [])[1];
for (const slug of slugs) {
  if (guides.has(slug)) continue;
  if (slug in PILLAR_OVERRIDES) {
    if (PILLAR_OVERRIDES[slug]) pillarOf[slug] = PILLAR_OVERRIDES[slug];
    continue;
  }
  const cta = ctaOf(source.get(slug));
  if (cta && guides.has(cta)) {
    pillarOf[slug] = cta;
    continue;
  }
  // A guide the article already links to is a better home than an equally close
  // stranger, so give those a nudge before picking the closest.
  const linked = linkedElsewhere(slug);
  const [best] = [...guides]
    .filter((g) => !BLOCKLIST[slug]?.includes(g))
    .map((g) => [g, sim(slug, g) * (linked.has(g) ? 1.3 : 1)])
    .sort((a, b) => b[1] - a[1]);
  if (best && best[1] >= MIN_PILLAR_SIM) pillarOf[slug] = best[0];
}

const spokesOf = new Map([...guides].map((g) => [g, []]));
for (const [spoke, guide] of Object.entries(pillarOf)) spokesOf.get(guide)?.push(spoke);

// ---------------------------------------------------------------------------
// 2. The "More in …" block for every page
// ---------------------------------------------------------------------------
const family = (slug) => (guides.has(slug) ? slug : pillarOf[slug]);
const elsewhere = new Map(slugs.map((s) => [s, linkedElsewhere(s)]));
const blocked = (from, to) => BLOCKLIST[from]?.includes(to);

function score(from, to) {
  let s = sim(from, to);
  const f = family(from);
  if (f && family(to) === f) s *= 1.4; // same cluster: siblings, or guide <-> spoke
  if (elsewhere.get(from).has(to)) s *= 0.7; // already linked on the page
  return s;
}
// A computed link has to share real topic words, not one accident of wording.
const related = (a, b, s) => s >= 0.4 || (s >= 0.1 && shared(a, b) >= 2);

const more = {};
const changes = [];
for (const slug of slugs) {
  const hand = handMore(source.get(slug)).links.filter((l) => !blocked(slug, l.slug));
  const titles = new Map(hand.map((l) => [l.slug, l.title]));
  // Room for the guide, two close matches and every hand-picked link that still
  // fits, between two and three rows of cards.
  let size = Math.min(MAX_MORE, Math.max(MORE_SIZE, hand.length + 3));
  const picked = [];
  const take = (t) => {
    if (t && t !== slug && meta.has(t) && !blocked(slug, t) && !picked.includes(t) && picked.length < size) picked.push(t);
  };
  const ranked = slugs
    .filter((t) => t !== slug)
    .map((t) => [t, score(slug, t)])
    .filter(([t, s]) => related(slug, t, s))
    .sort((a, b) => b[1] - a[1]);

  take(pillarOf[slug]); // a supporting article always offers its guide
  for (const [t, s] of ranked.slice(0, 2)) if (s >= 0.25) take(t);
  for (const l of hand) take(l.slug);
  // Thin topics get a shorter block rather than a weak match.
  for (const [t, s] of ranked) if (s >= 0.2) take(t);
  // Owner, Nov 30: top-ranking pages carry 25-45 internal links. Keep the block above
  // exactly as it was and add up to EXTRA_MORE close siblings on top, held to a stronger
  // match so longer blocks never pick up pages that only share a word ("heat gun" /
  // "heat pump dryer").
  size = Math.min(MAX_MORE + EXTRA_MORE, picked.length + EXTRA_MORE);
  for (const [t, s] of ranked) if (s >= 0.35 && shared(slug, t) >= 2) take(t);

  more[slug] = picked.map((t) => ({ title: titles.get(t) || shortTitle(t), url: `/${t}/` }));

  if (REPORT) {
    const all = handMore(source.get(slug)).links.map((l) => l.slug);
    const dropped = all.filter((t) => !picked.includes(t));
    const added = picked.filter((t) => !all.includes(t));
    if (dropped.length) changes.push(`${slug}: dropped ${dropped.join(', ')}`);
    if (added.length) changes.push(`${slug}: added ${added.join(', ')}`);
  }
}

// ---------------------------------------------------------------------------
// 3. Make sure every page is reachable from a few close neighbours
// ---------------------------------------------------------------------------
const inbound = new Map(slugs.map((s) => [s, new Set()]));
const recount = () => {
  for (const set of inbound.values()) set.clear();
  for (const s of slugs) {
    for (const t of elsewhere.get(s)) inbound.get(t)?.add(s);
    for (const l of more[s]) inbound.get(l.url.slice(1, -1))?.add(s);
  }
};
recount();
const MIN_INBOUND = 3;
for (const slug of slugs) {
  if (inbound.get(slug).size >= MIN_INBOUND) continue;
  const hosts = slugs
    .filter((h) => h !== slug && !inbound.get(slug).has(h) && !blocked(h, slug))
    .map((h) => [h, sim(h, slug)])
    .filter(([h, s]) => s >= 0.2 && related(h, slug, s))
    .sort((a, b) => b[1] - a[1]);
  for (const [host] of hosts) {
    if (inbound.get(slug).size >= MIN_INBOUND) break;
    const list = more[host];
    const entry = { title: shortTitle(slug), url: `/${slug}/` };
    if (list.length >= MAX_MORE + EXTRA_MORE) {
      // Replace the host's weakest link, never its guide (always first), and only
      // one the target can spare without dropping under the minimum itself.
      const weakest = list.slice(1).reduce((w, l) => (score(host, l.url.slice(1, -1)) < score(host, w.url.slice(1, -1)) ? l : w));
      if (inbound.get(weakest.url.slice(1, -1)).size <= MIN_INBOUND) continue;
      inbound.get(weakest.url.slice(1, -1)).delete(host);
      list[list.indexOf(weakest)] = entry;
    } else list.push(entry);
    inbound.get(slug).add(host);
    if (REPORT) changes.push(`${host}: now links /${slug}/ (had ${inbound.get(slug).size - 1} inbound)`);
  }
}
for (const [host, targets] of Object.entries(MANUAL_LINKS)) {
  for (const t of [host, ...targets]) if (!more[t]) throw new Error(`MANUAL_LINKS names a page that does not exist: ${t}`);
  const list = more[host];
  // When the block is full, each manual link takes the next slot up from the end, so
  // a second manual link never overwrites the first (slot 0, the guide, is kept).
  let slot = list.length - 1;
  for (const t of targets) {
    if (list.some((l) => l.url === `/${t}/`)) continue;
    const entry = { title: shortTitle(t), url: `/${t}/` };
    if (list.length < MAX_MORE + EXTRA_MORE) list.push(entry);
    else if (slot > 0) list[slot--] = entry;
  }
}
recount();

// ---------------------------------------------------------------------------
// 4. Every guide links to every article in its cluster
// ---------------------------------------------------------------------------
const cluster = {};
for (const [guide, spokes] of spokesOf) {
  const shown = new Set([...elsewhere.get(guide), ...more[guide].map((l) => l.url.slice(1, -1))]);
  const missing = spokes
    .filter((s) => !shown.has(s) && !BLOCKLIST[guide]?.includes(s))
    .sort((a, b) => sim(guide, b) - sim(guide, a));
  if (missing.length) cluster[guide] = missing.map((s) => ({ title: shortTitle(s), url: `/${s}/` }));
}

// Guides whose "Before You Buy" box lists their questions; MoreInCategory skips
// those links there rather than show them twice.
const planQuestions = slugs.filter((s) => /<PlanTheJob\s*\/>/.test(source.get(s))).sort();

const sortKeys = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
// ---------------------------------------------------------------------------
// 5. Frozen pages keep the blocks they already have
// ---------------------------------------------------------------------------
// scripts/frozen-pages.json lists pages the owner does not want changed (the top 40 by
// 30-day pageviews). Their "More in" and cluster blocks are carried over from the last
// interlinks.json, dropping only links to pages that no longer exist, so new pages and
// link changes elsewhere never alter them.
const FROZEN = new Set(JSON.parse(readFileSync(join(import.meta.dirname, 'frozen-pages.json'), 'utf8')).pages);
let previous = { more: {}, cluster: {} };
try { previous = JSON.parse(readFileSync(OUT, 'utf8')); } catch { /* first run */ }
const live = (list) => list.filter((l) => meta.has(l.url.slice(1, -1)));
for (const slug of FROZEN) {
  if (previous.more?.[slug] && more[slug]) more[slug] = live(previous.more[slug]);
  if (previous.cluster?.[slug]) cluster[slug] = live(previous.cluster[slug]);
  else if (cluster[slug] && previous.more?.[slug]) delete cluster[slug];
}

writeFileSync(OUT, JSON.stringify({ pillarOf: sortKeys(pillarOf), more: sortKeys(more), cluster: sortKeys(cluster), planQuestions }, null, 2) + '\n');

const weak = slugs.filter((s) => inbound.get(s).size < MIN_INBOUND);
const unhomed = slugs.filter((s) => !guides.has(s) && !pillarOf[s]);
console.log(
  `[interlinks] ${slugs.length} pages, ${Object.keys(pillarOf).length} assigned to ${guides.size} guides, ` +
  `${Object.values(cluster).flat().length} cluster links added to ${Object.keys(cluster).length} guides, ` +
  `${weak.length} page(s) under ${MIN_INBOUND} inbound links${unhomed.length ? `, ${unhomed.length} with no guide` : ''}.`
);
if (REPORT) {
  console.log(`\nWith no confident guide: ${unhomed.join(', ') || 'none'}`);
  console.log(`Still under ${MIN_INBOUND} inbound links: ${weak.map((s) => `${s} (${inbound.get(s).size})`).join(', ') || 'none'}`);
  console.log(`\n${changes.length} change(s):`);
  for (const c of changes) console.log(`  ${c}`);
}
