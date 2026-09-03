// Cross-layer building blocks used by more than one of the numbered layer
// folders — the fixed 6-section shape, style/palette math, and JSON/
// code-fence text cleanup. Doesn't belong to any single layer (01-10) on
// its own, so it stays a sibling of them rather than living inside one.
// See docs/MULTI_AGENT_ORCHESTRATION.md. The model call itself lives in
// 01-model/provider.js; individual agent behavior lives in
// 05-agent-loop/{goalSetter,manager,coders/*}.js.

// The section library — see docs/MULTI_AGENT_ORCHESTRATION.md. Was a fixed
// 6-section shape (nav/hero/about/services/testimonials/footer, always all
// six, always that order); now a library the Goal Setter picks an ordered
// subset from per business type. nav/hero/footer are "always" sections (every
// site has them); everything else is optional. nav/footer are the two "link"
// sections that need to know what other sections exist to link to — they run
// last. Each entry: component name (the generated file is
// src/components/<component>.tsx) + kind.
const SECTION_LIBRARY = {
  nav:          { component: 'Navigation',   kind: 'link',    always: true },
  hero:         { component: 'Hero',         kind: 'content', always: true },
  about:        { component: 'About',        kind: 'content' },
  services:     { component: 'Services',     kind: 'content' },
  steps:        { component: 'Steps',        kind: 'content' },
  gallery:      { component: 'Gallery',      kind: 'content' },
  pricing:      { component: 'Pricing',      kind: 'content' },
  testimonials: { component: 'Testimonials', kind: 'content' },
  faq:          { component: 'Faq',          kind: 'content' },
  cta:          { component: 'CallToAction', kind: 'content' },
  footer:       { component: 'Footer',       kind: 'link',    always: true },
};
const SECTION_IDS = Object.keys(SECTION_LIBRARY);
// Original always-present six — a fresh build always includes at least these
// (Goal Setter adds optional sections on top and picks the order).
const CORE_SECTIONS = ['nav', 'hero', 'about', 'services', 'testimonials', 'footer'];
const ALWAYS_SECTIONS = SECTION_IDS.filter((id) => SECTION_LIBRARY[id].always);

function sectionComponent(id) {
  return (SECTION_LIBRARY[id] || {}).component || (id.charAt(0).toUpperCase() + id.slice(1));
}
function sectionFilePath(id) {
  return `src/components/${sectionComponent(id)}.tsx`;
}
// Back-compat: several call sites (index.js, run-eval.js) still read
// SECTION_FILES[id] / Object.values(SECTION_FILES). Now covers every library
// section, not just the original six — a safe superset for the write-ownership
// guard (the File Editor still may not touch any section file).
const SECTION_FILES = Object.fromEntries(SECTION_IDS.map((id) => [id, sectionFilePath(id)]));

const CONTENT_SECTIONS = SECTION_IDS.filter((id) => SECTION_LIBRARY[id].kind === 'content');
const LINK_SECTIONS = SECTION_IDS.filter((id) => SECTION_LIBRARY[id].kind === 'link');
const ALL_SECTIONS = [...SECTION_IDS];

// A canonical render order for a set of section ids — Goal Setter proposes an
// order but this is the deterministic fallback / normalizer so nav always
// leads and footer always trails no matter what the model returns.
const SECTION_ORDER = ['nav', 'hero', 'about', 'steps', 'services', 'gallery', 'pricing', 'testimonials', 'faq', 'cta', 'footer'];
function orderSections(ids) {
  const set = new Set(ids);
  return SECTION_ORDER.filter((id) => set.has(id));
}

// Builds src/App.tsx from an ordered section list — the pipeline emits this as
// a real <file> block on create and whenever the section set changes (mirrors
// the recolor path emitting src/index.css). getShellFiles still emits a
// create-time default so the Sandpack tsconfig shim always finds src/App.tsx.
function buildAppFile(orderedSectionIds) {
  const ids = orderSections(orderedSectionIds.length ? orderedSectionIds : CORE_SECTIONS);
  const inMain = ids.filter((id) => id !== 'nav' && id !== 'footer');
  const imports = ids.map((id) => `import ${sectionComponent(id)} from "@/components/${sectionComponent(id)}";`).join('\n');
  return `${imports}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
${ids.includes('nav') ? '      <Navigation />\n' : ''}      <main>
${inMain.map((id) => `        <${sectionComponent(id)} />`).join('\n')}
      </main>
${ids.includes('footer') ? '      <Footer />\n' : ''}    </div>
  );
}
`;
}

