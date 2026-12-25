# TokenTrim by Meterline

TokenTrim turns an LLM workload into a transparent monthly cost plan across model routing, downgrades, prompt caching, batch pricing, and committed capacity. Its calculator is deterministic; the optional LLM is used only to translate plain English into editable fields.

**Screenshot:** Pending capture (local verified; attach before final submit)  
**Demo video:** Pending recording (attach before final submit)  
**Deployed URL:** https://token-trim-weld.vercel.app

## Quick start

```bash
cp .env.example .env.local
npm install
npm run db:migrate
npm run dev
```

Node 20+ and Postgres are required. The UI is at `http://localhost:3000`; health is `/api/health`.

## Environment

| Variable | Required | Purpose |
|---|---:|---|
| `DATABASE_URL` | yes | Neon, Supabase, or standard Postgres URL |
| `LLM_API_URL`, `LLM_API_KEY`, `LLM_MODEL` | no | OpenAI-compatible intake parser; manual entry remains available |
| `RESEND_API_KEY`, `EMAIL_FROM` | no | Report email; missing key logs in development |
| `NEXT_PUBLIC_BASE_URL` | production | Canonical report/email URL |
| `INTAKE_DAILY_CAP_USD` | no | May reduce, never raise, the hard $5 cap |
| `IP_HASH_SALT` | production | Makes stored IP hashes environment-specific |

## Database

`npm run db:generate` creates migrations after schema changes; `npm run db:migrate` applies files in `drizzle/`. The initial SQL is also readable at `drizzle/0000_initial.sql`.

## Decisions

1. **Editable extraction over magic:** intake output is shown in normal controls before calculation; failure never blocks manual use.
2. **Sequential savings math:** each lever receives the residual spend from the prior lever, preventing stacked discounts from claiming the same token twice.
3. **Postgres limits over memory:** daily spend and IP windows survive cold starts and multiple server instances, at the cost of one database round trip.
4. **Judgment-based tiers over benchmark theater:** model eligibility is explicit and conservative; production buyers must run task-specific evals.
5. **Public-by-slug reports over accounts:** sharing is frictionless and PII is projected out; high-sensitivity deployments should add authentication and expiration.

## Verification

```bash
npm run lint && npx tsc --noEmit && npm test && npm run build
```
