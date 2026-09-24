// Per-run token ceiling — a circuit breaker, not a usage estimate. A real
// createWebsite run (Goal Setter + up to 8 Coders) uses roughly 20k-40k
// tokens in practice; this cap exists to stop a pathological run (an edit
// carrying a huge current-file body into every prompt, a runaway tool-call
// loop, an unexpected model behavior change) from burning unbounded spend
// on one request, not to police normal usage. See docs/CODE_REVIEW.md /
// the 2026-09-16 builder audit ("no cost ceiling beyond per-user rate
// limits") for why this exists.
//
// Deliberately a soft/best-effort ceiling: 01-model/provider.js checks
// isExceeded() before firing each LLM call, but section Coders in the
// parallel content group (05-agent-loop/manager.js) are all dispatched in
// the same tick, so a batch already in flight when the budget tips over
// isn't aborted mid-request — only the NEXT call sees the exceeded state.
// That's fine for a breaker sized to catch runaway multi-hundred-call
// scenarios, not to shave the last few thousand tokens off a normal build.
const DEFAULT_MAX_TOKENS_PER_RUN = Number(process.env.MAX_TOKENS_PER_BUILD) || 250_000;

class TokenBudgetExceededError extends Error {
  constructor(budget) {
    super(`Token budget exceeded for this run: ${budget.used}/${budget.max} tokens used`);
    this.name = 'TokenBudgetExceededError';
    this.tokensUsed = budget.used;
    this.tokensMax = budget.max;
  }
}

// One instance per createWebsite/aiChat request — see provider.js's
// setTokenBudget/clearTokenBudget for how it's threaded to every callAgent/
// callAgentWithTools call without changing every function signature between
// here and there.
function createTokenBudget(maxTokens = DEFAULT_MAX_TOKENS_PER_RUN) {
  let promptTokens = 0;
  let completionTokens = 0;
  let calls = 0;

  return {
    get max() { return maxTokens; },
    get used() { return promptTokens + completionTokens; },
    get calls() { return calls; },
    isExceeded() { return promptTokens + completionTokens >= maxTokens; },
    // usage: an OpenAI-shaped {prompt_tokens, completion_tokens, total_tokens}
    // object, or null/undefined for a replayed eval call (no real usage to
    // record) or a provider that omits it — both a no-op here, not an error.
    record(usage) {
      if (!usage) return;
      promptTokens += usage.prompt_tokens || 0;
      completionTokens += usage.completion_tokens || 0;
      calls += 1;
    },
    // Plain object for logging (console.log('[token-usage]', budget.summary(...)))
    // — see index.js's createWebsite/aiChat call sites.
    summary(extra = {}) {
      return {
        promptTokens,
        completionTokens,
        totalTokens: promptTokens + completionTokens,
        maxTokens,
        calls,
        ...extra,
      };
    },
  };
}

module.exports = { createTokenBudget, TokenBudgetExceededError, DEFAULT_MAX_TOKENS_PER_RUN };