// Style packs — see docs/MULTI_AGENT_ORCHESTRATION.md's "Style packs"
// section. 'default' keeps the original behavior: any of 9 randomly-chosen
// wireframes per section, no shared visual language across sections. A
// named style instead pins every section to the one wireframe (id 10/11/12)
// authored for that style, so a whole site draws from one coherent design
// language (translucent/spring-feel for apple, high-contrast raw-block for
// brutalist, quiet/spare for minimalist) instead of a random mix.
const STYLES = ['default', 'apple', 'brutalist', 'minimalist'];
const STYLE_WIREFRAME_ID = { apple: 10, brutalist: 11, minimalist: 12 };

// How many default-pool (id 1..N) wireframe variants a section actually has
// on disk. The original six have 9; newer library sections ship with fewer.
// Read once, lazily, from the templates dir so this never drifts from what's
// really there as variants get added.
const fs = require('fs');
const path = require('path');
const TEMPLATES_ROOT = path.join(__dirname, '04-tool-execution', 'templates');
let _variantCache = null;
function defaultVariantCount(sectionId) {
  if (!_variantCache) {
    _variantCache = {};
    for (const id of SECTION_IDS) {
      let dir;
      try {
        dir = fs.readdirSync(path.join(TEMPLATES_ROOT, id));
      } catch {
        _variantCache[id] = 0;
        continue;
      }
      _variantCache[id] = dir
        .map((f) => parseInt(f, 10))
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= 9).length;
    }
  }
  return _variantCache[sectionId] || 0;
}

// Manager assigns a wireframe per section it dispatches — this just draws the
// id. A named style pins to that style's one wireframe (10/11/12) IF the
// section has it; otherwise (a newer library section with no style-pack
// variant yet) it falls back to a random default-pool pick, same as
// style: 'default'.
function pickWireframeId(style, sectionId = 'hero') {
  if (style && STYLE_WIREFRAME_ID[style]) {
    const styleId = STYLE_WIREFRAME_ID[style];
    try {
      fs.accessSync(path.join(TEMPLATES_ROOT, sectionId, `${styleId}.tsx`));
      return styleId;
    } catch {
      /* no style-pack variant for this section — fall through to random */
    }
  }
  const n = defaultVariantCount(sectionId) || 1;
  return Math.floor(Math.random() * n) + 1;
}

// Per-business color — see docs/MULTI_AGENT_ORCHESTRATION.md's "Color
// palette" section. Every generated site used to share one hardcoded
// grayscale HSL set (see index.js's old getShellFiles); this replaces that
// with real per-site color while keeping contrast structurally guaranteed
// rather than merely "validated." The LLM (goalSetter.js) only ever picks
// two hues and a saturation — three small numbers, clamped below — never
// raw HSL triples for all 19 CSS variables. Every role's lightness is a
// fixed constant baked into the formula, so a bad hue pick can produce an
// ugly color, never unreadable text: background/foreground stay ~99%/~9%
// lightness, primary stays dark enough (38%) for white text on top,
// regardless of which hue the model chose. destructive is intentionally
// never themed — error red should never shift with the brand.
const DEFAULT_PALETTE = { baseHue: 240, accentHue: 240, accentSaturation: 6 };

