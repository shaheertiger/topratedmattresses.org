# Top Rated Mattresses

Source for https://www.topratedmattresses.org: a research-based mattress buying-guide site.
Built on the same framework and Bing playbook as The Honest Reviewers (Astro, static output),
hosted on Cloudflare Workers with static assets.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server |
| `npm run build` | Validators, interlinks, `astro build`, Markdown twins, llms.txt (and IndexNow on production CI builds) |
| `npm run cf:dev` | Serve the built `dist/` through the Worker locally (`wrangler dev`) |
| `npm run deploy` | Build and `wrangler deploy` by hand (CI normally does this) |

## Hosting (Cloudflare Workers Builds)

- Build command `npm run build`, deploy command `npx wrangler deploy`, root `/`.
- `wrangler.jsonc` serves `dist/` and runs `worker/index.js` first. The Worker handles the
  apex to www 301, trailing-slash 301s, Markdown twins (`/page.md`, `Accept: text/markdown`,
  AI bots), `/api/md/*` and the headers on llms.txt / llms-full.txt / ai.txt.
- IndexNow submits after builds where `WORKERS_CI=1` and the branch is `main`
  (override with the `INDEXNOW_BRANCH` build variable). The key file is in `public/`.

## Adding a page

1. Write `src/pages/<slug>.astro` on the THR article template (2,500+ words, see the validators).
2. Add it to `src/data/guides.ts`, and to `src/data/nav.ts` if it belongs in the menu.
3. `npm run build` must pass.

Keyword research uses the Bing Webmaster API: `node scripts/bing-keyword-volume.mjs "query" ...`
with the key in `BING_WEBMASTER_API_KEY` or `apikey`. The daily money-page run is in `docs/daily-money-pages.md`.
