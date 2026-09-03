// Multi-agent generation pipeline — see docs/MULTI_AGENT_ORCHESTRATION.md.
//
// Thin entry point only: Goal Setter -> Manager (which dispatches the
// Coders). Used to be Request Taker -> Goal Setter -> Manager (a separate
// agent just to normalize the raw message before Goal Setter re-read it) —
// merged into one call in goalSetter.js itself once it became clear the
// intermediate clean_request had no other consumer and the two were always
// called back-to-back for every turn. Cuts every edit from 3 model calls to
// 2, every fresh build from 8 to 7. functions/agents/ is organized by the
// 10 layers of an agent (see agents/README.md for the full map) — this file
// IS layer 5, the agent loop. Its own dependencies:
//   01-model/provider.js           — the one DeepSeek call + sampling profiles
//   02-system-prompts/goalSetter.js — Goal Setter's rules: dependency table,
//                                      affected_sections logic, contact-
//                                      details rule, recolor classification
//   02-system-prompts/coder.js      — the copywriter prompt shared by all 6 coders
//   04-tool-execution/templates.js  — loads + stamps the prebuilt wireframe templates
//   05-agent-loop/goalSetter.js     — this layer's call to Goal Setter
//   05-agent-loop/manager.js        — orchestration + wireframe assignment
//   05-agent-loop/coders/<section>.js — one file per section: its 9-12
//                                      wireframes (+ an extraInstructions
//                                      string you can fill in to tune just
//                                      that coder)
//   05-agent-loop/coders/runCoder.js — the executor shared by all 6 coders
//   ../shared.js                    — cross-layer constants + palette math
//
// Everything downstream of "here are the final <file> blocks" — the
// Firestore `files` subcollection, GitHub sync (requestRepoSync — the
// explicit-flush half of what docs/AI_BUILDER_ENGINE.md originally
// described; the onRepoFileWrite trigger + scheduled sweep half of that
// design was never actually built, a gap publishWebsite works around by
// always force-syncing before it deploys), ownership checks — is unchanged
// and lives in index.js. This module (and the agents/ folder behind it)
// only decides what those file blocks contain.

const goalSetter = require('./goalSetter');
const manager = require('./manager');
const { answerStatusQuery } = require('./statusAssistant');
const fileEditor = require('./fileEditor');
const { buildInitialProfile, mergeProfileUpdates } = require('../06-memory-context/businessProfile');
const { SECTION_FILES, CONTENT_SECTIONS, LINK_SECTIONS, ALL_SECTIONS, DEFAULT_PALETTE, buildIndexCssFile, buildAppFile, buildFileBlock, partitionByOwnership, resolveFontPairing } = require('../shared');
const { injectPhotoCredit } = require('../04-tool-execution/templates');

// The one write-ownership manifest for this turn — see shared.js's
// partitionByOwnership. Section Coders (manager.js) always own exactly
// these 6 paths; everything else is the File Editor agent's (fileEditor.js)
// to touch. Built once, from the same SECTION_FILES map manager.js/coders/
// runCoder.js already use, so there's one definition of "the 6 reserved
// paths," not a second copy that could quietly drift from it.
const RESERVED_SECTION_PATHS = Object.values(SECTION_FILES);

