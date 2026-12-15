import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Menu, MessageCircle, UserRound, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import BrandIcon from '@/components/BrandIcon';
import workspaceImg from '@/assets/Brand ID/generated/empirial-workspace.webp';
import { ARTICLES } from '@/features/marketing/blog/articles';

// Shared pieces of the light "glass panel" site layout: a glass nav pill that
// sits inside each page's dark photo hero, frosted panels on a blurred
// backdrop, and the dark footer. Every public page is built from these so the
// whole site reads as one design.

export const WHATSAPP = 'https://wa.me/27651859143';
export const EMAIL = 'info@empirialdesigns.co.za';
export const INSTAGRAM = 'https://www.instagram.com/empirial_designs/';
export const display = "font-['Geist',Inter,sans-serif]";
export const glass =
  'rounded-[30px] border border-white/80 bg-white/[.66] shadow-[0_24px_60px_-28px_rgba(27,16,48,.28),0_2px_8px_rgba(27,16,48,.05)] backdrop-blur-2xl';
export const press =
  'transition-transform duration-200 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8138ff] focus-visible:ring-offset-2';
export const card =
  'rounded-[24px] border border-white bg-white/80 shadow-[0_14px_32px_-18px_rgba(27,16,48,.35)]';
export const darkButton = `inline-flex items-center gap-2.5 rounded-full bg-[#111] px-6 py-3.5 text-sm font-semibold text-white ${press}`;
export const lightButton = `inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-semibold text-[#111] ${press}`;

export const navItems: [string, string][] = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Referral Program', '/refer'],
  ['Portfolio', '/portfolio'],
  ['About', '/about'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
];

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -60px 0px' },
  transition: { type: 'spring' as const, stiffness: 90, damping: 18 },
};

