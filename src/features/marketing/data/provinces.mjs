// Plain-data source for the province SEO landing pages — deliberately no
// React/TSX here, and no bundler-only import syntax, so this same file can
// be imported both by the app (via src/features/marketing/lib/seo.ts) and
// directly by plain Node in scripts/generate-seo-html.mjs at build time.
export const PROVINCES = [
  {
    slug: 'web-design-limpopo',
    province: 'Limpopo',
    h1: 'Web Design in Limpopo That Gets Your Business Found',
    metaTitle: 'Web Design in Limpopo | EMPIRIAL',
    metaDescription:
      'Affordable, professional website design for businesses across Limpopo — Makhado, Polokwane, Thohoyandou, Tzaneen & more. Get a free quote from EMPIRIAL today.',
    metaKeywords:
      'web design Limpopo, website design Makhado, web designer Louis Trichardt, website design Polokwane, EMPIRIAL Limpopo, Empirial Designs',
    intro:
      "EMPIRIAL is a digital studio based right here in Makhado (Louis Trichardt), building websites for businesses across Limpopo. Whether you're a law firm in Polokwane, a guesthouse in Tzaneen, an electrician in Thohoyandou, or a retailer in Phalaborwa, we build fast, mobile-friendly websites designed to turn visitors into customers.",
    reach:
      'We work with businesses across the whole province — Makhado, Polokwane, Thohoyandou, Tzaneen, Phalaborwa, Mokopane, Giyani, and Bela-Bela — combining local market knowledge with modern web design and automation tools most agencies in the region don’t offer.',
  },
  {
    slug: 'web-design-mpumalanga',
    province: 'Mpumalanga',
    h1: 'Web Design in Mpumalanga for Businesses Ready to Grow',
    metaTitle: 'Web Design in Mpumalanga | EMPIRIAL',
    metaDescription:
      'Professional website design for businesses in Mpumalanga — Mbombela, eMalahleni, Middelburg, Secunda & more. Fast, affordable sites built by EMPIRIAL.',
    metaKeywords:
      'web design Mpumalanga, website design Mbombela, web designer Nelspruit, website design eMalahleni, EMPIRIAL Mpumalanga, Empirial Designs',
    intro:
      "EMPIRIAL builds websites and digital systems for businesses across Mpumalanga — from Mbombela (Nelspruit) to eMalahleni (Witbank), Middelburg, Secunda, and Barberton. If your business isn't showing up when local customers search for you online, that's exactly what we fix.",
    reach:
      'We design mobile-friendly, high-converting websites, and back them with automation and SEO support so your business keeps showing up — not just on launch day.',
  },
  {
    slug: 'web-design-gauteng',
    province: 'Gauteng',
    h1: 'Web Design in Gauteng — Built to Perform, Not Just Look Good',
    metaTitle: 'Web Design in Gauteng | EMPIRIAL',
    metaDescription:
      'Website design and digital automation for businesses in Gauteng — Johannesburg, Pretoria, Centurion, Sandton & Midrand. Get a free quote from EMPIRIAL.',
    metaKeywords:
      'web design Gauteng, website design Johannesburg, web designer Pretoria, website design Centurion, EMPIRIAL Gauteng, Empirial Designs',
    intro:
      'EMPIRIAL builds websites, apps, and automation systems for businesses across Gauteng — Johannesburg, Pretoria, Centurion, Sandton, and Midrand. We combine clean, modern design with the technical SEO foundations most cheaper website builders skip, so your site actually gets found.',
    reach:
      "We're a Limpopo-based studio serving clients across Gauteng remotely, with the same close, direct working relationship you'd expect from someone down the road.",
  },
];
