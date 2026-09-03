// Goal Setter — merged with the former Request Taker agent. Normalizing the
// raw message AND deciding scope from it were two sequential LLM calls with
// no real reason to be separate: Request Taker's whole job was producing a
// clean_request that Goal Setter immediately consumed and nothing else ever
// read (mentioned_sections_guess was already dead — Goal Setter re-derived
// affected_sections itself, per docs/MULTI_AGENT_ORCHESTRATION.md). One call
// now does both: resolve/normalize the raw input, then scope it — the way a
// sharp PM reads a client email and goes straight to a scoped ticket instead
// of first writing a summary for someone else to re-read. Cuts every edit
// from 3 model calls to 2, every fresh build from 8 to 7, no behavior lost.
// Edit ../02-system-prompts/goalSetter.js to change the dependency rules,
// the affected_sections logic, or the contact-details handling — this file
// only owns the call itself and how the response is parsed/validated.
const { callAgent, SAMPLING_PROFILES } = require('../01-model/provider');
const { extractJson, ALL_SECTIONS, SECTION_IDS, CORE_SECTIONS, ALWAYS_SECTIONS, orderSections, STYLES, clampHue, clampSaturation, FONT_PAIRING_IDS, resolveFontPairing } = require('../shared');
const { buildSystemPrompt } = require('../02-system-prompts/goalSetter');

