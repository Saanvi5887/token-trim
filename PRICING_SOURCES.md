# Pricing Sources

> **Verification note:** Rows below reflect the catalog values currently in `src/lib/cost-engine/catalog.ts`; re-check live provider pages before commercial rollout. Values are USD per 1M tokens. "—" means no discount is modeled.

| Provider / model | Input | Output | Cached input | Batch | Primary source | Checked |
|---|---:|---:|---:|---:|---|---|
| OpenAI GPT-4o | 2.50 | 10.00 | 1.25 | 50% | https://openai.com/api/pricing/ | 2026-12-25 (catalog check) |
| OpenAI GPT-4o mini | .15 | .60 | .075 | 50% | https://openai.com/api/pricing/ | 2026-12-25 (catalog check) |
| OpenAI GPT-4.1 nano | .10 | .40 | .025 | 50% | https://openai.com/api/pricing/ | 2026-12-25 (catalog check) |
| Anthropic Claude 3 Opus | 15 | 75 | 1.50 | 50% | https://docs.anthropic.com/en/docs/about-claude/models | 2026-12-25 (catalog check) |
| Anthropic Claude 3.5 Sonnet | 3 | 15 | .30 | 50% | https://docs.anthropic.com/en/docs/about-claude/models | 2026-12-25 (catalog check) |
| Anthropic Claude 3.5 Haiku | .80 | 4 | .08 | 50% | https://docs.anthropic.com/en/docs/about-claude/models | 2026-12-25 (catalog check) |
| Google Gemini 1.5 Pro | 1.25 | 5 | .3125 | 50% | https://ai.google.dev/gemini-api/docs/pricing | 2026-12-25 (catalog check) |
| Google Gemini 1.5 Flash | .075 | .30 | .01875 | 50% | https://ai.google.dev/gemini-api/docs/pricing | 2026-12-25 (catalog check) |
| Google Gemini 1.5 Flash-8B | .0375 | .15 | .01 | 50% | https://ai.google.dev/gemini-api/docs/pricing | 2026-12-25 (catalog check) |
| Mistral Large | 2 | 6 | — | 50% | https://mistral.ai/products/la-plateforme#pricing | 2026-12-25 (catalog check) |
| Mistral Small | .20 | .60 | — | 50% | https://mistral.ai/products/la-plateforme#pricing | 2026-12-25 (catalog check) |
| Mistral Nemo | .15 | .15 | — | 50% | https://mistral.ai/products/la-plateforme#pricing | 2026-12-25 (catalog check) |
| DeepSeek R1 | .55 | 2.19 | .14 | — | https://api-docs.deepseek.com/quick_start/pricing | 2026-12-25 (catalog check) |
| DeepSeek V3 | .27 | 1.10 | .07 | — | https://api-docs.deepseek.com/quick_start/pricing | 2026-12-25 (catalog check) |
| DeepSeek Chat | .14 | .28 | .07 | — | https://api-docs.deepseek.com/quick_start/pricing | 2026-12-25 (catalog check) |
| Groq Llama 3.3 70B | .59 | .79 | .295 | — | https://groq.com/pricing/ | 2026-12-25 (catalog check) |
| Groq Llama 3.1 8B | .05 | .08 | .025 | — | https://groq.com/pricing/ | 2026-12-25 (catalog check) |
| Groq Gemma 2 9B | .20 | .20 | .10 | — | https://groq.com/pricing/ | 2026-12-25 (catalog check) |

Meterline committed capacity is a product assumption: **20% off remaining list spend**. It is not represented as a provider quote.
