import { MODELS } from '@/lib/cost-engine/catalog';
import { intakeOutputSchema } from './schemas';
import { INTAKE_SYSTEM, intakeUser } from './prompts';

export type ParseResult =
  | { status: 'ok'; data: ReturnType<typeof intakeOutputSchema.parse> }
  | { status: 'fallback'; reason: 'not_configured' | 'timeout' | 'provider_error' | 'invalid_output' | 'cap_reached' };

export async function parseIntake(
  description: string,
  opts: { signal?: AbortSignal; fetcher?: typeof fetch } = {},
): Promise<ParseResult> {
  if (!process.env.LLM_API_KEY) return { status: 'fallback', reason: 'not_configured' };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  const signal = opts.signal ?? controller.signal;
  try {
    const catalog = MODELS.map((m) => `${m.id} (${m.provider} ${m.name})`).join(', ');
    const res = await (opts.fetcher ?? fetch)(process.env.LLM_API_URL || 'https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.LLM_API_KEY}` },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || 'gpt-4o-mini',
        temperature: 0,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: INTAKE_SYSTEM },
          { role: 'user', content: intakeUser(description, catalog) },
        ],
      }),
      signal,
    });
    if (!res.ok) return { status: 'fallback', reason: 'provider_error' };
    const body = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const raw = body.choices?.[0]?.message?.content;
    if (!raw) return { status: 'fallback', reason: 'invalid_output' };
    const parsed = intakeOutputSchema.safeParse(JSON.parse(raw));
    return parsed.success ? { status: 'ok', data: parsed.data } : { status: 'fallback', reason: 'invalid_output' };
  } catch (error) {
    return {
      status: 'fallback',
      reason: error instanceof DOMException && error.name === 'AbortError' ? 'timeout' : 'invalid_output',
    };
  } finally {
    clearTimeout(timeout);
  }
}
