import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  MessageCircle,
} from 'lucide-react';
import smiteHome from '@/assets/case-studies/smitetrade/home.jpg';
import smiteFeatures from '@/assets/case-studies/smitetrade/features.jpg';
import smitePricing from '@/assets/case-studies/smitetrade/pricing.jpg';
import smitePortals from '@/assets/case-studies/smitetrade/portals.jpg';
import pitchlyHome from '@/assets/case-studies/pitchly/home.jpg';
import pitchlyFeatures from '@/assets/case-studies/pitchly/features.jpg';
import zionHome from '@/assets/case-studies/zion/home.jpg';
import zionMethod from '@/assets/case-studies/zion/method.jpg';
import zionHow from '@/assets/case-studies/zion/how.jpg';
import mrpdfHero from '@/assets/portfolio/mrpdf-hero.jpg';
import geometricBg from '@/assets/Brand ID/generated/empirial-geometric-bg.webp';
import {
  Chip,
  CtaBand,
  GlassPage,
  Heading,
  Nav,
  WHATSAPP,
  card,
  darkButton,
  display,
  fadeUp,
  glass,
  lightButton,
  press,
} from '@/features/marketing/components/GlassSite';
import { useSeo } from '@/features/marketing/lib/seo';

// Project reviews ("case studies") for the software we built. One template,
// driven by the data below, laid out like a Framer or Figma Community
// template page: a big preview of the product up top, the details in a side
// panel with a "Visit live site" button, and the write-up underneath.
//
// To add a project: add an entry to caseStudies. Screenshots go in
// src/assets/case-studies/<slug>/. Anything still to come goes in
// missingShots, which shows as a clearly marked empty slot in the gallery.

type Shot = { src: string; caption: string };

