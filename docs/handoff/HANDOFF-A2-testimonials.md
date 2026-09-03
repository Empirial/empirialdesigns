# HANDOFF A2 — Testimonials variable-length (Phase 3.1)

## Scope touched
- `functions/agents/04-tool-execution/templates/testimonials/01.tsx` .. `12.tsx`
- `functions/agents/05-agent-loop/coders/testimonials.js` (`extraInstructions`)

Nothing outside this lane was modified.

## Token contract (unchanged names, now 1..6 instead of 1..3)

Per testimonial slot `<n>` where `n` is `1..6`:

| Token | Meaning | Notes |
|---|---|---|
| `QUOTE_<n>_TEXT` | quote body | content token (copywriter). Filter key: a slot renders only if `TEXT` is non-empty. |
| `QUOTE_<n>_NAME` | person name | content token |
| `QUOTE_<n>_ROLE` | short descriptor | content token |
| `QUOTE_<n>_AVATAR_URL` | avatar image | asset token (`_URL`) — `placehold.co` unless supplied / real review |

Section-level tokens preserved where they already existed:
- `SECTION_HEADING` — every template
- `SECTION_SUBHEAD` — only `01.tsx` (unchanged from before)
- `STAT_1_NUMBER` / `STAT_1_LABEL` .. `STAT_3_*` — only `06.tsx`, still a fixed 3 (out of scope, untouched)

### Per-template notes
- **07.tsx** (video cards) has no `_TEXT` in the layout — it renders `NAME` + `ROLE` only. Its array filters on `q.name`, not `q.text`. `applyRealReviews` still writes `NAME`/`ROLE` for it, so real reviews populate it fine.
- **11.tsx** and **12.tsx** (brutalist / minimalist) have no avatars — `NAME`/`ROLE`/`TEXT` only, filter on `text`.
- **05.tsx** — the 4x hardcoded "Partner" logo strip was left exactly as-is (integrator concern). Only its single featured-quote block was converted; it renders `quotes[0]` from the filtered array (wrapped in `{featured && (...)}`).
- **02.tsx** — single featured quote (`quotes[0]`); carousel dots now count `quotes.length`, first active. Renders `null` if no quotes.
- **03.tsx** — `featured = quotes[0]` on the left, `quotes.slice(1)` listed on the right.

### Grid tweaks (and why)
Templates that were a fixed 3-up (`md:grid-cols-3`) or a `md:flex-row` row of 3 look broken at 4/5/6 items. Changed to a wrapping `sm:grid-cols-2 lg:grid-cols-3` (minimal, same visual at count 3):
- `01.tsx` (`md:grid-cols-3` -> `sm:grid-cols-2 lg:grid-cols-3`)
- `04.tsx` (`flex md:flex-row` of `flex-1` cards -> `grid sm:grid-cols-2 lg:grid-cols-3`)
- `07.tsx`, `08.tsx`, `10.tsx`, `11.tsx` (same `md:grid-cols-3` -> `sm:grid-cols-2 lg:grid-cols-3`; `08` keeps `md:grid-cols-3` for its stagger and adds `sm:grid-cols-2`)
- `08.tsx` stagger offsets now cycle `["md:mt-0","md:mt-10","md:mt-4"][i % 3]` instead of 3 hardcoded values.

Untouched grids: `06.tsx` quote grid stays `sm:grid-cols-2`; `09.tsx` / `12.tsx` are single-column divider lists (fine at any count).

## Validator
```
cd D:\empirialdesigns\functions && node scripts/check-templates.mjs testimonials
```
Final line: `all templates valid.`

## Integrator: `applyRealReviews` change (functions/agents/05-agent-loop/coders/runCoder.js)

Current version early-returns when `realReviews.length < 3` and slices to exactly 3.
Change to: no minimum guard, slice to 6, write `QUOTE_${n}_*` for each. The template
filtering handles any count (0..6) — 0/1/2 real reviews now just fill the first
slots and the rest fall back to the copywriter's invented quotes (which fill from
`QUOTE_1` up, so a 2-review business gets 2 real + invented 3..N; acceptable and
matches the "partial mix" the old guard avoided — the section still renders
correctly). If you prefer to keep the all-or-nothing feel, keep a `< 1` guard only.

Suggested new body:

```js
function applyRealReviews(values, realReviews) {
  if (!Array.isArray(realReviews) || realReviews.length === 0) return values;
  const picked = realReviews.slice(0, 6);
  const overridden = { ...values };
  picked.forEach((review, i) => {
    const n = i + 1;
    overridden[`QUOTE_${n}_TEXT`] = review.text;
    overridden[`QUOTE_${n}_NAME`] = review.name;
    overridden[`QUOTE_${n}_ROLE`] = review.relativeTime
      ? `${review.relativeTime} · Google review`
      : 'Google review';
    if (review.avatarUrl) overridden[`QUOTE_${n}_AVATAR_URL`] = review.avatarUrl;
  });
  return overridden;
}
```

Also update the block comment above the function (it currently explains the
"requires >= 3 / exactly 3 fixed slots" rationale, which no longer holds — the
templates render a filtered variable list of 3..6).

## Integrator: `coder.js` shared prompt (optional, shared with A1/A3)
A general line like "return the real number of list items; never pad a list to a
fixed count with filler" in the shared copywriter prompt would reinforce the
per-coder `extraInstructions` for services / testimonials / about at once.
