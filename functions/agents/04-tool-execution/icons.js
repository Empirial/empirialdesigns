/**
 * icons.js — keyword -> lucide-react icon-name mapping.
 *
 * Standalone CommonJS module (no dependencies). The AI website builder uses this
 * to turn a service title (or an explicit `*_ICON` hint the copywriter wrote)
 * into a real `lucide-react` export name that a generated `.tsx` template can
 * import and render.
 *
 * Every value in ICON_KEYWORD_MAP is a verified `lucide-react` export name.
 * Verified against the version the generated Sandpack/esm.sh site pins:
 * lucide-react 0.462.0 (see functions/index.js + functions/preview.js). All
 * names below also exist in lucide-react 0.575.0 (installed at the repo root).
 *
 *   module.exports = { resolveIcon, ICON_NAMES, ICON_KEYWORD_MAP }
 */

'use strict';

/**
 * keyword -> exact lucide-react PascalCase export name.
 *
 * Keys are lowercase single tokens or hyphen/space-joined phrases. `resolveIcon`
 * matches them against the words of a hint; when several keys match, the longest
 * (most specific) key wins, so e.g. "coffee shop" -> Coffee beats a generic
 * "shop" -> Store.
 */
const ICON_KEYWORD_MAP = {
  // --- cleaning ---
  cleaning: 'Sparkles',
  clean: 'Sparkles',
  cleaner: 'Sparkles',
  housekeeping: 'Sparkles',
  janitorial: 'Sparkles',
  laundry: 'WashingMachine',

  // --- legal ---
  legal: 'Scale',
  law: 'Scale',
  lawyer: 'Scale',
  attorney: 'Scale',
  solicitor: 'Scale',
  advocate: 'Gavel',
  litigation: 'Gavel',
  notary: 'Stamp',
  court: 'Landmark',

  // --- dental / medical ---
  dental: 'Stethoscope',
  dentist: 'Stethoscope',
  orthodontic: 'Stethoscope',
  medical: 'Stethoscope',
  doctor: 'Stethoscope',
  clinic: 'Stethoscope',
  health: 'HeartPulse',
  healthcare: 'HeartPulse',
  physiotherapy: 'Activity',
  pharmacy: 'Pill',
  hospital: 'Cross',
  ambulance: 'Ambulance',
  optometry: 'Eye',
  nursing: 'Syringe',

  // --- trades: plumbing / electrical / hvac ---
  plumbing: 'Wrench',
  plumber: 'Wrench',
  pipe: 'Wrench',
  drain: 'Droplets',
  electrical: 'Zap',
  electrician: 'Zap',
  electric: 'Zap',
  wiring: 'Plug',
  hvac: 'ThermometerSun',
  heating: 'Flame',
  cooling: 'Wind',
  'air-conditioning': 'Wind',
  ventilation: 'Fan',
  handyman: 'Hammer',
  repair: 'Wrench',
  maintenance: 'Cog',
  installation: 'Wrench',

  // --- food / drink / hospitality ---
  food: 'UtensilsCrossed',
  restaurant: 'UtensilsCrossed',
  catering: 'UtensilsCrossed',
  kitchen: 'ChefHat',
  chef: 'ChefHat',
  coffee: 'Coffee',
  cafe: 'Coffee',
  espresso: 'Coffee',
  bakery: 'Croissant',
  baking: 'Croissant',
  pastry: 'Croissant',
  bread: 'Wheat',
  cake: 'CakeSlice',
  pizza: 'Pizza',
  bar: 'Wine',
  wine: 'Wine',
  brewery: 'Beer',
  beer: 'Beer',

  // --- fitness / wellness ---
  fitness: 'Dumbbell',
  gym: 'Dumbbell',
  training: 'Dumbbell',
  workout: 'Dumbbell',
  'personal-training': 'Dumbbell',
  yoga: 'Sparkle',
  pilates: 'Sparkle',
  wellness: 'HeartPulse',
  meditation: 'Sparkle',
  nutrition: 'Salad',
  massage: 'Sparkle',

  // --- beauty / salon / spa ---
  beauty: 'Scissors',
  salon: 'Scissors',
  hair: 'Scissors',
  barber: 'Scissors',
  haircut: 'Scissors',
  spa: 'Flower2',
  nails: 'Sparkles',
  makeup: 'Palette',
  skincare: 'Sparkles',
  cosmetic: 'Sparkles',

  // --- delivery / logistics / shipping ---
  delivery: 'Truck',
  courier: 'Truck',
  logistics: 'Truck',
  shipping: 'Ship',
  freight: 'Ship',
  transport: 'Truck',
  moving: 'Boxes',
  warehouse: 'Warehouse',
  fulfillment: 'PackageCheck',
  package: 'Package',
  fleet: 'Truck',

  // --- finance / accounting / insurance ---
  finance: 'Landmark',
  financial: 'Landmark',
  accounting: 'Calculator',
  accountant: 'Calculator',
  bookkeeping: 'Calculator',
  tax: 'Receipt',
  audit: 'ClipboardCheck',
  banking: 'Landmark',
  investment: 'TrendingUp',
  insurance: 'ShieldCheck',
  mortgage: 'PiggyBank',
  loan: 'HandCoins',
  savings: 'PiggyBank',
  payroll: 'Wallet',

  // --- real estate ---
  'real-estate': 'Home',
  realtor: 'Home',
  property: 'Building2',
  realestate: 'Home',
  rental: 'KeyRound',
  letting: 'KeyRound',
  housing: 'Home',
  apartment: 'Building',

  // --- education / tutoring ---
  education: 'GraduationCap',
  school: 'GraduationCap',
  tutoring: 'BookOpen',
  tutor: 'BookOpen',
  teaching: 'BookOpen',
  course: 'BookOpen',
  learning: 'BookOpen',
  academy: 'GraduationCap',
  library: 'Book',
  workshop: 'Pencil',

  // --- photography / media ---
  photography: 'Camera',
  photographer: 'Camera',
  photo: 'Camera',
  videography: 'Video',
  video: 'Video',
  filmmaking: 'Film',
  editing: 'Film',
  podcast: 'Mic',
  music: 'Music',

  // --- automotive ---
  automotive: 'Car',
  auto: 'Car',
  car: 'Car',
  mechanic: 'Wrench',
  garage: 'Car',
  tyre: 'CircleDot',
  bodywork: 'SprayCan',
  detailing: 'SprayCan',
  towing: 'Truck',
  fuel: 'Fuel',

  // --- landscaping / gardening ---
  landscaping: 'Leaf',
  landscape: 'Leaf',
  gardening: 'Sprout',
  garden: 'Sprout',
  lawn: 'Leaf',
  'tree-service': 'TreePine',
  arborist: 'TreePine',
  irrigation: 'Droplet',
  nursery: 'Flower',
  horticulture: 'Sprout',

  // --- IT / software / security ---
  it: 'Cpu',
  software: 'Code',
  development: 'Code2',
  developer: 'Code2',
  programming: 'Terminal',
  hosting: 'Server',
  server: 'Server',
  database: 'Database',
  cloud: 'Cloud',
  cybersecurity: 'ShieldCheck',
  security: 'ShieldCheck',
  encryption: 'Lock',
  networking: 'Network',
  wifi: 'Wifi',
  hardware: 'HardDrive',
  automation: 'Cog',
  ai: 'Sparkles',
  data: 'Database',
  analytics: 'BarChart3',

  // --- marketing / design ---
  marketing: 'Megaphone',
  advertising: 'Megaphone',
  branding: 'PenTool',
  design: 'Palette',
  graphic: 'Palette',
  'web-design': 'MousePointerClick',
  seo: 'TrendingUp',
  'social-media': 'Share2',
  copywriting: 'Pencil',
  content: 'FileText',
  agency: 'Briefcase',

  // --- pets / veterinary ---
  pet: 'PawPrint',
  pets: 'PawPrint',
  veterinary: 'Stethoscope',
  vet: 'Stethoscope',
  grooming: 'Scissors',
  'dog-walking': 'Dog',
  kennel: 'Dog',
  boarding: 'Dog',
  'pet-sitting': 'Cat',

  // --- childcare ---
  childcare: 'Baby',
  daycare: 'Baby',
  nursery_school: 'Baby',
  nanny: 'Baby',
  babysitting: 'Baby',
  preschool: 'Baby',
  kids: 'Baby',

  // --- events / weddings ---
  events: 'PartyPopper',
  event: 'PartyPopper',
  wedding: 'CalendarHeart',
  party: 'PartyPopper',
  celebration: 'PartyPopper',
  planning: 'CalendarDays',
  florist: 'Flower',
  decor: 'Sparkles',
  gifts: 'Gift',

  // --- consulting ---
  consulting: 'Briefcase',
  consultant: 'Briefcase',
  advisory: 'Handshake',
  coaching: 'Handshake',
  strategy: 'Compass',
  management: 'Briefcase',
  hr: 'Users',
  recruitment: 'UserPlus',

  // --- retail ---
  retail: 'Store',
  shop: 'ShoppingBag',
  store: 'Store',
  ecommerce: 'ShoppingCart',
  boutique: 'ShoppingBag',
  clothing: 'Shirt',
  fashion: 'Shirt',
  jewelry: 'Gem',

  // --- construction ---
  construction: 'HardHat',
  builder: 'HardHat',
  building: 'Building2',
  contractor: 'HardHat',
  renovation: 'Hammer',
  remodeling: 'Hammer',
  roofing: 'Home',
  carpentry: 'Hammer',
  masonry: 'Hammer',
  painting: 'PaintRoller',
  flooring: 'Ruler',
  demolition: 'Hammer',
  scaffolding: 'HardHat',
  surveying: 'Ruler',
  architecture: 'Ruler',
  welding: 'Flame',

  // --- travel ---
  travel: 'Plane',
  tourism: 'Map',
  tour: 'Map',
  hotel: 'Hotel',
  accommodation: 'Bed',
  'bed-and-breakfast': 'Bed',
  vacation: 'Luggage',
  adventure: 'Mountain',
  cruise: 'Ship',
  flights: 'Plane',

  // --- generic concepts ---
  support: 'LifeBuoy',
  help: 'LifeBuoy',
  service: 'Handshake',
  quality: 'BadgeCheck',
  premium: 'Crown',
  certified: 'BadgeCheck',
  trusted: 'ShieldCheck',
  guarantee: 'ShieldCheck',
  warranty: 'ShieldCheck',
  speed: 'Gauge',
  fast: 'Zap',
  efficient: 'Gauge',
  reliable: 'ShieldCheck',
  affordable: 'Wallet',
  pricing: 'CircleDollarSign',
  payment: 'CreditCard',
  invoice: 'Receipt',
  eco: 'Leaf',
  'eco-friendly': 'Leaf',
  sustainable: 'Recycle',
  green: 'Leaf',
  organic: 'Sprout',
  recycling: 'Recycle',
  '24-7': 'Clock',
  'always-open': 'Clock',
  emergency: 'Siren',
  availability: 'Clock',
  scheduling: 'CalendarClock',
  appointment: 'CalendarCheck',
  booking: 'CalendarCheck',
  custom: 'Settings2',
  bespoke: 'Settings2',
  tailored: 'Settings2',
  personalized: 'Settings2',
  team: 'Users',
  staff: 'Users',
  experts: 'Users',
  experienced: 'Award',
  award: 'Award',
  'award-winning': 'Trophy',
  communication: 'MessageCircle',
  chat: 'MessageSquare',
  contact: 'Contact',
  consultation: 'MessagesSquare',
  growth: 'TrendingUp',
  results: 'LineChart',
  performance: 'Gauge',
  innovation: 'Lightbulb',
  idea: 'Lightbulb',
  location: 'MapPin',
  address: 'MapPin',
  directions: 'Navigation',
  phone: 'Phone',
  call: 'PhoneCall',
  email: 'Mail',
  message: 'Mail',
  hours: 'Clock',
  time: 'Clock',
  satisfaction: 'ThumbsUp',
  reviews: 'Star',
  rating: 'Star',
  local: 'MapPin',
  free: 'BadgePercent',
  discount: 'Percent',
  offer: 'Tag',
  new: 'Sparkles',
  process: 'ClipboardList',
  steps: 'ClipboardList',
  checklist: 'ClipboardCheck',
  faq: 'MessageCircleQuestion',
  question: 'MessageCircleQuestion',
  documents: 'FileText',
  global: 'Globe',
  worldwide: 'Globe',
};

