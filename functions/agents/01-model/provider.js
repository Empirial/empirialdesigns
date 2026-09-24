// Layer 1: Model / provider config — the one place that knows which LLM
// backend the whole pipeline talks to and how a call is actually made.
// Every agent (Goal Setter, the 6 Coders, File Editor, Status Assistant)
// calls callAgent()/callAgentWithTools(); nothing else in the pipeline
// touches fetch/the endpoint URL/sampling params directly. Swapping
// providers (or adding a third) means editing only this file.
//
// History: OpenRouter -> DeepSeek direct (OpenRouter's free-tier model had a
// 50-requests/day account-wide cap — one full-site rebuild alone is 7+
// calls). Now provider-switchable: set LLM_PROVIDER=huggingface to route
// every call through Hugging Face's OpenAI-compatible router instead of
// DeepSeek, for its cheaper/free-tier models. All three APIs share the same
// OpenAI chat-completions request/response shape, so only the endpoint URL,
// auth key, default model, and a couple of capability flags differ — that's
// the PROVIDERS table below.
const fetch = require('node-fetch');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { TokenBudgetExceededError } = require('./tokenBudget');

// Each entry is a full recipe for talking to one backend. `jsonMode`/`tools`
// are capability flags, not preferences: when false, callAgent/
// callAgentWithTools stop sending response_format/tools on the wire for that
// provider and the callers fall back to prompt-only JSON coaxing +
// shared.js's extractJson brace-slicer.
const PROVIDERS = {
  deepseek: {
    url: 'https://api.deepseek.com/chat/completions',
    keyEnv: 'DEEPSEEK_API_KEY',
    defaultModel: 'deepseek-chat',
    // DeepSeek natively supports response_format:{type:'json_object'} (plain
    // json_object only, not OpenAI's json_schema) and OpenAI-shape tool calls.
    jsonMode: true,
    tools: true,
  },
  huggingface: {
    // HF's OpenAI-compatible router. The `model` string is "<org>/<name>" and
    // HF auto-selects an inference provider for it; pin one by appending
    // ":<provider>" (e.g. "meta-llama/Llama-3.3-70B-Instruct:together").
    url: 'https://router.huggingface.co/v1/chat/completions',
    keyEnv: 'HF_TOKEN',
    defaultModel: 'meta-llama/Llama-3.3-70B-Instruct',
    // The router forwards response_format to whichever upstream provider it
    // picked, and not all of them honour json_object — so treat JSON mode as
    // unavailable here and lean on extractJson. Tool calling IS reliable on
    // the instruct models we default to (Llama 3.3, Qwen2.5, DeepSeek-V3).
    jsonMode: false,
    tools: true,
  },
};

function activeProvider() {
  const name = (process.env.LLM_PROVIDER || 'deepseek').toLowerCase();
  const cfg = PROVIDERS[name];
  if (!cfg) {
    throw new Error(
      `Unknown LLM_PROVIDER "${name}" — expected one of: ${Object.keys(PROVIDERS).join(', ')}`,
    );
  }
  return { name, ...cfg };
}

// The one helper index.js's pipeline call sites use instead of reading
// process.env.DEEPSEEK_* directly — returns everything a caller needs to
// thread apiKey/model down through runPipeline, plus the resolved provider
// name for logging/asset metadata. LLM_MODEL overrides the provider's
// default model for either backend.
function getActiveModelConfig() {
  const p = activeProvider();
  return {
    provider: p.name,
    apiKey: process.env[p.keyEnv],
    model: process.env.LLM_MODEL || p.defaultModel,
    url: p.url,
    jsonMode: p.jsonMode,
    tools: p.tools,
    keyEnv: p.keyEnv,
  };
}

// Eval recording/replay seam — see
// ../10-evaluation-observability/run-eval.js's --mode flag. This is the one
// place every agent's LLM call actually goes through (see this file's own
// header comment), so it's the cleanest place to intercept a call for the
// free replay tier without threading a fixture id through goalSetter.js /
// runCoder.js / the pipeline just for eval's sake. Off (null) in every real
// request path — only run-eval.js ever calls setEvalMode.
let evalMode = null; // null | 'record' | 'replay'
let evalRecordingsDir = null;

function setEvalMode(mode, recordingsDir) {
  evalMode = mode;
  evalRecordingsDir = recordingsDir;
}