export type CaseStudy = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  liveUrl?: string;
  liveLabel?: string;
  cover?: string;
  role?: string;
  platforms?: string;
  pricing?: string;
  problem: string[];
  lens: string[];
  solution: string[];
  features: string[];
  audience?: string;
  shots: Shot[];
  missingShots: string[];
  draft?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'smitetrade',
    name: 'SmiteTrade',
    kind: 'Retail software · Web app · Website',
    summary:
      'A till, stock and staff system for spaza shops and small retailers, running on the phones and laptops they already have.',
    liveUrl: 'https://smitetrade.co.za',
    liveLabel: 'smitetrade.co.za',
    cover: smiteHome,
    role: 'Lead developer. Founder: Clifford Nkanyani.',
    platforms: 'Web app on phone and laptop, plus the public website',
    pricing: 'Free, Growth (R99) and Pro (R199) plans',
    problem: [
      'A spaza shop runs on the owner being there. The till, the stock and the staff all live in one person’s head or in a notebook behind the counter.',
      'When cash comes up short at the end of a shift, nobody can say where it went. Stock runs out before anyone notices, and expired stock gets thrown away without being counted. The owner cannot step away, because the shop only runs properly while they watch it.',
    ],
    lens: [
      'In $100M Leads, Alex Hormozi describes a good lead magnet as a complete solution to a narrow problem, one that shows the customer the next problem they need solved.',
      'That is how I built SmiteTrade’s Free plan. It is not a demo: it is a real till with numbered receipts for one cashier and 50 products, at R0. An owner can start selling on day one and see their own numbers. The moment they need more products, more cashiers or a second store, the Growth and Pro plans are the obvious next step. The free plan does the selling.',
    ],
    solution: [
      'SmiteTrade puts the till, the stock and the staff in one place, with a portal for each person in the business.',
      'The owner sells from any phone or laptop and sees stock, wastage and reports in real time. Each cashier has their own login, opens a shift with a float and closes it with a cash count, so a shortfall shows up straight away. An admin portal handles disputes. Support is local, over WhatsApp.',
    ],
    features: [
      'Cash, card and EFT at the till',
      'Numbered receipts for every sale',
      'Barcode scanning',
      'Stock deducted automatically on every sale',
      'Low-stock alerts and wastage tracking',
      'Cashier logins with shift float and cash count',
      'Daily takings, top sellers and every receipt',
      'Reports exported to a spreadsheet',
      'Owner, Cashier and Admin portals',
      'Multiple stores on the Pro plan',
    ],
    audience: 'Spaza shops and small retailers in South Africa that want to stop losing cash and stock.',
    shots: [
      { src: smiteHome, caption: 'Home page' },
      { src: smiteFeatures, caption: 'Features at the till' },
      { src: smitePricing, caption: 'Inventory, staff, reports and pricing' },
      { src: smitePortals, caption: 'Owner, Cashier and Admin portals' },
    ],
    missingShots: ['Owner dashboard', 'The till screen', 'Cashier shift open and close', 'Reports', 'Mobile app'],
  },
  {
    slug: 'pitchly',
    name: 'Pitchly',
    kind: 'AI software · Outreach tool',
    summary:
      'An AI outreach tool that finds South African businesses, writes a personal message to each one and follows up for you.',
    liveUrl: 'https://pitchly-5e336.web.app',
    liveLabel: 'pitchly-5e336.web.app',
    cover: pitchlyHome,
    platforms: 'Runs on your own computer, with your own Gmail and WhatsApp',
    pricing: 'Free, Starter (R299) and Pro (R799) plans',
    problem: [
      'Finding clients is the hardest part of running a small business. Cold outreach works, but doing it by hand takes hours: copying contacts out of Google Maps, writing the same email again and again, and forgetting to follow up.',
      'Most people give up after the first round, which is exactly when the replies would have started.',
    ],
    lens: [
      'Cold outreach is one of the Core Four ways to get leads in Alex Hormozi’s $100M Leads. He treats it as a numbers game that rewards volume and follow-up, and says the work should be done until it is boring.',
      'Pitchly does the boring part. It finds the contacts, writes a personal first line for each one, sends by email and WhatsApp, and follows up on day 3, 5 and 7, so the owner only spends time on the people who reply.',
    ],
    solution: [
      'You pick a niche and a city. Pitchly scrapes South African business contacts from Google Maps, attorneys.co.za and Apify, and can filter for businesses with no website.',
      'Claude reads each firm’s name, city and niche and writes a message that sounds like it was written for them. Pitchly sends it, follows up automatically and tracks replies, with a live terminal so you can watch it work.',
    ],
    features: [
      'Scrapes SA business contacts by niche and city',
      'Filters for businesses without a website',
      'AI-written, personalised messages',
      'Sends by email and WhatsApp',
      'Automatic follow-ups on day 3, 5 and 7',
      'Live terminal while campaigns run',
      'Reply tracking and CSV export',
      'Runs on your machine, so your data stays yours',
    ],
    audience: 'Agencies, freelancers and small businesses in South Africa that sell to other businesses.',
    shots: [
      { src: pitchlyHome, caption: 'Home page' },
      { src: pitchlyFeatures, caption: 'Features and how it works' },
    ],
    missingShots: ['Campaign dashboard', 'Live terminal', 'Reply tracking'],
  },
  {
    slug: 'zion',
    name: 'Zion',
    kind: 'AI software · Android app · Website',
    summary:
      'An AI trading mentor that reads your chart, builds a disciplined plan, connects to your broker and reviews every trade with you.',
    liveUrl: 'https://apex-905a6.web.app/',
    liveLabel: 'apex-905a6.web.app',
    cover: zionHome,
    platforms: 'Android app, iOS early access, and the public website',
    pricing: 'Licence keys from R150 for a week, R299 a month, R799 for three months',
    problem: [
      'Most new traders do not lose because they lack information. They lose because they trade on impulse: no plan, no clear exit, and no record of what went wrong.',
      'The market is noisy, and every screen shouts something different. Without a process, every trade is a guess.',
    ],
    lens: [
      'Hormozi’s best lead magnets solve one narrow problem fast, then show you the next problem. Zion is built the same way.',
      'Upload one chart and you get a clear read in seconds. That read shows you why you need a plan. The plan shows you why you need a journal. Each step is useful on its own and leads naturally to the next, which is what keeps traders coming back.',
    ],
    solution: [
      'Zion turns market noise into a focused read, a disciplined plan and better decisions, right from your phone.',
      'Upload a chart, or connect to live signals, and Zion reads the structure, momentum and levels. It turns an idea into a full trade plan with entry, invalidation, targets and risk-to-reward. You can take the trade yourself or connect an MT5 broker account for guided or automated execution, with risk limits enforced. Every trade lands in a journal, and Zion writes a weekly review.',
    ],
    features: [
      'AI chart read: structure, momentum and levels',
      'Trade plans with entry, invalidation and targets',
      'Risk-to-reward on every plan',
      'MT5 broker connection, guided or automated',
      'Risk limits enforced, not just suggested',
      'Trade journal with a weekly review',
      'Android app, with iOS early access',
    ],
    audience: 'Traders who want a process, not tips.',
    shots: [
      { src: zionHome, caption: 'Home page' },
      { src: zionMethod, caption: 'The Zion method' },
      { src: zionHow, caption: 'How Zion works' },
    ],
    missingShots: ['Market read in the app', 'Trade plan screen', 'Journal and weekly review', 'MT5 connection'],
  },
  {
    slug: 'mrpdf',
    name: 'MrPDF',
    kind: 'Document software · Website · App',
    summary: 'Document software built by Empirial Designs. The full write-up is on its way.',
    liveUrl: 'https://mrpdf.co.za',
    liveLabel: 'mrpdf.co.za',
    cover: mrpdfHero,
    problem: [],
    lens: [],
    solution: [],
    features: [],
    shots: [{ src: mrpdfHero, caption: 'Home page' }],
    missingShots: ['Main tools', 'App screens', 'Pricing'],
    draft: true,
  },
  {
    slug: 'm-tradings',
    name: 'M Tradings',
    kind: 'Software',
    summary: 'Software built by Empirial Designs. The full write-up is on its way.',
    problem: [],
    lens: [],
    solution: [],
    features: [],
    shots: [],
    missingShots: ['Home page', 'Main screen', 'Key feature'],
    draft: true,
  },
];

