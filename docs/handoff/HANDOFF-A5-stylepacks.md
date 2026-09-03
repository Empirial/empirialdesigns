# HANDOFF — A5: style-pack variants for new sections

Lane A5, branch `fix/pipeline-open-lead`. Phase 2 leftover: apple / brutalist /
minimalist wireframe variants (ids 10/11/12) for the four new sections that
shipped default-pool-only in Phase 2.

## What was added

12 new templates:

| Section | 10 (apple) | 11 (brutalist) | 12 (minimalist) |
|---|---|---|---|
| `templates/steps/`   | `10.tsx` | `11.tsx` | `12.tsx` |
| `templates/pricing/` | `10.tsx` | `11.tsx` | `12.tsx` |
| `templates/faq/`     | `10.tsx` | `11.tsx` | `12.tsx` |
| `templates/cta/`     | `10.tsx` | `11.tsx` | `12.tsx` |

Plus 3 wireframe-description strings appended to each of
`coders/{steps,pricing,faq,cta}.js` `wireframes[]` (under a
`// Style packs — ids 10/11/12` comment, mirroring `coders/services.js`).

No other files touched. `shared.js` unchanged — `pickWireframeId` /
`defaultVariantCount` already detect `10/11/12.tsx` on disk.

Validator: `node scripts/check-templates.mjs {steps,pricing,faq,cta}` each prints
`all templates valid.`

## Token sets — 10/11/12 reuse the base (01) set unchanged

### steps  (fixed 3 steps, not variable-length — same as 01/02/03)
`SECTION_HEADING`, `SECTION_SUBHEAD`,
`STEP_1_TITLE`, `STEP_1_DESC`, `STEP_2_TITLE`, `STEP_2_DESC`, `STEP_3_TITLE`, `STEP_3_DESC`
Default export: `Steps`.

### pricing  (3 plans; per-plan features `.filter(Boolean)` preserved)
`SECTION_HEADING`, `SECTION_SUBHEAD`, and for n in 1..3:
`PLAN_n_NAME`, `PLAN_n_PRICE`, `PLAN_n_PERIOD`, `PLAN_n_DESC`,
`PLAN_n_FEATURE_1..4`, `PLAN_n_CTA_TEXT`, `PLAN_n_CTA_HREF`
CTA href stays a JS-string token inside the plans array (`href: "{{PLAN_n_CTA_HREF}}"`),
never a bare attribute. Default export: `Pricing`.

### faq  (up to 6 pairs; `.filter((item) => item.q)` preserved)
`SECTION_HEADING`, `SECTION_SUBHEAD`, `Q_1..Q_6`, `A_1..A_6`
`faq/10.tsx` is an accordion and imports `useState` (like `faq/01.tsx`).
Default export: `Faq`.

### cta  (single band — base 01 token set only)
`HEADLINE`, `SUBHEAD`, `CTA_HREF`, `CTA_TEXT`
(`cta/02` adds `SECONDARY_CTA_*`, `cta/03` adds `EYEBROW` — the A5 variants
deliberately use only the 01 set, so a copywriter miss can't leave a dangling
secondary link.) `CTA_HREF` is used as `href="{{CTA_HREF}}"` (quoted string, not
bare braces). Default export: `CallToAction`.

## Still open for the integrator

1. **gallery 10/11/12 still missing** — integrator owns `templates/gallery/*` and
   `coders/gallery.js`; gallery remains default-pool-only. Not in A5 scope.
2. **`wireframes[]` string changes re-key eval replay recordings.** Each of the 4
   coders gained 3 array entries. If the eval harness hashes the wireframe
   descriptions into replay keys, run `cd functions && npm run eval:record` and
   eyeball the `baseline.json` diff. The appended strings only add ids 10/11/12 —
   existing indices 0..8 are unchanged, so replay for the default pool should be
   unaffected.
3. No new tokens were introduced, so `fixtures.js` / copy-case assertions need no
   change for A5 (auto-discovered by `templates.js`).
4. Craft bar met: headings `font-display tracking-[-0.02em]` (brutalist keeps
   `uppercase tracking-tight` per the existing brutalist vocabulary); interactive
   elements have `hover:` + `focus-visible:` ring + `active:` states; body
   `leading-relaxed` / `leading-[1.7]`; only `transform` / `opacity` transitions,
   no `transition-all`; curly entities (`&rarr;`, `&ldquo;`) not raw dashes.
