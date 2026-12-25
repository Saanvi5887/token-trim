# Tests

The suite contains 15 tests. Run `npm test` once or `npm run test:watch` while developing. Full gate: `npm run lint && npx tsc --noEmit && npm test && npm run build`.

## `tests/cost-engine.test.ts` — 7 tests

1. Exact list-price baseline from input/output tokens.
2. Quality-tier and task eligibility.
3. Top-three ascending cost order.
4. No routing for frontier agentic work.
5. **Double-counting prevention:** lever dollars reconcile to baseline minus final spend.
6. Prompt caching only when declared and economically supported.
7. Multi-line aggregation and 12× annualization.

These are pure deterministic tests and are the primary financial correctness contract.

## `tests/llm.test.ts` — 4 tests

1. Valid structured intake acceptance.
2. Unknown model and out-of-range share rejection.
3. Malformed JSON produces `invalid_output`, not an exception.
4. Upstream HTTP failure produces `provider_error` fallback.

No live model call occurs in tests; provider responses are controlled.

## `tests/security.test.ts` — 4 tests

1. Requests beyond a window limit are blocked.
2. Daily spend reservation refuses a cap overflow.
3. Public report projection strips email/company.
4. Text length guard rejects oversized input and trims valid input.

Database adapters are deliberately represented by small interfaces so concurrency policy can be tested without a live database. Migration behavior should additionally be exercised against ephemeral Postgres in a deployment pipeline.
