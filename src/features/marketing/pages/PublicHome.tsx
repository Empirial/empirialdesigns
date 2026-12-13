import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Gem,
  Headphones,
  LayoutDashboard,
  MessageCircle,
  Smartphone,
  Star,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Chip, GlassPage, Heading, Nav, WHATSAPP, display, fadeUp, glass, press } from '@/features/marketing/components/GlassSite';
import heroImg from '@/assets/Brand ID/generated/empirial-hero.webp';
import stageImg from '@/assets/Brand ID/generated/empirial-brand-stage.webp';
import aiImg from '@/assets/Brand ID/generated/empirial-ai-automation.webp';
import workspaceImg from '@/assets/Brand ID/generated/empirial-workspace.webp';
import humanRobotImg from '@/assets/Brand ID/generated/empirial-human-robot.webp';
import robotCloseupImg from '@/assets/Brand ID/generated/empirial-robot-closeup.webp';
import geometricBg from '@/assets/Brand ID/generated/empirial-geometric-bg.webp';
import nnaHero from '@/assets/portfolio/nna-electricals-hero.jpg';
import zionHero from '@/assets/portfolio/zion-hero.jpg';
import careergateHero from '@/assets/portfolio/careergate-hero.jpg';
import smiteHero from '@/assets/portfolio/smite-trade-hero.jpg';
import pitchlyHero from '@/assets/portfolio/pitchly-hero.jpg';

// Home page in the light "glass panel" layout: glass nav pill inside a dark
// photo hero, then stacked frosted panels (About, Services, Portfolio band,
// Testimonials, Blog) and a dark footer.
// Text in [square brackets] is a placeholder waiting for real content.

const services = [
  { title: 'Web Development', text: 'Business websites and online stores.', icon: Code2, image: nnaHero, pos: 'object-left-top' },
  { title: 'App Development', text: 'Android and iOS apps for your customers.', icon: Smartphone, image: zionHero, pos: 'object-[70%_30%]' },
  { title: 'AI Automation', text: 'Smart tools that save your team time.', icon: Cpu, image: aiImg, pos: 'object-center' },
  { title: 'Custom Software', text: 'Dashboards and systems for your business.', icon: LayoutDashboard, image: careergateHero, pos: 'object-left-top' },
];

const featured = [
  { title: 'Smite Trade', tag: 'Trading platform', image: smiteHero, url: 'https://smitetrade.co.za', pos: 'object-[50%_20%]' },
  { title: 'Pitchly', tag: 'AI product', image: pitchlyHero, url: 'https://pitchly-5e336.web.app', pos: 'object-[50%_25%]' },
  { title: 'Zion', tag: 'Trading platform', image: zionHero, url: 'https://apex-905a6.web.app/', pos: 'object-[78%_40%]' },
];

const posts = [workspaceImg, humanRobotImg, robotCloseupImg];

const features: [typeof Zap, string][] = [
  [Zap, 'Custom software built around how you work'],
  [Gem, 'Clean, fast and secure code in every project'],
  [Headphones, 'Direct support on WhatsApp'],
];

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div>
    <p className={`${display} text-[38px] font-semibold leading-none tracking-[-0.03em] text-white`}>{value}</p>
    <p className="mt-1.5 text-[13px] leading-snug text-white/75">{label}</p>
  </div>
);

