// Real stock photography for generated sites — replaces the grey placehold.co
// fills for image tokens (see 04-tool-execution/templates.js assetFallback and
// docs/MULTI_AGENT_ORCHESTRATION.md). Runs server-side in the pipeline; the
// URLs it returns are hotlinked straight into the generated component's
// `src="..."` (Unsplash and Pexels both permit hotlinking their CDN), so
// nothing is downloaded or stored.
//
// Provider order: Unsplash (UNSPLASH_ACCESS_KEY) -> Pexels (PEXELS_API_KEY) ->
// [] (the caller then keeps the placehold.co fallback). Set STOCK_PHOTO_PROVIDER
// to 'unsplash' or 'pexels' to force one; 'none' disables the feature.
//
// Attribution: Unsplash's API terms require crediting the photographer and
// linking back with a utm_source. fetchPhotos returns { credit, creditUrl }
// per photo; runCoder.js threads those to the footer coder so a real credit
// line renders when any stock photo was used.
const fetch = require('node-fetch');

const UNSPLASH_UTM = 'utm_source=empirialdesigns&utm_medium=referral';

function activeProvider() {
  const forced = (process.env.STOCK_PHOTO_PROVIDER || '').toLowerCase();
  if (forced === 'none') return null;
  if (forced === 'unsplash') return process.env.UNSPLASH_ACCESS_KEY ? 'unsplash' : null;
  if (forced === 'pexels') return process.env.PEXELS_API_KEY ? 'pexels' : null;
  if (process.env.UNSPLASH_ACCESS_KEY) return 'unsplash';
  if (process.env.PEXELS_API_KEY) return 'pexels';
  return null;
}

function isEnabled() {
  return activeProvider() !== null;
}

// AbortController-based timeout — one shot, no retry. A slow or failing image
// API must never hold up (or fail) a whole site generation; the caller just
// keeps the placeholder on an empty return.
async function getJson(url, headers, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

const ORIENTATION_ALIASES = {
  landscape: { unsplash: 'landscape', pexels: 'landscape' },
  portrait: { unsplash: 'portrait', pexels: 'portrait' },
  square: { unsplash: 'squarish', pexels: 'square' },
};

async function fromUnsplash(query, count, orientation) {
  const o = (ORIENTATION_ALIASES[orientation] || ORIENTATION_ALIASES.landscape).unsplash;
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}`
    + `&per_page=${Math.min(count * 2, 20)}&orientation=${o}&content_filter=high`;
  const data = await getJson(url, {
    Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
    'Accept-Version': 'v1',
  });
  const results = (data && Array.isArray(data.results)) ? data.results : [];
  return results.slice(0, count).map((p) => {
    // Unsplash API guideline: ping the download endpoint when a photo is
    // "used". Fire-and-forget — its success doesn't matter to the caller.
    if (p.links && p.links.download_location) {
      fetch(p.links.download_location, {
        headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` },
      }).catch(() => {});
    }
    return {
      url: `${p.urls.regular}`,
      alt: p.alt_description || query,
      credit: p.user && p.user.name ? p.user.name : null,
      creditUrl: p.user && p.user.links && p.user.links.html
        ? `${p.user.links.html}?${UNSPLASH_UTM}`
        : null,
      provider: 'Unsplash',
    };
  });
}

async function fromPexels(query, count, orientation) {
  const o = (ORIENTATION_ALIASES[orientation] || ORIENTATION_ALIASES.landscape).pexels;
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}`
    + `&per_page=${Math.min(count * 2, 20)}&orientation=${o}`;
  const data = await getJson(url, { Authorization: process.env.PEXELS_API_KEY });
  const photos = (data && Array.isArray(data.photos)) ? data.photos : [];
  return photos.slice(0, count).map((p) => ({
    url: `${p.src.large}`,
    alt: p.alt || query,
    credit: p.photographer || null,
    creditUrl: p.photographer_url || null,
    provider: 'Pexels',
  }));
}

/**
 * @param {object} opts
 * @param {string} opts.query - search terms (the LLM-written alt text works well)
 * @param {number} [opts.count=1]
 * @param {'landscape'|'portrait'|'square'} [opts.orientation='landscape']
 * @returns {Promise<Array<{url,alt,credit,creditUrl,provider}>>} - [] on any failure
 */
async function fetchPhotos({ query, count = 1, orientation = 'landscape' }) {
  const provider = activeProvider();
  if (!provider || !query || !query.trim()) return [];
  try {
    const photos = provider === 'unsplash'
      ? await fromUnsplash(query.trim(), count, orientation)
      : await fromPexels(query.trim(), count, orientation);
    return photos.filter((p) => p && p.url);
  } catch (e) {
    console.error('stockPhotos.fetchPhotos failed:', e && e.message);
    return [];
  }
}

module.exports = { fetchPhotos, isEnabled };
