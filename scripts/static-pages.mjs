// Build-time static content for crawlers, for a few key public pages.
//
// The site is a client-rendered SPA, so the raw HTML that Google (or any
// plain fetch) got for every route was an empty <div id="root"></div>:
// no H1, no headings, no text. scripts/prerender.mjs was meant to fix that,
// but it needs a Playwright browser that the Vercel build image doesn't
// have, so it always skips there.
//
// This script needs no browser. It runs after `vite build` and:
//   1. copies the untouched SPA shell to dist/spa.html. vercel.json rewrites
//      every route without a real file to /spa.html, so pages not listed
//      below keep getting the plain shell.
//   2. for each page in PAGES, writes dist/<route>/index.html: the shell with
//      that page's own title, description, canonical and Open Graph tags,
//      plus its real headings and copy inside #root.
//
// Visitors see this text only until the JS bundle loads; React's
// createRoot().render() then replaces the contents of #root as normal, and
// useSeo() sets the same head tags on the client.
//
// Unlike prerender.mjs this fails the build on error, because vercel.json
// depends on dist/spa.html existing. A failed build leaves the current
// production deployment live.
//
// Keep the text in step with the React pages it mirrors (named per page).
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const SITE = 'https://www.empirialdesigns.co.za';
const EMPTY_ROOT = '<div id="root"></div>';
const WHATSAPP = 'https://wa.me/27651859143';

import {
  BLOG_DESCRIPTION,
  BLOG_H1,
  BLOG_INTRO,
  BLOG_TITLE,
  articleJsonLd,
  formatDate,
  isArticleFile,
  markdownToHtml,
  parseArticle,
  sortArticles,
} from '../src/features/marketing/blog/blog.js';

// Blog articles: one Markdown file each in src/features/marketing/blog/posts.
const postsDir = path.resolve(__dirname, '..', 'src/features/marketing/blog/posts');
const ARTICLES = sortArticles(
  await Promise.all(
    (await readdir(postsDir)).filter(isArticleFile).map(async (f) => parseArticle(await readFile(path.join(postsDir, f), 'utf8'), f)),
  ),
);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---- shared markup -------------------------------------------------------
const linkStyle = 'color:#fff;text-decoration:underline;text-underline-offset:3px';
const h2Style = 'font-size:28px;line-height:1.1;letter-spacing:-0.02em;margin:40px 0 12px';
const a = (href, text) => `<a href="${esc(href)}" style="${linkStyle}">${esc(text)}</a>`;
const h2 = (text) => `<h2 style="${h2Style}">${esc(text)}</h2>`;
const p = (text, style = 'max-width:620px;opacity:.85') => `<p style="${style}">${esc(text)}</p>`;
const list = (items) =>
  `<ul style="padding-left:20px;opacity:.85">\n${items
    .map(([title, text]) => `<li><h3 style="font-size:17px;margin:12px 0 0">${esc(title)}</h3><p style="margin:2px 0 0">${esc(text)}</p></li>`)
    .join('\n')}\n</ul>`;

const frame = (body) => `<div id="root"><main style="min-height:100vh;background:#07060b;color:#fff;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;padding:48px 24px;line-height:1.6">
<div style="max-width:960px;margin:0 auto">
<p style="font-size:15px;font-weight:600;letter-spacing:.32em;margin:0 0 48px"><a href="/" style="color:#fff;text-decoration:none">EMPIRIAL</a></p>
${body}
<p style="opacity:.85;margin-top:40px">${[
  a('/', 'Home'),
  a('/services', 'Services'),
  a('/portfolio', 'Portfolio'),
  a('/about', 'About'),
  a('/contact', 'Contact'),
  ...(ARTICLES.length ? [a('/blog', 'Blog')] : []),
  a('/web-design-limpopo', 'Web design in Limpopo'),
  a('/web-design-makhado', 'Makhado'),
  a('/web-design-polokwane', 'Polokwane'),
  a('/web-design-thohoyandou', 'Thohoyandou'),
  a('/web-design-tzaneen', 'Tzaneen'),
  a('/web-design-nelspruit', 'Nelspruit'),
  a('mailto:info@empirialdesigns.co.za', 'info@empirialdesigns.co.za'),
].join(' &middot; ')}</p>
</div>
</main></div>`;

// ---- pages ---------------------------------------------------------------