async function run(apiKey, model, { intent, rawInput, sectionManifest, businessProfile }) {
  const system = buildSystemPrompt();

  const userContent = JSON.stringify({
    intent,
    raw_input: rawInput,
    current_sections: sectionManifest && sectionManifest.length ? sectionManifest : undefined,
    // Persistent business context (06-memory-context/businessProfile.js) —
    // undefined on a repo's very first turn (no profile built yet), which
    // the prompt already treats the same as "nothing known yet."
    business_profile: businessProfile || undefined,
  });

  // jsonMode: true — see 01-model/provider.js's callAgent comment. Guarantees
  // syntactically valid JSON from DeepSeek (no prose wrapper, no ```fence);
  // does NOT validate which keys came back or that affected_sections only
  // names real section ids, which is exactly why the keyword nets below
  // still exist — they catch a wrong semantic classification, not a JSON
  // parse failure.
  const raw = await callAgent(apiKey, model, system, userContent, SAMPLING_PROFILES.decision, true);
  const fallback = { clean_request: rawInput, summary: rawInput, affected_sections: [], section_goals: {} };
  const parsed = extractJson(raw, fallback);

  const cleanRequest = typeof parsed.clean_request === 'string' ? parsed.clean_request : rawInput;

  let affectedSections = Array.isArray(parsed.affected_sections)
    ? parsed.affected_sections.filter((s) => ALL_SECTIONS.includes(s))
    : [];
  const sectionGoals = (parsed.section_goals && typeof parsed.section_goals === 'object') ? parsed.section_goals : {};

  // "create" — the Goal Setter picks an ordered subset of the section library
  // for this business type (was "always the fixed 6"). Validate hard: only
  // real section ids, the always-on sections (nav/hero/footer) forced in,
  // deterministic render order applied, and a sane fallback to the core six
  // if the model returned nothing usable. Every chosen section is "affected"
  // on a create (all get written).
  let sections = [];
  if (intent === 'create') {
    const picked = Array.isArray(parsed.sections)
      ? parsed.sections.filter((s) => SECTION_IDS.includes(s))
      : [];
    const withAlways = [...new Set([...picked, ...ALWAYS_SECTIONS])];
    sections = orderSections(withAlways.length > ALWAYS_SECTIONS.length ? withAlways : CORE_SECTIONS);
    affectedSections = [...sections];
  }

  // Deterministic safety net, edit-only: if the model came back with no
  // scope at all but the normalized request plainly names a section by its
  // own term, trust the keyword over a missed classification — same
  // reasoning as the recolor net below. Conservative on purpose (exact
  // section-name words only, "about" narrowed to avoid catching ordinary
  // English use of the word) so it never overrides a genuine "hi"/"thanks"
  // no-op, only backs up an actual miss.
  if (intent === 'edit' && affectedSections.length === 0) {
    const SECTION_KEYWORDS = {
      hero: /\bhero\b/i,
      nav: /\bnav(?:igation|bar)?\b/i,
      about: /\babout (?:us|section|page)\b/i,
      services: /\bservices?\b|\boffering/i,
      testimonials: /\btestimonials?\b|\breviews?\b/i,
      footer: /\bfooter\b|\bcopyright\b/i,
    };
    const keywordHits = ALL_SECTIONS.filter((s) => SECTION_KEYWORDS[s] && SECTION_KEYWORDS[s].test(cleanRequest));
    if (keywordHits.length > 0) affectedSections = keywordHits;
  }

  for (const section of affectedSections) {
    if (!sectionGoals[section]) sectionGoals[section] = cleanRequest;
  }

  // Only meaningful for intent === 'create' — the caller (pipeline.js)
  // ignores this on an edit and carries the repo's existing style forward
  // instead, so a style is locked in at creation, never silently reshuffled
  // by a later unrelated edit.
  const style = STYLES.includes(parsed.style) ? parsed.style : 'default';

  // Font pairing — only meaningful on 'create' (pipeline.js carries the repo's
  // locked-in pairing forward on an edit, unless `refont` below). resolveFontPairing
  // normalizes anything unexpected to the 'default' pairing, so this is always
  // a real id.
  const fontPairing = resolveFontPairing(parsed.font_pairing);

  // Computed on every call (create and edit alike) — clampHue/clampSaturation
  // guarantee this is always a well-formed object (never garbage from a
  // malformed model response), so pipeline.js and index.js never need a
  // separate validity check on it. Whether it's actually *used* is
  // pipeline.js's call: always on create, only on edit when recolor is true.
  const palette = {
    baseHue: clampHue(parsed.base_hue),
    accentHue: clampHue(parsed.accent_hue),
    accentSaturation: clampSaturation(parsed.accent_saturation),
  };

  // Edit-only, and only true when this edit explicitly asked to change
  // color/theme/branding — see the system prompt. Meaningless on a create
  // (which always uses the fresh palette regardless).
  //
  // Deterministic safety net, not trusted to the model alone: this is the
  // one classification in the whole pipeline that WAS left entirely to the
  // model's own JSON judgment (unlike `intent`, never trusted from the
  // model, or a "create" always forcing all 6 sections in code regardless
  // of what the model returns) — a single missed classification here means
  // a silent no-op (the early-return path above fires: no file changes,
  // just a text reply), which reads as "I asked to change the color and
  // nothing happened." A plain keyword check backs the model up — checked
  // against both the normalized cleanRequest AND the raw user message, not
  // cleanRequest alone: the normalization step is itself an LLM call and
  // can paraphrase "change the colors" away before this regex ever sees it,
  // which would otherwise defeat the whole point of a deterministic net.
  const COLOR_KEYWORDS = /\b(colou?r|palette|hue|shade|theme|re-?colou?r)\b/i;
  const recolor = intent === 'edit' && (parsed.recolor === true || COLOR_KEYWORDS.test(cleanRequest) || COLOR_KEYWORDS.test(rawInput));

  // Refont — edit-only, same shape and reasoning as `recolor`: an explicit
  // request to change the site's fonts/typography ("use a serif", "change the
  // font", "make the typography more editorial"). A deterministic keyword net
  // backs the model up because a miss reads as "I asked to change the font and
  // nothing happened". Narrow enough (`font`/`typeface`/`typography`/`serif`)
  // that it won't fire on ordinary copy edits.
  const FONT_KEYWORDS = /\b(fonts?|typefaces?|typography|serif|sans-?serif|lettering)\b/i;
  const refont = intent === 'edit' && (parsed.refont === true || FONT_KEYWORDS.test(cleanRequest) || FONT_KEYWORDS.test(rawInput));

  // Edit-only, model-classified (no deterministic keyword net here, unlike
  // recolor/section-name above — "live", "published", "SEO" etc. show up in
  // plenty of genuine content-edit requests too, e.g. "add a live chat
  // widget", so a blind keyword match would false-positive far more than it
  // would catch a real miss). See ../02-system-prompts/goalSetter.js's
  // "Status questions" rule for the actual classification logic.
  const statusQuery = intent === 'edit' && parsed.status_query === true;
  // Enforced, not trusted: a status question is never also a content edit,
  // regardless of what affected_sections the model returned alongside it —
  // pipeline.js's routing depends on this being genuinely empty.
  if (statusQuery) affectedSections = [];

  // Edit-only, model-classified, plus a narrow deterministic net — same
  // reasoning as the recolor net above: missing this reads to the user as
  // "I reported a bug and the AI just said generic reassuring things and
  // changed nothing" (the exact failure mode this classification exists to
  // close — see docs/AI_BUILDER_ENGINE.md). Kept narrow (an explicit error
  // report or "missing"/"not found"/"broken" language) rather than a broad
  // net like the color keywords, since an over-eager net here would run the
  // File Editor agent (a real extra model call) on requests that never
  // needed it. Never true for a status question — those are answered, not
  // fixed.
  const FILE_FIX_KEYWORDS = /\b(error|crash(?:es|ed)?|broken|not found|missing (?:file|component|import|module)|could not find|module not found|does(?:n't| not) (?:work|load|compile|build))\b/i;
  const fileFix = intent === 'edit' && !statusQuery
    && (parsed.file_fix === true || FILE_FIX_KEYWORDS.test(cleanRequest) || FILE_FIX_KEYWORDS.test(rawInput));

  // A map only ever lives in the footer (the only section with a map-embed
  // slot — see 04-tool-execution/templates.js's injectMapEmbed), so an
  // explicit request for one always routes there, deterministically, same
  // reasoning as the SECTION_KEYWORDS net above — this doesn't rely on the
  // model happening to name "footer" itself. `\bmap\b` (not "sitemap",
  // which this word boundary excludes) is a deliberate enough word in a
  // small-business edit request that a plain match is safe here, unlike the
  // broader FILE_FIX_KEYWORDS net.
  const MAP_KEYWORDS = /\bmaps?\b/i;
  if (intent === 'edit' && !statusQuery && !affectedSections.includes('footer')
    && (MAP_KEYWORDS.test(cleanRequest) || MAP_KEYWORDS.test(rawInput))) {
    affectedSections = [...affectedSections, 'footer'];
    // The generic sectionGoals-fill loop above already ran before this net
    // fires (it only backfills sections the model itself returned) — set
    // this one directly so the footer coder never gets `goal: undefined`.
    if (!sectionGoals.footer) sectionGoals.footer = cleanRequest;
  }

  // A real street address the user actually typed into this message —
  // never the footer coder's own invented mock one (see
  // 02-system-prompts/goalSetter.js's contact-details rule and its "Map
  // requests" rule). Only ever consulted as a map-embed fallback when no
  // Google Place is linked yet — see coders/runCoder.js's injectMapEmbed
  // call. Absent/non-string model output just means no fallback available,
  // not an error.
  const realAddress = typeof parsed.real_address === 'string' && parsed.real_address.trim()
    ? parsed.real_address.trim()
    : null;

  // Business profile (06-memory-context/businessProfile.js merges/builds
  // these — this file only extracts the model's raw fields, same division
  // as style/palette above). Create-only fields; edit-only profileUpdates —
  // pipeline.js picks the right one for the intent, exactly like it already
  // does for style/palette.
  const profile = intent === 'create' ? {
    businessType: typeof parsed.business_type === 'string' ? parsed.business_type : null,
    audience: typeof parsed.audience === 'string' ? parsed.audience : null,
    toneKeywords: Array.isArray(parsed.tone_keywords) ? parsed.tone_keywords : [],
    keyFacts: Array.isArray(parsed.key_facts) ? parsed.key_facts : [],
  } : null;

  const profileUpdates = intent === 'edit' && parsed.profile_updates && typeof parsed.profile_updates === 'object'
    ? {
      businessType: typeof parsed.profile_updates.business_type === 'string' ? parsed.profile_updates.business_type : undefined,
      audience: typeof parsed.profile_updates.audience === 'string' ? parsed.profile_updates.audience : undefined,
      toneKeywords: Array.isArray(parsed.profile_updates.tone_keywords) ? parsed.profile_updates.tone_keywords : undefined,
      keyFactsAdd: Array.isArray(parsed.profile_updates.key_facts_add) ? parsed.profile_updates.key_facts_add : undefined,
    }
    : null;

  return {
    cleanRequest,
    summary: typeof parsed.summary === 'string' ? parsed.summary : cleanRequest,
    affectedSections,
    sections,
    sectionGoals,
    style,
    palette,
    fontPairing,
    recolor,
    refont,
    statusQuery,
    fileFix,
    realAddress,
    profile,
    profileUpdates,
  };
}

module.exports = { run };
