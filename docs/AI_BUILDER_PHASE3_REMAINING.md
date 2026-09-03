# AI Website Builder — remaining work (Phase 3 + leftovers)

Companion to `~/.claude/plans/precious-dazzling-token.md`. Written 2026-09-03
after the first builder session (Phases 1 + 2) ended.

## Status — 2026-09-03, after the 5-agent run + integration pass

- **Phase 3.1 variable-length lists — DONE.** services/testimonials/about/gallery
  templates render filtered arrays (3–6 services, 3–6 quotes, 2–5 stats/
  milestones/values, 3–6 gallery images). `applyRealReviews` guard dropped
  (`< 3` → `=== 0`), fills up to 6. Shared `coder.js` prompt gained a
  "return the true number of list items, never pad" line; per-section
  `extraInstructions` set for count ranges.
- **Phase 3.2 keyword→icon — DONE.** `icons.js` (328-keyword map, `resolveIcon`,
  `ICON_NAMES`). `templates.js` `applyIconTokens()` resolves `*_ICON`
  identifiers from the item title at stamp time and rewrites the
  `lucide-react` import to exactly the icons used (no namespace import).
  Wired into services templates 01/03/06/08/10/11/12 (`Icon: SERVICE_n_ICON`
  + `/* @lucide-icons: … */` marker). `runCoder` excludes `*_ICON` from the
  copy call; `loadTemplate` fails a markerless `*_ICON`.
- **Phase 3.3 stock photos — DONE (wiring).** `runCoder.applyStockPhotos`
  resolves image tokens (`*_IMAGE_URL`, `IMAGE_URL`, gallery `IMAGE_n_URL`; not
  avatars) via `integrations/images/stockPhotos.fetchPhotos`, keyed on the
  item's alt/title + businessType, parallel, skips slots the template filters
  out. Credits collected per-turn and folded into the footer once
  (`pipeline.js` → `templates.injectPhotoCredit`). `.env.example` gains
  `UNSPLASH_ACCESS_KEY` / `PEXELS_API_KEY` / `STOCK_PHOTO_PROVIDER`. No-op
  until a key is set.
- **Favicon — DONE.** `getShellFiles` emits a monogram SVG-data-URI
  `<link rel="icon">` (brand primary + first initial). Kills the `/favicon.ico`
  404.
- **Phase 1.3 leftovers — DONE.** `testimonials/05` Partner-logo strip removed;
  `footer/05` + `footer/07` dead `href="#"` social links → filtered
  `SOCIAL_*_HREF` tokens (blank = dropped), `coders/footer.js` instructed.
- **Eval:** `npm run eval:record` green — 12/12 goalSetter + 11/11 copy
  (incl. new `gallery` COPY_CASE). `eval:replay` reproduces. All 100+ templates
  pass `scripts/check-templates.mjs`.

### Still deferred
- **`og:image`** = hero photo — needs the hero's resolved `*_IMAGE_URL` threaded
  pipeline → `index.js` → `seoManifest` → `renderHeadTags` (which today emits no
  image tag at all). Only matters when stock photos are enabled.
- **gallery style-pack variants** `templates/gallery/{10,11,12}.tsx` — gallery
  stays default-pool-only under apple/brutalist/minimalist (`pickWireframeId`
  falls back cleanly). Same deferral the plan already accepted for Phase 2.
- **Phase 4** layout/polish agent — untouched, as planned.
- **Not verifiable here:** a real `createWebsite` run / Sandpack render — deploy
  the branch and spot-check a generated site (bakery / law firm / SaaS /
  plumber), ideally with a `PEXELS_API_KEY` set to see real photos.

---

## (original plan below — kept for the ownership map + lane specs)

This file is the source of
truth for what is left and how the 5 parallel agents divide it.

---

## Where things stand (all UNCOMMITTED in the working tree)