const Hero = () => (
  <section className="relative isolate z-30 min-h-[680px] overflow-hidden rounded-[32px] bg-[#07060b] shadow-[0_30px_70px_-30px_rgba(27,16,48,.55)] lg:min-h-[640px]">
    <img src={heroImg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[72%_center]" />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,6,11,.9)_0%,rgba(7,6,11,.62)_42%,rgba(7,6,11,.12)_74%,rgba(7,6,11,.3)_100%)]" />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_55%,rgba(7,6,11,.65)_100%)]" />
    <Nav />
    <div className="px-6 pb-14 pt-[132px] sm:px-14 sm:pt-[150px]">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 18 }}>
        <Chip dark>Web, app and software studio</Chip>
        <h1 className={`${display} mt-6 text-[64px] font-semibold leading-[.92] tracking-[-0.045em] text-white sm:text-[96px] lg:text-[116px]`}>
          Ideas to
          <br />
          <span className="bg-[linear-gradient(90deg,#ede6ff_0%,#b49bff_45%,#7c3aed_100%)] bg-clip-text pb-2 text-transparent">Reality</span>
        </h1>
        <p className="mt-6 max-w-[520px] text-lg leading-[1.6] text-white/90 sm:text-xl">
          We design, build and grow websites, apps and software for South African businesses.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <Link to="/portfolio" className={`inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-semibold text-[#111] ${press}`}>
            View our work <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-3 rounded-full text-base font-medium text-white ${press}`}
          >
            <span className="grid h-[52px] w-[52px] place-items-center rounded-full border-[1.5px] border-white/60 bg-white/10 transition-transform duration-200 group-hover:scale-105">
              <MessageCircle className="h-[22px] w-[22px]" />
            </span>
            Chat on WhatsApp
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.15 }}
        className="mt-12 flex flex-wrap gap-6 rounded-[26px] border border-white/20 bg-[#1a1724]/45 p-6 backdrop-blur-xl lg:absolute lg:right-6 lg:top-[150px] lg:mt-0 lg:w-[158px] lg:flex-col lg:flex-nowrap lg:gap-5"
      >
        <Stat value="20+" label="Projects in our portfolio" />
        <div className="hidden h-px bg-white/20 lg:block" />
        <Stat value="3" label="Provinces served" />
        <div className="hidden h-px bg-white/20 lg:block" />
        <div>
          <div className="flex -space-x-2.5">
            {['#cfc6e6', '#b8acd9', '#a294cc'].map((c) => (
              <span key={c} className="h-[34px] w-[34px] rounded-full border-2 border-white/90" style={{ background: c }} />
            ))}
          </div>
          <p className="mt-2.5 text-[13px] leading-snug text-white/75">Trusted by businesses across Limpopo</p>
        </div>
      </motion.div>
    </div>
    <div aria-hidden className="absolute bottom-6 left-1/2 hidden h-[42px] w-[26px] -translate-x-1/2 rounded-full border-[1.5px] border-white/70 sm:block">
      <span className="absolute left-1/2 top-2 h-2.5 w-[3px] -translate-x-1/2 animate-bounce rounded-full bg-white/80" />
    </div>
  </section>
);

const About = () => (
  <motion.section {...fadeUp} className={`${glass} grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr_.95fr]`}>
    <div>
      <Chip>About Us</Chip>
      <Heading className="mt-5">Built in Limpopo, made for business</Heading>
      <p className="mt-5 max-w-[380px] text-[15px] leading-[1.7] text-[#4a4656]">
        Empirial Designs is a web, app and software engineering studio in Makhado. We build websites, mobile apps and custom systems that help businesses run and grow.
      </p>
      <Link to="/about" className={`mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#111] px-6 py-3.5 text-sm font-semibold text-white ${press}`}>
        Learn more <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
    <div className="overflow-hidden rounded-[24px] shadow-[0_18px_40px_-18px_rgba(27,16,48,.45)]">
      <img src={stageImg} alt="The EMPIRIAL mark on a stage" className="aspect-[4/3] h-full w-full object-cover" loading="lazy" />
    </div>
    <div className="grid gap-3">
      {features.map(([Icon, text]) => (
        <div key={text} className="flex items-center gap-4 rounded-[20px] bg-white/55 p-2.5 pr-4">
          <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-white shadow-[0_4px_14px_rgba(27,16,48,.09)]">
            <Icon className="h-[22px] w-[22px] text-[#111]" />
          </span>
          <p className="text-[16px] font-medium leading-snug text-[#1a1724]">{text}</p>
        </div>
      ))}
    </div>
  </motion.section>
);

const Services = () => (
  <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Chip>Our Services</Chip>
        <Heading className="mt-4">What We Offer</Heading>
      </div>
      <Link to="/services" className={`inline-flex items-center gap-2 rounded-full text-sm font-semibold text-[#111] ${press}`}>
        Explore all services <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map(({ title, text, icon: Icon, image, pos }) => (
        <Link
          key={title}
          to="/services"
          className={`group overflow-hidden rounded-[24px] border border-white bg-white/80 shadow-[0_14px_32px_-18px_rgba(27,16,48,.35)] ${press}`}
        >
          <div className="h-[168px] overflow-hidden">
            <img src={image} alt="" loading="lazy" className={`h-full w-full object-cover ${pos} transition-transform duration-500 group-hover:scale-105`} />
          </div>
          <div className="relative px-5 pb-6 pt-9">
            <span className="absolute -top-6 left-5 grid h-12 w-12 place-items-center rounded-full bg-white shadow-[0_4px_14px_rgba(27,16,48,.14)]">
              <Icon className="h-[22px] w-[22px] text-[#111]" />
            </span>
            <h3 className={`${display} text-[19px] font-semibold tracking-[-0.02em] text-[#111]`}>{title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#5d5968]">{text}</p>
          </div>
        </Link>
      ))}
    </div>
  </motion.section>
);

const tilt = ['lg:-rotate-[8deg] lg:translate-y-4', 'lg:-translate-y-5 lg:scale-105', 'lg:rotate-[8deg] lg:translate-y-4'];