// Mirrors src/features/marketing/pages/PublicHome.tsx. The title, description
// and FAQ come from lib/home.json, the same file the React page reads.
const HOME = JSON.parse(await readFile(path.resolve(__dirname, '..', 'src/features/marketing/lib/home.json'), 'utf8'));
const home = {
  route: '/',
  head: {
    title: HOME.title,
    description: HOME.description,
    keywords:
      'Empirial Designs, Empirial, EmpirialDesigns, web development Makhado, website design Louis Trichardt, web design Limpopo, app development South Africa, AI automation South Africa',
    // Same FAQPage data PublicHome passes to useSeo().
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">Empirial Designs · Web, app and AI studio</p>
<h1 style="font-size:64px;line-height:.95;letter-spacing:-0.045em;margin:16px 0 0">Ideas to Reality</h1>
${p('We design, build and grow websites, apps and software for South African businesses.', 'font-size:19px;max-width:520px;opacity:.9')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')} &middot; ${a('/portfolio', 'View our work')}</p>
${h2('Empirial Designs, built in Makhado, Limpopo')}
${p('Empirial Designs is a web, app and software engineering studio in Makhado. We build websites, mobile apps and custom systems that help businesses run and grow. We work with clients across South Africa and internationally, remotely over WhatsApp and email.')}
${h2('Web development, apps and AI automation')}
${list([
  ['Web Development', 'Business websites and online stores.'],
  ['App Development', 'Android and iOS apps for your customers.'],
  ['AI Automation', 'Smart tools that save your team time.'],
  ['Custom Software', 'Dashboards and systems for your business.'],
])}
<p>${a('/services', 'Explore all services')}</p>
${h2('Featured Creations')}
${p('Real products we designed and built for real businesses.')}
<p>${a('/work', 'Project reviews')}</p>
${h2('See what yours could look like')}
${p('Sample sites we built to show our work. Open one, click around, then tell us which style you like.')}
${h2('Questions about Empirial Designs')}
${HOME.faq.map(({ q, a }) => `<h3 style="font-size:19px;margin:24px 0 0">${esc(q)}</h3>\n${p(a)}`).join('\n')}`),
};

// Services named on the province pages: the `services` list in
// src/features/marketing/EmpirialSite.tsx.
const SERVICES = [
  ['Landing Page', 'One page that turns visitors into enquiries.'],
  ['Business Website', 'Your professional home online.'],
  ['E-Commerce Website', 'Sell online, 24/7.'],
  ['Application Development', 'A custom app built around how you work.'],
  ['Custom Software Development', 'A full system: web application plus website.'],
  ['AI Automation', 'Custom AI agents built to do real work, for businesses and individuals.'],
  ['SEO & Social Media Management', 'Get found, stay visible.'],
];

// Mirrors ProvincePage in src/features/marketing/EmpirialSite.tsx with the
// PROVINCES entries in src/features/marketing/lib/seo.ts. Keep the text below
// in step with that file.
const PROVINCES = [
  {
    slug: 'web-design-limpopo',
    province: 'Limpopo',
    h1: 'Web Design in Limpopo That Gets Your Business Found',
    metaTitle: 'Web Design in Limpopo | EMPIRIAL',
    metaDescription:
      'Affordable, professional website design for businesses across Limpopo: Makhado, Polokwane, Thohoyandou, Tzaneen & more. Get a free quote from EMPIRIAL today.',
    metaKeywords:
      'web design Limpopo, website design Makhado, web designer Louis Trichardt, website design Polokwane, EMPIRIAL Limpopo, Empirial Designs',
    intro:
      "EMPIRIAL is a digital studio based right here in Makhado (Louis Trichardt), building websites for businesses across Limpopo. Whether you're a law firm in Polokwane, a guesthouse in Tzaneen, an electrician in Thohoyandou, or a retailer in Phalaborwa, we build fast, mobile-friendly websites designed to turn visitors into customers.",
    reach:
      'We work with businesses across the whole province: Makhado, Polokwane, Thohoyandou, Tzaneen, Phalaborwa, Mokopane, Giyani and Bela-Bela. We combine local market knowledge with modern web design and automation tools most agencies in the region don’t offer.',
  },
  {
    slug: 'web-design-mpumalanga',
    province: 'Mpumalanga',
    h1: 'Web Design in Mpumalanga for Businesses Ready to Grow',
    metaTitle: 'Website Design in Mpumalanga & Nelspruit | Empirial Designs',
    metaDescription:
      'Professional website design for businesses in Mpumalanga: Mbombela, eMalahleni, Middelburg, Secunda & more. Fast, affordable sites built by EMPIRIAL.',
    metaKeywords:
      'web design Mpumalanga, website design Mbombela, web designer Nelspruit, website design eMalahleni, EMPIRIAL Mpumalanga, Empirial Designs',
    intro:
      "EMPIRIAL builds websites and digital systems for businesses across Mpumalanga, from Mbombela (Nelspruit) to eMalahleni (Witbank), Middelburg, Secunda, and Barberton. If your business isn't showing up when local customers search for you online, that's exactly what we fix.",
    reach:
      'We design mobile-friendly, high-converting websites, and back them with automation and SEO support so your business keeps showing up, not just on launch day.',
    city: {
      heading: 'Website design in Nelspruit (Mbombela)',
      paragraphs: [
        'Empirial Designs builds websites for businesses in Nelspruit (Mbombela) and across Mpumalanga. We work with you remotely over WhatsApp and email, from the first brief to the day your site goes live.',
        'Our prices are clear from the start: a landing page is R1,500, a business website is R2,500 and an online store is R5,000.',
      ],
      linkPrefix: 'Read more about our',
      linkText: 'website design in Nelspruit',
      linkSlug: 'web-design-nelspruit',
    },
  },
  {
    slug: 'web-design-gauteng',
    province: 'Gauteng',
    h1: 'Web Design in Gauteng, Built to Perform, Not Just Look Good',
    metaTitle: 'Web Design in Gauteng | EMPIRIAL',
    metaDescription:
      'Website design and digital automation for businesses in Gauteng: Johannesburg, Pretoria, Centurion, Sandton & Midrand. Get a free quote from EMPIRIAL.',
    metaKeywords:
      'web design Gauteng, website design Johannesburg, web designer Pretoria, website design Centurion, EMPIRIAL Gauteng, Empirial Designs',
    intro:
      'EMPIRIAL builds websites, apps, and automation systems for businesses across Gauteng: Johannesburg, Pretoria, Centurion, Sandton, and Midrand. We combine clean, modern design with the technical SEO foundations most cheaper website builders skip, so your site actually gets found.',
    reach:
      "We're a Limpopo-based studio serving clients across Gauteng remotely, with the same close, direct working relationship you'd expect from someone down the road.",
  },
];

const provincePage = (c) => ({
  route: `/${c.slug}`,
  head: {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.metaKeywords,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'EMPIRIAL',
      url: `${SITE}/${c.slug}`,
      telephone: '+27651859143',
      email: 'info@empirialdesigns.co.za',
      areaServed: c.province,
      address: { '@type': 'PostalAddress', addressLocality: 'Makhado', addressRegion: 'Limpopo', addressCountry: 'ZA' },
    },
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">Web design in ${esc(c.province)}</p>
<h1 style="font-size:52px;line-height:1;letter-spacing:-0.04em;margin:16px 0 0">${esc(c.h1)}</h1>
${p(c.intro, 'font-size:18px;max-width:680px;opacity:.9')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')}</p>
${h2(`What we build in ${c.province}`)}
${p(c.reach)}
${list(SERVICES)}
<p>${a('/services', 'View our full services')}</p>
${c.city ? `${h2(c.city.heading)}
${c.city.paragraphs.map((x) => p(x)).join('\n')}
<p>${esc(c.city.linkPrefix)} ${a(`/${c.city.linkSlug}`, c.city.linkText)}.</p>` : ''}
${h2(`Ready for a website that gets found in ${c.province}?`)}
${p('Get a free, no-obligation quote. We will tell you exactly what it takes to get your business showing up online.')}
<p>${a('/contact', 'Get a free quote')}</p>`),
});

