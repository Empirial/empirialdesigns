// Fetches and summarizes a user-supplied reference website — style/structure
// inspiration for a fresh build, never a scrape-and-clone target (see
// buildReferenceContextText's own comment). Runs server-side in the pipeline,
// called from functions/index.js's createWebsite the same way
// integrations/images/stockPhotos.js's fetchPhotos is: null/[] on any
// failure, never throws, never holds up a whole site generation over one
// slow or broken URL.
//
// This is the first capability in this codebase that fetches an arbitrary
// user-supplied URL from inside the Cloud Function's own network context —
// every other outbound fetch (GitHub, DeepSeek, Unsplash/Pexels, Google
// APIs) targets a fixed, trusted host. isBlockedUrl below is a real,
// required guard, not defense-in-depth: without it, this endpoint would let
// any authenticated user probe internal network addresses (including the
// cloud metadata endpoint) from the server's own network context. It's a
// pragmatic v1 — hostname-string matching, not a DNS-resolve + IP-range
// check — so it doesn't catch DNS rebinding (a hostname that resolves to a
// private IP only at request time). Good enough to block the obvious cases
// (localhost, 127.0.0.1, 169.254.169.254, RFC1918 ranges) without the extra
// complexity of a manual DNS resolution step; worth hardening if this ever
// takes unauthenticated traffic.
const fetch = require('node-fetch');
const cheerio = require('cheerio');

const FETCH_TIMEOUT_MS = 8000;
const MAX_CONTENT_LENGTH_BYTES = 3 * 1024 * 1024; // 3MB, checked via Content-Length before reading the body
const MAX_TEXT_LENGTH_CHARS = 300_000; // hard slice after reading, for a server that lies about Content-Length
const MAX_REDIRECTS = 3;

const BLOCKED_HOSTNAME_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^169\.254\./, // includes the cloud metadata endpoint, 169.254.169.254
  /^10\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^192\.168\./,
  /^\[?::1\]?$/,
  /^0\.0\.0\.0$/,
];

function isBlockedUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch (e) {
    return true; // not a real URL at all
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return true;
  return BLOCKED_HOSTNAME_PATTERNS.some((p) => p.test(parsed.hostname));
}

// Manual redirect handling (redirect: 'manual', not node-fetch's default
// 'follow') so every hop gets re-validated against isBlockedUrl — a page
// that passes the initial check but 302s to an internal address is the
// obvious way to defeat a naive one-time hostname check, so this closes
// that specific bypass rather than just checking the URL the caller typed.
async function fetchHtmlSafely(startUrl) {
  let currentUrl = startUrl;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    if (isBlockedUrl(currentUrl)) return null;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    let res;
    try {
      res = await fetch(currentUrl, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; EmpirialBot/1.0; +https://empirialdesigns.web.app)' },
        redirect: 'manual',
      });
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timer);
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (!location) return null;
      try {
        currentUrl = new URL(location, currentUrl).toString();
      } catch (e) {
        return null;
      }
      continue; // re-validated against isBlockedUrl at the top of the loop
    }

    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return null;
    const contentLength = Number(res.headers.get('content-length') || 0);
    if (contentLength > MAX_CONTENT_LENGTH_BYTES) return null;

    const text = await res.text();
    return text.slice(0, MAX_TEXT_LENGTH_CHARS);
  }
  return null; // too many redirects
}

// cheerio parses the raw markup — it does not execute JavaScript. A
// client-rendered SPA reference site will summarize as near-empty (a title
// and not much else). That's an expected limitation of a fast, no-browser
// parser, not a bug to chase — a real headless-render fallback would mean
// launching Chromium (see functions/preview.js) per reference URL, which is
// a much heavier cost for a feature whose fetch must never hold up a build.
function extractSummary(html, url) {
  const $ = cheerio.load(html);
  $('script, style, noscript').remove();

  const title = ($('title').first().text() || $('meta[property="og:title"]').attr('content') || '').trim().slice(0, 200);
  const description = ($('meta[name="description"]').attr('content') || $('meta[property="og:description"]').attr('content') || '').trim().slice(0, 300);

  const headings = [];
  $('h1, h2').each((_, el) => {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text && headings.length < 8) headings.push(text.slice(0, 100));
  });

  const navLabels = [];
  $('nav a').each((_, el) => {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text) navLabels.push(text.slice(0, 40));
  });

  const sectionCountHint = $('section').length;
  const bodySample = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 200);

  return {
    url,
    title,
    description,
    headings,
    navLabels: [...new Set(navLabels)].slice(0, 12),
    sectionCountHint,
    bodySample,
  };
}

/**
 * @param {string} url
 * @returns {Promise<{url,title,description,headings:string[],navLabels:string[],sectionCountHint:number,bodySample:string}|null>}
 *   null on ANY failure — bad URL, blocked host, non-2xx, non-HTML, too many
 *   redirects, oversized response, timeout, or a parse error. Never throws.
 */
async function fetchReferenceSite(url) {
  try {
    if (typeof url !== 'string' || !url.trim()) return null;
    const trimmed = url.trim();
    const html = await fetchHtmlSafely(trimmed);
    if (!html) return null;
    return extractSummary(html, trimmed);
  } catch (e) {
    console.error('referenceSite.fetchReferenceSite failed:', e && e.message);
    return null;
  }
}

// Deterministic prose assembly — no LLM call, same "assemble a sentence from
// structured fields" pattern as 05-agent-loop/coders/runCoder.js's
// businessProfileNote(). Goal Setter reads this exactly like any other
// free-text signal in rawInput; interpreting what it implies about business
// type/tone/section choices is its job, not a second agent's. The explicit
// "do not copy this text verbatim" instruction matters: per CLAUDE.md, a
// reference here is inspiration/context, never a template to clone — unlike
// a human-supplied reference IMAGE (a different, existing workflow that IS
// meant to be matched pixel-for-pixel), this is free-text signal about
// tone/structure for an AI-authored build.
function buildReferenceContextText(summaries) {
  const valid = (summaries || []).filter(Boolean);
  if (valid.length === 0) return '';
  const lines = valid.map((s) => {
    const parts = [];
    if (s.title) parts.push(`titled "${s.title}"`);
    if (s.description) parts.push(`described as "${s.description}"`);
    if (s.headings.length) parts.push(`emphasizes: ${s.headings.join(', ')}`);
    if (s.navLabels.length) parts.push(`navigation suggests sections: ${s.navLabels.join(', ')}`);
    if (s.sectionCountHint) parts.push(`roughly ${s.sectionCountHint} page sections`);
    return `- ${s.url}${parts.length ? ' — ' + parts.join('; ') : ' (could not be read — likely a JavaScript-rendered page)'}`;
  });
  return `Reference site${valid.length > 1 ? 's' : ''} for style/structure inspiration (do not copy this text verbatim, use it as a signal for tone and section choices):\n${lines.join('\n')}`;
}

module.exports = { fetchReferenceSite, buildReferenceContextText };