// Per-run token budget (see ./tokenBudget.js) — same "set once per request,
// read from every callAgent/callAgentWithTools call site" shape as evalMode
// above, for the same reason: threading a budget object through every
// function signature between index.js and this file (goalSetter.run,
// manager.dispatch, runCoder, writeContent, fileEditor.run,
// answerStatusQuery) for a cross-cutting concern none of those layers
// otherwise need to know about would touch six files for no real benefit.
// Safe as module state because these are Cloud Functions v1 (functions.
// runWith/onRequest) — each instance handles one request at a time, never
// concurrent ones — so there's no risk of two requests' budgets colliding.
// index.js's createWebsite/aiChat handlers set this before calling
// runPipeline and clear it in a finally block so a warm instance never
// carries a stale budget into its next, unrelated request.
let activeBudget = null;

function setTokenBudget(budget) {
  activeBudget = budget;
}

function clearTokenBudget() {
  activeBudget = null;
}

// The recording key is a hash of exactly what was sent, not a fixture name —
// fixtures.js already gives each case a fixed, deterministic input, so the
// same call always hashes to the same key whether run-eval.js is recording
// or replaying, with no id-plumbing needed anywhere else in the pipeline.
function recordingKeyFor(payload) {
  return crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 20);
}

function recordingPathFor(key) {
  return path.join(evalRecordingsDir, `${key}.json`);
}

function readRecording(key, payload) {
  const file = recordingPathFor(key);
  if (!fs.existsSync(file)) {
    throw new Error(
      `No recording for this call (key ${key}) — run "npm run eval:record" after any prompt change ` +
      `before replaying. Payload was: ${JSON.stringify(payload).slice(0, 200)}...`
    );
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeRecording(key, payload, result) {
  fs.mkdirSync(evalRecordingsDir, { recursive: true });
  fs.writeFileSync(recordingPathFor(key), JSON.stringify({ payload, result }, null, 2));
}

// Sampling profiles — every agent used to share one fixed temperature:0.7
// regardless of what kind of call it was. Split into two, since the two
// kinds of call want opposite things:
//   'decision' — Goal Setter. Returns a strict JSON shape that downstream
//     code parses and trusts (affected_sections, section_goals,
//     style/palette) — low temperature/top_p keeps the model literal and
//     consistent instead of creatively reinterpreting the request.
//     frequency/presence penalty stay at 0: there's no repeated prose here
//     to discourage repeating.
//   'copy' — the 6 Coders. They're writing marketing copy into a handful of
//     {{TOKEN}} fields — higher temperature/top_p gives more natural
//     variety, and a mild frequency/presence penalty discourages the same
//     word/phrase showing up twice across a small set of fields (e.g. the
//     headline and the CTA both reaching for "amazing").
// Override per-call by passing a different profile (or a one-off object) as
// callAgent's 5th argument; these are just the defaults for the two
// existing call sites (goalSetter.js uses 'decision', coders/runCoder.js
// uses 'copy').
const SAMPLING_PROFILES = {
  decision: { temperature: 0.3, top_p: 0.9, frequency_penalty: 0, presence_penalty: 0 },
  copy: { temperature: 0.8, top_p: 0.95, frequency_penalty: 0.3, presence_penalty: 0.1 },
};

// Hugging Face's serverless providers cold-start and rate-limit far more
// often than DeepSeek's dedicated API — a 429/503 on the first try is
// routine and usually clears within a few seconds. Small bounded retry with
// backoff so one transient blip doesn't fail a whole 7-call build. No-op in
// practice for DeepSeek (it just doesn't return these). Not applied to 4xx
// other than 429 — a 400/401/404 won't fix itself.
const RETRY_STATUS = new Set([429, 500, 502, 503, 504]);
const MAX_RETRIES = 3;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, init, label) {
  let lastDetail = '';
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    const res = await fetch(url, init);
    if (res.ok) return res;

    lastDetail = await res.text().catch(() => '');
    if (attempt === MAX_RETRIES || !RETRY_STATUS.has(res.status)) {
      throw new Error(`${label} failed (${res.status}): ${lastDetail.slice(0, 300)}`);
    }
    // 1s, 2s, 4s — plus a little jitter so parallel coder calls don't all
    // retry in lockstep.
    const wait = 1000 * 2 ** attempt + Math.floor(Math.random() * 400);
    console.warn(`${label} got ${res.status}, retrying in ${wait}ms (attempt ${attempt + 1}/${MAX_RETRIES})`);
    await sleep(wait);
  }
  // Unreachable — the loop either returns or throws — but keeps the type honest.
  throw new Error(`${label} failed: ${lastDetail.slice(0, 300)}`);
}

