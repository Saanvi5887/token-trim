# Landing Copy

## Hero

**Headline (6 words):** Cut LLM spend. Keep the quality.

**Subheadline (18 words):** See safe model, routing, caching, batching, and capacity savings—with transparent math you can audit.

**Primary CTA:** Calculate my savings  
**Secondary CTA:** See how the math works

## Social proof

> **MOCKED SOCIAL PROOF — PROTOTYPE ONLY, NOT A CUSTOMER CLAIM:** “The first cost report that showed every assumption.”

Removed unverified testimonial slot; add only consented, approved customer quotes post-launch.

## Supporting copy

**Every dollar has a trail.** TokenTrim applies optimizations in order, so cached, routed, and discounted tokens are never counted twice. Compare the three cheapest eligible options for every workload, then validate quality with your own evals.

**Your parser is optional.** Describe a workload in plain English or use the manual builder. Extracted fields stay editable, and a failed or capped model call never blocks the calculator.

## FAQs

### How accurate are the savings?
They are deterministic estimates from request volume, token counts, declared eligibility shares, and a versioned price catalog. They are not a guarantee. Verify live prices and run task-specific quality and latency evaluations before migrating.

### What data do you store?
The browser stores unfinished workload lines in local storage. Submitted reports store workload inputs and result snapshots in Postgres. Lead details are stored separately. Public report responses remove email and company; anyone with an unexpired share URL can view the non-PII report, so do not enter secrets.

### Does AI decide which model I should use?
No. AI can translate plain English into editable fields. A deterministic TypeScript engine applies explicit task and quality gates, ranks eligible models by modeled cost, and calculates savings.

### Why are discounts applied in a fixed order?
Independent percentages can claim the same spend more than once. TokenTrim applies routing, downgrade, caching, batch, then Meterline’s labeled capacity discount to the remaining spend and displays each dollar contribution.

### What happens when there are no meaningful savings?
We say so. Reports below $50 monthly savings show an “already efficient” message and offer optional price-drop alerts instead of pushing a consulting call.