const Featured = () => (
  <motion.section
    {...fadeUp}
    className="relative isolate grid overflow-hidden rounded-[30px] bg-[#0b0a12] px-6 py-10 shadow-[0_30px_70px_-30px_rgba(27,16,48,.6)] sm:px-10 lg:min-h-[370px] lg:grid-cols-[.9fr_1.1fr] lg:items-center"
  >
    <img src={geometricBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_40%,rgba(129,56,255,.35),transparent_45%),linear-gradient(90deg,rgba(11,10,18,.92)_0%,rgba(11,10,18,.55)_60%,rgba(11,10,18,.3)_100%)]" />
    <div>
      <Chip dark>Our Portfolio</Chip>
      <h2 className={`${display} mt-5 text-[40px] font-semibold leading-[1] tracking-[-0.035em] text-white sm:text-[52px]`}>
        Featured
        <br />
        Creations
      </h2>
      <p className="mt-5 max-w-[340px] text-lg leading-[1.5] text-white/85">Real products we designed and built for real businesses.</p>
      <Link to="/portfolio" className={`mt-7 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#111] ${press}`}>
        View portfolio <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
    <div className="mt-10 flex justify-center gap-4 lg:mt-0 lg:h-[330px] lg:items-center">
      {featured.map((p, i) => (
        <a
          key={p.title}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group relative block w-[31%] max-w-[210px] overflow-hidden rounded-[26px] border-2 border-white/25 shadow-[0_24px_50px_-20px_rgba(0,0,0,.8)] transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-3 active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b49bff] ${tilt[i]}`}
        >
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className={`aspect-[9/13] w-full object-cover ${p.pos}`} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(8,6,16,.88)_62%,rgba(8,6,16,.98)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className={`${display} text-lg font-semibold leading-tight text-white sm:text-xl`}>{p.title}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-white/70">
              {p.tag} <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </p>
          </div>
        </a>
      ))}
    </div>
  </motion.section>
);

const Testimonials = () => (
  <motion.section {...fadeUp} className={`${glass} grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[.8fr_1.6fr]`}>
    <div>
      <Chip>Testimonials</Chip>
      <Heading className="mt-5">
        What Our Clients
        <br />
        Say
      </Heading>
    </div>
    <div className="relative">
      <div className="absolute -top-2 right-0 flex gap-2">
        {[ChevronLeft, ChevronRight].map((Icon, i) => (
          <button
            key={i}
            type="button"
            aria-label={i ? 'Next review' : 'Previous review'}
            className={`grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_4px_12px_rgba(27,16,48,.1)] ${press}`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
      <div className="mt-12 flex flex-col gap-5 rounded-[24px] border border-white bg-white/80 p-6 shadow-[0_14px_32px_-18px_rgba(27,16,48,.3)] sm:flex-row sm:items-center">
        <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#e5dcff,#b8a4f5)] text-xs font-semibold text-[#4c1d95]">
          [Photo]
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-[#111]">[Client name]</p>
              <p className="text-xs text-[#7a7686]">[Role, Company]</p>
            </div>
            <div className="flex gap-0.5 text-[#f5b301]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </div>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#3b3846]">"[A real review from one of your clients goes here.]"</p>
        </div>
      </div>
    </div>
  </motion.section>
);

const Blog = () => (
  <motion.section {...fadeUp} className={`${glass} grid gap-8 p-6 sm:p-10 lg:grid-cols-[.72fr_2.28fr]`}>
    <div className="lg:border-r lg:border-[#1b1030]/10 lg:pr-8">
      <Chip>Latest Blog</Chip>
      <Heading className="mt-5">
        Read Our
        <br />
        Latest Insights
      </Heading>
    </div>
    <div>
      <p className="mb-4 flex items-center justify-end gap-2 text-[13px] font-semibold text-[#111]">
        Explore more <ArrowRight className="h-4 w-4" />
      </p>
      <div className="grid gap-5 sm:grid-cols-3">
        {posts.map((image, i) => (
          <article key={i} className="overflow-hidden rounded-[20px] border border-white bg-white/85 p-2 shadow-[0_10px_24px_-14px_rgba(27,16,48,.3)]">
            <img src={image} alt="" loading="lazy" className="h-[118px] w-full rounded-[14px] object-cover" />
            <div className="px-2 pb-2 pt-3">
              <h3 className="text-[15px] font-semibold leading-snug text-[#111]">[Blog post title]</h3>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[#7a7686]">
                <CalendarDays className="h-3.5 w-3.5" /> [Date]
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </motion.section>
);

const SHOW_TESTIMONIALS = false;
const SHOW_BLOG = false;

const PublicHome = () => (
  <GlassPage>
    <Hero />
    <About />
    <Services />
    <Featured />
    {/* Testimonials and Blog show placeholder text until real reviews and
        posts exist, so they stay hidden. Set these to true to show them. */}
    {SHOW_TESTIMONIALS && <Testimonials />}
    {SHOW_BLOG && <Blog />}
  </GlassPage>
);

export default PublicHome;
