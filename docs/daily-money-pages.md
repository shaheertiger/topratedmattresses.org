# Daily run: 2 Amazon money pages from Bing data

Owner's request (22 Dec 2026): write 2 money pages every day, pull the Bing API and do the keyword
research daily, Amazon products only, double down on what Bing likes and change what Bing does not like.
Google is not used for decisions.

## 0. Branch
Work on `claude/laughing-mccarthy-97bj64`: `git fetch origin main claude/laughing-mccarthy-97bj64`,
check it out from origin, merge `origin/main`. Then `npm ci`. If today's run is already in
`docs/daily-log.md`, stop and say so. Finished work goes to `main` as described in "Publishing" below.
Do not open a pull request.

## 1. Bing pull (required, first)
`node scripts/bing-report.mjs` (key in env `apikey`; never print, log or commit any key).
If it exits 2 or 3, publish nothing and report the exact message. Bing lags 1-3 days: name the latest day.
The site launched 8 Dec 2026, so numbers are small: one or two clicks are not a trend.

Sort the pages:
- **LIKES**: clicks, or impressions rising, or average position 1-10.
- **DOES NOT LIKE**: 30+ impressions with 0 clicks, position 8-30, or no impressions 21+ days after publishing.

## 2. Keyword research (Bing only)
`node scripts/bing-related.mjs "<seed>" ...` with 4-8 seeds from the LIKES pages and queries, plus the
product categories below; then `node scripts/bing-keyword-volume.mjs "X" "best X" ...`.
Save the raw output as `research/bing/<date>-keywords.json`.
Categories (sleep products sold on Amazon): mattresses by sleeper, size, type and budget; toppers;
protectors and encasements; pads; pillows; adjustable bases; bed frames and foundations; futon,
floor, trundle, RV and air mattresses; sheets and cooling bedding.

## 3. Pick 2 money pages
Each needs all of these:
- A buying query ("best X", "best X for Y") with Bing volume. Write the number down.
- Next to a page or query Bing likes when there is one; otherwise the best volume this new site can
  realistically win. Prefer specific phrases over broad head terms.
- No existing page targets it (check slugs, titles and `tags[0]` in `src/pages/`).
- At least 5 real Amazon products (3 for a narrow niche) found with `node scripts/amazon-search.mjs`.
  Fewer means another topic. If Amazon's API fails, write no new page; do step 5 only and report it.

If only one topic qualifies, publish one and say why.

## 4. Write
Model page: `src/pages/best-mattress-for-side-sleepers.astro` (same components, schema and section order).
- Title `{N} Best {Keyword} in {Year}: {hook}`, 44-62 characters, query in the first 5 words.
- Description 105-160 characters, answer first. First 2-3 sentences answer the query and name the top pick.
- Quick picks, ranked reviews, comparison table, how to choose, common mistakes, 6-9 FAQs worded as
  real Bing queries, bottom line. 2,500+ words of page body, no padding.
- **Amazon only.** Every pick is a listing you opened through the API. Match brand, model and size to the
  listing title. Put the ASIN in `src/data/product-asins.json` and the image in
  `src/data/product-images.json`. No links to other stores.
- Specs come from the listing ("per the listing") or the maker's own page that you opened. Leave out
  what you cannot confirm. Include real drawbacks and who should skip each pick.
- **Never** claim testing or first-hand use, and never state a price, star rating, review count, or
  "owners say" claim that you did not read in a source. Health facts need a source you opened.
- Pick on fit for the reader, not commission. Original wording; never copy The Honest Reviewers' pages.

Wire in: an entry in `src/data/guides.ts`, 3+ in-paragraph links from related pages using the new page's
exact query as anchor, links from the new page to its siblings and a `best-*` page, and `nav.ts` for main pages.

## 5. Double down and change
- **Double down**: for the top 1-2 LIKES pages, add in-paragraph links from related pages with the exact
  Bing query as anchor, and answer any Bing query the page shows for but does not cover.
- **Change**: for 1-3 DOES NOT LIKE pages, rewrite the title and description query-first with the answer and a
  number, make the first sentence answer the query, and add the real Bing queries as H2s or FAQs. Leave
  a title alone if it changed in the last 14 days (`git log -p` on the file). Never delete a page or change a URL.

## 6. Gates
`npm run build`, `npm run validate:new`, `node scripts/structure-check.mjs <new slugs>`, then
`node scripts/amazon-search.mjs --asin <all new ASINs>` and read every title against its product name. Look at
each new page once in the browser at phone and desktop width. Fix failures; never weaken a check. Drop a
page that cannot pass.

## 7. Save and report
Add an entry to `docs/daily-log.md`, commit, and push to `claude/laughing-mccarthy-97bj64`.

### Publishing
The live site deploys from `main` (Cloudflare Workers Builds; IndexNow then runs by itself).
Status: **approved by the owner on 22 Dec 2026 ("Publish to main daily")**. Only when every gate in step 6 passes:
1. `git fetch origin main`, merge `origin/main` into the branch; if that brought anything in, run the gates again.
2. Push the branch, then `git push origin HEAD:main`. Never force. If it is rejected, repeat from 1.
3. Wait for the Cloudflare deploy, then check that each new and changed URL returns 200 on
   https://www.topratedmattresses.org and shows the new title. If it is not live after 15 minutes, report it.
If a gate fails and cannot be fixed, push nothing to `main` and say why.

Report in under 12 lines: Bing impressions and clicks against the previous period with the latest day
covered, what Bing likes, what it does not and what was changed, the 2 pages (URL, keyword, volume, number of
Amazon products), gate results, and whether they are live.
