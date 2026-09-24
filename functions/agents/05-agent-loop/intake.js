// Layer 5 (agent loop): the Intake agent's orchestration — the call, parsing,
// and validation. Edit ../02-system-prompts/intake.js to change the
// thin/detailed judgment call or the question-writing rules; this file only
// owns the call itself and shaping its output for index.js's createWebsite
// handler. Same two-file split as goalSetter.js (layer 2 prompt text /
// layer 5 orchestration) — see agents/README.md's layer 2 note.
const { callAgent, SAMPLING_PROFILES } = require('../01-model/provider');
const { extractJson } = require('../shared');
const { buildSystemPrompt } = require('../02-system-prompts/intake');

const ALLOWED_TARGETS = ['businessType', 'audience', 'toneKeywords', 'keyFactsAdd', 'sections'];

// A cheap deterministic gate before spending an LLM call: a prompt with
// enough words to already describe the business needs no clarifying
// questions at all. Not a quality judgment (a 12-word ramble and a 12-word
// clear brief are treated the same) — just filters out the obvious "build me
// a website" / "plumber site" one-liners this feature exists for, so a
// detailed prompt never pays the extra round-trip.
const MIN_WORDS_FOR_DETAILED_PROMPT = 12;
function looksThin(rawInput) {
  if (typeof rawInput !== 'string') return true;
  const words = rawInput.trim().split(/\s+/).filter(Boolean);
  return words.length < MIN_WORDS_FOR_DETAILED_PROMPT;
}

// Defensive shaping, same posture as goalSetter.js's own validation of the
// model's raw JSON: jsonMode guarantees syntactically valid JSON, never that
// the fields/shape are what was asked for. A single malformed question is
// dropped, not allowed to crash rendering client-side.
function validateQuestion(q) {
  if (!q || typeof q !== 'object') return null;
  if (typeof q.id !== 'string' || !q.id.trim()) return null;
  if (!ALLOWED_TARGETS.includes(q.target)) return null;
  if (typeof q.question !== 'string' || !q.question.trim()) return null;
  const options = Array.isArray(q.options)
    ? q.options
      .filter((o) => o && typeof o.id === 'string' && o.id.trim() && typeof o.label === 'string' && o.label.trim())
      .map((o) => ({
        id: o.id.trim(),
        label: o.label.trim(),
        value: typeof o.value === 'string' && o.value.trim() ? o.value.trim() : o.label.trim(),
      }))
    : [];
  if (options.length < 2 || options.length > 5) return null;
  return { id: q.id.trim(), target: q.target, question: q.question.trim(), options };
}

async function run(apiKey, model, { rawInput }) {
  const fallback = { needsQuestions: false, questions: [] };
  if (!looksThin(rawInput)) return fallback;

  const system = buildSystemPrompt();
  const userContent = JSON.stringify({ raw_input: rawInput });

  // jsonMode: true — same guarantee/limits as goalSetter.js's call (see
  // 01-model/provider.js's callAgent comment). Already respects the active
  // per-run token budget via callAgent's own isExceeded() check — no extra
  // wiring needed here.
  const raw = await callAgent(apiKey, model, system, userContent, SAMPLING_PROFILES.decision, true);
  const parsed = extractJson(raw, { needs_questions: false, questions: [] });
  if (parsed.needs_questions !== true) return fallback;

  const questions = Array.isArray(parsed.questions)
    ? parsed.questions.map(validateQuestion).filter(Boolean).slice(0, 4)
    : [];
  // A half-formed set (the model said yes but produced 0-1 usable questions)
  // is worse than none — never show the user a broken single-question flow.
  // Same "never block a build on a malformed agent response" posture as
  // every other extractJson fallback in this pipeline.
  if (questions.length < 2) return fallback;

  return { needsQuestions: true, questions };
}

// Deterministic prose block folded into rawInput before it ever reaches Goal
// Setter — no LLM call, same "assemble a sentence from structured fields"
// pattern as 05-agent-loop/coders/runCoder.js's businessProfileNote(). Goal
// Setter then reads this exactly like any other free-text signal in rawInput,
// same channel a normal edit's message already flows through.
function buildIntakeContextText(questions, answers) {
  if (!Array.isArray(questions) || !answers || typeof answers !== 'object') return '';
  const lines = [];
  for (const q of questions) {
    const optionId = answers[q.id];
    if (!optionId) continue;
    const option = (q.options || []).find((o) => o.id === optionId);
    if (!option) continue;
    lines.push(`${q.question} ${option.label}`);
  }
  if (lines.length === 0) return '';
  return `Answers to clarifying questions asked before this build:\n${lines.map((l) => `- ${l}`).join('\n')}`;
}

// Pure mapping from the user's MCQ picks to businessProfile.js's
// mergeProfileUpdates(existing, updates) `updates` shape exactly — deliberately
// NOT added to businessProfile.js itself, whose own header states its
// sanctioned API is buildInitialProfile/mergeProfileUpdates, "pure merge
// logic only." Interpreting an intake answer into a profile field is
// intake-specific, so it lives beside the agent that defines the question/
// option shape. "sections"-targeted answers are excluded on purpose — section
// choice isn't part of business_profile's schema, they only ever feed
// buildIntakeContextText above (Goal Setter reads them as plain context, the
// same as any other section-related detail in rawInput).
function mapIntakeAnswersToProfileSeed(questions, answers) {
  const seed = {};
  if (!Array.isArray(questions) || !answers || typeof answers !== 'object') return seed;

  const toneKeywords = [];
  const keyFactsAdd = [];
  for (const q of questions) {
    const optionId = answers[q.id];
    if (!optionId) continue;
    const option = (q.options || []).find((o) => o.id === optionId);
    if (!option) continue;
    const value = option.value;
    if (q.target === 'businessType') seed.businessType = value;
    else if (q.target === 'audience') seed.audience = value;
    else if (q.target === 'toneKeywords') toneKeywords.push(value);
    else if (q.target === 'keyFactsAdd') keyFactsAdd.push(value);
  }
  if (toneKeywords.length > 0) seed.toneKeywords = toneKeywords;
  if (keyFactsAdd.length > 0) seed.keyFactsAdd = keyFactsAdd;
  return seed;
}

module.exports = { run, looksThin, buildIntakeContextText, mapIntakeAnswersToProfileSeed };