/**
 * Runs the full pipeline for one turn (a fresh build or one chat edit).
 *
 * @param {object} opts
 * @param {'create'|'edit'} opts.intent - caller-determined, not re-derived
 *   from the model (createWebsite always means create; aiChat only ever
 *   runs against an existing owned repo, so it always means edit).
 * @param {string} opts.rawInput - the user's prompt / latest chat message.
 * @param {string} opts.apiKey - DEEPSEEK_API_KEY.
 * @param {string} opts.model - shared model for every call (Goal Setter + up to 6 Coders).
 * @param {Array<{id:string,summary:string,wireframe?:number}>} [opts.sectionManifest] -
 *   the repo's current section_manifest field, if any (edit only).
 * @param {string} [opts.priorStyle] - the repo's current style pack id (see
 *   agents/shared.js STYLES), if any. A style is decided once, on create,
 *   and locked in from then on: an edit always carries this forward rather
 *   than letting goalSetter reassign it, so a site never silently reshuffles
 *   its whole visual language off an unrelated copy tweak. Ignored when
 *   intent is 'create' (goalSetter decides fresh in that case).
 * @param {{baseHue:number,accentHue:number,accentSaturation:number}} [opts.priorPalette] -
 *   the repo's current color palette, if any. Locked in exactly like
 *   priorStyle on every edit — UNLESS this edit is itself an explicit
 *   request to recolor the site, in which case Goal Setter's `recolor: true`
 *   overrides it with a freshly-inferred palette (see "Recolor" below).
 * @param {{businessType:?string,audience:?string,toneKeywords:string[],keyFacts:string[]}} [opts.priorBusinessProfile] -
 *   the repo's persistent business-context doc (see
 *   06-memory-context/businessProfile.js), if any. Built fresh on 'create'
 *   from Goal Setter's own inference; on 'edit', merged forward via
 *   mergeProfileUpdates — an append-only, deterministic merge (never
 *   trusted to the model to return "the whole object"), same reasoning as
 *   priorStyle/priorPalette above. Passed to Goal Setter as context and to
 *   Manager (so every Coder's prompt can stay consistent with keyFacts/
 *   toneKeywords) — see coders/runCoder.js.
 * @param {Array<{name:string,rating:number,text:string,relativeTime:string,avatarUrl?:string}>} [opts.realReviews] -
 *   a business's real Google reviews (integrations/google/places.js), if the
 *   caller has a linked place. Passed straight through to Manager; only the
 *   testimonials coder ever consults it, and only when there are >= 3 (see
 *   coders/base.js's applyRealReviews) — every other section ignores it.
 * @param {string} [opts.googlePlaceId] - the repo's linked Google Place id,
 *   if any. Passed straight through to Manager; only the footer coder ever
 *   consults it, to add a real map embed (see coders/runCoder.js).
 * runPipeline itself also reads goals.realAddress (a real street address the
 * user typed into this turn's message — see goalSetter.js) and passes it to
 * Manager the same way, as a fallback map-embed source for a business that
 * hasn't linked a Google Place yet.
 * @param {(section: string) => Promise<string>} opts.getFileContent - async
 *   lookup for a section's current file content; return 'none — new file'
 *   for a section that doesn't exist yet.
 * @param {() => Promise<string[]>} [opts.listProjectFiles] - lists every
 *   real file path currently in the project (not just the 6 sections) —
 *   only needed when Goal Setter classifies the turn as a file_fix (see
 *   fileEditor.js); undefined on 'create' (a fresh build has no existing
 *   tree to fix yet) is fine, that branch is simply never reached then.
 * @param {(path: string) => Promise<string>} [opts.getProjectFileContent] -
 *   one file's current content by arbitrary path (unlike getFileContent
 *   above, not limited to the 6 sections) — same file_fix-only condition.
 * @param {object} [opts.statusSnapshot] - the repo's cached Publish/SEO/
 *   Growth status (06-memory-context/repoStatus.js's buildRepoStatusSnapshot),
 *   if any. Only consulted when Goal Setter classifies the message as a
 *   status_query (edit only) — see statusAssistant.js. Ignored on 'create'.
 * @param {object} [opts.statusToolCtx] - execution context for the 3
 *   read-only status tools (04-tool-execution/statusTools.js's `ctx` shape:
 *   { repo, uid, db, repoId, getValidAccessToken }). Only used alongside
 *   statusSnapshot, same conditions.
 * @param {(chunk: string) => void} [opts.onProgress] - called with plain
 *   text or `<file>` block chunks as they become available, in order.
 */