export const Chip = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium ${
      dark ? 'border border-white/40 bg-white/[.08] text-white' : 'border border-[#1b1030]/[.08] bg-white/90 text-[#2a2733]'
    }`}
  >
    <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
    {children}
  </span>
);

export const Heading = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <h2 className={`${display} text-[34px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#111] sm:text-[44px] ${className}`}>{children}</h2>
);

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  return (
    // Fixed so the nav pill stays at the top while the page scrolls; sized to the page column.
    <div className="pointer-events-none fixed inset-x-0 top-7 z-50 mx-auto max-w-[1200px] px-6 sm:top-8 sm:px-8">
      <nav className="pointer-events-auto flex h-[68px] items-center justify-between rounded-full border border-white/80 bg-white/[.62] px-3 shadow-[0_8px_24px_-10px_rgba(27,16,48,.35)] backdrop-blur-2xl sm:h-[76px] sm:px-5">
        <Link to="/" aria-label="EMPIRIAL home" className={`flex items-center gap-3 rounded-full ${press}`}>
          <BrandIcon size={40} />
          <span className="text-[15px] font-semibold tracking-[.32em] text-[#111]">EMPIRIAL</span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full bg-[#e6e4ec]/80 p-1.5 lg:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              to={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium xl:px-5 ${press} ${
                isActive(href) ? 'bg-[#111] text-white' : 'text-[#2a2733] hover:bg-white/80'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/auth"
            aria-label="Sign in"
            className={`grid h-[50px] w-[50px] place-items-center rounded-full bg-white text-[#111] shadow-[0_4px_12px_rgba(27,16,48,.12)] ${press}`}
          >
            <UserRound className="h-5 w-5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className={`grid h-[50px] w-[50px] place-items-center rounded-full bg-[#111] text-white lg:hidden ${press}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="pointer-events-auto mt-2 rounded-3xl border border-white/80 bg-white/90 p-3 shadow-[0_18px_40px_-18px_rgba(27,16,48,.45)] backdrop-blur-2xl lg:hidden">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              to={href}
              onClick={() => setOpen(false)}
              className={`block rounded-2xl px-4 py-3 text-[15px] font-medium hover:bg-[#ece9f5] active:bg-[#e2ddf0] ${
                isActive(href) ? 'bg-[#ece9f5] text-[#111]' : 'text-[#2a2733]'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link to="/staff" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-[#6b6778] hover:bg-[#ece9f5]">
            Staff login
          </Link>
        </div>
      )}
    </div>
  );
};

// Dark photo hero used at the top of every inner page: same look as the home
// hero, shorter, with the page title and an optional row of actions.
export const PageHero = ({
  image,
  imagePos = 'object-center',
  chip,
  title,
  accent,
  intro,
  children,
}: {
  image: string;
  imagePos?: string;
  chip: string;
  title: ReactNode;
  accent?: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
}) => (
  <section className="relative isolate z-30 min-h-[520px] overflow-hidden rounded-[32px] bg-[#07060b] shadow-[0_30px_70px_-30px_rgba(27,16,48,.55)]">
    <img src={image} alt="" fetchPriority="high" className={`absolute inset-0 -z-10 h-full w-full object-cover ${imagePos}`} />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,6,11,.92)_0%,rgba(7,6,11,.7)_45%,rgba(7,6,11,.25)_80%,rgba(7,6,11,.4)_100%)]" />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_50%,rgba(7,6,11,.7)_100%)]" />
    <Nav />
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      className="px-6 pb-14 pt-[128px] sm:px-14 sm:pt-[150px]"
    >
      <Chip dark>{chip}</Chip>
      <h1 className={`${display} mt-6 max-w-[880px] text-[46px] font-semibold leading-[.98] tracking-[-0.04em] text-white sm:text-[68px] lg:text-[80px]`}>
        {title}
        {accent ? (
          <>
            {' '}
            <span className="bg-[linear-gradient(90deg,#ede6ff_0%,#b49bff_45%,#7c3aed_100%)] bg-clip-text pb-1 text-transparent">{accent}</span>
          </>
        ) : null}
      </h1>
      <p className="mt-6 max-w-[580px] text-lg leading-[1.6] text-white/90 sm:text-xl">{intro}</p>
      {children ? <div className="mt-9 flex flex-wrap items-center gap-5">{children}</div> : null}
    </motion.div>
  </section>
);

export const WhatsAppButton = ({ label = 'Chat on WhatsApp' }: { label?: string }) => (
  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-3 rounded-full text-base font-medium text-white ${press}`}>
    <span className="grid h-[52px] w-[52px] place-items-center rounded-full border-[1.5px] border-white/60 bg-white/10 transition-transform duration-200 group-hover:scale-105">
      <MessageCircle className="h-[22px] w-[22px]" />
    </span>
    {label}
  </a>
);

const Social = ({ label, href, children }: { label: string; href?: string; children: ReactNode }) => {
  const icon = (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`grid h-11 w-11 place-items-center rounded-full text-white/90 hover:text-white ${press}`}>
      {icon}
    </a>
  ) : (
    <span title={`${label} link to add`} aria-label={label} className="grid h-11 w-11 place-items-center rounded-full text-white/40">
      {icon}
    </span>
  );
};

const footerLink = 'w-fit hover:text-white focus-visible:text-white focus-visible:outline-none';