| Phase | State |
|---|---|
| 1.1 Typography system | **Done** — `FONT_PAIRINGS` (6) + `resolveFontPairing` in `shared.js`; `buildIndexCssFile(palette, fontPairing)` emits `@import`, `--font-display/-body`, tinted `--shadow-sm/md/lg`; Tailwind config gains `fontFamily.{display,body}` + `boxShadow.{sm,md,lg}`. goalSetter picks `font_pairing`, `refont` edit flag, locked forward in pipeline. |
| 1.2 Craft pass (72 templates) | **Done** — headings → `font-display tracking-[-0.02em]`; CTAs → lift + tinted shadow + `active:` + `focus-visible:`; body copy → `leading-relaxed`. |
| 1.3 Token / baked-bug fixes | **Mostly done** — `SECONDARY_CTA_*` standardised; testimonials `SECTION_HEADING` added; `nav/08` social anchors removed. **Leftovers below.** |
| 2 Dynamic section set | **Done (core)** — `SECTION_LIBRARY` (11 types), `buildAppFile`, `orderSections` in `shared.js`; `goalSetter` returns an ordered `sections[]` by business type; `manager.js` dynamic coder loader; `pipeline.js` emits `src/App.tsx`; `index.js` dedups files. 5 new sections: `coders/{steps,gallery,pricing,faq,cta}.js` + `templates/{steps,gallery,pricing,faq,cta}/0{1,2,3}.tsx`. Eval re-recorded, `fixtures.js` `isValidSectionSet`. |
| 3.3 Stock photos | **Partial** — `functions/integrations/images/stockPhotos.js` written and complete (Unsplash→Pexels→[] provider order, `fetchPhotos({query,count,orientation})`, abort timeout, attribution). **NOT wired into the pipeline. No `.env.example` entry.** |
| 3.1 Variable-length lists | **Not started** |
| 3.2 Keyword→icon mapping | **Not started** |
| 2 leftovers | Style-pack (10/11/12) variants for the 5 new section types; `gallery` COPY_CASE |
| 4 Layout/polish agent | Deferred — out of scope for this round |

**Backup of the uncommitted state:** `scratchpad/backup-tracked-1450.patch` +
`scratchpad/untracked-backup/` (48 files). Restore = `git apply` the patch and
copy the untracked tree back.

---

## The established patterns (all agents must follow these)

1. **Templates are standalone generated `.tsx`** — they may only `import` from
   `react` / `lucide-react`. No imports of agent code, no `@/lib/*` that doesn't
   exist in the generated repo.
2. **`{{TOKEN}}` placeholders**, `[A-Z0-9_]+`. `extractTokens` in
   `templates.js` discovers them; `stamp()` string-replaces them. A token ending
   `_URL` is an "asset token" (image) — filled with a `placehold.co` URL unless a
   real value is supplied. Every other token goes to the copywriter LLM; a
   missing key stamps to `''`.
3. **Never** put a bare token in attribute position: `href={{X}}` is rejected at
   load. Use `href={`{{X}}`}` (template literal) or put the token inside a JS
   string in an array (`href: "{{X}}"`), like `pricing/01.tsx`.
4. **Variable-length lists render by filtering empties**, the pattern already in
   `pricing/01.tsx` (`plan.features.filter(Boolean)`) and the faq templates
   (drop empty Q/A). Build a JS array of the max count, then
   `.filter((x) => x.title && x.title.trim())` before `.map()`. **No
   `_COUNT` token needed.**
5. **Style packs**: wireframe id `10` = apple (translucent/spring), `11` =
   brutalist (hard borders, uppercase, no radius), `12` = minimalist (quiet,
   spare, divider lines). Match the language of the existing
   `templates/{hero,services,about,testimonials,nav,footer}/{10,11,12}.tsx`.
6. **Validate every touched/new template**:
   `cd functions && node scripts/check-templates.mjs <section>` — must print
   `all templates valid.` (esbuild tsx parse + `loadTemplate` BARE_ATTR guard).
7. Curly quotes, real ellipsis, no em/en dashes in any copy or comment strings.
8. Only animate `transform` / `opacity`. Never `transition-all`.