async function runPipeline({ intent, rawInput, apiKey, model, sectionManifest, priorStyle, priorPalette, priorFontPairing, priorBusinessProfile, realReviews, googlePlaceId, getFileContent, listProjectFiles, getProjectFileContent, statusSnapshot, statusToolCtx, onProgress = () => {} }) {
  const goals = await goalSetter.run(apiKey, model, { intent, rawInput, sectionManifest, businessProfile: priorBusinessProfile });
  const style = intent === 'create' ? goals.style : (priorStyle || 'default');
  // Business profile: built fresh from Goal Setter's own create-time
  // inference, or merged forward deterministically on every edit (append-
  // only keyFacts, replace-if-given businessType/audience/toneKeywords) —
  // see 06-memory-context/businessProfile.js's own comment for why this
  // isn't trusted to the model to return wholesale.
  const businessProfile = intent === 'create'
    ? buildInitialProfile(goals.profile || {})
    : mergeProfileUpdates(priorBusinessProfile, goals.profileUpdates);
  // Recolor: an edit Goal Setter identified as an explicit request to change
  // color/theme/branding (not merely any edit — see its own system prompt)
  // gets a freshly-inferred palette instead of the locked-in prior one, and
  // — since the pipeline otherwise only ever touches the 6 section files —
  // emits a real src/index.css file block below so the new palette actually
  // lands in the repo, not just in Firestore's `style`/`palette` bookkeeping.
  const recolor = intent === 'edit' && goals.recolor;
  const palette = intent === 'create' || recolor ? goals.palette : (priorPalette || DEFAULT_PALETTE);
  // Font pairing: same lock-once-carry-forward rule as style/palette. An edit
  // keeps the repo's pairing UNLESS Goal Setter flagged it as an explicit
  // request to change the site's fonts/typography (`refont`, mirrors
  // `recolor`) — in which case the freshly-inferred pairing wins and, like a
  // recolor, a real src/index.css block is emitted below so the change lands
  // in the repo (the pipeline otherwise only ever touches section files).
  const refont = intent === 'edit' && goals.refont;
  const fontPairing = intent === 'create' || refont
    ? resolveFontPairing(goals.fontPairing)
    : resolveFontPairing(priorFontPairing);

  // A pure recolor ("make it more blue", nothing else) or a pure file_fix
  // (a bug report that names no section) has no affected sections and would
  // otherwise hit the no-op/clarification path below — both are real work
  // even with zero section changes, so they must bypass that early return.
  const fileFix = intent === 'edit' && goals.fileFix && listProjectFiles && getProjectFileContent;
  if (intent === 'edit' && goals.affectedSections.length === 0 && !recolor && !refont && !fileFix) {
    // Status query: real data, not a guess — Goal Setter's own `summary` is
    // deliberately just a holding line here ("Let me check that."), never
    // trusted as the actual answer (see its system prompt). Route to the
    // status assistant's small tool-calling loop instead, which answers
    // from the cached snapshot or a live read-only tool call.
    const summary = goals.statusQuery
      ? await answerStatusQuery(apiKey, model, { rawInput, statusSnapshot, ctx: statusToolCtx })
      : goals.summary;
    onProgress(summary);
    return {
      summary,
      affectedSections: [],
      files: [],
      failedSections: [],
      newSectionManifest: sectionManifest || [],
      needsClarification: goals.statusQuery ? null : summary,
      style,
      palette,
      fontPairing,
      businessProfile,
      recolored: false,
      refonted: false,
    };
  }

  onProgress(`${goals.summary}\n\n`);

  let files = [];
  let failedSections = [];
  let newSectionManifest = sectionManifest || [];
  let fileFixSummary = null;
  // Photographer credits collected across every section that resolved a stock
  // photo this turn — folded into the footer once, after all coders finish.
  const photoCredits = [];

  // Section Coders and the File Editor agent touch disjoint files (the File
  // Editor is barred from ever writing one of the 6 section paths — see
  // fileEditor.js's isOwnedBySectionCoder), so running them concurrently
  // rather than sequentially is safe and saves real wall-clock time on a
  // turn that needs both (e.g. "fix this crash AND update the hero text").
  const tasks = [];

  if (goals.affectedSections.length > 0) {
    tasks.push(
      manager.dispatch({
        intent,
        apiKey,
        model,
        goalSetter: goals,
        sectionManifest,
        style,
        realReviews,
        googlePlaceId,
        realAddress: goals.realAddress,
        businessProfile,
        photoCredits,
        getFileContent,
        onProgress,
      }).then((result) => {
        files.push(...result.files);
        failedSections = result.failedSections;
        newSectionManifest = result.newSectionManifest;
      })
    );
  }

  if (fileFix) {
    tasks.push(
      fileEditor.run(apiKey, model, {
        rawInput: goals.cleanRequest,
        listFiles: listProjectFiles,
        getFileContent: getProjectFileContent,
        sectionFilePaths: Object.values(SECTION_FILES),
      }).then((result) => {
        fileFixSummary = result.summary;
        // Structural guarantee, not just the File Editor's own prompt
        // instruction (or even its own isOwnedBySectionCoder filter, which
        // this duplicates on purpose — see shared.js's partitionByOwnership
        // comment): this is the one point where the file-editor's output
        // actually joins the section Coders' shared `files` array, so the
        // check belongs here regardless of whether fileEditor.js's own
        // filter ever has a bug or a future caller forgets to apply it.
        const { allowed, rejected } = partitionByOwnership(result.files, RESERVED_SECTION_PATHS);
        if (rejected.length > 0) {
          console.error(
            `File Editor agent tried to write ${rejected.length} section-owned path(s), rejected: ${rejected.map((f) => f.path).join(', ')}`
          );
        }
        for (const f of allowed) {
          files.push(f);
          onProgress(buildFileBlock(f.path, f.content));
        }
        onProgress(`${result.summary}\n\n`);
      }).catch((error) => {
        // Same reasoning as manager.js's runOne catch: log the real error,
        // never echo it into the chat reply itself.
        console.error('File Editor agent failed:', error);
        onProgress(`I tried to look into that but hit an error myself — go ahead and ask me to try again.\n\n`);
      })
    );
  }

  await Promise.all(tasks);

  // Fold the turn's stock-photo credits into the footer file, if it was
  // (re)written this turn and any photos were actually resolved.
  if (photoCredits.length > 0) {
    const footerPath = SECTION_FILES.footer;
    const footerFile = files.find((f) => f.path === footerPath);
    if (footerFile) footerFile.content = injectPhotoCredit(footerFile.content, photoCredits);
  }

  // src/App.tsx is generated from the section manifest (imports + render order).
  // Emit a fresh one whenever the section SET or ORDER changed vs. what the repo
  // had — always true on a create, and on an edit that added/removed/reordered a
  // section. Same mechanism as the recolor/refont src/index.css emit: the
  // pipeline normally only touches section component files, this is the one
  // shell file it owns when the shape of the page itself changes.
  const priorOrderKey = (sectionManifest || []).map((m) => m.id).join(',');
  const newOrderKey = newSectionManifest.map((m) => m.id).join(',');
  const sectionsChanged = intent === 'create' || priorOrderKey !== newOrderKey;
  if (sectionsChanged && newSectionManifest.length > 0) {
    const appContent = buildAppFile(newSectionManifest.map((m) => m.id));
    files.push({ section: null, path: 'src/App.tsx', content: appContent });
    onProgress(buildFileBlock('src/App.tsx', appContent));
  }

  // A recolor or a refont both rebuild src/index.css — buildIndexCssFile owns
  // the palette vars AND the font @import / --font-* vars, so either kind of
  // change re-emits the whole file (with both current values, so a refont
  // doesn't drop the locked-in palette and vice versa).
  if (recolor || refont) {
    const cssContent = buildIndexCssFile(palette, fontPairing);
    files.push({ section: null, path: 'src/index.css', content: cssContent });
    onProgress(buildFileBlock('src/index.css', cssContent));
  }

  return {
    // fileFixSummary appended (not replacing goals.summary): goals.summary
    // already streamed first above and is what a section-only or recolor-
    // only turn's commit message/history entry has always used; a file_fix
    // turn adds its own after-the-fact summary (the File Editor only knows
    // what it actually did once it's done, unlike Goal Setter's up-front
    // one-liner) rather than overwriting it.
    summary: fileFixSummary ? `${goals.summary}\n\n${fileFixSummary}` : goals.summary,
    affectedSections: goals.affectedSections,
    sections: newSectionManifest.map((m) => m.id),
    sectionsChanged,
    files,
    failedSections,
    newSectionManifest,
    style,
    palette,
    fontPairing,
    businessProfile,
    recolored: recolor,
    refonted: refont,
  };
}

module.exports = {
  runPipeline,
  SECTION_FILES,
  CONTENT_SECTIONS,
  LINK_SECTIONS,
  ALL_SECTIONS,
};
