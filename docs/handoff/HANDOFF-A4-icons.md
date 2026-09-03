# HANDOFF A4 — keyword -> lucide-react icon map

New file, no existing files touched:

- `functions/agents/04-tool-execution/icons.js` (CommonJS module)

## lucide-react version

- The **generated Sandpack site** pins `lucide-react ^0.462.0`
  (`functions/index.js:382`) and resolves it at render time from
  `https://esm.sh/lucide-react@0.462.0` (`functions/preview.js:169`).
  `functions/index.js:1587` also uses `"lucide-react": "latest"` for the
  alternate CodeSandbox path.
- Repo root has `lucide-react 0.575.0` installed; `.sample-site` has `0.462.0`.
- **Every value in `ICON_KEYWORD_MAP` was verified to exist as an export in
  BOTH 0.462.0 and 0.575.0.** Verification method:

  ```js
  const i462 = require('.sample-site/node_modules/lucide-react/dist/cjs/lucide-react.js');
  const i575 = require('node_modules/lucide-react/dist/cjs/lucide-react.js');
  const vals = [...new Set(Object.values(ICON_KEYWORD_MAP)), 'Circle'];
  vals.filter(v => !(v in i462));  // => []
  vals.filter(v => !(v in i575));  // => []
  ```

  Names deliberately avoided because they are NOT in 0.462: `Tooth`,
  `Hamburger`. (Dental uses `Stethoscope`.)

## Public API

```js
const { resolveIcon, ICON_NAMES, ICON_KEYWORD_MAP } =
  require('./agents/04-tool-execution/icons.js');
```

| Export | Type | Notes |
|---|---|---|
| `ICON_KEYWORD_MAP` | `Record<string,string>` | 328 `keyword -> 'LucidePascalName'` entries across ~30 business domains + generic concepts. Keys are lowercase single tokens or `hyphen-joined` phrases. |
| `ICON_NAMES` | `Set<string>` | Every distinct value in the map **plus `'Circle'`** (153 names). Use this for the stamp-time import rewrite. |
| `resolveIcon(hint)` | `(unknown) => string` | Deterministic, never throws, always returns a member of `ICON_NAMES`. Lowercases the hint, splits to words, matches against the map. **Domain keywords beat generic-concept keywords** ("Emergency plumbing repairs" -> `Wrench`, not `Siren`); within a tier the longest/most-specific key wins. Exact lucide name passed straight through. Empty / unmatched / non-string -> `'Circle'`. |

Self-check: `cd functions && node agents/04-tool-execution/icons.js` prints
`icons.js OK` (asserts 15 representative resolutions + that every map value is a
valid PascalCase name in `ICON_NAMES`). **Passing as of this handoff.**

Sample resolutions:

| hint | -> |
|---|---|
| `Deep cleaning service` | `Sparkles` |
| `Family Law & Divorce` | `Scale` |
| `Emergency plumbing repairs` | `Wrench` |
| `Fresh roasted coffee` | `Coffee` |
| `Same-day parcel delivery` | `Truck` |
| `Small business accounting` | `Calculator` |
| `Wedding photography packages` | `Camera` |
| `Eco-friendly landscaping` | `Leaf` |
| `something unrelated xyz` / `''` | `Circle` |

## Wiring recommendation for the integrator

### 1. Where the hint comes from — derive from the title, don't add a token

**Recommendation: the integrator derives the icon from the item title in
`runCoder.js`. Do NOT introduce `SERVICE_N_ICON` copywriter tokens.**

Reasons:
- A1/A2/A3 were explicitly told **not** to add `_ICON` tokens and to keep icons
  out of the copywriter's job. Following their lead keeps the copy schema clean
  and keeps `extractTokens`/`stamp` unaware of a new token class.
- `resolveIcon` is good enough on the plain title; an LLM-authored hint adds a
  failure surface (hallucinated lucide names, nondeterminism) for little gain.
- Optional hedge: if a template author *wants* an override, let the copywriter
  optionally fill a `SERVICE_N_ICON` value and have `runCoder` prefer it:
  `resolveIcon(copy[`SERVICE_${n}_ICON`] || copy[`SERVICE_${n}_TITLE`])`.
  `resolveIcon` already passes an exact lucide name straight through, so a
  copywriter can write `"Wrench"` literally.

### 2. `runCoder.js` — resolve per item

After the copywriter returns the token map, for each list section with per-item
icons, compute the resolved names and stash them for `stamp()`:

```js
const { resolveIcon } = require('../../04-tool-execution/icons.js');

// e.g. for services, N = 1..6
const iconTokens = {};
for (let n = 1; n <= MAX_ITEMS; n++) {
  const title = tokenMap[`SERVICE_${n}_TITLE`];
  if (title && title.trim()) {
    iconTokens[`SERVICE_${n}_ICON`] = resolveIcon(
      tokenMap[`SERVICE_${n}_ICON`] || title
    );
  }
}
// merge iconTokens into the map handed to stamp()
```