// Mirrors ServicesPage in src/features/marketing/EmpirialSite.tsx (the
// `services` list there, with its prices).
const servicesPage = {
  route: '/services',
  head: {
    title: 'Web, App & AI Automation Services and Prices | Empirial Designs',
    description:
      'Empirial Designs in Makhado, Limpopo: landing pages from R1,500, websites from R2,500, online stores from R5,000, apps, custom software and AI automation.',
    keywords:
      'website design prices South Africa, web design Limpopo, landing page, business website, e-commerce website, app development, AI automation, SEO, Empirial Designs',
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">Empirial Designs services</p>
<h1 style="font-size:52px;line-height:1;letter-spacing:-0.04em;margin:16px 0 0">Clear prices for serious digital work</h1>
${p('Web development, mobile apps, custom software and AI automation from Empirial Designs in Makhado (Louis Trichardt), Limpopo. One fixed price per service, so you know the cost before we start.', 'font-size:18px;max-width:680px;opacity:.9')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')}</p>
${h2('Web and app development, built and handed over')}
${p('Pay once. We design, build, launch and hand it over to you.')}
${list([
  ['Landing Page: R1,500', 'A single, focused page for one offer, event or product. Ideal when you need to start advertising quickly and want every visitor to call, message or fill in a form.'],
  ['Business Website: R2,500', 'A full website that explains who you are, what you offer and how to reach you. Built so customers trust you at first look and can find you on Google and on the map.'],
  ['E-Commerce Website: R5,000', 'An online store where customers browse your products, pay securely and get a receipt, while you manage orders and stock from your own dashboard.'],
  ['Application Development: from R15,000', 'A web or mobile app with user accounts, built for your customers or your team to use every day. Price depends on the number of screens and features.'],
  ['Custom Software Development: from R25,000', 'A complete system built for your business: a public website that brings customers in, and a web application behind it where you, your staff and your clients log in to do the work.'],
])}
${h2('AI automation and SEO plans that keep working')}
${p('Pick a plan, change it any month. No hidden extras.')}
${list([
  ['AI Automation: R1,500, R3,500 or R7,500 a month', 'We build AI agents that answer customers, capture leads, follow up and handle repeat admin, then keep them running and improving every month.'],
  ['SEO & Social Media Management: R1,500, R3,000 or R5,000 a month', 'We help customers find you on Google and keep your social pages active, with a report every month that shows what changed.'],
])}
${h2('Not sure which one fits? Ask us.')}
${p('Send a short message and we will point you to the right service and price.')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')}</p>`),
};

// Mirrors ProvincePage with each entry of src/features/marketing/lib/towns.json
// (the same file the React pages read, so the text cannot drift).
const towns = JSON.parse(await readFile(path.resolve(__dirname, '..', 'src/features/marketing/lib/towns.json'), 'utf8'));
const AREA_LABELS = {
  ...Object.fromEntries(towns.map((t) => [t.slug, t.province])),
  'web-design-limpopo': 'Limpopo',
  'web-design-mpumalanga': 'Mpumalanga',
  'web-design-gauteng': 'Gauteng',
};
const townPage = (t) => ({
  route: `/${t.slug}`,
  head: {
    title: t.metaTitle,
    description: t.metaDescription,
    keywords: t.metaKeywords,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'EMPIRIAL',
      url: `${SITE}/${t.slug}`,
      telephone: '+27651859143',
      email: 'info@empirialdesigns.co.za',
      areaServed: { '@type': 'City', name: t.province, containedInPlace: { '@type': 'AdministrativeArea', name: t.region } },
      address: { '@type': 'PostalAddress', addressLocality: 'Makhado', addressRegion: 'Limpopo', addressCountry: 'ZA' },
    },
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">Web design in ${esc(t.province)}</p>
<h1 style="font-size:52px;line-height:1;letter-spacing:-0.04em;margin:16px 0 0">${esc(t.h1)}</h1>
${p(t.intro, 'font-size:18px;max-width:680px;opacity:.9')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')}</p>
${h2(`What we build in ${t.province}`)}
${p(t.reach)}
${list(SERVICES)}
<p>${a('/services', 'View our full services')}</p>
${h2(t.localHeading)}
${t.localParagraphs.map((x) => p(x)).join('\n')}
<h3 style="font-size:19px;margin:24px 0 0">What we set up for ${esc(t.province)} businesses</h3>
<ul style="padding-left:20px;opacity:.85">\n${t.localPoints.map((x) => `<li>${esc(x)}</li>`).join('\n')}\n</ul>
<p>We also build websites in ${t.nearby.map((slug) => a(`/${slug}`, AREA_LABELS[slug])).join(', ')}.</p>
${h2(`Ready for a website that gets found in ${t.province}?`)}
${p('Get a free, no-obligation quote. We will tell you exactly what it takes to get your business showing up online.')}
<p>${a('/contact', 'Get a free quote')}</p>`),
});

// Mirrors PortfolioPage in src/features/marketing/EmpirialSite.tsx. The
// project names, types and links come from lib/projects.json, the same file
// the React page reads. Each screenshot is the hashed copy Vite wrote to
// dist/assets (named after the file in src/assets/portfolio); a project whose
// copy can't be found is listed without its picture.
const PROJECTS = JSON.parse(await readFile(path.resolve(__dirname, '..', 'src/features/marketing/lib/projects.json'), 'utf8'));
const builtAssets = await readdir(path.join(distDir, 'assets')).catch(() => []);
const projectImage = (key) => {
  // Keys are file names from src/assets/portfolio: lower-case letters, digits and hyphens.
  const re = new RegExp(`^${key}-[A-Za-z0-9_-]{6,12}\\.jpg$`);
  const file = builtAssets.find((f) => re.test(f));
  if (!file) console.warn(`[static-pages] no built image for ${key}; listing that project without it`);
  return file ? `/assets/${file}` : null;
};
// The poster titles and types: `posterDesigns` in EmpirialSite.tsx.
const POSTERS = [
  ["Children's Lunch Pack", 'Promotional poster · Food'],
  ['Genesis & Her Nails', 'Price list poster · Beauty'],
  ['Gudani Driving School', 'Promotional poster · Education'],
  ['Our Menu', 'Menu design · Food & hospitality'],
  ['Website Design', 'Campaign poster · Digital services'],
  ['TT Resellers: Arthur Ford', 'Product poster · Fragrance'],
  ['TT Resellers: Exclusive Range', 'Product range poster · Body care'],
];
const portfolioPage = {
  route: '/portfolio',
  head: {
    title: "Portfolio: Websites and Apps We've Built | Empirial Designs",
    description:
      'See websites, apps and online stores built by Empirial Designs in Makhado, Limpopo, for businesses across South Africa.',
    keywords:
      'web design portfolio South Africa, website examples Limpopo, apps built in South Africa, Empirial Designs portfolio, Empirial Designs work',
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">Our Portfolio</p>
<h1 style="font-size:52px;line-height:1;letter-spacing:-0.04em;margin:16px 0 0">Our work</h1>
${p(`${PROJECTS.length} live websites, apps and platforms we designed and built, plus posters and campaigns.`, 'font-size:18px;max-width:680px;opacity:.9')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')} &middot; ${a('/work', 'Read our software project reviews')}</p>
${PROJECTS.map((x) => {
  const img = projectImage(x.image);
  return `<section>
${h2(x.title)}
${p(x.type)}
${img ? `<img src="${esc(img)}" alt="${esc(`${x.title} website`)}" loading="lazy" width="640" height="400" style="max-width:100%;height:auto;border-radius:18px" />` : ''}
<p>${x.caseStudy ? `${a(`/work/${x.caseStudy}`, 'Read the project review')} &middot; ` : ''}${a(x.url, `Visit ${x.title}`)}</p>
</section>`;
}).join('\n')}
${h2('Campaigns made to stand out')}
${p('Promotional posters, menus and price lists designed for real businesses.')}
${list(POSTERS)}
${h2('Want your business here next?')}
${p('Tell us what you want to build and we will show you how we would do it.')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a('/services', 'See our prices')}</p>`),
};

// Mirrors BlogIndexPage and BlogArticlePage in src/features/marketing/pages/BlogPages.tsx.
const blogCta = `${h2('Want a website that brings in customers?')}
${p('Get a free, no-obligation quote. We will tell you exactly what it takes.')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')}</p>`;

const byline = (x) => `<p style="font-size:13px;opacity:.75;letter-spacing:.08em;text-transform:uppercase"><time datetime="${x.date}">${esc(formatDate(x.date))}</time> &middot; ${esc(x.author)}</p>`;

const blogIndex = {
  route: '/blog',
  head: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    keywords: 'business tips South Africa, website tips, get found on Google, small business marketing Limpopo, Empirial Designs blog',
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">Blog</p>
<h1 style="font-size:52px;line-height:1;letter-spacing:-0.04em;margin:16px 0 0">${esc(BLOG_H1)}</h1>
${p(BLOG_INTRO, 'font-size:18px;max-width:680px;opacity:.9')}
<p>${a('/contact', 'Get a free quote')} &middot; ${a(WHATSAPP, 'Chat on WhatsApp')}</p>
${h2('Latest articles')}
${
  ARTICLES.length
    ? `<ul style="padding-left:20px;opacity:.9">\n${ARTICLES.map(
        (x) => `<li><h3 style="font-size:19px;margin:16px 0 0">${a(`/blog/${x.slug}`, x.title)}</h3>${byline(x)}<p style="margin:2px 0 0">${esc(x.description)}</p></li>`,
      ).join('\n')}\n</ul>`
    : p('The first articles are on their way. In the meantime, send us a message and we will answer your website questions directly.')
}
${blogCta}`),
};

const articleStyle = 'max-width:720px;opacity:.9';
const articlePage = (x) => ({
  route: `/blog/${x.slug}`,
  head: {
    title: `${x.title} | Empirial Designs`,
    description: x.description,
    keywords: 'Empirial Designs blog, business tips South Africa, website tips',
    image: x.image,
    jsonLd: articleJsonLd(x),
  },
  root: frame(`<p style="font-size:13px;opacity:.8;margin:0">${a('/blog', 'Blog')}</p>
<article>
<h1 style="font-size:48px;line-height:1.02;letter-spacing:-0.04em;margin:16px 0 0">${esc(x.title)}</h1>
${p(x.description, 'font-size:18px;max-width:680px;opacity:.9')}
${byline(x)}
${x.image ? `<img src="${esc(x.image)}" alt="" style="max-width:100%;width:720px;border-radius:24px" />` : ''}
<div style="${articleStyle}">
${markdownToHtml(x.body)}
</div>
</article>
<p>${a('/blog', 'More articles')}</p>
${blogCta}`),
});

const PAGES = [home, servicesPage, portfolioPage, ...PROVINCES.map(provincePage), ...towns.map(townPage), blogIndex, ...ARTICLES.map(articlePage)];

// ---- head rewriting --------------------------------------------------------
function replaceOnce(html, re, value, label) {
  const matches = html.match(new RegExp(re.source, 'g'));
  if (!matches || matches.length !== 1) throw new Error(`[static-pages] expected one ${label}, found ${matches ? matches.length : 0}`);
  return html.replace(re, value);
}

function withHead(html, route, head) {
  const url = `${SITE}${route}`;
  const t = esc(head.title);
  const d = esc(head.description);
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, 'title');
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`, 'description');
  html = replaceOnce(html, /<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${esc(head.keywords)}" />`, 'keywords');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`, 'og:description');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`, 'twitter:title');
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`, 'twitter:description');
  if (head.image) {
    const img = esc(`${SITE}${head.image}`);
    html = replaceOnce(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${img}" />`, 'og:image');
    html = replaceOnce(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${img}" />`, 'twitter:image');
    // The default alt describes the logo; a page image shows something else.
    html = html.replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${t}" />`);
    html = html.replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${t}" />`);
  }
  if (head.jsonLd) {
    // Same id useSeo() uses, so the client replaces it instead of adding a second copy.
    const ld = JSON.stringify(head.jsonLd).replace(/</g, '\\u003c');
    html = replaceOnce(html, /<\/head>/, `<script type="application/ld+json" id="route-json-ld">${ld}</script>\n  </head>`, '</head>');
  }
  return html;
}

// ---- main ----------------------------------------------------------------
const shell = await readFile(path.join(distDir, 'index.html'), 'utf8');
if (!shell.includes(EMPTY_ROOT)) throw new Error(`[static-pages] ${EMPTY_ROOT} not found in dist/index.html`);
await writeFile(path.join(distDir, 'spa.html'), shell, 'utf8');
console.log('[static-pages] wrote dist/spa.html (SPA shell)');

for (const page of PAGES) {
  let html = page.head ? withHead(shell, page.route, page.head) : shell;
  html = html.replace(EMPTY_ROOT, page.root);
  const outDir = page.route === '/' ? distDir : path.join(distDir, page.route.slice(1));
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`[static-pages] wrote ${path.relative(distDir, path.join(outDir, 'index.html'))}`);
}

// Blog URLs go into the sitemap automatically once there is an article, so a
// new article needs no sitemap edit. The empty blog page is left out until then.
if (ARTICLES.length) {
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  const xml = await readFile(sitemapPath, 'utf8');
  if (!xml.includes('</urlset>')) throw new Error('[static-pages] </urlset> not found in dist/sitemap.xml');
  const entry = (loc, lastmod, priority) =>
    `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
  const added =
    entry('/blog', ARTICLES[0].date, '0.7') + ARTICLES.map((x) => entry(`/blog/${x.slug}`, x.date, '0.6')).join('');
  await writeFile(sitemapPath, xml.replace('</urlset>', `${added}</urlset>`), 'utf8');
  console.log(`[static-pages] added /blog and ${ARTICLES.length} article(s) to sitemap.xml`);
}