// jsonMode: pass true for a caller whose contract is "the whole response IS
// one JSON object" (Goal Setter, the 6 Coders). On DeepSeek this sets
// response_format:{type:'json_object'} on the wire — a real guarantee the
// response is syntactically valid JSON (no prose wrapper, no ```fence, no
// truncated object), though NOT which keys are present or valid (see
// goalSetter.js's deterministic keyword nets for that). On Hugging Face the
// flag is honoured best-effort at most (PROVIDERS.huggingface.jsonMode is
// false), so the wire request looks identical to a normal call and
// shared.js's extractJson brace-slice fallback does the cleanup instead —
// every JSON caller already prints "Respond with JSON only" in its prompt,
// which is what actually carries the contract there.
async function callAgent(apiKey, model, systemPrompt, userContent, sampling = SAMPLING_PROFILES.decision, jsonMode = false) {
  if (activeBudget && activeBudget.isExceeded()) throw new TokenBudgetExceededError(activeBudget);
  const p = activeProvider();
  const wantsJsonFormat = jsonMode && p.jsonMode;
  const responseFormat = wantsJsonFormat ? { type: 'json_object' } : undefined;
  const key = evalMode ? recordingKeyFor({ kind: 'callAgent', model, systemPrompt, userContent, sampling, responseFormat }) : null;
  if (evalMode === 'replay') return readRecording(key, { systemPrompt, userContent }).result;

  const res = await fetchWithRetry(p.url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent },
      ],
      temperature: sampling.temperature,
      top_p: sampling.top_p,
      frequency_penalty: sampling.frequency_penalty,
      presence_penalty: sampling.presence_penalty,
      ...(responseFormat ? { response_format: responseFormat } : {}),
    }),
  }, `Agent call (${p.name})`);

  const data = await res.json();
  if (activeBudget) activeBudget.record(data.usage);
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error('Agent call returned no content');
  if (evalMode === 'record') writeRecording(key, { systemPrompt, userContent }, content);
  return content;
}

// Same wire format as callAgent, but takes a full `messages` array (so a
// caller can append prior turns — a tool call, then its result) and returns
// the raw `message` object instead of just `.content`, since a tool-calling
// turn's useful part is `message.tool_calls`, which may come back alongside
// null/empty content. Used by 05-agent-loop/statusAssistant.js and
// fileEditor.js — `tools`/`tool_choice` follow OpenAI's function-calling
// contract, which both DeepSeek and HF's instruct models honour. Every
// other agent (Goal Setter, the Coders) has a fixed one-shot JSON contract
// and has no use for a tool loop, so they stay on the simpler callAgent.
async function callAgentWithTools(apiKey, model, messages, { tools, sampling = SAMPLING_PROFILES.decision } = {}) {
  if (activeBudget && activeBudget.isExceeded()) throw new TokenBudgetExceededError(activeBudget);
  const p = activeProvider();
  const wireTools = p.tools ? tools : undefined;
  // Keyed on the whole transcript (not just the latest message) — a
  // tool-calling loop appends assistant/tool messages round by round, so the
  // 2nd/3rd call in one loop has a different, longer `messages` than the
  // 1st; each round needs its own recording.
  const key = evalMode ? recordingKeyFor({ kind: 'callAgentWithTools', model, messages, tools: wireTools, sampling }) : null;
  if (evalMode === 'replay') return readRecording(key, { messages }).result;

  const res = await fetchWithRetry(p.url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      ...(wireTools ? { tools: wireTools } : {}),
      temperature: sampling.temperature,
      top_p: sampling.top_p,
      frequency_penalty: sampling.frequency_penalty,
      presence_penalty: sampling.presence_penalty,
    }),
  }, `Agent call (${p.name})`);

  const data = await res.json();
  if (activeBudget) activeBudget.record(data.usage);
  const message = data.choices?.[0]?.message;
  if (!message) throw new Error('Agent call returned no message');
  if (evalMode === 'record') writeRecording(key, { messages }, message);
  return message;
}

module.exports = {
  callAgent, callAgentWithTools, setEvalMode, getActiveModelConfig, SAMPLING_PROFILES, PROVIDERS,
  setTokenBudget, clearTokenBudget,
};