This runs parallel to `applyRealReviews` / the planned stock-photo resolution —
it's pure and synchronous, so just call it inline.

### 3. Template shape — magic marker + `ICONS` lookup object (simplest to stamp)

Give each list template a single **`ICONS` object literal** whose keys are the
per-item icon tokens, guarded by a magic comment so `stamp()` knows to rewrite
the import line:

```tsx
import { ArrowRight } from "lucide-react";
// @icons: SERVICE_1_ICON SERVICE_2_ICON SERVICE_3_ICON SERVICE_4_ICON SERVICE_5_ICON SERVICE_6_ICON
import * as _icons from "lucide-react"; // rewritten at stamp time

const ICONS: Record<string, any> = {
  "{{SERVICE_1_ICON}}": _icons["{{SERVICE_1_ICON}}"],
  // ...
};
```

That's still awkward. **Cleaner approach — the token IS the component name.**
The `*_ICON` token stamps to a bare PascalCase identifier (`Wrench`), used
directly in JSX:

```tsx
import { ArrowRight } from "lucide-react";
/* @lucide-icons: SERVICE_1_ICON SERVICE_2_ICON SERVICE_3_ICON SERVICE_4_ICON SERVICE_5_ICON SERVICE_6_ICON */

const services = [
  { title: "{{SERVICE_1_TITLE}}", desc: "{{SERVICE_1_DESC}}", Icon: {{SERVICE_1_ICON}} },
  { title: "{{SERVICE_2_TITLE}}", desc: "{{SERVICE_2_DESC}}", Icon: {{SERVICE_2_ICON}} },
  // ... up to 6
].filter((s) => s.title && s.title.trim());

// render: <s.Icon className="h-6 w-6" aria-hidden />
```

`{{SERVICE_1_ICON}}` here sits in **value position inside a JS array** (like the
`href: "{{X}}"` pattern the phase-3 rules bless), not attribute position — but
note it stamps to a *bare identifier*, not a string, so it is `Icon: Wrench`.
That is safe: BARE_ATTR only rejects `attr={{X}}` in JSX, not object values.

**`stamp()` (or a pre-stamp step) does:**

1. Scan the template source for `/\*\s*@lucide-icons:\s*([A-Z0-9_ ]+)\*\//`.
2. For each listed token, look up its resolved value in the token map
   (`SERVICE_1_ICON -> "Wrench"`). Tokens with no value (blank item) -> drop
   them; also replace their `Icon: {{SERVICE_N_ICON}}` line's token with
   `Circle` so the unused array entry still parses before `.filter()` removes
   it. (Simplest: default every missing `*_ICON` to `Circle`.)
3. Collect the distinct resolved names actually used, always add nothing extra.
4. Rewrite the **first** `import { ... } from "lucide-react";` line to
   `import { <existing named imports> , <distinct icon names> } from "lucide-react";`
   (union, deduped, sorted). Keep `ArrowRight` etc. that the template already
   imported.
5. Delete the magic-comment line.
6. Proceed with normal `{{TOKEN}}` string replacement (which now turns
   `{{SERVICE_1_ICON}}` into `Wrench`).

`ICON_NAMES` is available if you'd rather validate/whitelist the names you inject
than trust the map.

### 4. `import * as Icons from "lucide-react"` in the Sandpack bundler — **do NOT use it**

Assessment:

- **Resolution:** `esm.sh/lucide-react@0.462.0` *does* serve a namespace object,
  so `import * as Icons` would resolve. Not a correctness blocker.
- **Bundle size / cost:** lucide-react 0.462 has ~1,500 icon modules. esm.sh
  serves the package as a graph of chained ESM imports; `preview.js`'s own
  comments already flag "several chained" requests for the lucide graph as a
  render-time cost. A namespace import forces the bundler/browser to pull the
  **entire barrel** (every icon module) instead of the handful the page uses —
  materially slower first render and much more network in the in-browser
  bundler, which has no real tree-shaking for a namespace object accessed by
  dynamic string key.
- **Named imports** (`import { Wrench, Scale } from "lucide-react"`) let esm.sh
  return just those modules. This is the path `preview.js` is already tuned for
  and what every existing template does.

**Recommendation: generate an explicit named-import list at stamp time (step 3
above).** It's a few lines of string work, keeps the generated site fast, and
matches the existing template conventions. The `*_ICON` token should stamp to a
bare identifier that appears in that named-import list — never use a namespace
object or dynamic `Icons[name]` lookup.

### 5. Coder prompt (`coder.js`) — optional

No change strictly required. If you do let the copywriter supply an optional
`SERVICE_N_ICON` override, add one line: *"For each `*_ICON` field you may
leave it blank (an icon is auto-picked from the title) or set it to a single
lucide-react icon name if you have a strong preference."*
