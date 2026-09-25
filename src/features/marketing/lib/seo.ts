// Lightweight per-route <head> management for the marketing SPA.
//
// There's no SSR here (Vite + React Router, client-rendered), so the static
// tags in index.html only ever describe the homepage. Every other public
// route needs to overwrite title/description/canonical/OG itself on mount —
// this hook is that, without pulling in react-helmet-async for five call
// sites. It cleans up nothing on unmount by design: the next page's effect
// overwrites the same tags on its own mount, and a stale tag sitting around
// between navigations is harmless (nothing reads it until the next paint).
import { useEffect } from 'react';

export type SeoMeta = {
  title: string;
  description: string;
  keywords?: string;
  path: string; // e.g. "/web-design-limpopo" — used for canonical + og:url
  jsonLd?: Record<string, unknown>;
};

const SITE = 'https://empirialdesigns.co.za';
const JSON_LD_ID = 'route-json-ld';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo({ title, description, keywords, path, jsonLd }: SeoMeta) {
  useEffect(() => {
    const url = `${SITE}${path}`;
    document.title = title;

    upsertMeta('name', 'description', description);
    if (keywords) upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const existingLd = document.getElementById(JSON_LD_ID);
    if (existingLd) existingLd.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = JSON_LD_ID;
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, keywords, path, jsonLd]);
}

export type ProvinceCopy = {
  slug: string;
  province: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  intro: string;
  reach: string;
};

// The actual copy lives in a plain-JS data file (no React/TSX) so
// scripts/generate-seo-html.mjs can import the exact same data at build
// time, outside of Vite/React, to stamp per-route meta tags into the built
// HTML — see that script for why (Vercel's build has no headless browser
// available, so the once-Playwright-based prerender step couldn't run
// there).
export { PROVINCES } from '@/features/marketing/data/provinces.mjs';
