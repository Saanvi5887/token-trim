# Architecture

```mermaid
flowchart LR
  B[Browser / localStorage] -->|manual lines| R[POST /api/reports]
  B -->|plain English| I[POST /api/intake]
  I --> G[IP guard + Postgres rate window]
  G --> C[Atomic daily spend reservation]
  C --> L[Server-only LLM, 8s timeout]
  L --> Z[Zod validation]
  Z --> B
  R --> E[Deterministic cost engine]
  E --> P[(Postgres)]
  P --> S[/r/slug + OG image]
  S --> A[POST /api/leads]
  A --> P
  A --> M[Resend or dev console]
```

## Data flow and trust boundaries

The browser persists only workload fields in `localStorage`. It never sees provider or email secrets. Intake text is length-limited, hashed-IP rate-limited, checked against an atomic database-backed daily reservation, and sent to an OpenAI-compatible endpoint with an eight-second abort. The returned JSON is untrusted until Zod accepts model IDs, enums, counts, and shares. A failed parser returns a structured fallback and does not enter the calculator.

Report creation validates again, executes pure TypeScript cost math, and stores source lines plus the result snapshot. A random 72-bit URL-safe slug identifies a report. Both page and public API pass records through `publicReport`, removing `email` and `company`. Lead details live in a separate table and are never added to shared metadata.

## Why this stack

Next.js App Router keeps forms, APIs, metadata, and OG rendering in one typed deployment. Drizzle offers inspectable SQL and portability across Neon, Supabase, and ordinary Postgres. Zod gives one runtime contract at every untrusted boundary. Tailwind makes a small accessible interface fast without shipping a large component runtime. Vitest runs pure engine and guard tests quickly.

## Cost and latency bounds

The deterministic path makes no LLM calls and is O(lines × models), currently at most 50 × 18. Intake allows 4,000 characters, 20 extracted lines, ten requests/IP/hour, an estimated $0.03 reservation per request, and no more than $5 UTC-day spend. Actual provider billing must be reconciled if pricing changes. The LLM timeout is eight seconds. Report reads/writes should normally be database-latency bound; Resend runs after the lead insert and can later move to a queue.

## Scaling to 10,000 reports/day

Use pooled/serverless Postgres, add an index on `reports.created_at`, and partition or TTL `rate_limits`. Move email to a durable queue with idempotency keys. Cache immutable report projections at the edge while leaving lead writes dynamic. Add a pricing-table version to report snapshots, lifecycle policies for old reports, observability for p95 latency/error/cap utilization, and a reconciliation job for LLM provider usage. If intake demand grows, reserve spend with actual token budgets and separate organization quotas. The pure engine can become a versioned package or worker without changing stored inputs.
