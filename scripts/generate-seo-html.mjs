// Build-time static SEO pages for the province landing routes.
//
// This is a client-rendered SPA (Vite + React Router, no SSR) — a crawler
// has to execute JS before it sees any route-specific content, which is
// slower and less reliable than getting real HTML on the first response.
// This script runs after `vite build` (wired as the "postbuild" npm
// script) and, for each province route, writes dist/<slug>/index.html: a
// copy of the built index.html with its <title>, <meta description>,
// <meta keywords>, canonical link, OG/Twitter tags, and JSON-LD swapped
// for that route's own — via plain string templating, using the exact
// same PROVINCES data the React page renders from (src/features/marketing/
// data/provinces.mjs), so the two can't drift apart.
//
// An earlier version of this script rendered each route in headless
// Chromium (Playwright) to capture full server-rendered markup. That
// worked locally but silently produced nothing when the build ran on
// Vercel, because Vercel's build image doesn't have a browser binary
// installed (`npm install` alone doesn't fetch Playwright's browsers —
// that needs a separate `playwright install` step Vercel doesn't run).
// Template substitution has no such dependency, so it works identically
// on every host. The tradeoff is it only fixes <head> metadata, not the
// prerendered <body> a browser-based approach would give — a real user
// still gets the full page instantly via client-side React either way,
// and Google does execute JS for CSR body content; the <head> tags are
// the piece that otherwise never appeared before JS ran.
//
// Best-effort: any failure here logs and exits 0 rather than failing the
// build — the SPA in dist/ is fully valid without it.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROVINCES } from '../src/features/marketing/data/provinces.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');

const SITE = 'https://empirialdesigns.co.za';

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function stampHead(template, { title, description, keywords, url, jsonLd }) {
  let html = template;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(keywords)}" />`,
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );

  // Swap the homepage ProfessionalService JSON-LD for a route-specific one,
  // rather than appending a second block search engines would have to
  // reconcile. The id matches useSeo()'s JSON_LD_ID (seo.ts) so that once
  // client JS takes over, it replaces this block instead of duplicating it.
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="route-json-ld">\n${JSON.stringify(jsonLd)}\n</script>`,
  );

  return html;
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await readFile(templatePath, 'utf8');

  for (const copy of PROVINCES) {
    const url = `${SITE}/${copy.slug}`;
    const html = stampHead(template, {
      title: copy.metaTitle,
      description: copy.metaDescription,
      keywords: copy.metaKeywords,
      url,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'EMPIRIAL',
        url,
        telephone: '+27651859143',
        areaServed: copy.province,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Makhado',
          addressRegion: 'Limpopo',
          addressCountry: 'ZA',
        },
      },
    });

    const outDir = path.join(distDir, copy.slug);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, 'index.html'), html, 'utf8');
    console.log(`[seo-html] wrote ${path.relative(root, path.join(outDir, 'index.html'))}`);
  }
}

main().catch((err) => {
  console.error('[seo-html] skipped — build output in dist/ is still valid without it.');
  console.error(err);
  process.exit(0);
});
