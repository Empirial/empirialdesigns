import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Globe2,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import heroImg from '@/assets/Brand ID/generated/empirial-hero.webp';
import humanRobot from '@/assets/Brand ID/generated/empirial-human-robot.webp';
import workspace from '@/assets/Brand ID/generated/empirial-workspace.webp';
import brandStage from '@/assets/Brand ID/generated/empirial-brand-stage.webp';
import aiImg from '@/assets/Brand ID/generated/empirial-ai-automation.webp';
import portfolioImg from '@/assets/Brand ID/generated/empirial-portfolio.webp';
import geometricBg from '@/assets/Brand ID/generated/empirial-geometric-bg.webp';
import robotCloseup from '@/assets/Brand ID/generated/empirial-robot-closeup.webp';
import ytShikaLogo from '@/assets/logos/yt-shika-attorneys.webp';
import siyaleleLogo from '@/assets/logos/siyalele-projects.webp';
import mphelaLogo from '@/assets/logos/mphela-industries.webp';
import empirialAttorneysLogo from '@/assets/logos/empirial-attorneys.webp';
import mbendelaLogo from '@/assets/logos/mbendela-mt-attorneys.webp';
// Real above-the-fold screenshots of each live client site.
import smiteTradeHero from '@/assets/portfolio/smite-trade-hero.jpg';
import mrpdfHero from '@/assets/portfolio/mrpdf-hero.jpg';
import careergateHero from '@/assets/portfolio/careergate-hero.jpg';
import zionHero from '@/assets/portfolio/zion-hero.jpg';
import samtambaniHero from '@/assets/portfolio/samtambani-hero.jpg';
import littleSaintsHero from '@/assets/portfolio/little-saints-hero.jpg';
import mBendlaMAttorneysHero from '@/assets/portfolio/m-bendla-m-attorneys-hero.jpg';
import nnaElectricalsHero from '@/assets/portfolio/nna-electricals-hero.jpg';
import mphelaIndustriesHero from '@/assets/portfolio/mphela-industries-hero.jpg';
import gogoCarwashHero from '@/assets/portfolio/gogo-carwash-hero.jpg';
import bongsKitchenHero from '@/assets/portfolio/bongs-kitchen-hero.jpg';
import empirialQuizinesHero from '@/assets/portfolio/empirial-quizines-hero.jpg';
import empirialAcademyHero from '@/assets/portfolio/empirial-academy-hero.jpg';
import uresureHero from '@/assets/portfolio/uresure-hero.jpg';
import ytShikaAttorneysHero from '@/assets/portfolio/yt-shika-attorneys-hero.jpg';
import empirialCoffeeHero from '@/assets/portfolio/empirial-coffee-hero.jpg';
import empirialEstateHero from '@/assets/portfolio/empirial-estate-hero.jpg';
import empirialPastryHero from '@/assets/portfolio/empirial-pastry-hero.jpg';
import empirialAttorneysHero from '@/assets/portfolio/empirial-attorneys-hero.jpg';
import missEmpirialSaHero from '@/assets/portfolio/miss-empirial-sa-hero.jpg';
import siyaleleProjectsHero from '@/assets/portfolio/siyalele-projects-hero.jpg';
import pitchlyHero from '@/assets/portfolio/pitchly-hero.jpg';
// The file is named "Breakfast Hamper" but the artwork is the Children's
// Lunch Pack poster, so it is titled by what it shows.
import lunchPackPoster from '@/assets/portfolio-archive/Breakfast Hamper BW.png';
import genesisNailsPoster from '@/assets/portfolio-archive/Genesis & Her Nails (2).png';
import gudaniDrivingPoster from '@/assets/portfolio-archive/Gudani Driving School.png';
import menuPoster from '@/assets/portfolio-archive/Our Menu (3).pdf.png';
import websiteDesignPoster from '@/assets/portfolio-archive/Website Design Poster.png';
import posterOne from '@/assets/portfolio-archive/1.jpg';
import posterTwo from '@/assets/portfolio-archive/2.jpg';
import posterThree from '@/assets/portfolio-archive/3.jpg';
import posterFour from '@/assets/portfolio-archive/4.jpg';
import PortfolioCoverflow from '@/features/marketing/components/PortfolioCoverflow';
import {
  Chip,
  CtaBand,
  GlassPage,
  Heading,
  PageHero,
  WHATSAPP,
  EMAIL,
  WhatsAppButton,
  card,
  darkButton,
  display,
  fadeUp,
  glass,
  lightButton,
  press,
} from '@/features/marketing/components/GlassSite';
import { AREA_LINKS, useSeo, type ProvinceCopy } from '@/features/marketing/lib/seo';

// Inner pages of the public site (Services, Portfolio, About, Contact and the
// province pages), in the same glass panel layout as the home page.

// Mirrors EmpirialDesigns_Service_Packages.pdf (the real, current service
// catalogue): same six services, same feature labels, same tier names.
// Prices are fixed and shown openly. Business and E-Commerce prices are the
// current ones; the others are proposed and wait for the owner's sign-off.
type Tier = { name: string; blurb: string; price: number; points: string[] };
type Service = {
  icon: typeof Globe2;
  title: string;
  cadence: string;
  text: string;
  detail?: string;
  includes?: string;
  features: string[];
  price?: number;
  from?: boolean;
  image?: string;
  tag?: string;
  tiers?: Tier[];
};

// Referral reward: a share of the referred client's first payment.
export const REFERRAL_RATE = 0.15;
export const REFERRAL_LABEL = '15%';
export const referralFor = (price: number) => Math.round(price * REFERRAL_RATE);

