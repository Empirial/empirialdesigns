// Layer 5 (agent loop): the shared coder executor — the part of "being a
// coder" that's identical across all 6 sections. As of the template library
// under 04-tool-execution/templates/<section>/01.tsx..12.tsx, a coder no
// longer writes code: the wireframe IS real, prebuilt code already. A
// coder's job shrank to writing the business-specific COPY that fills it
// in — one small LLM call that returns JSON (e.g. {"HEADLINE": "...",
// "CTA_TEXT": "..."}), which then gets deterministically stamped into the
// template's {{TOKEN}} placeholders by 04-tool-execution/templates.js.
//
// This is NOT the file to open to change one section's behavior — go to
// ./`<section>.js` for that (extraInstructions), or edit/add a template
// under ../../04-tool-execution/templates/<section>/ directly. Only touch
// this file to change something true of every coder at once. To change the
// copywriter persona/prompt rules shared by every coder, go to
// ../../02-system-prompts/coder.js instead — this file only decides WHAT
// goes into that prompt's variables, not the prompt's own wording.
const { callAgent, SAMPLING_PROFILES } = require('../../01-model/provider');
const { extractJson, stripCodeFences, SECTION_FILES } = require('../../shared');
const { loadTemplate, extractTokens, isAssetToken, isIconToken, stamp, injectMapEmbed } = require('../../04-tool-execution/templates');
const { buildSystemPrompt } = require('../../02-system-prompts/coder');
const { fetchPhotos, isEnabled: stockPhotosEnabled } = require('../../../integrations/images/stockPhotos');

// Per-style voice note appended to every copywriter call when a site was
// assigned a named style pack (see agents/shared.js STYLE_WIREFRAME_ID) —
// the layout tokens already carry the visual language; this keeps the words
// filling them in from clashing with it (e.g. breezy marketing copy dropped
// into a brutalist block reads as a mismatch even if the CSS is right).
const STYLE_VOICE = {
  apple: 'Voice: confident, warm, concise — short declarative sentences, no jargon, no exclamation points. Sell the feeling the product gives, not a feature list.',
  brutalist: 'Voice: blunt, declarative, utilitarian — short fragments over full sentences, no soft marketing adjectives, no hedging.',
  minimalist: 'Voice: quiet, plain, specific — avoid hype words ("amazing", "revolutionary", "game-changing"), let the facts carry it, understatement over emphasis.',
};

// Persistent business context (06-memory-context/businessProfile.js), folded
// into every Coder's prompt — unlike realReviews/googlePlaceId (one section
// each), tone and key facts matter to every section equally. keyFacts is the
// load-bearing half: a coder inventing copy that contradicts a fact set 20
// turns ago (wrong years-in-business, wrong service area) is exactly the
// drift a memoryless per-turn call used to allow. toneKeywords reinforces
// STYLE_VOICE below rather than replacing it — a locked style pack's voice
// note stays the primary signal, this just keeps a *rebranded* tone (via an
// explicit profile_updates edit — see goalSetter.js) from silently reverting
// on the next unrelated copy tweak.
function businessProfileNote(businessProfile) {
  if (!businessProfile) return '';
  const parts = [];
  if (businessProfile.toneKeywords && businessProfile.toneKeywords.length > 0) {
    parts.push(`Voice/tone for this business: ${businessProfile.toneKeywords.join(', ')}.`);
  }
  if (businessProfile.keyFacts && businessProfile.keyFacts.length > 0) {
    parts.push(`Known facts about this business — treat these as true and never contradict them: ${businessProfile.keyFacts.join('; ')}.`);
  }
  return parts.length > 0 ? `\n\n${parts.join(' ')}` : '';
}

async function writeContent(apiKey, model, { section, config, contentTokens, goal, currentContent, manifestContext, wireframeId, isNewLayout, style, businessProfile }) {
  if (contentTokens.length === 0) return {};

  const wireframeDescription = config.wireframes[wireframeId - 1];
  const manifestNote = manifestContext
    ? `\n\nOther sections on this page — for internal links, use on-page anchors matching these (e.g. #hero, #about, #services, #testimonials, #contact), not external pages: ${JSON.stringify(manifestContext)}`
    : '';
  const editNote = !isNewLayout && currentContent && currentContent !== 'none — new file'
    ? `\n\nThis section already exists; write updated copy that applies the goal to what's already there rather than starting from nothing. Current file for reference:\n${currentContent}`
    : '';
  const extra = config.extraInstructions ? `\n\n${config.extraInstructions}` : '';
  const voice = (STYLE_VOICE[style] ? `\n\n${STYLE_VOICE[style]}` : '') + businessProfileNote(businessProfile);

  const system = buildSystemPrompt({ section, wireframeId, wireframeDescription, goal, editNote, manifestNote, extra, voice, contentTokens });

  // jsonMode: true — same guarantee/limits as goalSetter.js's call (see
  // 01-model/provider.js's callAgent comment): valid JSON syntax is
  // guaranteed, the exact set of contentTokens keys is not, so extractJson's
  // fallback (blank string per token) stays the real safety net for a
  // response missing a field the template actually needs.
  const raw = await callAgent(apiKey, model, system, 'Write the content now.', SAMPLING_PROFILES.copy, true);
  const fallback = {};
  for (const t of contentTokens) fallback[t] = '';
  return extractJson(raw, fallback);
}

