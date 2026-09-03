# HANDOFF A3 — About section variable-length lists (Phase 3.1)

Branch: `fix/pipeline-open-lead`. Lane A3 scope only.

## Files changed
- `functions/agents/04-tool-execution/templates/about/04.tsx` — stats list, now variable 2–5
- `functions/agents/04-tool-execution/templates/about/05.tsx` — milestones/timeline, now variable 2–5
- `functions/agents/04-tool-execution/templates/about/06.tsx` — value/principle cards, now variable 2–5
- `functions/agents/04-tool-execution/templates/about/09.tsx` — differentiators checklist, now variable 2–5
- `functions/agents/05-agent-loop/coders/about.js` — `extraInstructions` set
- `docs/handoff/HANDOFF-A3-about.md` — this file

No `wireframes[]` string changed — every layout is structurally the same, just
rendered from a filtered array instead of hardcoded rows.

## Per-template inventory

| Tpl | List tokens | Max count | Notes |
|---|---|---|---|
| 01 | none (heading + 2 paragraphs + image) | — | untouched |
| 02 | none (image + heading + 2 paragraphs) | — | untouched |
| 03 | none (pull-quote + 2 paragraphs) | — | untouched |
| 04 | `STAT_{1..5}_NUMBER`, `STAT_{1..5}_LABEL` | 5 (was 3) | primary = `STAT_N_NUMBER`; grid `sm:grid-cols-2 md:grid-cols-3` |
| 05 | `MILESTONE_{1..5}_YEAR`, `MILESTONE_{1..5}_TEXT` | 5 (was 3) | primary = `MILESTONE_N_YEAR`; alternating left/right computed from index parity |
| 06 | `VALUE_{1..5}_TITLE`, `VALUE_{1..5}_TEXT` | 5 (was 3) | primary = `VALUE_N_TITLE`; grid `sm:grid-cols-2 md:grid-cols-3` |
| 07 | none (full-bleed bg image + panel text) | — | untouched |
| 08 | none (founder photo + bio) | — | untouched |
| 09 | `CHECKLIST_ITEM_{1..5}` | 5 (was 3) | primary = the item string itself; keeps hardcoded `Check` lucide icon |
| 10 | none (apple style story + image) | — | untouched |
| 11 | none (brutalist two-column) | — | untouched |
| 12 | none (minimalist single column) | — | untouched |

## Pattern used (matches `faq/01.tsx`, `pricing/01.tsx`)
```js
const stats = [
  { number: "{{STAT_1_NUMBER}}", label: "{{STAT_1_LABEL}}" },
  ... up to _5_
].filter((stat) => stat.number && stat.number.trim());
```
Tokens live inside double-quoted JS strings (never bare attribute position).
Empty (unstamped-to-'') entries are dropped before `.map()`. All Phase 1.2 craft
classes (`font-display tracking-[-0.02em]`, `leading-relaxed`, tinted card
borders) preserved. No `transition-all`; no `_COUNT` token.

## coders/about.js
`extraInstructions` now:
> Provide as many stats / milestones / values as are genuinely true for this
> business, between 2 and 5. Fill the lower-numbered slots and leave the rest
> blank. Never invent filler milestones to reach a count.

(Curly quotes / no em dashes: the plan text's " — fill" was rewritten to ". Fill"
to satisfy the no-em-dash rule. Integrator: revert to an em dash only if the
shared style guide actually wants one.)

## Suggestion for the integrator
- The generic "return the real number of items, don't pad to a fixed count" line
  belongs in `coder.js`'s shared system prompt (A1 raised the same point). Once
  it's there, the per-coder `extraInstructions` in about/services/testimonials
  can be trimmed to just the count range.
- No `runCoder.js` change needed for about — there's no `applyRealReviews`-style
  injector for stats/milestones/values. If a future data source supplies real
  founding-year milestones, it just needs to write `MILESTONE_${n}_YEAR/TEXT`.
