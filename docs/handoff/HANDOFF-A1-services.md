# HANDOFF — Lane A1: Services variable-length (Phase 3.1)

## Files changed (only these — nothing outside scope touched)
- `functions/agents/04-tool-execution/templates/services/01.tsx` … `12.tsx` (all 12)
- `functions/agents/05-agent-loop/coders/services.js` — `extraInstructions` set
- `docs/handoff/HANDOFF-A1-services.md` (this file)

## Validator result
`cd functions && node scripts/check-templates.mjs services` →

```
all templates valid.
```

## What changed in the templates
Every services template now builds a **6-entry** array and calls
`.filter((s) => s.title && s.title.trim())` before `.map()` (the
`pricing/01.tsx` pattern). After stamping, unused `SERVICE_N_*` slots become
`""` and drop out, so the section renders the true 3–6 count.

Icons: existing hardcoded `lucide-react` imports kept as-is. Where a template
mapped icons positionally to 3 cards, it now cycles the SAME small icon list via
`iconCycle[index % iconCycle.length]`. **No `_ICON` tokens added** — that is A4 +
integrator. When the icon-map wiring lands, these `iconCycle` arrays / positional
`Icon` refs are the spots to rewrite.

Template 06 (numbered steps): the `step` label is now derived
(`String(index + 1).padStart(2, "0")`) instead of a hardcoded `"01"/"02"/"03"`.

Template 08 (featured + grid): featured card still uses `SERVICE_1_*` +
`SERVICE_1_IMAGE_URL`; the secondary grid now covers `SERVICE_2..6` (was 2..4)
and cycles icons. Note: it previously read `SERVICE_2/3/4` for the grid — now the
grid is `SERVICE_2..6`. Copy numbering is unchanged (SERVICE_1 = featured).

Phase 1.2 craft classes preserved. Added the missing `focus-visible:` / `active:`
states on the interactive elements in 04 (tabs), 07 (accordion buttons), 09
(CTA buttons) since the craft bar requires them and they were absent.

No `wireframes[]` description strings changed — layouts are unchanged (still
"grid of cards", etc.), only the item count is now variable.

## Full token list

### Copy tokens (LLM-filled) — added per template
All templates now expose `SERVICE_1..6`:

- `SERVICE_1_TITLE` … `SERVICE_6_TITLE`
- `SERVICE_1_DESC` … `SERVICE_6_DESC`

Template **09** additionally (extended 1..3 → 1..6):

- `SERVICE_1_PRICE` … `SERVICE_6_PRICE`
- `SERVICE_1_CTA_TEXT` … `SERVICE_6_CTA_TEXT`

Unchanged pre-existing tokens still present everywhere: `SECTION_HEADING`.

### Asset tokens (`_URL`) — added

`SERVICE_N_IMAGE_URL` for N = 1..6 in:

- `templates/services/02.tsx` (image card grid — was 1..3)
- `templates/services/05.tsx` (alternating image/text — was 1..3)

`templates/services/08.tsx` keeps only `SERVICE_1_IMAGE_URL` (single featured
image; the secondary cards are icon-only by design) — unchanged.

No other services template renders an image.

## Recommendation for the SHARED copywriter prompt (`functions/agents/02-system-prompts/coder.js`)
Add a general line near the list-item guidance, e.g.:

> When a section renders a list (services, testimonials, values, milestones,
> steps, pricing plans, FAQ entries), return the true number of real items —
> never pad to a fixed count, repeat, or invent filler to fill every slot. Fill
> the lower-numbered slots (`_1`, `_2`, …) and leave the rest as empty strings.
> Templates drop empty slots automatically.

This generalises what I put in `coders/services.js` `extraInstructions` so A2
(testimonials) / A3 (about) / pricing / faq all benefit without repeating it in
each coder config.

## Things for the integrator to double-check
1. **Icon-map wiring (A4):** each icon template has `const iconCycle = [...]` and
   `const Icon = iconCycle[index % iconCycle.length]` inside `.map()`. If A4's
   plan is a per-item `SERVICE_N_ICON` hint resolved at stamp time, these need to
   switch from positional cycling to a per-item `Icon` lookup. 02 and 05 have no
   icons; 08's featured card has no icon.
2. **Image-token resolution (Phase 3.3):** `SERVICE_2..6_IMAGE_URL` in 02/05 are
   new `_URL` tokens — the stock-photo hook must fetch `min(count, 6)` distinct
   photos, not reuse one. If fewer photos come back than services, the template
   still renders (img `src=""` → broken image); consider falling back to
   `placehold.co` per-slot rather than empty string.
3. **`extractTokens`** will now discover `SERVICE_4/5/6_*` across the pool — make
   sure any fixture / COPY_CASE assertions that hardcoded exactly 3 services are
   updated (the plan's `fixtures.js` step).
4. Template 04 tabs: `active = services[activeIndex] || services[0]` guards an
   out-of-range index, but if `services` is empty the section still throws. This
   is pre-existing behaviour (section is only mounted when it has content) — no
   change made, just flagging.
5. `coders/services.js` `extraInstructions` is now a non-empty joined string —
   confirm the manager appends it with a separating newline/space as expected.