// Overrides the LLM's invented QUOTE_n fields with a business's real Google
// reviews (integrations/google/places.js). The testimonials templates now
// render a filtered variable-length list of 3-6 quotes (slots with an empty
// TEXT drop out), so there's no fixed-slot-count reason to hold real reviews
// back: fill from QUOTE_1 up with as many as exist (capped at 6), and the
// copywriter's invented quotes cover any remaining lower... actually higher-
// numbered slots. A 2-review business gets 2 real + the invented rest, which
// the filtered render handles cleanly. writeContent() still runs first so
// SECTION_HEADING and the non-quote tokens are always populated.
function applyRealReviews(values, realReviews) {
  if (!Array.isArray(realReviews) || realReviews.length === 0) return values;
  const picked = realReviews.slice(0, 6);
  const overridden = { ...values };
  picked.forEach((review, i) => {
    const n = i + 1;
    overridden[`QUOTE_${n}_TEXT`] = review.text;
    overridden[`QUOTE_${n}_NAME`] = review.name;
    overridden[`QUOTE_${n}_ROLE`] = review.relativeTime ? `${review.relativeTime} · Google review` : 'Google review';
    if (review.avatarUrl) overridden[`QUOTE_${n}_AVATAR_URL`] = review.avatarUrl;
  });
  return overridden;
}

// Fills a template's image tokens ({{HERO_IMAGE_URL}}, {{SERVICE_1_IMAGE_URL}},
// {{IMAGE_URL}}, …) with real stock photography instead of the grey
// placehold.co fallback stamp() would otherwise use. Avatar tokens are
// deliberately excluded — a stock headshot standing in for an invented
// testimonial's author would be a fabrication; those keep the neutral
// placeholder. No-op unless UNSPLASH_ACCESS_KEY or PEXELS_API_KEY is set (see
// integrations/images/stockPhotos.js). Any photographer credits collected land
// in `credits` for the footer attribution line (Unsplash API terms).
function isStockPhotoToken(token) {
  return token.endsWith('_URL') && !token.includes('AVATAR') && !token.endsWith('_CTA_HREF');
}

// An indexed image slot (IMAGE_3_URL, SERVICE_4_IMAGE_URL) whose sibling copy
// (ALT / TITLE) came back blank is a slot the template's own .filter() drops —
// don't spend an API call sourcing a photo for it.
function slotIsEmpty(token, values) {
  const m = token.match(/^([A-Z]+_\d+)_(?:IMAGE_)?URL$/);
  if (!m) return false;
  const base = m[1];
  return !String(values[`${base}_ALT`] || values[`${base}_TITLE`] || '').trim();
}

function photoQueryFor(token, values, section, businessProfile, goal) {
  const base = token.replace(/_IMAGE_URL$|_URL$/, '');
  const near = values[`${base}_TITLE`] || values[`${base}_ALT`] || values[`${base}_HEADING`]
    || values.SECTION_HEADING || values.HEADLINE || '';
  const biz = (businessProfile && businessProfile.businessType) || '';
  const q = [String(near).trim(), biz].filter(Boolean).join(' ').trim();
  return q || `${biz} ${section}`.trim() || String(goal || '').slice(0, 60);
}

async function applyStockPhotos(templateSource, values, { section, businessProfile, goal, credits }) {
  if (!stockPhotosEnabled()) return values;
  const tokens = [...new Set(extractTokens(templateSource))]
    .filter((t) => isAssetToken(t) && isStockPhotoToken(t) && !values[t] && !slotIsEmpty(t, values));
  if (tokens.length === 0) return values;

  const results = await Promise.all(tokens.map(async (token) => {
    const photos = await fetchPhotos({
      query: photoQueryFor(token, values, section, businessProfile, goal),
      count: 1,
      orientation: 'landscape',
    });
    return { token, photo: photos[0] };
  }));

  const out = { ...values };
  for (const { token, photo } of results) {
    if (photo && photo.url) {
      out[token] = photo.url;
      if (photo.credit) credits.push({ credit: photo.credit, creditUrl: photo.creditUrl, provider: photo.provider });
    }
  }
  return out;
}

async function runCoder(apiKey, model, { section, config, goal, currentContent, manifestContext, wireframeId, isNewLayout, style, realReviews, googlePlaceId, realAddress, businessProfile, photoCredits }) {
  const filePath = SECTION_FILES[section];
  const templateSource = loadTemplate(section, wireframeId);
  // Icon tokens ({{*_ICON}}) resolve deterministically from the item title in
  // templates.js's stamp(), never from the LLM — keep them out of the copy call.
  const contentTokens = extractTokens(templateSource)
    .filter((t) => !isAssetToken(t) && !isIconToken(t) && t !== 'COPYRIGHT_YEAR');

  let values = await writeContent(apiKey, model, {
    section, config, contentTokens, goal, currentContent, manifestContext, wireframeId, isNewLayout, style, businessProfile,
  });
  if (section === 'testimonials') values = applyRealReviews(values, realReviews);
  values = await applyStockPhotos(templateSource, values, {
    section, businessProfile, goal, credits: photoCredits || [],
  });

  let content = stamp(templateSource, section, values);
  // Map embed: footer-only, and only from a real source — a linked Google
  // Place (preferred) or a real address the user actually typed this turn
  // (goalSetter.js's realAddress) — see 04-tool-execution/templates.js's
  // injectMapEmbed for why this never fires for the coder's own invented
  // mock address.
  if (section === 'footer') content = injectMapEmbed(content, googlePlaceId, realAddress);

  return { section, path: filePath, content: stripCodeFences(content) };
}

module.exports = { runCoder };