// Typography — see docs/MULTI_AGENT_ORCHESTRATION.md. Every generated site used
// to render in the default Tailwind system-UI sans stack with no font choice at
// all, which is the single biggest "this is a generic template" tell (see
// CLAUDE.md's anti-generic rules: pair a display face with a clean body face).
// A font pairing is decided once by the Goal Setter on a `create` (from the
// business type / style / tone) and locked in for the project's life, exactly
// like `style` and `palette` — an edit carries it forward unchanged unless the
// edit itself explicitly asks to change the fonts (`refont`, mirrors `recolor`).
//
// Each entry is one Google Fonts stylesheet URL plus the two CSS font-family
// stacks it enables. `import` is emitted as an `@import url(...)` at the very
// top of src/index.css by buildIndexCssFile (the pipeline never runs
// postcss-import, so the rule passes through untouched to the browser / Vite).
// Keep every stack's fallbacks real — a face that hasn't loaded yet must still
// render in something sane.
const FONT_PAIRINGS = {
  // Balanced modern-SaaS default — still a real pairing (heavier grotesque
  // display against Inter body), not the bare system stack.
  default: {
    import: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
    display: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
    body: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  modern: {
    import: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap',
    display: '"Bricolage Grotesque", "Inter", system-ui, sans-serif',
    body: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  editorial: {
    import: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap',
    display: '"Fraunces", Georgia, "Times New Roman", serif',
    body: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  classic: {
    import: 'https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;500;600&display=swap',
    display: '"Libre Baskerville", Georgia, "Times New Roman", serif',
    body: '"Source Sans 3", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  technical: {
    import: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap',
    display: '"Space Grotesk", system-ui, sans-serif',
    body: '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  warm: {
    import: 'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Nunito+Sans:wght@400;600;700&display=swap',
    display: '"Poppins", system-ui, sans-serif',
    body: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
};
const FONT_PAIRING_IDS = Object.keys(FONT_PAIRINGS);
const DEFAULT_FONT_PAIRING = 'default';

// Normalizes whatever the model (or a stored repo field) hands us to a real
// pairing id — same guarantee clampHue/clampSaturation give the palette, so
// nothing downstream needs its own validity check.
function resolveFontPairing(id) {
  return FONT_PAIRINGS[id] ? id : DEFAULT_FONT_PAIRING;
}

function clampHue(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return DEFAULT_PALETTE.baseHue;
  return ((v % 360) + 360) % 360;
}

function clampSaturation(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return DEFAULT_PALETTE.accentSaturation;
  return Math.min(70, Math.max(6, v));
}

// Locked in once at creation (see pipeline.js) and carried forward on every
// edit, exactly like STYLE_WIREFRAME_ID — a copy tweak should never silently
// recolor the site. Returns the full shadcn-shaped CSS variable set (camelCase
// keys — index.js formats these into `--kebab-case: value;` lines).
function buildPaletteVars(palette) {
  const baseHue = clampHue(palette?.baseHue);
  const accentHue = clampHue(palette?.accentHue);
  const accentSat = clampSaturation(palette?.accentSaturation);

  return {
    background: `${baseHue} 15% 99%`,
    foreground: `${baseHue} 12% 9%`,
    card: `${baseHue} 15% 99%`,
    cardForeground: `${baseHue} 12% 9%`,
    popover: `${baseHue} 15% 99%`,
    popoverForeground: `${baseHue} 12% 9%`,
    primary: `${accentHue} ${accentSat}% 38%`,
    primaryForeground: '0 0% 98%',
    secondary: `${baseHue} 14% 95%`,
    secondaryForeground: `${baseHue} 12% 12%`,
    muted: `${baseHue} 14% 95%`,
    mutedForeground: `${baseHue} 8% 42%`,
    accent: `${accentHue} ${accentSat}% 94%`,
    accentForeground: `${accentHue} ${accentSat}% 24%`,
    destructive: '0 72% 51%',
    destructiveForeground: '0 0% 98%',
    border: `${baseHue} 14% 89%`,
    input: `${baseHue} 14% 89%`,
    ring: `${accentHue} ${accentSat}% 38%`,
    radius: '0.5rem',
  };
}

// Single source of truth for src/index.css's content — used by index.js's
// getShellFiles() on create, and by pipeline.js's recolor path on an edit
// that explicitly asks to change color (see docs/MULTI_AGENT_ORCHESTRATION.md's
// "Color palette" section). Keeping this here rather than duplicated in
// index.js means a recolor edit produces byte-for-byte the same file shape
// a fresh create would.
function buildIndexCssFile(palette, fontPairing) {
  const vars = buildPaletteVars(palette);
  const varLines = Object.entries(vars)
    .map(([key, value]) => `    --${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${value};`)
    .join('\n');

  const fonts = FONT_PAIRINGS[resolveFontPairing(fontPairing)];
  const baseHue = clampHue(palette?.baseHue);
  // Layered, hue-tinted shadows (CLAUDE.md: never a flat `shadow-md`). Wired to
  // Tailwind's `shadow-sm/md/lg` utilities via the config's `boxShadow` override
  // (functions/index.js getTailwindConfig + BASE_FILES), so every existing
  // `shadow-*` class in the templates picks these up with no className changes.
  const shadowLines = [
    `    --shadow-sm: 0 1px 2px 0 hsl(${baseHue} 24% 16% / 0.06);`,
    `    --shadow-md: 0 4px 12px -2px hsl(${baseHue} 24% 16% / 0.10), 0 2px 6px -3px hsl(${baseHue} 24% 16% / 0.08);`,
    `    --shadow-lg: 0 16px 40px -12px hsl(${baseHue} 28% 14% / 0.18), 0 6px 14px -6px hsl(${baseHue} 28% 14% / 0.10);`,
  ].join('\n');

  return `@import url('${fonts.import}');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
${varLines}
    --font-display: ${fonts.display};
    --font-body: ${fonts.body};
${shadowLines}
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-family: var(--font-body);
    -webkit-font-smoothing: antialiased;
  }
}
`;
}

// Coders are told not to wrap their answer, but models don't always listen —
// strip ```lang fences and stray <file> tags defensively so the deterministic
// wrapping in coders/base.js never doubles up.
function stripCodeFences(text) {
  let out = text.trim();
  const fenceMatch = out.match(/^```[a-zA-Z]*\n([\s\S]*?)\n```$/);
  if (fenceMatch) out = fenceMatch[1].trim();
  const fileTagMatch = out.match(/^<file\s+path="[^"]*">([\s\S]*?)<\/file>$/);
  if (fileTagMatch) out = fileTagMatch[1].trim();
  return out;
}

function extractJson(text, fallback) {
  try {
    let candidate = text.trim();
    const fenceMatch = candidate.match(/^```[a-zA-Z]*\n([\s\S]*?)\n```$/);
    if (fenceMatch) candidate = fenceMatch[1].trim();
    // Some models add a sentence before/after the JSON object — grab the
    // outermost {...} span rather than requiring the whole string to parse.
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start === -1 || end === -1 || end < start) throw new Error('no JSON object found');
    return JSON.parse(candidate.slice(start, end + 1));
  } catch (e) {
    return fallback;
  }
}

function buildFileBlock(path, content) {
  return `<file path="${path}">\n${content}\n</file>\n\n`;
}

// Structural write-ownership guard — see 05-agent-loop/pipeline.js and
// index.js's aiChat handler for where this is actually enforced. The 6
// section Coders (dispatched by manager.js) and the File Editor agent
// (fileEditor.js) run concurrently every turn on the assumption that they
// touch disjoint files; before this existed, the ONLY thing preventing a
// collision was a line in fileEditor.js's own system prompt telling the
// model not to touch the 6 section paths — a prompt is not access control.
// This is the one real chokepoint both callers filter every file list
// through: reservedPaths is always Object.values(SECTION_FILES) (the 6
// fixed section outputs) for the current pipeline shape, but is passed in
// rather than hardcoded so a future reserved-path source doesn't need a
// second copy of this function.
//
// Returns { allowed, rejected } rather than throwing: a collision here is
// the same kind of "one thing failed, don't take the whole turn down with
// it" case manager.js's own per-section try/catch already treats as
// recoverable — see pipeline.js's call site for how a rejection gets logged
// and the section Coder's own version of that path always wins.
function partitionByOwnership(files, reservedPaths) {
  const allowed = [];
  const rejected = [];
  for (const f of files) {
    const path = (f.path || '').replace(/^\/+/, '');
    if (reservedPaths.includes(path)) rejected.push(f);
    else allowed.push(f);
  }
  return { allowed, rejected };
}

// Parses one or more <file path="...">...</file> blocks out of a (possibly
// prose-prefixed) model response — the wire format 05-agent-loop/
// fileEditor.js's final answer uses to return several files in one
// response, mirroring the client's parseAiFileBlocks
// (src/features/builder/lib/aiChat.ts) since both sides need to agree on
// the same tag shape. The 6 section Coders never need this themselves: each
// one returns exactly one file's raw content, wrapped separately by
// buildFileBlock above — only the File Editor asks a model to emit several
// of these in a single response.
function parseFileBlocks(text) {
  const fileRegex = /<file\s+path="([^"]+)">([\s\S]*?)<\/file>/g;
  const files = [];
  let match;
  while ((match = fileRegex.exec(text)) !== null) {
    const path = match[1].trim();
    const content = match[2].trim();
    if (path && content) files.push({ path, content });
  }
  return files;
}

// The prose part of a File Editor response — everything outside its <file>
// blocks, trimmed. Mirrors the client's stripFileBlocksForDisplay, for the
// same reason: the raw file content was never meant for the chat bubble.
function stripFileBlocksFromText(text) {
  return text.replace(/<file\s+path="[^"]*">[\s\S]*?<\/file>/g, '').trim();
}

module.exports = {
  extractJson,
  stripCodeFences,
  buildFileBlock,
  parseFileBlocks,
  stripFileBlocksFromText,
  pickWireframeId,
  defaultVariantCount,
  partitionByOwnership,
  SECTION_FILES,
  SECTION_LIBRARY,
  SECTION_IDS,
  CORE_SECTIONS,
  ALWAYS_SECTIONS,
  CONTENT_SECTIONS,
  LINK_SECTIONS,
  ALL_SECTIONS,
  SECTION_ORDER,
  sectionComponent,
  sectionFilePath,
  orderSections,
  buildAppFile,
  STYLES,
  DEFAULT_PALETTE,
  clampHue,
  clampSaturation,
  buildPaletteVars,
  buildIndexCssFile,
  FONT_PAIRINGS,
  FONT_PAIRING_IDS,
  DEFAULT_FONT_PAIRING,
  resolveFontPairing,
};