---

## Ownership map — every file belongs to exactly one lane

**Reserved for the integrator (do NOT let any agent touch these):**
`functions/agents/05-agent-loop/coders/runCoder.js`,
`functions/agents/02-system-prompts/coder.js`,
`functions/agents/04-tool-execution/templates.js`,
`functions/agents/shared.js`,
`functions/agents/05-agent-loop/pipeline.js`,
`functions/agents/05-agent-loop/manager.js`,
`functions/agents/10-evaluation-observability/*`,
`functions/index.js`, `functions/.env.example`,
`functions/integrations/images/stockPhotos.js`,
`templates/gallery/*`, and the 1.3 template leftovers
(`testimonials/05`, `footer/03,05,07,09`, `hero` gradient layer).

| Lane | Owns | — |
|---|---|---|
| **A1 — Services variable-length** | `templates/services/{01..12}.tsx`, `coders/services.js` | |
| **A2 — Testimonials variable-length** | `templates/testimonials/{01..12}.tsx`, `coders/testimonials.js` | |
| **A3 — About variable-length** | `templates/about/{01..12}.tsx`, `coders/about.js` | |
| **A4 — Icon-map module** | NEW `functions/agents/04-tool-execution/icons.js` only | |
| **A5 — Style-pack variants (new sections)** | NEW `templates/{steps,pricing,faq,cta}/{10,11,12}.tsx` (12 files), and the wireframe-description arrays in `coders/{steps,pricing,faq,cta}.js` | gallery excluded (integrator) |

No two lanes share a file. Each lane also writes `docs/handoff/HANDOFF-<lane>.md`
describing the shared-file edits the integrator must make.

---

## Lane details

### A1 — Services variable-length (Phase 3.1)
- Rework each `templates/services/*.tsx` so the services array holds up to **6**
  entries (`{{SERVICE_1_TITLE}}`/`{{SERVICE_1_DESC}}` … `{{SERVICE_6_*}}`),
  `.filter((s) => s.title && s.title.trim())` before `.map()`.
- Templates that show an image per card (02, 05) also get
  `{{SERVICE_N_IMAGE_URL}}` per entry.
- **Keep the existing hardcoded `lucide-react` icons** — icon mapping is A4 +
  integrator. Do not add `_ICON` tokens.
- `coders/services.js` → set `extraInstructions` to ask for **3–6** services
  matching what the business actually offers, filling `SERVICE_1..N` and leaving
  the rest blank.
- The `wireframes[]` description strings stay accurate (still "grid of cards"
  etc.) — only change one if the layout genuinely changed.
- HANDOFF: note that `coder.js`'s shared prompt may also want a general
  "return the real number of items, don't pad to a fixed count" line.

### A2 — Testimonials variable-length (Phase 3.1)
- Same pattern, up to **6** quotes. **Preserve the exact token names**
  `QUOTE_N_TEXT` / `QUOTE_N_NAME` / `QUOTE_N_ROLE` / `QUOTE_N_AVATAR_URL` —
  `runCoder.js`'s `applyRealReviews` writes `QUOTE_${n}_*`.
- `coders/testimonials.js` extraInstructions → 3–6 testimonials.
- HANDOFF: `applyRealReviews` should drop the `realReviews.length < 3` guard and
  fill `min(realReviews.length, 6)` slots; the template filtering handles the
  rest.

### A3 — About variable-length (Phase 3.1)
- The about templates with repeating lists (stats / values / milestones — e.g.
  `about/05` has `MILESTONE_1..3`) render up to **5** from a filtered array.
- Templates with no list (e.g. `about/03`, a single pull-quote) are left
  structurally alone — just confirm they still validate.
- `coders/about.js` extraInstructions → "as many stats/values/milestones as are
  real, 2–5".

### A4 — Keyword→icon module (Phase 3.2 core)
- NEW `functions/agents/04-tool-execution/icons.js`, CommonJS
  (`module.exports = { resolveIcon, ICON_NAMES, ICON_KEYWORD_MAP }`).