export const rand = (n: number) => `R${n.toLocaleString('en-ZA').replace(/\s/g, ',')}`;
const waLink = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const services: Service[] = [
  {
    icon: Rocket,
    title: 'Landing Page',
    cadence: 'Once-off',
    text: 'One page that turns visitors into enquiries.',
    detail:
      'A single, focused page for one offer, event or product. Ideal when you need to start advertising quickly and want every visitor to call, message or fill in a form.',
    price: 1500,
    image: gogoCarwashHero,
    tag: 'Quick start',
    features: ['One scrolling page', 'WhatsApp and call buttons', 'Enquiry form', 'Mobile friendly', 'Google ready', 'Clear call-to-action'],
  },
  {
    icon: Globe2,
    title: 'Business Website',
    cadence: 'Once-off',
    text: 'Your professional home online.',
    detail:
      'A full website that explains who you are, what you offer and how to reach you. Built so customers trust you at first look and can find you on Google and on the map.',
    price: 2500,
    image: mBendlaMAttorneysHero,
    tag: 'Recommended',
    features: ['Core Pages', 'Call-to-Action', 'Google Listing', 'Map Integration', 'Mobile Friendly', 'Quote Requests', 'AI & SEO Ready'],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Website',
    cadence: 'Once-off',
    text: 'Sell online, 24/7.',
    detail:
      'An online store where customers browse your products, pay securely and get a receipt, while you manage orders and stock from your own dashboard.',
    price: 5000,
    image: empirialCoffeeHero,
    includes: 'Everything in the Business Website, plus',
    features: ['Product catalog', 'Online payments', 'Receipts', 'Owner Dashboard', 'Checkout', 'Order tracking'],
  },
  {
    icon: Smartphone,
    title: 'Application Development',
    cadence: 'Once-off',
    text: 'A custom app built around how you work.',
    detail:
      'A web or mobile app with user accounts, built for your customers or your team to use every day. Price depends on the number of screens and features.',
    price: 15000,
    from: true,
    image: pitchlyHero,
    features: ['Custom Design', 'User Accounts', 'Admin Dashboard', 'Integrations', 'Notifications', 'Hosting & Launch'],
  },
  {
    icon: Code2,
    title: 'Custom Software Development',
    cadence: 'Once-off',
    text: 'A full system: web application plus website.',
    detail:
      'A complete system built for your business: a public website that brings customers in, and a web application behind it where you, your staff and your clients log in to do the work. SmiteTrade is one we built.',
    price: 25000,
    from: true,
    image: smiteTradeHero,
    includes: 'Web application and website, with',
    features: ['Public website', 'Staff and client logins', 'Admin Dashboard', 'Reports and exports', 'Integrations', 'Automation'],
  },
  {
    icon: Bot,
    title: 'AI Automation',
    cadence: 'Monthly',
    text: 'Custom AI agents built to do real work, for businesses and individuals.',
    detail:
      'We build AI agents that answer customers, capture leads, follow up and handle repeat admin, then keep them running and improving every month.',
    features: [],
    tiers: [
      { name: 'Starter', blurb: 'One task, automated', price: 1500, points: ['One AI agent', 'One task, done daily', 'Website widget or app'] },
      { name: 'Smart', blurb: 'Multiple tasks, working together', price: 3500, points: ['Up to three agents', 'Tasks that hand over to each other', 'Monthly tune-ups'] },
      { name: 'Elite', blurb: 'A full AI agent system', price: 7500, points: ['A full agent team', 'Connected to your tools', 'Priority support'] },
    ],
  },
  {
    icon: Megaphone,
    title: 'SEO & Social Media Management',
    cadence: 'Monthly',
    text: 'Get found, stay visible.',
    detail:
      'We help customers find you on Google and keep your social pages active, with a report every month that shows what changed.',
    features: [],
    tiers: [
      { name: 'Package 1', blurb: 'Get found on Google', price: 1500, points: ['Google Business profile', 'On-page SEO', 'Monthly report'] },
      { name: 'Package 2', blurb: 'Steady growth', price: 3000, points: ['Everything in Package 1', 'Blog posts every month', 'Two social channels'] },
      { name: 'Package 3', blurb: 'Full management', price: 5000, points: ['Everything in Package 2', 'Full social management', 'Content and posting done for you'] },
    ],
  },
];

// Monthly care plans for systems people log in to, priced by how many
// active users the system has. Figures are proposals awaiting sign-off.
type CarePlan = { icon: typeof Globe2; title: string; text: string; tiers: [string, number][] };
export const carePlans: CarePlan[] = [
  {
    icon: ShoppingCart,
    title: 'E-Commerce care',
    text: 'For online stores. Users are customers with accounts.',
    tiers: [['Up to 50 users', 950], ['51 to 500 users', 1850], ['501 to 2,000 users', 3000]],
  },
  {
    icon: Smartphone,
    title: 'App care',
    text: 'For web and mobile apps with logins.',
    tiers: [['Up to 50 users', 1250], ['51 to 500 users', 2500], ['501 to 2,000 users', 4500]],
  },
  {
    icon: Code2,
    title: 'Custom software care',
    text: 'For full systems with staff and client portals.',
    tiers: [['Up to 50 users', 1500], ['51 to 500 users', 3000], ['501 to 2,000 users', 5500]],
  },
];
const careIncludes = ['Hosting and uptime checks', 'Security updates', 'Regular backups', 'Bug fixes', 'Small content changes', 'WhatsApp support'];

// Marketing that comes with every care plan, growing with the user tier.
// Index matches the tier rows above (up to 50, 51 to 500, 501 to 2,000).
export const careMarketing: { users: string; label: string; points: string[] }[] = [
  {
    users: 'Up to 50 users',
    label: 'Get seen',
    points: ['4 social posts a month on one channel', 'Google Business profile kept up to date', 'Monthly performance report'],
  },
  {
    users: '51 to 500 users',
    label: 'Grow steadily',
    points: ['8 social posts a month on two channels', 'Basic SEO checks and fixes', 'One promo campaign a month', 'Monthly performance report'],
  },
  {
    users: '501 to 2,000 users',
    label: 'Grow faster',
    points: ['12 social posts a month on two channels', 'Ongoing SEO and one blog post a month', 'One email or promo campaign a month', 'Monthly report and a strategy call'],
  },
];

const IconBubble = ({ icon: Icon, size = 'md' }: { icon: typeof Globe2; size?: 'md' | 'lg' }) => (
  <span
    className={`grid shrink-0 place-items-center rounded-full bg-white shadow-[0_4px_14px_rgba(27,16,48,.12)] ${
      size === 'lg' ? 'h-14 w-14' : 'h-12 w-12'
    }`}
  >
    <Icon className={`${size === 'lg' ? 'h-6 w-6' : 'h-[22px] w-[22px]'} text-[#111]`} />
  </span>
);

