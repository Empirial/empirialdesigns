// Build-time static homepage content for crawlers.
//
// The site is a client-rendered SPA, so the raw HTML that Google (or any
// plain fetch) gets for "/" used to be an empty <div id="root"></div>:
// no H1, no headings, no text. scripts/prerender.mjs was meant to fix that,
// but it needs a Playwright browser that the Vercel build image doesn't
// have, so it always skips there.
//
// This script needs no browser. It runs after `vite build` and:
//   1. copies the untouched SPA shell to dist/spa.html. vercel.json rewrites
//      every route without a real file to /spa.html, so other pages
//      (/services, /web-design-limpopo, ...) keep getting the plain shell
//      and never show homepage text.
//   2. writes the homepage's real headings and copy into the #root of
//      dist/index.html, which Vercel serves only for "/".
//
// Visitors see this text only until the JS bundle loads; React's
// createRoot().render() then replaces the contents of #root as normal.
//
// Unlike prerender.mjs this fails the build on error, because vercel.json
// depends on dist/spa.html existing. A failed build leaves the current
// production deployment live.
//
// Keep the text in step with src/features/marketing/pages/PublicHome.tsx.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const shellPath = path.join(distDir, 'spa.html');

const EMPTY_ROOT = '<div id="root"></div>';

const services = [
  ['Web Development', 'Business websites and online stores.'],
  ['App Development', 'Android and iOS apps for your customers.'],
  ['AI Automation', 'Smart tools that save your team time.'],
  ['Custom Software', 'Dashboards and systems for your business.'],
];

const link = 'color:#fff;text-decoration:underline;text-underline-offset:3px';
const h2 = 'font-size:28px;line-height:1.1;letter-spacing:-0.02em;margin:40px 0 12px';

const staticHome = `<div id="root"><main style="min-height:100vh;background:#07060b;color:#fff;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;padding:48px 24px;line-height:1.6">
<div style="max-width:960px;margin:0 auto">
<p style="font-size:15px;font-weight:600;letter-spacing:.32em;margin:0 0 48px">EMPIRIAL</p>
<p style="font-size:13px;opacity:.8;margin:0">Web, app and software studio</p>
<h1 style="font-size:64px;line-height:.95;letter-spacing:-0.045em;margin:16px 0 0">Ideas to Reality</h1>
<p style="font-size:19px;max-width:520px;opacity:.9">We design, build and grow websites, apps and software for South African businesses.</p>
<p><a href="/portfolio" style="${link}">View our work</a> &middot; <a href="https://wa.me/27651851943" style="${link}">Chat on WhatsApp</a></p>
<h2 style="${h2}">Built in Limpopo, made for business</h2>
<p style="max-width:560px;opacity:.85">Empirial Designs is a web, app and software engineering studio in Makhado. We build websites, mobile apps and custom systems that help businesses run and grow.</p>
<h2 style="${h2}">What We Offer</h2>
<ul style="padding-left:20px;opacity:.85">
${services.map(([title, text]) => `<li><h3 style="font-size:17px;margin:12px 0 0">${title}</h3><p style="margin:2px 0 0">${text}</p></li>`).join('\n')}
</ul>
<p><a href="/services" style="${link}">Explore all services</a></p>
<h2 style="${h2}">Featured Creations</h2>
<p style="opacity:.85">Real products we designed and built for real businesses.</p>
<p><a href="/work" style="${link}">Project reviews</a></p>
<h2 style="${h2}">See what yours could look like</h2>
<p style="opacity:.85">Sample sites we built to show our work. Open one, click around, then tell us which style you like.</p>
<p style="opacity:.85;margin-top:40px"><a href="/about" style="${link}">About</a> &middot; <a href="/contact" style="${link}">Contact</a> &middot; <a href="/web-design-limpopo" style="${link}">Web design in Limpopo</a> &middot; <a href="mailto:info@empirialdesigns.co.za" style="${link}">info@empirialdesigns.co.za</a></p>
</div>
</main></div>`;

const html = await readFile(indexPath, 'utf8');
if (!html.includes(EMPTY_ROOT)) {
  throw new Error(`[static-home] ${EMPTY_ROOT} not found in dist/index.html`);
}

await writeFile(shellPath, html, 'utf8');
await writeFile(indexPath, html.replace(EMPTY_ROOT, staticHome), 'utf8');
console.log('[static-home] wrote dist/spa.html (SPA shell) and homepage text into dist/index.html');