/**
 * Set of every distinct lucide-react name this module can emit, plus the
 * 'Circle' fallback. The integrator imports exactly these into a template's
 * `import { ... } from "lucide-react"` line at stamp time.
 * @type {Set<string>}
 */
const ICON_NAMES = new Set([...Object.values(ICON_KEYWORD_MAP), 'Circle']);

/**
 * Generic-concept keywords. These still resolve, but a domain keyword anywhere
 * in the hint beats them, so "Emergency plumbing repairs" -> Wrench, not Siren.
 */
const _GENERIC_KEYS = new Set([
  'support', 'help', 'service', 'quality', 'premium', 'certified', 'trusted',
  'guarantee', 'warranty', 'speed', 'fast', 'efficient', 'reliable', 'affordable',
  'pricing', 'payment', 'invoice', 'eco', 'eco-friendly', 'sustainable', 'green',
  'organic', 'recycling', '24-7', 'always-open', 'emergency', 'availability',
  'scheduling', 'appointment', 'booking', 'custom', 'bespoke', 'tailored',
  'personalized', 'team', 'staff', 'experts', 'experienced', 'award',
  'award-winning', 'communication', 'chat', 'contact', 'consultation', 'growth',
  'results', 'performance', 'innovation', 'idea', 'location', 'address',
  'directions', 'phone', 'call', 'email', 'message', 'hours', 'time',
  'satisfaction', 'reviews', 'rating', 'local', 'free', 'discount', 'offer',
  'new', 'process', 'steps', 'checklist', 'faq', 'question', 'documents',
  'global', 'worldwide',
]);