// Once-off service: a real client screenshot on top, then the fixed price.
const ServiceCard = ({ service, index }: { service: Service; index: number }) => (
  <div className={`${card} group flex flex-col overflow-hidden p-2`}>
    <div className="relative h-[190px] overflow-hidden rounded-[18px] bg-[#0b0a12]">
      {service.image ? (
        <img
          src={service.image}
          alt={`Example of a ${service.title.toLowerCase()} we built`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(7,6,11,.75)_100%)]" />
      <div className="absolute bottom-3 left-3 flex items-center gap-2">
        <IconBubble icon={service.icon} />
        {service.tag ? <span className="rounded-full bg-[#8b5cf6] px-3 py-1 text-[12px] font-semibold text-white">{service.tag}</span> : null}
      </div>
      <span className={`${display} absolute right-4 top-3 text-[28px] font-semibold tracking-[-0.03em] text-white/70`}>0{index + 1}</span>
    </div>
    <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5">
      <h3 className={`${display} text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#111]`}>{service.title}</h3>
      <p className="mt-1.5 text-[15px] font-medium leading-[1.6] text-[#2a2733]">{service.text}</p>
      {service.detail ? <p className="mt-2 text-[14px] leading-[1.65] text-[#5d5968]">{service.detail}</p> : null}
      {service.price ? (
        <p className="mt-5 flex items-baseline gap-2">
          {service.from ? <span className="text-[13px] font-medium text-[#6b6778]">From</span> : null}
          <span className={`${display} text-[40px] font-semibold leading-none tracking-[-0.03em] text-[#111]`}>{rand(service.price)}</span>
          <span className="text-[13px] font-medium text-[#6b6778]">once-off</span>
        </p>
      ) : null}
      <p className="mt-5 text-[12px] font-semibold uppercase tracking-[.08em] text-[#7c3aed]">What you get</p>
      {service.includes ? <p className="mt-2 text-[13px] font-semibold text-[#111]">{service.includes}:</p> : null}
      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-[14px] text-[#2a2733]">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#efe8ff]">
              <Check className="h-3 w-3 text-[#7c3aed]" />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        <a
          href={waLink(`Hi Empirial Designs, I'm interested in the ${service.title}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={darkButton}
        >
          Get started <ArrowRight className="h-4 w-4" />
        </a>
        <Link to="/portfolio" className={`inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-sm font-semibold text-[#4a4656] hover:text-[#111] ${press}`}>
          See examples <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </div>
);

// Monthly service: three priced tiers side by side, the middle one highlighted.
const PlanTable = ({ service }: { service: Service }) => (
  <div>
    <div className="flex items-center gap-4">
      <IconBubble icon={service.icon} size="lg" />
      <div>
        <h3 className={`${display} text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#111]`}>{service.title}</h3>
        <p className="mt-0.5 text-[15px] text-[#4a4656]">{service.text}</p>
      </div>
    </div>
    {service.detail ? <p className="mt-4 max-w-[720px] text-[14px] leading-[1.65] text-[#5d5968]">{service.detail}</p> : null}
    <div className="mt-5 grid gap-4 md:grid-cols-3">
      {service.tiers?.map((tier, i) => {
        const featured = i === 1;
        return (
          <div
            key={tier.name}
            className={`relative flex flex-col rounded-[24px] p-6 ${
              featured
                ? 'bg-[#0b0a12] text-white shadow-[0_24px_50px_-20px_rgba(91,33,182,.6)]'
                : `${card} text-[#111]`
            }`}
          >
            {featured ? (
              <span className="absolute right-5 top-5 rounded-full bg-[#8b5cf6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[.08em] text-white">
                Recommended
              </span>
            ) : null}
            <p className={`text-[14px] font-semibold ${featured ? 'text-[#c4b5fd]' : 'text-[#7c3aed]'}`}>{tier.name}</p>
            <p className={`mt-1 text-[14px] ${featured ? 'text-white/75' : 'text-[#5d5968]'}`}>{tier.blurb}</p>
            <p className="mt-5 flex items-baseline gap-1.5">
              <span className={`${display} text-[38px] font-semibold leading-none tracking-[-0.03em]`}>{rand(tier.price)}</span>
              <span className={`text-[13px] font-medium ${featured ? 'text-white/60' : 'text-[#6b6778]'}`}>/ month</span>
            </p>
            <ul className="mt-5 space-y-2.5">
              {tier.points.map((pt) => (
                <li key={pt} className={`flex items-start gap-2 text-[14px] ${featured ? 'text-white/90' : 'text-[#2a2733]'}`}>
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? 'text-[#c4b5fd]' : 'text-[#7c3aed]'}`} />
                  {pt}
                </li>
              ))}
            </ul>
            <a
              href={waLink(`Hi Empirial Designs, I'm interested in ${service.title}, ${tier.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${press} ${
                featured ? 'bg-white text-[#111] hover:bg-[#f3f0ff]' : 'bg-[#111] text-white hover:bg-[#2a2733]'
              }`}
            >
              Choose {tier.name} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        );
      })}
    </div>
  </div>
);

const CarePlans = () => (
  <motion.section {...fadeUp} id="care" className={`${glass} scroll-mt-28 p-6 sm:p-10`}>
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Chip>Monthly maintenance</Chip>
        <Heading className="mt-4">Care plans with marketing, priced by users</Heading>
      </div>
      <p className="max-w-[400px] text-[15px] leading-[1.7] text-[#4a4656]">
        We keep your store, app or software running and we market it for you every month. A system with 2 users costs less to run than one with 500, so you pay for the size you are.
      </p>
    </div>
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {carePlans.map((plan) => (
        <div key={plan.title} className={`${card} flex flex-col p-6`}>
          <div className="flex items-center gap-3">
            <IconBubble icon={plan.icon} />
            <div>
              <h3 className={`${display} text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#111]`}>{plan.title}</h3>
              <p className="text-[13px] text-[#5d5968]">{plan.text}</p>
            </div>
          </div>
          <ul className="mt-5 divide-y divide-[#1b1030]/10">
            {plan.tiers.map(([users, price]) => (
              <li key={users} className="flex items-baseline justify-between gap-3 py-3">
                <span className="flex items-center gap-2 text-[14px] text-[#2a2733]">
                  <Users className="h-4 w-4 text-[#7c3aed]" /> {users}
                </span>
                <span className="text-right">
                  <span className={`${display} text-[22px] font-semibold tracking-[-0.02em] text-[#111]`}>{rand(price)}</span>
                  <span className="text-[12px] text-[#6b6778]"> / month</span>
                </span>
              </li>
            ))}
            <li className="py-3 text-[13px] text-[#5d5968]">Over 2,000 users: we price it with you.</li>
          </ul>
          <a
            href={waLink(`Hi Empirial Designs, I'm interested in ${plan.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2a2733] ${press}`}
          >
            Ask about {plan.title.toLowerCase()} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ))}
    </div>
    <div className={`${card} mt-4 p-5 sm:p-6`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="flex items-center gap-2 text-[14px] font-semibold text-[#111]">
          <Megaphone className="h-4 w-4 text-[#7c3aed]" /> Marketing included in every care plan
        </p>
        <p className="text-[13px] text-[#6b6778]">It grows with your plan size, whichever system you have.</p>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {careMarketing.map((tier) => (
          <div key={tier.users} className="rounded-2xl border border-[#1b1030]/10 bg-white/60 p-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7c3aed]">{tier.users}</p>
            <p className={`${display} mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[#111]`}>{tier.label}</p>
            <ul className="mt-3 space-y-2">
              {tier.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[14px] leading-[1.5] text-[#2a2733]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#efe8ff]">
                    <Check className="h-3 w-3 text-[#7c3aed]" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[13px] leading-[1.6] text-[#6b6778]">
        Want more reach? Add an SEO and Social Media plan for full management.
      </p>
    </div>
    <div className={`${card} mt-4 p-5 sm:p-6`}>
      <p className="text-[14px] font-semibold text-[#111]">Every care plan includes</p>
      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {careIncludes.map((item) => (
          <li key={item} className="flex items-center gap-2 text-[14px] text-[#2a2733]">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#efe8ff]">
              <Check className="h-3 w-3 text-[#7c3aed]" />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] leading-[1.6] text-[#6b6778]">
        A user is anyone with an account who logs in, such as staff, members or customers. Plans move up or down with your user count.
      </p>
    </div>
  </motion.section>
);

const promises: [typeof Globe2, string, string][] = [
  [ShieldCheck, 'Fixed price', 'The price you see is the price you pay.'],
  [Smartphone, 'Mobile first', 'Built to look right on every phone.'],
  [Globe2, 'Ready for Google', 'Set up so customers can find you.'],
  [MessageCircle, 'WhatsApp support', 'Talk to the people building it.'],
];

const steps: [string, string, string, typeof Globe2][] = [
  ['01', 'Discover', 'We learn your goals, your customers and what you need first.', Lightbulb],
  ['02', 'Design', 'We shape the look, the pages and how people will use it.', Sparkles],
  ['03', 'Build', 'We create clean, fast and secure products and test them well.', Code2],
  ['04', 'Scale', 'We launch, keep improving and help you grow.', Rocket],
];

const Process = () => (
  <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
    <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
      <div>
        <Chip>How we work</Chip>
        <Heading className="mt-4">
          Strategy. Design.
          <br />
          Build. Scale.
        </Heading>
      </div>
      <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#4a4656] lg:justify-self-end">
        Every project follows the same four steps, so you always know what is happening and what comes next.
      </p>
    </div>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([n, title, text, Icon]) => (
        <div key={n} className={`${card} p-6`}>
          <div className="flex items-center justify-between">
            <IconBubble icon={Icon} />
            <span className={`${display} text-[28px] font-semibold tracking-[-0.03em] text-[#d9d4e6]`}>{n}</span>
          </div>
          <h3 className={`${display} mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#111]`}>{title}</h3>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#5d5968]">{text}</p>
        </div>
      ))}
    </div>
  </motion.section>
);

export const ServicesPage = () => {
  useSeo({
    title: 'Services and Pricing | Empirial Designs',
    description:
      'Landing pages from R1,500, websites from R2,500, e-commerce from R5,000, apps, custom software, AI automation and SEO. Clear, fixed prices from Empirial Designs in Limpopo.',
    path: '/services',
  });
  const onceOff = services.filter((s) => s.cadence === 'Once-off');
  const ongoing = services.filter((s) => s.cadence === 'Monthly');
  return (
    <GlassPage>
      <PageHero
        image={aiImg}
        imagePos="object-[70%_center]"
        chip="Services and pricing"
        title="Clear prices for"
        accent="serious digital work"
        intro="Websites, online stores, apps, custom software, AI agents and SEO. One fixed price per service, so you know the cost before we start."
      >
        <a href="#pricing" className={lightButton}>
          See the prices <ArrowRight className="h-[18px] w-[18px]" />
        </a>
        <WhatsAppButton />
      </PageHero>

      <motion.section {...fadeUp} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map(([Icon, title, text]) => (
          <div key={title} className={`${glass} flex items-center gap-4 p-5`}>
            <IconBubble icon={Icon} />
            <div>
              <p className="text-[15px] font-semibold text-[#111]">{title}</p>
              <p className="text-[13px] leading-snug text-[#5d5968]">{text}</p>
            </div>
          </div>
        ))}
      </motion.section>

      <motion.section {...fadeUp} id="pricing" className={`${glass} scroll-mt-28 p-6 sm:p-10`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Chip>Built once</Chip>
            <Heading className="mt-4">Projects we build and hand over</Heading>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[1.7] text-[#4a4656]">Pay once. We design, build, launch and hand it over to you.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {onceOff.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Chip>Monthly</Chip>
            <Heading className="mt-4">Plans that keep working</Heading>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[1.7] text-[#4a4656]">Pick a plan, change it any month. No hidden extras.</p>
        </div>
        <div className="mt-8 space-y-10">
          {ongoing.map((service) => (
            <PlanTable key={service.title} service={service} />
          ))}
        </div>
      </motion.section>

      <CarePlans />

      <motion.section
        {...fadeUp}
        className="relative isolate overflow-hidden rounded-[30px] bg-[#0b0a12] p-8 shadow-[0_30px_70px_-30px_rgba(91,33,182,.6)] sm:p-12"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(129,56,255,.5),transparent_55%)]" />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Chip dark>Refer and earn</Chip>
            <h2 className={`${display} mt-5 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-[46px]`}>
              Know a business that needs us? Earn {REFERRAL_LABEL}.
            </h2>
            <p className="mt-4 max-w-[520px] text-[16px] leading-[1.7] text-white/75">
              Send us a business that needs a website, app or marketing. When they pay, you get {REFERRAL_LABEL} of their first payment.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <Link to="/refer" className={lightButton}>
              Refer a business <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
            <p className="text-[13px] text-white/60">For example, {rand(referralFor(2500))} for a Business Website referral.</p>
          </div>
        </div>
      </motion.section>

      <Process />

      <CtaBand
        title="Not sure which one fits? Ask us."
        text="Send a short message and we will point you to the right service and price."
      />
    </GlassPage>
  );
};

// Referral programme: anyone can send us a business and earn 15% of that
// client's first payment. The form opens WhatsApp with the details filled in.
const referSteps: [string, string, string, typeof Globe2][] = [
  ['01', 'Tell us who', 'Share the business name and how to reach them.', Users],
  ['02', 'We take it from there', 'We contact them and agree on the service and price.', MessageCircle],
  ['03', 'You get paid', `When they pay, you receive ${REFERRAL_LABEL} of their first payment.`, Sparkles],
];

export const ReferPage = () => {
  useSeo({
    title: `Refer a Business and Earn ${REFERRAL_LABEL} | Empirial Designs`,
    description: `Refer a business to Empirial Designs and earn ${REFERRAL_LABEL} of their first payment for any website, app, software, AI or SEO service.`,
    path: '/refer',
  });
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const text = [
      'Hi Empirial Designs, I would like to refer a business.',
      `My name: ${get('name')}`,
      `My number: ${get('phone')}`,
      `Business: ${get('business')}`,
      `Their contact: ${get('contact')}`,
      `Service they need: ${get('service')}`,
      get('notes') ? `Notes: ${get('notes')}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  return (
    <GlassPage>
      <PageHero
        image={brandStage}
        imagePos="object-center"
        chip="Referral programme"
        title="Refer a business."
        accent={`Earn ${REFERRAL_LABEL}.`}
        intro="Know someone who needs a website, an app or more customers? Send them our way and earn 15% of their first payment."
      >
        <a href="#refer-form" className={lightButton}>
          Refer someone now <ArrowRight className="h-[18px] w-[18px]" />
        </a>
      </PageHero>

      <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <Chip>How it works</Chip>
        <Heading className="mt-4">Three simple steps</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {referSteps.map(([n, title, text, Icon]) => (
            <div key={n} className={`${card} p-6`}>
              <div className="flex items-center justify-between">
                <IconBubble icon={Icon} />
                <span className={`${display} text-[28px] font-semibold tracking-[-0.03em] text-[#d9d4e6]`}>{n}</span>
              </div>
              <h3 className={`${display} mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#111]`}>{title}</h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#5d5968]">{text}</p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <Chip>What you earn</Chip>
        <Heading className="mt-4">{REFERRAL_LABEL} of the first payment</Heading>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const base = s.price ?? s.tiers?.[0]?.price ?? 0;
            return (
              <div key={s.title} className={`${card} flex items-center gap-4 p-5`}>
                <IconBubble icon={s.icon} />
                <div>
                  <p className="text-[14px] font-semibold text-[#111]">{s.title}</p>
                  <p className="text-[13px] text-[#5d5968]">
                    {s.price ? (s.from ? 'From ' : '') : 'From '}
                    <span className="font-semibold text-[#7c3aed]">{rand(referralFor(base))}</span>
                    {s.tiers ? ' per new client' : ''}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-5 text-[13px] text-[#6b6778]">
          You are paid once the client has paid. Bigger projects earn more, because it is always {REFERRAL_LABEL} of what they pay first.
        </p>
      </motion.section>

      <motion.section {...fadeUp} id="refer-form" className={`${glass} scroll-mt-28 p-6 sm:p-10`}>
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Chip>Send a referral</Chip>
            <Heading className="mt-4">Who should we talk to?</Heading>
            <p className="mt-4 max-w-[380px] text-[15px] leading-[1.7] text-[#4a4656]">
              Fill this in and it opens WhatsApp with everything ready to send to us.
            </p>
          </div>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Your name
              <input required name="name" autoComplete="name" className={input} />
            </label>
            <label className={label}>
              Your WhatsApp number
              <input required name="phone" type="tel" autoComplete="tel" className={input} />
            </label>
            <label className={label}>
              Business you are referring
              <input required name="business" className={input} />
            </label>
            <label className={label}>
              Their contact person or number
              <input required name="contact" className={input} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              Service they need
              <select name="service" defaultValue={services[0].title} className={input}>
                {services.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>
              Anything we should know? (optional)
              <textarea name="notes" rows={3} className={`${input} resize-none`} />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className={darkButton}>
                <MessageCircle className="h-4 w-4" /> Send referral on WhatsApp
              </button>
              {sent ? <p className="text-[13px] font-medium text-[#5b21b6]">Thank you. Press send in WhatsApp and we will take it from there.</p> : null}
            </div>
          </form>
        </div>
      </motion.section>
    </GlassPage>
  );
};

type Project = { title: string; category: string; type: string; image: string; url?: string; logo?: string; caseStudy?: string };

const projects: Project[] = [
  { title: 'SmiteTrade', category: 'Apps', type: 'Retail software · Web app · Website', image: smiteTradeHero, url: 'https://smitetrade.co.za', caseStudy: 'smitetrade' },
  { title: 'MrPDF', category: 'Apps', type: 'Document software · Website · App', image: mrpdfHero, url: 'https://mrpdf.co.za', caseStudy: 'mrpdf' },
  { title: 'CareerGate', category: 'Websites', type: 'Career platform · Website · Digital experience', image: careergateHero, url: 'https://careergate.co.za' },
  { title: 'Pitchly', category: 'AI & Automation', type: 'AI outreach software · App', image: pitchlyHero, url: 'https://pitchly-5e336.web.app', caseStudy: 'pitchly' },
  { title: 'Zion', category: 'Apps', type: 'AI trading software · Android app', image: zionHero, url: 'https://apex-905a6.web.app/', caseStudy: 'zion' },
  { title: 'Samtambani', category: 'Websites', type: 'Business website · Digital experience', image: samtambaniHero, url: 'https://samtambani.netlify.app' },
  { title: 'Little Saints', category: 'Websites', type: 'Business website · Brand experience', image: littleSaintsHero, url: 'https://littlesaints.co.za' },
  { title: 'M Bendla-M Attorneys', category: 'Websites', type: 'Legal website · Professional services', image: mBendlaMAttorneysHero, url: 'https://www.mbendelamtattorneys.co.za', logo: mbendelaLogo },
  { title: 'NNA Electricals', category: 'Websites', type: 'Business website · Services', image: nnaElectricalsHero, url: 'https://nnaelectrical.co.za/' },
  { title: 'Mphela Industries', category: 'Websites', type: 'Business website · Digital presence', image: mphelaIndustriesHero, url: 'https://mphelaindus.web.app/', logo: mphelaLogo },
  { title: 'GoGo Carwash', category: 'Websites', type: 'Service website · Local business', image: gogoCarwashHero, url: 'https://gogocarwash1.netlify.app' },
  { title: "Bong's Kitchen", category: 'E-commerce', type: 'Food brand · Website · Menu experience', image: bongsKitchenHero, url: 'https://bongskitchen.netlify.app' },
  { title: 'Empirial Quizines', category: 'Branding', type: 'Food brand · Visual identity · Website', image: empirialQuizinesHero, url: 'https://empirialquizines.netlify.app' },
  { title: 'Empirial Academy', category: 'Websites', type: 'Education platform · Website', image: empirialAcademyHero, url: 'https://empirialacademy.netlify.app' },
  { title: 'UreSure', category: 'Apps', type: 'Digital product · App concept', image: uresureHero, url: 'https://uresure.netlify.app' },
  { title: 'YT Shika Attorneys', category: 'Websites', type: 'Legal website · Professional services', image: ytShikaAttorneysHero, url: 'https://ytshikaattonerys.netlify.app/', logo: ytShikaLogo },
  { title: 'Empirial Coffee', category: 'E-commerce', type: 'Coffee brand · Website · E-commerce', image: empirialCoffeeHero, url: 'https://empirialcoffee.netlify.app' },
  { title: 'Empirial Estate', category: 'Websites', type: 'Property website · Digital experience', image: empirialEstateHero, url: 'https://empirialestate.netlify.app' },
  { title: 'Empirial Pastry', category: 'E-commerce', type: 'Food brand · Website · E-commerce', image: empirialPastryHero, url: 'https://empirialpastry.netlify.app' },
  { title: 'Empirial Attorneys', category: 'Websites', type: 'Legal website · Professional services', image: empirialAttorneysHero, url: 'https://empirialattorney.netlify.app/', logo: empirialAttorneysLogo },
  { title: 'Miss Empirial SA', category: 'Branding', type: 'Personal brand · Campaign website', image: missEmpirialSaHero, url: 'https://missempirialsa.netlify.app' },
  { title: 'Siyalele Projects', category: 'Websites', type: 'Business website · Project showcase', image: siyaleleProjectsHero, url: 'https://siyaleleprojects.netlify.app', logo: siyaleleLogo },
];

const posterDesigns: Project[] = [
  { title: "Children's Lunch Pack", category: 'Poster Design', type: 'Promotional poster · Food', image: lunchPackPoster },
  { title: 'Genesis & Her Nails', category: 'Poster Design', type: 'Price list poster · Beauty', image: genesisNailsPoster },
  { title: 'Gudani Driving School', category: 'Poster Design', type: 'Promotional poster · Education', image: gudaniDrivingPoster },
  { title: 'Our Menu', category: 'Poster Design', type: 'Menu design · Food & hospitality', image: menuPoster },
  { title: 'Website Design', category: 'Poster Design', type: 'Campaign poster · Digital services', image: websiteDesignPoster },
  { title: 'TT Resellers: Arthur Ford', category: 'Poster Design', type: 'Product poster · Fragrance', image: posterOne },
  { title: 'TT Resellers: Arthur Ford, blue', category: 'Poster Design', type: 'Product poster · Fragrance', image: posterTwo },
  { title: 'TT Resellers: Exclusive Range', category: 'Poster Design', type: 'Product range poster · Body care', image: posterThree },
  { title: 'TT Resellers: Exclusive Range, blue', category: 'Poster Design', type: 'Product range poster · Body care', image: posterFour },
];

const filters = ['All', 'Websites', 'Apps', 'AI & Automation', 'Branding', 'E-commerce'];

const ProjectCardBody = ({ project }: { project: Project }) => (
  <>
    <div className="relative overflow-hidden rounded-[18px]">
      <img
        src={project.image}
        alt={`${project.title} website`}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      {project.logo ? (
        <span className="absolute bottom-3 left-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white bg-white p-1.5 shadow-[0_10px_24px_-10px_rgba(27,16,48,.55)]">
          <img src={project.logo} alt={`${project.title} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
        </span>
      ) : null}
    </div>
    <div className="flex items-start justify-between gap-3 px-3 pb-3 pt-4">
      <div className="min-w-0">
        <h3 className={`${display} truncate text-[18px] font-semibold tracking-[-0.02em] text-[#111]`}>{project.title}</h3>
        <p className="mt-1 line-clamp-1 text-[13px] text-[#6b6778]">{project.type}</p>
      </div>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#111] text-white transition-transform duration-200 group-hover:rotate-45">
        {project.caseStudy ? <ArrowRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
      </span>
    </div>
    {project.caseStudy ? (
      <p className="px-3 pb-3 text-[12px] font-semibold text-[#6d28d9]">Read the project review</p>
    ) : null}
  </>
);

// Projects with a review open it first (like a Framer template page), and the
// review has the "Visit live site" button. The rest go straight to the site.
const ProjectCard = ({ project }: { project: Project }) =>
  project.caseStudy ? (
    <Link to={`/work/${project.caseStudy}`} className={`group block overflow-hidden ${card} p-2 ${press}`}>
      <ProjectCardBody project={project} />
    </Link>
  ) : (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={`group block overflow-hidden ${card} p-2 ${press}`}>
      <ProjectCardBody project={project} />
    </a>
  );

export const PortfolioPage = () => {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <GlassPage>
      <PageHero
        image={portfolioImg}
        imagePos="object-[70%_center]"
        chip="Our Portfolio"
        title="Work built for"
        accent="real businesses"
        intro={`${projects.length} live websites, apps and platforms we designed and built, plus posters and campaigns.`}
      >
        <a href="#projects" className={lightButton}>
          See the projects <ArrowRight className="h-[18px] w-[18px]" />
        </a>
        <WhatsAppButton label="Start yours on WhatsApp" />
      </PageHero>

      <motion.section {...fadeUp} id="projects" className={`${glass} scroll-mt-4 p-6 sm:p-10`}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Chip>Websites and apps</Chip>
            <Heading className="mt-4">Featured Creations</Heading>
          </div>
          <div className="flex max-w-full flex-wrap gap-1 rounded-[22px] bg-[#e6e4ec]/80 p-1.5" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-full px-4 py-2 text-[13px] font-medium ${press} ${
                  filter === item ? 'bg-[#111] text-white' : 'text-[#2a2733] hover:bg-white/80'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <Link
          to="/work"
          className={`mt-6 inline-flex items-center gap-2 rounded-full bg-[#f1ebff] px-5 py-2.5 text-[14px] font-semibold text-[#5b21b6] hover:bg-[#e6dbff] ${press}`}
        >
          Read our software project reviews <ArrowRight className="h-4 w-4" />
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <p className="mr-2 text-[13px] font-medium text-[#6b6778]">Brands we have built for</p>
          {projects.filter((p) => p.logo).map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title} website`}
              className={`flex h-16 w-24 items-center justify-center overflow-hidden rounded-2xl border border-white bg-white p-2 shadow-[0_10px_24px_-14px_rgba(27,16,48,.4)] ${press}`}
            >
              <img src={p.logo} alt={`${p.title} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
            </a>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </motion.section>

      <motion.section
        {...fadeUp}
        className="relative isolate overflow-hidden rounded-[30px] bg-[#0b0a12] py-10 shadow-[0_30px_70px_-30px_rgba(27,16,48,.6)] sm:py-12"
      >
        <img src={geometricBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(129,56,255,.35),transparent_45%),linear-gradient(180deg,rgba(11,10,18,.75),rgba(11,10,18,.95))]" />
        <div className="mb-8 px-6 sm:px-10">
          <Chip dark>Poster design</Chip>
          <h2 className={`${display} mt-5 text-[36px] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-[48px]`}>
            Campaigns made to stand out
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-[1.7] text-white/75">
            Promotional posters, menus and price lists designed for real businesses.
          </p>
        </div>
        <PortfolioCoverflow projects={posterDesigns} layout="poster" />
      </motion.section>

      <CtaBand title="Want your business here next?" text="Tell us what you want to build and we will show you how we would do it." />
    </GlassPage>
  );
};

const values: [string, string, string, typeof Globe2][] = [
  ['01', 'Ideas into reality', 'We turn rough ideas into clear, working products.', Lightbulb],
  ['02', 'Human + AI connection', 'People-first design, powered by smart technology.', Users],
  ['03', 'Built to last', 'Clean, secure code that keeps working after launch.', ShieldCheck],
  ['04', 'Forward momentum', 'We keep improving, so your business keeps moving.', Rocket],
];

export const AboutPage = () => (
  <GlassPage>
    <PageHero
      image={humanRobot}
      imagePos="object-[65%_center]"
      chip="About Us"
      title="Building intelligent digital"
      accent="businesses"
      intro="Empirial Designs helps ambitious people turn good ideas into clear, credible and useful digital products."
    >
      <Link to="/portfolio" className={lightButton}>
        View our work <ArrowRight className="h-[18px] w-[18px]" />
      </Link>
      <WhatsAppButton />
    </PageHero>

    <motion.section {...fadeUp} className={`${glass} grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr]`}>
      <div>
        <Chip>Our story</Chip>
        <Heading className="mt-5">Where human thinking meets useful technology</Heading>
        <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#4a4656]">
          <p>
            We started Empirial Designs because too many businesses are forced to choose between good design and technology that works. We believe the best digital products need both.
          </p>
          <p>
            Our job is to bring clarity to complex ideas, create experiences people trust, and build systems that keep your business moving after launch.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-8">
          {[
            ['20+', 'Projects in our portfolio'],
            ['3', 'Provinces served'],
            ['6', 'Services under one roof'],
          ].map(([value, text]) => (
            <div key={text}>
              <p className={`${display} text-[38px] font-semibold leading-none tracking-[-0.03em] text-[#111]`}>{value}</p>
              <p className="mt-1.5 text-[13px] text-[#6b6778]">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-[24px] shadow-[0_18px_40px_-18px_rgba(27,16,48,.45)]">
        <img src={brandStage} alt="The EMPIRIAL mark on a stage" loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
      </div>
    </motion.section>

    <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Chip>What drives us</Chip>
          <Heading className="mt-4">Our values</Heading>
        </div>
        <p className="max-w-[380px] text-[15px] leading-[1.7] text-[#4a4656]">Four ideas behind every website, app and system we build.</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(([n, title, text, Icon]) => (
          <div key={n} className={`${card} p-6`}>
            <div className="flex items-center justify-between">
              <IconBubble icon={Icon} />
              <span className={`${display} text-[28px] font-semibold tracking-[-0.03em] text-[#d9d4e6]`}>{n}</span>
            </div>
            <h3 className={`${display} mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#111]`}>{title}</h3>
            <p className="mt-2 text-[14px] leading-[1.7] text-[#5d5968]">{text}</p>
          </div>
        ))}
      </div>
    </motion.section>

    <motion.section {...fadeUp} className={`${glass} grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[.95fr_1.05fr]`}>
      <div className="overflow-hidden rounded-[24px] shadow-[0_18px_40px_-18px_rgba(27,16,48,.45)]">
        <img src={workspace} alt="The EMPIRIAL workspace" loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
      </div>
      <div>
        <Chip>Where we are</Chip>
        <Heading className="mt-5">Based in Makhado, working across South Africa</Heading>
        <p className="mt-5 text-[15px] leading-[1.7] text-[#4a4656]">
          We are in Makhado (Louis Trichardt), Limpopo, and work with businesses in Limpopo, Mpumalanga, Gauteng and beyond. Most projects run remotely, with direct contact on WhatsApp the whole way.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/contact" className={darkButton}>
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/services" className={`inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#111] shadow-[0_4px_12px_rgba(27,16,48,.1)] ${press}`}>
            Our services
          </Link>
        </div>
      </div>
    </motion.section>

    <CtaBand title="Have an idea? Let us make it real." text="Tell us what you are working towards and we will help you find the smartest next step." />
  </GlassPage>
);

const input =
  'w-full rounded-[14px] border border-[#1b1030]/10 bg-white px-4 py-3 text-[15px] text-[#111] outline-none transition-shadow duration-200 placeholder:text-[#9a96a6] focus:border-[#8138ff]/50 focus:shadow-[0_0_0_4px_rgba(129,56,255,.12)]';
const label = 'flex flex-col gap-1.5 text-[13px] font-medium text-[#2a2733]';

const budgets = ["Let's discuss", 'R10k to R25k', 'R25k to R50k', 'R50k+'];

const contactCards: [typeof Globe2, string, string][] = [
  [MessageCircle, 'Prefer WhatsApp?', 'Message us directly for a quick chat about your project.'],
  [Mail, 'Prefer email?', 'Send us your brief and any files, and we will reply by email.'],
  [ShieldCheck, 'A clear next step', 'We review your brief, ask the important questions and recommend a practical way forward.'],
  [MapPin, 'Based in Makhado', 'Makhado (Louis Trichardt), Limpopo. Working with businesses across South Africa.'],
];

// No email backend yet, so the enquiry opens as a ready-written WhatsApp
// message or email to the studio. The visitor only has to press send.
export const ContactPage = () => {
  const [sent, setSent] = useState<false | 'email' | 'whatsapp'>(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (key: string, name: string) => {
      const value = String(data.get(name) ?? '').trim();
      return value ? `${key}: ${value}` : null;
    };
    const details = [field('Name', 'name'), field('Company', 'company'), field('Email', 'email'), field('Phone', 'phone'), field('Budget', 'budget')].filter(Boolean);
    const text = ['Hi Empirial Designs, I would like to discuss a project.', details.join('\n'), String(data.get('description') ?? '').trim()]
      .filter(Boolean)
      .join('\n\n');
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email' ? 'email' : 'whatsapp';
    if (via === 'email') {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('New project enquiry')}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    }
    setSent(via);
  };

  return (
    <GlassPage>
      <PageHero
        image={robotCloseup}
        imagePos="object-[70%_center]"
        chip="Contact"
        title="Let's build something"
        accent="incredible"
        intro="Tell us what you are working towards and we will help you work out the smartest next step."
      >
        <WhatsAppButton label="Chat on WhatsApp: 065 185 1943" />
      </PageHero>

      <motion.section {...fadeUp} className={`${glass} grid gap-6 p-4 sm:p-8 lg:grid-cols-[1.35fr_.65fr]`}>
        <form onSubmit={submit} className={`${card} p-6 sm:p-8`}>
          <Chip>Project enquiry</Chip>
          <Heading className="mt-4">Tell us about your project</Heading>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className={label}>
              Name
              <input name="name" required autoComplete="name" className={input} placeholder="Your name" />
            </label>
            <label className={label}>
              Company
              <input name="company" autoComplete="organization" className={input} placeholder="Business name" />
            </label>
            <label className={label}>
              Email
              <input name="email" type="email" autoComplete="email" className={input} placeholder="you@business.co.za" />
            </label>
            <label className={label}>
              Phone
              <input name="phone" type="tel" autoComplete="tel" className={input} placeholder="072 000 0000" />
            </label>
          </div>
          <label className={`mt-5 ${label}`}>
            Budget
            <select name="budget" className={input} defaultValue={budgets[0]}>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label className={`mt-5 ${label}`}>
            Project description
            <textarea name="description" required rows={5} className={`${input} resize-none`} placeholder="What are you trying to build or improve?" />
          </label>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="submit" value="whatsapp" className={darkButton}>
              {sent === 'whatsapp' ? 'Opened in WhatsApp' : 'Send on WhatsApp'}
              {sent === 'whatsapp' ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </button>
            <button
              type="submit"
              value="email"
              className={`inline-flex items-center gap-2.5 rounded-full border border-[#111]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#111] hover:bg-[#f4f2f8] ${press}`}
            >
              {sent === 'email' ? 'Opened in email' : 'Send by email'}
              {sent === 'email' ? <Check className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
            </button>
          </div>
          <p className="mt-3 text-[13px] leading-[1.6] text-[#6b6778]">
            {sent
              ? `Thank you. Press send in ${sent === 'email' ? 'your email app' : 'WhatsApp'} and we will get back to you soon.`
              : `Your message opens ready to send, on WhatsApp or by email to ${EMAIL}.`}
          </p>
        </form>

        <div className="grid content-start gap-4">
          {contactCards.map(([Icon, title, text], i) => (
            <div key={title} className={`${card} p-6`}>
              <IconBubble icon={Icon} />
              <h3 className={`${display} mt-5 text-[19px] font-semibold tracking-[-0.02em] text-[#111]`}>{title}</h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#5d5968]">{text}</p>
              {i === 0 ? (
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-[#111] ${press}`}>
                  065 185 1943 <ArrowRight className="h-4 w-4" />
                </a>
              ) : null}
              {i === 1 ? (
                <a href={`mailto:${EMAIL}`} className={`mt-4 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-[#111] ${press}`}>
                  {EMAIL} <ArrowRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </motion.section>
    </GlassPage>
  );
};

// Province landing pages: one per province, so a page targeting "Limpopo"
// still surfaces for town-level searches because the towns are named in the
// copy. Content lives in lib/seo.ts (PROVINCES) so the meta tags and the
// on-page copy come from the same source.
export const ProvincePage = ({ copy }: { copy: ProvinceCopy }) => {
  useSeo({
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: copy.metaKeywords,
    path: `/${copy.slug}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'EMPIRIAL',
      url: `https://www.empirialdesigns.co.za/${copy.slug}`,
      telephone: '+27651851943',
      email: 'info@empirialdesigns.co.za',
      areaServed: copy.localHeading
        ? { '@type': 'City', name: copy.province, containedInPlace: { '@type': 'AdministrativeArea', name: copy.region } }
        : copy.province,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Makhado',
        addressRegion: 'Limpopo',
        addressCountry: 'ZA',
      },
    },
  });
  return (
    <GlassPage>
      <PageHero image={heroImg} imagePos="object-[72%_center]" chip={`Web design in ${copy.province}`} title={copy.h1} intro={copy.intro}>
        <Link to="/contact" className={lightButton}>
          Get a free quote <ArrowRight className="h-[18px] w-[18px]" />
        </Link>
        <WhatsAppButton />
      </PageHero>

      <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <Chip>{copy.province}</Chip>
            <Heading className="mt-4">What we build in {copy.province}</Heading>
          </div>
          <p className="max-w-[520px] text-[15px] leading-[1.7] text-[#4a4656] lg:justify-self-end">{copy.reach}</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.title} to="/services" className={`${card} block p-6 ${press}`}>
              <IconBubble icon={service.icon} />
              <h3 className={`${display} mt-5 text-[19px] font-semibold tracking-[-0.02em] text-[#111]`}>{service.title}</h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5d5968]">{service.text}</p>
            </Link>
          ))}
        </div>
        <Link to="/services" className={`mt-8 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-[#111] ${press}`}>
          View our full services <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.section>

      {copy.city ? (
        <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
          <Chip>{copy.province}</Chip>
          <Heading className="mt-4">{copy.city.heading}</Heading>
          {copy.city.paragraphs.map((para) => (
            <p key={para} className="mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[#4a4656]">{para}</p>
          ))}
          <p className="mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[#4a4656]">
            {copy.city.linkPrefix}{' '}
            <Link to={`/${copy.city.linkSlug}`} className={`rounded-sm font-semibold text-[#111] underline underline-offset-4 ${press}`}>
              {copy.city.linkText}
            </Link>
            .
          </p>
        </motion.section>
      ) : null}

      {copy.localHeading ? (
        <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <Chip>{copy.province}</Chip>
              <Heading className="mt-4">{copy.localHeading}</Heading>
              {copy.localParagraphs?.map((para) => (
                <p key={para} className="mt-4 max-w-[560px] text-[15px] leading-[1.7] text-[#4a4656]">{para}</p>
              ))}
            </div>
            <div className={`${card} p-6`}>
              <h3 className={`${display} text-[19px] font-semibold tracking-[-0.02em] text-[#111]`}>What we set up for {copy.province} businesses</h3>
              <ul className="mt-4 grid gap-3">
                {copy.localPoints?.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#2a2733]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#efe8ff]">
                      <Check className="h-3 w-3 text-[#7c3aed]" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {copy.nearby?.length ? (
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[#4a4656]">
              <span>We also build websites in</span>
              {copy.nearby.map((slug) => {
                const area = AREA_LINKS.find((x) => x.slug === slug);
                return area ? (
                  <Link key={slug} to={`/${slug}`} className={`rounded-full font-semibold text-[#111] underline underline-offset-4 ${press}`}>
                    {area.label}
                  </Link>
                ) : null;
              })}
            </p>
          ) : null}
        </motion.section>
      ) : null}

      <CtaBand
        title={`Ready for a website that gets found in ${copy.province}?`}
        text="Get a free, no-obligation quote. We will tell you exactly what it takes to get your business showing up online."
        button="Get a free quote"
      />
    </GlassPage>
  );
};
