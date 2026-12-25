# Model Tiers

Tiers are eligibility gates, not universal rankings: **3 frontier**, **2 good-enough general**, **1 cheapest/narrow**. `must stay frontier` requires tier 3; `good enough` requires 2+; `cheapest that works` permits all tiers. A model must also list the task in `catalog.ts`.

| Task | Tier 3 judgment | Tier 2 judgment | Tier 1 judgment | Evidence slot |
|---|---|---|---|---|
| Chat | nuanced policy, tone, ambiguity | routine support/copilot | scripted FAQ and intent | Pending benchmark run (see `PRICING_SOURCES.md`) |
| Classification/extraction | messy, adversarial documents | varied schemas | constrained labels/JSON | Pending benchmark run (see `PRICING_SOURCES.md`) |
| Summarisation | high-stakes synthesis | ordinary long-form | short factual compression | Pending benchmark run (see `PRICING_SOURCES.md`) |
| Code generation | repo-scale reasoning | bounded functions/review | templates and transforms | Pending benchmark run (see `PRICING_SOURCES.md`) |
| RAG/Q&A | conflict resolution/citations | standard grounded answer | narrow FAQ retrieval | Pending benchmark run (see `PRICING_SOURCES.md`) |
| Agentic/multi-step | long-horizon tool decisions | bounded workflows with checks | excluded by default | Pending benchmark run (see `PRICING_SOURCES.md`) |

## Catalog judgment notes

Proprietary flagship and reasoning-oriented models are generally tier 3. Smaller general models with credible broad capability are tier 2. Nano, 8B/9B, and cost-minimized chat models are tier 1 and excluded from agentic work. The catalog is intentionally conservative for task support; absence means “not recommended without evidence,” not “technically impossible.”

Benchmarks become stale, can be contaminated, and rarely match a buyer’s prompts. Before switching, build a stratified sample of real inputs, blind-review outputs, define hard failure classes, and compare quality, latency, safety, and tool-call success. Promote a cheaper model only when its confidence interval clears the workload’s acceptance threshold. Record model version and evaluation date in the production decision.