export const Footer = () => (
  <footer className="rounded-[30px] bg-[#141318] px-6 pb-6 pt-10 text-white shadow-[0_30px_70px_-30px_rgba(27,16,48,.6)] sm:px-12">
    <div className="grid gap-10 md:grid-cols-[1.3fr_.8fr_.9fr_1fr]">
      <div className="md:border-r md:border-white/10">
        <div className="flex items-center gap-3">
          <BrandIcon size={46} />
          <div>
            <p className="text-lg font-semibold tracking-[.3em]">EMPIRIAL</p>
            <p className="mt-0.5 text-xs text-white/60">Ideas to reality. Human + AI connection.</p>
          </div>
        </div>
      </div>
      <div>
        <p className="mb-4 text-sm font-semibold">Quick Links</p>
        <div className="grid gap-2.5 text-sm text-white/70">
          {navItems.filter(([, h]) => h !== '/refer').slice(0, 4).map(([label, href]) => (
            <Link key={href} to={href} className={footerLink}>
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="md:border-r md:border-white/10">
        <p className="mb-4 text-sm font-semibold">Support</p>
        <div className="grid gap-2.5 text-sm text-white/70">
          <Link to="/contact" className={footerLink}>Contact us</Link>
          <Link to="/refer" className={footerLink}>Refer and earn 15%</Link>
          {/* Shown once the first article is published. */}
          {ARTICLES.length ? <Link to="/blog" className={footerLink}>Blog</Link> : null}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={footerLink}>WhatsApp 065 185 9143</a>
          <a href={`mailto:${EMAIL}`} className={footerLink}>{EMAIL}</a>
          <span>Makhado, Limpopo</span>
          <Link to="/staff" className={footerLink}>Staff login</Link>
        </div>
      </div>
      <div>
        <p className="mb-4 text-sm font-semibold">Follow Us</p>
        <div className="flex gap-2">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={`grid h-11 w-11 place-items-center rounded-full text-white/90 ${press}`}>
            <MessageCircle className="h-6 w-6" />
          </a>
          <Social label="Instagram" href={INSTAGRAM}>
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <path d="M17.5 6.5h.01" />
          </Social>
          <Social label="Facebook">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </Social>
          <Social label="LinkedIn">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </Social>
        </div>
      </div>
    </div>
    <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row">
      <p>© 2026 Empirial Designs. All rights reserved.</p>
      <p className="flex flex-wrap gap-3">
        Web design in
        <Link to="/web-design-limpopo" className={footerLink}>Limpopo</Link>
        <Link to="/web-design-mpumalanga" className={footerLink}>Mpumalanga</Link>
        <Link to="/web-design-gauteng" className={footerLink}>Gauteng</Link>
        <Link to="/web-design-makhado" className={footerLink}>Makhado</Link>
        <Link to="/web-design-polokwane" className={footerLink}>Polokwane</Link>
        <Link to="/web-design-thohoyandou" className={footerLink}>Thohoyandou</Link>
        <Link to="/web-design-tzaneen" className={footerLink}>Tzaneen</Link>
        <Link to="/web-design-nelspruit" className={footerLink}>Nelspruit</Link>
      </p>
    </div>
  </footer>
);

// Blurred workspace backdrop plus the centred column every page sits in.
export const GlassPage = ({ children }: { children: ReactNode }) => (
  <div className="relative min-h-screen overflow-x-hidden bg-[#ebeaf0] font-sans text-[#111]">
    <div aria-hidden className="pointer-events-none fixed inset-0">
      <img src={workspaceImg} alt="" className="h-full w-full scale-110 object-cover opacity-70 blur-[70px]" />
      <div className="absolute inset-0 bg-[#f2f1f6]/60" />
    </div>
    <main className="relative mx-auto max-w-[1200px] space-y-4 px-3 py-4 sm:px-5 sm:py-5">
      {children}
      <Footer />
    </main>
  </div>
);

// Dark closing call-to-action panel shared by the inner pages.
export const CtaBand = ({ title, text, button = 'Start a conversation', to = '/contact' }: { title: ReactNode; text: ReactNode; button?: string; to?: string }) => (
  <motion.section
    {...fadeUp}
    className="relative isolate overflow-hidden rounded-[30px] bg-[#0b0a12] px-6 py-14 text-center shadow-[0_30px_70px_-30px_rgba(27,16,48,.6)] sm:px-12"
  >
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(129,56,255,.45),transparent_55%)]" />
    <Chip dark>Next step</Chip>
    <h2 className={`${display} mx-auto mt-5 max-w-[720px] text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-[46px]`}>{title}</h2>
    <p className="mx-auto mt-4 max-w-[520px] text-[16px] leading-[1.7] text-white/75">{text}</p>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
      <Link to={to} className={`inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-semibold text-[#111] ${press}`}>
        {button}
      </Link>
      <WhatsAppButton />
    </div>
  </motion.section>
);