const _sortKeys = (keys) =>
  keys.slice().sort((a, b) => b.length - a.length || (a < b ? -1 : 1));

const _KEYS_LONGEST_FIRST = _sortKeys(Object.keys(ICON_KEYWORD_MAP));
const _DOMAIN_KEYS_LONGEST_FIRST = _sortKeys(
  Object.keys(ICON_KEYWORD_MAP).filter((k) => !_GENERIC_KEYS.has(k))
);

/**
 * Resolve a free-text hint (a service title, or an explicit `*_ICON` hint the
 * copywriter wrote) to a valid lucide-react export name.
 *
 * - Deterministic. Never throws. Always returns a name in ICON_NAMES.
 * - Case-insensitive; matches whole words / hyphenated phrases in the hint.
 * - When several keywords match, the longest (most specific) keyword wins.
 * - Falls back to 'Circle' when nothing matches.
 *
 * @param {unknown} hint
 * @returns {string} a lucide-react export name
 */
function resolveIcon(hint) {
  if (typeof hint !== 'string' || !hint.trim()) return 'Circle';

  const raw = hint.toLowerCase().trim();

  // If the copywriter handed us an exact lucide name, honor it.
  for (const name of ICON_NAMES) {
    if (raw === name.toLowerCase()) return name;
  }

  // Normalize separators to spaces but keep hyphenated forms too by testing both.
  const spaced = raw.replace(/[_/,.|]+/g, ' ').replace(/\s+/g, ' ').trim();
  const words = new Set(spaced.split(' '));

  const match = (keys) => {
    for (const key of keys) {
      if (key.includes('-') || key.includes(' ')) {
        const needle = key.replace(/[-\s]+/g, ' ');
        if (spaced.includes(needle) || raw.includes(key)) return ICON_KEYWORD_MAP[key];
        if (spaced.includes(key.replace(/-/g, ' '))) return ICON_KEYWORD_MAP[key];
      } else if (words.has(key)) {
        return ICON_KEYWORD_MAP[key];
      }
    }
    // Loose substring pass for single-token keys (catches "housecleaning").
    for (const key of keys) {
      if (key.length >= 5 && !key.includes('-') && !key.includes(' ') && spaced.includes(key)) {
        return ICON_KEYWORD_MAP[key];
      }
    }
    return null;
  };

  // Domain keywords win over generic concepts, then fall back to generic.
  return match(_DOMAIN_KEYS_LONGEST_FIRST) || match(_KEYS_LONGEST_FIRST) || 'Circle';
}

