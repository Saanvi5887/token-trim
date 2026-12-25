# Retrospective

## 1. What did I set out to build, and what actually shipped?

I set out to build a credible bridge between an imprecise statement—“our LLM bill feels high”—and an implementation-ready optimization conversation. The intended product needed two personalities: forgiving intake for a user who does not know every token metric, and strict deterministic math once numbers exist. What shipped preserves that boundary. Users can describe a workload or enter multiple lines manually, inspect every inferred field, persist work locally, create a shareable report, compare three eligible models, and see each lever’s dollar contribution. Reports have honest branches for large, negligible, and already-efficient opportunities.

The repository also ships the less visible production skeleton: Postgres schema and migration, atomic daily LLM spend reservation, database rate windows, server-only model credentials, timeout and structured fallbacks, PII projection, Resend fallback, dynamic metadata, tests, CI, and deployment documentation. The model catalog is broad enough for comparison but intentionally marked for live price verification.

What did not ship is equally important. There is no claimed production deployment, real interview evidence, verified benchmark table, analytics vendor, or customer quote. Those require external work and are marked as TODOs rather than invented. There is also no authentication, report expiration, provider billing import, or real quality-evaluation runner. The result is a complete assignment repository and a coherent MVP, not a claim that procurement and migration risk have been solved end to end.

## 2. What went well?

The strongest decision was treating optimization as a ledger. A naive calculator can compute five discounts against the original baseline and produce persuasive nonsense. Here, routing changes only an eligible share, downgrade operates on retained traffic, caching is calculated using the final models, batch applies to residual spend, and capacity discounts the final remainder. The reconciliation test makes that product promise executable. Exposing dollar contributions rather than only percentages also makes the result easier to challenge.

The second success was making the LLM optional in architecture and UX. The parser does one narrow job, receives untrusted prose in a clearly delimited prompt, has a length limit and timeout, and must pass a strict schema. Rate-limit, cap, provider, and parsing failures all return a named fallback while the manual form continues to work. This is more resilient and cheaper than coupling report creation to a model call.

The repository remains understandable despite covering the full path. Cost logic, LLM boundaries, security, database code, UI, and tests have distinct homes. Pricing and tier judgments are not buried in marketing copy; they have source and evidence registers. The low-savings state is deliberately honest. Finally, external claims were handled conservatively: slots are labeled, mocked proof is unmistakable, and interviews are templates. That discipline protects the credibility the product needs most.

## 3. What was difficult or did not go well?

The hardest unresolved problem is model quality. A three-tier gate is useful for a first calculation, but quality is conditional on prompt, language, context length, tool use, safety policy, and acceptable failure modes. Public benchmarks cannot turn that into one universal ordering. The current catalog therefore contains defensible judgment structure but not enough evidence for an autonomous migration decision. It should be presented as an eval shortlist, never as certainty.

Provider economics were also awkward to normalize. Cache write/read rules, context thresholds, batch eligibility, regional pricing, reasoning-token accounting, and rapidly changing model names do not fit a single `input/output/cached` row perfectly. The simplified schema makes the engine inspectable but loses policy details. Every price remains behind a verification gate for that reason. A production version needs effective dates, source snapshots, context brackets, and provider-specific calculators.

The serverless database path introduces operational trade-offs. A database-backed rate limit and atomic spend cap are correct across instances but add latency and depend on database availability. The current reservation estimates cost before a call and does not reconcile actual tokens. Lead email is synchronous after persistence, which is adequate for an MVP but should move to an idempotent queue. Public random slugs also provide obscurity, not access control. I would not use them for sensitive prompts without expiration or authentication.

## 4. What would I change with another week?

First, I would replace the flat catalog with a versioned pricing system: provider policy adapters, effective dates, context brackets, cache-write charges, batch constraints, and a source snapshot. Reports would record the catalog version so old estimates stay reproducible. A scheduled verification job could flag source changes without silently rewriting existing reports.

Second, I would add an evaluation workflow. A user would define acceptance criteria, upload a redacted stratified sample, run current and candidate models, blind-review outputs, and see confidence intervals for quality, latency, and cost. Recommendations would move from “eligible by judgment” to “passed your gate.” Routing shares could then be estimated from classifier performance instead of a global 20% assumption.

Third, I would harden operations: report expiration and deletion, optional authenticated workspaces, CSRF/origin review, a managed queue for email, real provider-usage reconciliation, structured logs, traces, and alerts for cap exhaustion or migration failures. Integration tests would run against ephemeral Postgres and cover concurrent reservations. Accessibility would receive keyboard and screen-reader testing beyond semantic markup.

Finally, I would conduct the three documented interviews before changing conversion copy. The questions would probe the last real cost incident, who owns model quality, procurement constraints, and what evidence earns a rollout. I would use those findings to decide whether the next feature is telemetry import, an eval runner, or a consultant-facing export—rather than inferring demand from clicks alone.

## 5. What did I learn about product, engineering, and the market?

On product, credibility is the feature. A smaller estimate with visible assumptions is more useful than an aggressive number whose discounts overlap. The “no big savings” branch is not dead-end copy; it demonstrates that the system can disagree with its own sales incentive. Shareable reports turn analysis into an internal decision artifact, but sharing also creates a privacy obligation that must shape the schema and API.

On engineering, deterministic systems benefit from making order part of the type and test surface. Savings levers are not independent helpers; they form a state transition over residual spend. The pure engine made that easy to test, while narrow adapters kept the database and model call outside financial logic. Serverless safety also requires persistent coordination: process memory cannot enforce a global budget or IP window. Atomic database operations are simple insurance, although actual cost reconciliation remains necessary.

On the market, “LLM cost optimization” is probably not a standalone spreadsheet problem. The expensive part is proving that a cheaper route does not damage customer experience, safety, or tool reliability. That suggests the durable product may combine spend telemetry, model evaluation, routing policy, and procurement. The calculator is still a useful wedge because it quantifies whether deeper work is worthwhile. But the strongest signal will not be page activity; it will be a team supplying real volumes, agreeing on failure criteria, and running a controlled evaluation. Until interviews verify that behavior, market conclusions should remain hypotheses.
