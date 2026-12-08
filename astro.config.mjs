import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

// Real last-modified dates for the sitemap. Stamping every URL with the build
// time tells crawlers nothing (Bing ignores lastmod when every URL shares one),
// so each page gets the date of its last commit, falling back to the
// `modified` date declared on the page when git history is shallow.
const gitModified = (() => {
  const out = {};
  try {
    const raw = execSync('git log --pretty=format:%x01%cI --name-only --diff-filter=AMR -- src/pages', {
      encoding: 'utf8',
      maxBuffer: 128 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    // In a shallow clone the oldest commit lists every file as added, which
    // would date untouched pages to that commit. Skip it and let those pages
    // fall back to their declared date.
    const shallow = execSync('git rev-parse --is-shallow-repository', { encoding: 'utf8' }).trim() === 'true';
    const blocks = raw.split('\x01').filter(Boolean);
    if (shallow) blocks.pop();
    for (const block of blocks) {
      const [iso, ...files] = block.split('\n').filter(Boolean);
      if (!iso) continue;
      for (const f of files) if (!out[f]) out[f] = iso.trim();
    }
  } catch {
    // no git history available
  }
  return out;
})();

function lastmodFor(slug) {
  const file = slug ? `src/pages/${slug}.astro` : 'src/pages/index.astro';
  if (gitModified[file]) return new Date(gitModified[file]).toISOString();
  if (existsSync(file)) {
    const m = readFileSync(file, 'utf8').match(/modified:\s*"(\d{4}-\d{2}-\d{2})"/);
    if (m) return new Date(`${m[1]}T12:00:00Z`).toISOString();
  }
  return undefined;
}

// Pillar guides get a higher sitemap priority than the 0.5 default.
const priorityGuides = new Set([
  'top-rated-mattresses',
]);

const SITE = 'https://www.topratedmattresses.org';

export default defineConfig({
  site: SITE,
  // Canonical URLs, sitemap entries and internal links all use a trailing slash.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    react(),
    tailwind(),
    sitemap({
      serialize(item) {
        const url = item.url.replace(/\/$/, '');
        const slug = url.slice(SITE.length + 1);
        item.changefreq = slug === '' || slug === 'best-of' ? 'weekly' : 'monthly';
        item.priority = slug === '' ? 1.0 : slug === 'best-of' ? 0.9 : priorityGuides.has(slug) ? 0.9 : slug.startsWith('best-') ? 0.8 : 0.6;
        // The home page and the index list every new guide, so they change on
        // every publish; everything else carries its own last-changed date.
        item.lastmod = slug === '' || slug === 'best-of' ? new Date().toISOString() : lastmodFor(slug);
        return item;
      },
    }),
  ],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