module.exports = { resolveIcon, ICON_NAMES, ICON_KEYWORD_MAP };

/* ------------------------------------------------------------------ */
/* self-check: `node agents/04-tool-execution/icons.js` from functions/ */
if (require.main === module) {
  const assert = require('assert');

  const cases = [
    ['Deep cleaning service', 'Sparkles'],
    ['Family Law & Divorce', 'Scale'],
    ['Emergency plumbing repairs', 'Wrench'],
    ['Fresh roasted coffee', 'Coffee'],
    ['Personal training sessions', 'Dumbbell'],
    ['Same-day parcel delivery', 'Truck'],
    ['Small business accounting', 'Calculator'],
    ['Residential real-estate sales', 'Home'],
    ['Wedding photography packages', 'Camera'],
    ['Pet supplies and accessories', 'PawPrint'],
    ['Open 24-7', 'Clock'],
    ['Eco-friendly landscaping', 'Leaf'],
    ['', 'Circle'],
    ['something totally unrelated xyz', 'Circle'],
    ['Stethoscope', 'Stethoscope'],
  ];

  for (const [input, expected] of cases) {
    const got = resolveIcon(input);
    assert.strictEqual(got, expected, `resolveIcon(${JSON.stringify(input)}) => ${got}, expected ${expected}`);
  }

  for (const [kw, name] of Object.entries(ICON_KEYWORD_MAP)) {
    assert.ok(ICON_NAMES.has(name), `ICON_NAMES missing ${name} (for "${kw}")`);
    assert.ok(/^[A-Z][A-Za-z0-9]*$/.test(name), `bad lucide name: ${name}`);
  }

  assert.strictEqual(typeof resolveIcon(null), 'string');
  assert.strictEqual(resolveIcon(42), 'Circle');

  console.log('icons.js OK');
}
