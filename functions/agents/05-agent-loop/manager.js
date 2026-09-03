// Agent 3: Manager. Pure orchestration, not an LLM call — see
// docs/MULTI_AGENT_ORCHESTRATION.md's "Manager" section. Decides execution
// grouping, assigns each dispatched section's wireframe (fresh random on
// create, reused from section_manifest on edit so an unrelated copy tweak
// doesn't silently reshuffle the layout), dispatches the coders, and merges
// their results + the new section_manifest.
const { CONTENT_SECTIONS, LINK_SECTIONS, SECTION_LIBRARY, orderSections, pickWireframeId, buildFileBlock } = require('../shared');
const { runCoder } = require('./coders/runCoder');

// One config module per section id (coders/<id>.js: { wireframes, extraInstructions }).
// Loaded lazily + cached so adding a new library section only means adding its
// file — no edit here. A missing module is a hard config error (a section id
// with no coder config should never reach dispatch).
const _configCache = {};
function coderConfig(sectionId) {
  if (!_configCache[sectionId]) _configCache[sectionId] = require(`./coders/${sectionId}`);
  return _configCache[sectionId];
}

/**
 * @param {object} opts
 * @param {'create'|'edit'} opts.intent
 * @param {string} opts.apiKey
 * @param {string} opts.model
 * @param {{affectedSections: string[], sectionGoals: Record<string,string>}} opts.goalSetter
 * @param {Array<{id:string,summary:string,wireframe?:number}>} [opts.sectionManifest]
 * @param {string} [opts.style] - style pack id (see agents/shared.js STYLES);
 *   only consulted for a section getting a fresh wireframe (isNewLayout) —
 *   an edit reusing a prior wireframe ignores this entirely.
 * @param {Array<{name:string,rating:number,text:string,relativeTime:string,avatarUrl?:string}>} [opts.realReviews] -
 *   a business's real Google reviews (integrations/google/places.js), only
 *   ever consulted by the testimonials coder (see coders/base.js's
 *   applyRealReviews) — every other section ignores this entirely.
 * @param {string} [opts.googlePlaceId] - the repo's linked Google Place id,
 *   if any. Only ever consulted by the footer coder (see coders/runCoder.js's
 *   injectMapEmbed call) to add a real map embed — every other section
 *   ignores this entirely.
 * @param {string} [opts.realAddress] - a real street address the user typed
 *   into this turn's chat message (goalSetter.js's real_address field), if
 *   any. Same footer-only map-embed use as googlePlaceId above — a fallback
 *   for a business that hasn't linked a Google Place yet but did give a
 *   real address; never the footer coder's own invented mock one.
 * @param {{businessType:?string,audience:?string,toneKeywords:string[],keyFacts:string[]}} [opts.businessProfile] -
 *   the persistent business-context doc (06-memory-context/businessProfile.js),
 *   already built/merged by pipeline.js for this turn. Passed to every
 *   dispatched Coder (see coders/runCoder.js) so a section's copy never
 *   contradicts a stable fact or drifts from the locked tone — unlike
 *   realReviews/googlePlaceId, which only one section (testimonials/footer)
 *   ever consults, every Coder reads this.
 * @param {(section: string) => Promise<string>} opts.getFileContent
 * @param {(chunk: string) => void} opts.onProgress
 */
async function dispatch({ intent, apiKey, model, goalSetter, sectionManifest, style, realReviews, googlePlaceId, realAddress, businessProfile, photoCredits, getFileContent, onProgress }) {
  const files = [];
  const failedSections = [];
  const priorById = new Map((sectionManifest || []).map((m) => [m.id, m]));

  async function runOne(section, manifestContext) {
    try {
      const currentContent = await getFileContent(section);
      const priorEntry = priorById.get(section);
      // Fresh random wireframe for a section that's never existed (or a
      // fresh build); reuse the one already on record for an edit.
      const isNewLayout = intent === 'create' || !priorEntry || !priorEntry.wireframe;
      const wireframeId = isNewLayout ? pickWireframeId(style, section) : priorEntry.wireframe;
      const result = await runCoder(apiKey, model, {
        section,
        config: coderConfig(section),
        goal: goalSetter.sectionGoals[section],
        currentContent,
        manifestContext,
        wireframeId,
        isNewLayout,
        style,
        realReviews,
        googlePlaceId,
        realAddress,
        businessProfile,
        photoCredits,
      });
      files.push({ ...result, wireframeId });
      onProgress(buildFileBlock(result.path, result.content));
    } catch (error) {
      failedSections.push(section);
      // The raw error (a provider error body, a JSON-parse failure, etc.) is
      // logged for debugging but never shown to the user — it's internal
      // detail that reads as noise, not an answer, in a chat reply. See
      // 08-error-handling/README.md.
      console.error(`Coder failed for section "${section}":`, error);
      onProgress(`I hit a snag updating the ${section} section — go ahead and ask me to try that again.\n\n`);
    }
  }

  // Parallel content group: Hero/About/Services/Testimonials never need to
  // see each other's output, and never touch the same file, so running them
  // concurrently is safe. Each call's own try/catch (above) means one
  // failure doesn't take the others down with it.
  const parallelGroup = CONTENT_SECTIONS.filter((s) => goalSetter.affectedSections.includes(s));
  await Promise.all(parallelGroup.map((section) => runOne(section)));

  // Sequential link group: Nav and Footer actually need to know what
  // sections/headings exist to link to, so they run after the content group,
  // one after another, each given the same final manifest context.
  const sequentialGroup = LINK_SECTIONS.filter((s) => goalSetter.affectedSections.includes(s));
  const manifestContext = goalSetter.affectedSections.map((id) => ({
    id,
    summary: goalSetter.sectionGoals[id] || priorById.get(id)?.summary || '',
  }));
  for (const section of sequentialGroup) {
    await runOne(section, manifestContext);
  }

  // Merge the new manifest: untouched sections keep their prior entry,
  // successfully-changed sections get their goal text as a v1 approximation
  // of "what this section currently is" (not parsed from real headings),
  // plus whichever wireframe was assigned/reused for them.
  // Manifest order = the site's real render order (Goal Setter's chosen
  // section order on create, preserved across edits). orderSections is the
  // deterministic normalizer — nav first, footer last, known middle order for
  // the rest — over the union of every section that has a prior entry or was
  // just (re)written.
  const changedById = new Map(files.map((f) => [f.section, f]));
  const chosenOrder = Array.isArray(goalSetter.sections) && goalSetter.sections.length
    ? goalSetter.sections
    : [...priorById.keys()];
  const manifestIds = orderSections([
    ...new Set([...chosenOrder, ...priorById.keys(), ...changedById.keys()]),
  ]);
  const newSectionManifest = manifestIds
    .filter((id) => priorById.has(id) || changedById.has(id))
    .map((id) => {
      if (!changedById.has(id)) return priorById.get(id);
      const f = changedById.get(id);
      return { id, summary: goalSetter.sectionGoals[id], wireframe: f.wireframeId };
    });

  return {
    files: files.map(({ section, path, content }) => ({ section, path, content })),
    failedSections,
    newSectionManifest,
  };
}

module.exports = { dispatch };