- `ICON_KEYWORD_MAP`: ~80 entries, keyword → **exact `lucide-react` export
  name** (e.g. `clean: 'Sparkles'`, `legal: 'Scale'`, `delivery: 'Truck'`,
  `coffee: 'Coffee'`, `dental: 'Stethoscope'`, `plumbing: 'Wrench'`, …). Verify
  every name is a real current lucide-react export.
- `resolveIcon(hint)` — lowercases, matches whole words in the hint against the
  map (longest/most-specific key wins), returns a valid name, deterministic,
  default `'Circle'`. Never throws.
- `ICON_NAMES` — a `Set` of every value, for the integrator's stamp-time
  import-list rewrite.
- HANDOFF `HANDOFF-A4-icons.md`: recommend the wiring. Preference: coder returns
  a `*_ICON` hint per list item → `runCoder` maps each through `resolveIcon` →
  `templates.js` collects the resolved names, dedupes, and rewrites the
  template's `import { … } from "lucide-react"` line + the per-item icon
  reference at stamp time. Explicitly assess whether
  `import * as Icons from "lucide-react"` is acceptable in the Sandpack bundler
  (bundle-size / tree-shake); recommend for or against.

### A5 — Style-pack variants for new sections (Phase 2 leftover)
- 12 NEW files: `templates/{steps,pricing,faq,cta}/{10,11,12}.tsx`.
- Reuse **that section's own** `01.tsx` token names exactly — same copy slots,
  different layout/skin.
- 10 = apple, 11 = brutalist, 12 = minimalist. Study the existing
  `templates/services/{10,11,12}.tsx` and `templates/testimonials/{10,11,12}.tsx`
  for the exact visual vocabulary and class patterns.
- Append the 3 matching description strings (indices 9/10/11 of the array, i.e.
  wireframe ids 10/11/12) to `coders/{steps,pricing,faq,cta}.js` `wireframes[]`,
  mirroring how `coders/services.js` documents its style-pack rows.
- Validate: `node scripts/check-templates.mjs steps` (and pricing, faq, cta).

---

## Integrator pass (after all 5 lanes report done)

1. Re-read every `HANDOFF-*.md`.
2. `runCoder.js` + `coder.js`: item-count guidance; `applyRealReviews` guard
   removal; `*_ICON` resolution via `icons.js`; stock-photo resolution for
   `*_IMAGE_URL` / `IMAGE_URL` / non-review `*_AVATAR_URL` tokens
   (`stockPhotos.fetchPhotos`, keyed on `businessProfile.businessType` + section
   + goal keywords, cached per turn, parallel to `applyRealReviews`).
3. `templates.js`: stamp-time icon-import rewrite; image-token resolution hook.
4. Footer: render a "Photos: Unsplash / Pexels" credit line when any stock photo
   was used (thread `credit`/`creditUrl` through like `realReviews`).
5. `index.js`: monogram SVG-data-URI favicon in `getShellFiles`; `og:image` =
   hero photo in `injectHeadTags`.
6. `.env.example`: `UNSPLASH_ACCESS_KEY`, `PEXELS_API_KEY`,
   `STOCK_PHOTO_PROVIDER`.
7. `templates/gallery/*` variable-length; 1.3 leftovers.
8. `fixtures.js`: `gallery` COPY_CASE; variable-count copy assertions.
9. `cd functions && npm run eval` — must pass 12/12 goalSetter + copy cases.
   `npm run eval:record` only if a `wireframes[]` string changed; eyeball the
   `baseline.json` diff.
10. `node scripts/gen-sample.mjs "<business>"` for bakery / law firm / SaaS /
    plumber; read the output against `CLAUDE.md` guardrails.
11. One WIP checkpoint commit for Phases 1+2, then one commit per Phase 3 lane.

## Cannot be done here
- Deploying Cloud Functions / a real `createWebsite` run / Sandpack render —
  the user deploys the branch and spot-checks a generated site.
