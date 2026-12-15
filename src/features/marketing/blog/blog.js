// Blog articles: one Markdown file per article in ./posts.
//
// Plain JavaScript with no dependencies, because two places read it:
//   - the React pages (src/features/marketing/blog/articles.ts, through Vite)
//   - scripts/static-pages.mjs (Node, after the build), which writes each
//     article into the HTML Google gets.
// Both use the same parser and the same Markdown converter below, so the text
// a visitor sees and the text Google reads cannot drift apart.
//
// How to add an article: see posts/_template.md.

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const REQUIRED = ['title', 'description', 'date'];

export const DEFAULT_AUTHOR = 'Lufuno Mphela';

/** Files in posts/ that are not articles: the template and anything else starting with "_". */
export const isArticleFile = (fileName) => fileName.endsWith('.md') && !fileName.split('/').pop().startsWith('_');

export const slugFromFile = (fileName) => fileName.split('/').pop().replace(/\.md$/, '');

/**
 * Reads one article file:
 *   ---
 *   title: ...
 *   description: ...
 *   date: 2026-12-20
 *   author: Lufuno Mphela   (optional)
 *   image: /marketing/referral.jpg   (optional)
 *   ---
 *   Markdown body
 */
export function parseArticle(raw, fileName) {
  const slug = slugFromFile(fileName);
  if (!SLUG_RE.test(slug)) throw new Error(`[blog] ${fileName}: file name must be lowercase words joined by hyphens`);
  const text = String(raw).replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`[blog] ${fileName}: missing the --- block at the top`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i < 1) throw new Error(`[blog] ${fileName}: cannot read line "${line}"`);
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, '$2');
  }
  for (const key of REQUIRED) if (!meta[key]) throw new Error(`[blog] ${fileName}: "${key}" is missing`);
  if (!DATE_RE.test(meta.date)) throw new Error(`[blog] ${fileName}: date must look like 2026-12-20`);
  const body = m[2].trim();
  if (!body) throw new Error(`[blog] ${fileName}: the article has no text`);
  return {
    slug,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    author: meta.author || DEFAULT_AUTHOR,
    image: meta.image || '',
    body,
  };
}

/** Newest first. */
export const sortArticles = (list) => [...list].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));

export const formatDate = (iso) => {
  const [y, mo, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[mo - 1]} ${y}`;
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const safeHref = (href) => /^(https?:\/\/|\/|mailto:|#)/.test(href) && !/^\/\//.test(href);

// **bold**, *italic*, [text](link). Everything else is plain, escaped text.
function inline(text) {
  let out = esc(text);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (all, label, href) => {
    const h = href.replace(/&amp;/g, '&');
    if (!safeHref(h)) return label;
    const external = /^https?:\/\//.test(h) && !/^https:\/\/www\.empirialdesigns\.co\.za/.test(h);
    return `<a href="${esc(h)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return out;
}

/**
 * A small, safe Markdown subset: "## " and "### " headings ("# " becomes a
 * section heading too, since the article title is the page's H1), paragraphs,
 * "- " lists, "1. " lists, "> " quotes, bold, italic and links. Raw HTML is
 * shown as text, never run.
 */
export function markdownToHtml(md) {
  const blocks = String(md).replace(/\r\n/g, '\n').split(/\n\s*\n/);
  const html = [];
  for (const block of blocks) {
    const lines = block.split('\n').filter((l) => l.trim());
    if (!lines.length) continue;
    const first = lines[0];
    const h = first.match(/^(#{1,3})\s+(.*)$/);
    if (h && lines.length === 1) {
      html.push(h[1].length === 3 ? `<h3>${inline(h[2])}</h3>` : `<h2>${inline(h[2])}</h2>`);
    } else if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      html.push(`<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*]\s+/, ''))}</li>`).join('')}</ul>`);
    } else if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
      html.push(`<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+[.)]\s+/, ''))}</li>`).join('')}</ol>`);
    } else if (lines.every((l) => /^>\s?/.test(l))) {
      html.push(`<blockquote><p>${inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</p></blockquote>`);
    } else if (h) {
      html.push(h[1].length === 3 ? `<h3>${inline(h[2])}</h3>` : `<h2>${inline(h[2])}</h2>`);
      html.push(`<p>${inline(lines.slice(1).join(' '))}</p>`);
    } else {
      html.push(`<p>${inline(lines.join(' '))}</p>`);
    }
  }
  return html.join('\n');
}

const SITE = 'https://www.empirialdesigns.co.za';

/** Article structured data for Google. */
export const articleJsonLd = (a) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.date,
  author: { '@type': 'Person', name: a.author },
  publisher: { '@id': `${SITE}/#organization` },
  mainEntityOfPage: `${SITE}/blog/${a.slug}`,
  url: `${SITE}/blog/${a.slug}`,
  image: `${SITE}${a.image || '/empirial-icon.png'}`,
  inLanguage: 'en-ZA',
});

export const BLOG_TITLE = 'Business and Website Tips | Empirial Designs Blog';
export const BLOG_DESCRIPTION =
  'Practical tips for South African business owners on websites, getting found on Google, social media and automation, from Empirial Designs in Makhado, Limpopo.';
export const BLOG_H1 = 'Tips to help your business grow online';
export const BLOG_INTRO =
  'Short, practical articles for business owners: getting found on Google, getting more enquiries from your website, social media that brings customers, and tools that save time.';