export const findCaseStudy = (slug?: string) => caseStudies.find((c) => c.slug === slug);

const waLink = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

// Browser-window frame around the selected screenshot, with a thumbnail strip.
// Slots for screenshots still to come are part of the strip, clearly marked.
const Gallery = ({ study }: { study: CaseStudy }) => {
  const slots = [
    ...study.shots.map((s) => ({ ...s, missing: false })),
    ...study.missingShots.map((caption) => ({ src: '', caption, missing: true })),
  ];
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [study.slug]);
  const current = slots[active];
  const step = (d: number) => setActive((i) => (i + d + slots.length) % slots.length);

  if (!slots.length) return null;

  return (
    <div>
      <div className="overflow-hidden rounded-[22px] border border-white bg-[#0b0a12] shadow-[0_30px_60px_-30px_rgba(27,16,48,.6)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex-1 truncate rounded-full bg-white/10 px-4 py-1.5 text-center text-[12px] text-white/70">
            {study.liveLabel ?? study.name}
          </span>
        </div>
        <div className="relative aspect-[16/10] bg-[#14121c]">
          {current.missing ? (
            <div className="absolute inset-4 flex flex-col items-center justify-center gap-3 rounded-[16px] border-2 border-dashed border-white/25 text-center">
              <ImagePlus className="h-9 w-9 text-white/50" />
              <p className={`${display} text-[20px] font-semibold text-white`}>{current.caption}</p>
              <p className="max-w-[320px] text-[13px] leading-[1.6] text-white/60">Screenshot coming soon.</p>
            </div>
          ) : (
            <img src={current.src} alt={`${study.name}: ${current.caption}`} className="h-full w-full object-cover object-top" />
          )}
          {slots.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className={`absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#111] shadow-[0_10px_24px_-10px_rgba(27,16,48,.6)] hover:bg-white ${press}`}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className={`absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#111] shadow-[0_10px_24px_-10px_rgba(27,16,48,.6)] hover:bg-white ${press}`}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          ) : null}
        </div>
      </div>
      <p className="mt-3 text-center text-[13px] font-medium text-[#5d5968]">
        {current.caption} · {active + 1} of {slots.length}
      </p>
      <div className="mt-3 flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Screenshots">
        {slots.map((s, i) => (
          <button
            key={s.caption}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative h-[72px] w-[116px] shrink-0 overflow-hidden rounded-[12px] border-2 ${press} ${
              i === active ? 'border-[#8138ff]' : 'border-white hover:border-[#c9b8f5]'
            }`}
          >
            {s.missing ? (
              <span className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#efedf4] px-2 text-center text-[10px] font-medium leading-tight text-[#6b6778]">
                <ImagePlus className="h-4 w-4" />
                {s.caption}
              </span>
            ) : (
              <img src={s.src} alt={s.caption} loading="lazy" className="h-full w-full object-cover object-top" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

const Prose = ({ title, chip, paragraphs }: { title: string; chip: string; paragraphs: string[] }) =>
  paragraphs.length ? (
    <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div>
          <Chip>{chip}</Chip>
          <h2 className={`${display} mt-4 text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111] sm:text-[34px]`}>{title}</h2>
        </div>
        <div className="space-y-4 text-[16px] leading-[1.75] text-[#3d3947]">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </div>
    </motion.section>
  ) : null;

export const CaseStudyPage = () => {
  const { slug } = useParams();
  const study = findCaseStudy(slug);

  useSeo({
    title: study ? `${study.name}: Project Review | Empirial Designs` : 'Project not found | Empirial Designs',
    description: study ? study.summary : 'This project review could not be found.',
    path: `/work/${slug ?? ''}`,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!study) {
    return (
      <GlassPage>
        <section className="relative isolate overflow-hidden rounded-[32px] bg-[#07060b] px-6 pb-14 sm:px-14">
          <Nav />
          <div className="pt-[128px]">
            <h1 className={`${display} text-[44px] font-semibold tracking-[-0.04em] text-white`}>Project not found</h1>
            <Link to="/work" className={`mt-8 ${lightButton}`}>
              See all projects <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </section>
      </GlassPage>
    );
  }

  const others = caseStudies.filter((c) => c.slug !== study.slug && !c.draft);
  const details: [string, string | undefined][] = [
    ['Type', study.kind],
    ['Platforms', study.platforms],
    ['My role', study.role],
    ['Pricing', study.pricing],
    ['Built for', study.audience],
  ];

  return (
    <GlassPage>
      <section className="relative isolate z-30 overflow-hidden rounded-[32px] bg-[#07060b] shadow-[0_30px_70px_-30px_rgba(27,16,48,.55)]">
        <img src={geometricBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,rgba(129,56,255,.4),transparent_50%),linear-gradient(180deg,rgba(7,6,11,.7),rgba(7,6,11,.95))]" />
        <Nav />
        <div className="px-6 pb-12 pt-[118px] sm:px-14 sm:pt-[140px]">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full text-[14px] font-medium text-white/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8138ff]"
          >
            <ArrowLeft className="h-4 w-4" /> All project reviews
          </Link>
          <div className="mt-6">
            <Chip dark>{study.draft ? 'Project review · Coming soon' : 'Project review'}</Chip>
          </div>
          <h1 className={`${display} mt-5 text-[46px] font-semibold leading-[.98] tracking-[-0.04em] text-white sm:text-[68px]`}>{study.name}</h1>
          <p className="mt-5 max-w-[640px] text-lg leading-[1.6] text-white/85">{study.summary}</p>
        </div>
      </section>

      <motion.section {...fadeUp} className={`${glass} p-4 sm:p-6`}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <Gallery study={study} />
          </div>
          <aside className="lg:sticky lg:top-[124px] lg:self-start">
            <div className={`${card} p-6`}>
              <p className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#7c3aed]">{study.kind}</p>
              <h2 className={`${display} mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[#111]`}>{study.name}</h2>
              <div className="mt-6 flex flex-col gap-3">
                {study.liveUrl ? (
                  <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className={`${darkButton} justify-center`}>
                    Visit live site <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center rounded-full bg-[#e6e4ec] px-6 py-3.5 text-sm font-semibold text-[#6b6778]">
                    Live link coming soon
                  </span>
                )}
                <a
                  href={waLink(`Hi Empirial Designs, I saw ${study.name} and I want something like it for my business.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2.5 rounded-full border border-[#d9d4e6] bg-white px-6 py-3.5 text-sm font-semibold text-[#111] hover:border-[#8138ff] ${press}`}
                >
                  <MessageCircle className="h-4 w-4" /> Build something like this
                </a>
              </div>
              <dl className="mt-6 divide-y divide-[#ebe8f1] border-t border-[#ebe8f1]">
                {details
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="py-3">
                      <dt className="text-[12px] font-semibold uppercase tracking-[.1em] text-[#8a8696]">{k}</dt>
                      <dd className="mt-1 text-[14px] leading-[1.55] text-[#2a2733]">{v}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          </aside>
        </div>
      </motion.section>

      {study.draft ? (
        <motion.section {...fadeUp} className={`${glass} p-6 text-center sm:p-10`}>
          <Chip>Write-up coming</Chip>
          <Heading className="mt-4">The full story of {study.name} is on its way</Heading>
          <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.7] text-[#5d5968]">
            We are putting together the problem it solves, how it works and the screens that make it.
          </p>
        </motion.section>
      ) : (
        <>
          <Prose chip="The problem" title="What was going wrong" paragraphs={study.problem} />
          <Prose chip="The $100M Leads lens" title="Why it gets customers" paragraphs={study.lens} />
          <Prose chip="The solution" title={`How ${study.name} fixes it`} paragraphs={study.solution} />
          {study.features.length ? (
            <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
              <Chip>Features</Chip>
              <Heading className="mt-4">What it does</Heading>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {study.features.map((f) => (
                  <li key={f} className={`${card} flex items-start gap-3 p-4 text-[15px] leading-[1.5] text-[#2a2733]`}>
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f1ebff] text-[#6d28d9]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.section>
          ) : null}
        </>
      )}

      {others.length ? (
        <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
          <Chip>More software we built</Chip>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <CaseCard key={o.slug} study={o} />
            ))}
          </div>
        </motion.section>
      ) : null}

      <CtaBand title="Have an idea for software like this?" text="Tell us the problem. We will show you how we would build it." />
    </GlassPage>
  );
};

export const CaseCard = ({ study }: { study: CaseStudy }) => (
  <Link to={`/work/${study.slug}`} className={`group block overflow-hidden ${card} p-2 ${press}`}>
    <div className="relative overflow-hidden rounded-[18px] bg-[#14121c]">
      {study.cover ? (
        <img
          src={study.cover}
          alt={`${study.name} preview`}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex aspect-[16/10] w-full items-center justify-center text-white/50">
          <ImagePlus className="h-8 w-8" />
        </div>
      )}
      {study.draft ? (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#2a2733]">Coming soon</span>
      ) : null}
    </div>
    <div className="flex items-start justify-between gap-3 px-3 pb-3 pt-4">
      <div className="min-w-0">
        <h3 className={`${display} truncate text-[18px] font-semibold tracking-[-0.02em] text-[#111]`}>{study.name}</h3>
        <p className="mt-1 line-clamp-1 text-[13px] text-[#6b6778]">{study.kind}</p>
      </div>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#111] text-white transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="h-4 w-4" />
      </span>
    </div>
  </Link>
);

export const WorkIndexPage = () => {
  useSeo({
    title: 'Software We Built: Project Reviews | Empirial Designs',
    description:
      'Project reviews of the software Empirial Designs built: SmiteTrade, Pitchly, Zion and more. The problem, how it solves it, the features and screenshots.',
    path: '/work',
  });
  return (
    <GlassPage>
      <section className="relative isolate z-30 overflow-hidden rounded-[32px] bg-[#07060b] shadow-[0_30px_70px_-30px_rgba(27,16,48,.55)]">
        <img src={geometricBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,rgba(129,56,255,.4),transparent_50%),linear-gradient(180deg,rgba(7,6,11,.7),rgba(7,6,11,.95))]" />
        <Nav />
        <div className="px-6 pb-14 pt-[128px] sm:px-14 sm:pt-[150px]">
          <Chip dark>Project reviews</Chip>
          <h1 className={`${display} mt-6 max-w-[880px] text-[46px] font-semibold leading-[.98] tracking-[-0.04em] text-white sm:text-[68px]`}>
            Software we built
          </h1>
          <p className="mt-6 max-w-[580px] text-lg leading-[1.6] text-white/90">
            Real products, not demos. Open any one to see the problem it solves, how it works and the screens behind it.
          </p>
        </div>
      </section>
      <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <CaseCard key={c.slug} study={c} />
          ))}
        </div>
      </motion.section>
      <CtaBand title="Want software built for your business?" text="Tell us the problem and we will show you how we would solve it." />
    </GlassPage>
  );
};
