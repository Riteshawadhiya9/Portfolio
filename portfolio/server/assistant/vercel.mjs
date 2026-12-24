import { createChatHandler } from './api.mjs'
import { configuredProviders, createProviderEngine } from './providers.mjs'

export const PRODUCTION_ORIGIN = 'https://www.riteshawadhiya.me'

// Only explicit, serialized HTTPS origins are accepted in Preview. A malformed
// list disables all extra origins, and production always remains canonical-only.
export function vercelAllowedOrigins(env) {
  const origins = [PRODUCTION_ORIGIN]
  if (env.VERCEL_ENV !== 'preview' || !env.ASSISTANT_ALLOWED_ORIGIN?.trim()) return origins
  const configured = env.ASSISTANT_ALLOWED_ORIGIN.split(',').map(value => value.trim())
  const valid = configured.every(value => {
    if (!value || value.includes('*')) return false
    try {
      const url = new URL(value)
      return url.protocol === 'https:' && url.origin === value && !url.username && !url.password
    } catch { return false }
  })
  return valid ? [...new Set([...origins, ...configured])] : origins
}

// Upstash Redis REST executes this script atomically across function instances.
const reserveScript = `local n = tonumber(redis.call('GET', KEYS[1]) or '0')
if n >= tonumber(ARGV[1]) then return 0 end
redis.call('INCR', KEYS[1])
redis.call('EXPIRE', KEYS[1], 172800)
return 1`

export function createSharedQuota(env, fetcher = fetch, report = () => {}) {
  const denied = event => { try { report({ event }) } catch { /* Ignore logging failures. */ } return false }
  let url
  if (!env.ASSISTANT_QUOTA_REDIS_URL?.trim()) return async () => denied('quota_url_missing')
  try { url = new URL(env.ASSISTANT_QUOTA_REDIS_URL) } catch { return async () => denied('quota_url_invalid') }
  if (url.protocol !== 'https:' || !url.hostname.endsWith('.upstash.io')) return async () => denied('quota_url_invalid')
  if (!env.ASSISTANT_QUOTA_REDIS_TOKEN?.trim()) return async () => denied('quota_token_missing')
  return async ({ limit, today }) => {
    try {
      const response = await fetcher(url.origin, {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(2000),
        headers: { Authorization: 'Bearer ' + env.ASSISTANT_QUOTA_REDIS_TOKEN, 'Content-Type': 'application/json' },
        body: JSON.stringify(['EVAL', reserveScript, '1', 'portfolio:assistant:attempts:' + today, String(limit)]),
      })
      if (!response.ok) return denied('quota_http_' + response.status)
      const result = (await response.json()).result
      if (result === 1) return true
      return denied(result === 0 ? 'quota_exhausted' : 'quota_invalid_response')
    } catch (error) {
      return denied(['TimeoutError', 'AbortError'].includes(error?.name) ? 'quota_timeout' : 'quota_network_or_parse_error')
    }
  }
}

// Production only allows the reviewed providers. Free eligibility remains an
// explicit operator attestation in AI_FREE_PROVIDERS and the hosting account.
export function productionEnvironment(env) {
  const confirmed = (env.AI_FREE_PROVIDERS || '').split(',')
    .map(name => name.trim().toLowerCase())
    .filter(name => ['gemini', 'openrouter'].includes(name))
  return {
    ...env,
    ASSISTANT_ALLOWED_ORIGIN: PRODUCTION_ORIGIN,
    AI_FREE_PROVIDERS: confirmed.join(','),
    AI_PROVIDER_ORDER: 'gemini,openrouter',
    // Fail closed for unreviewed Gemini models.
    GEMINI_MODEL: env.GEMINI_MODEL === 'gemini-3.5-flash-lite' ? env.GEMINI_MODEL : '',
  }
}

export function createVercelHandler(env = process.env, { report: overrideReport, fetcher = fetch } = {}) {
  const production = productionEnvironment(env)
  // Opt-in only. Events contain fixed reason codes, booleans, statuses and timings.
  const report = overrideReport || (env.AI_DIAGNOSTICS === 'true'
    ? event => console.info('[assistant]', JSON.stringify(event)) : () => {})
  const emit = event => { try { report(event) } catch { /* Diagnostics must not affect answers. */ } }
  emit({
    event: 'assistant_config',
    environment: ['preview', 'production', 'development'].includes(env.VERCEL_ENV) ? env.VERCEL_ENV : 'other',
    externalEnabled: env.AI_ENABLE_EXTERNAL === 'true',
    geminiKeyPresent: Boolean(env.GEMINI_API_KEY?.trim()),
    geminiModelAccepted: production.GEMINI_MODEL === 'gemini-3.5-flash-lite',
    geminiAttested: production.AI_FREE_PROVIDERS.split(',').includes('gemini'),
    openrouterKeyPresent: Boolean(env.OPENROUTER_API_KEY?.trim()),
    configuredProviders: configuredProviders(production),
    quotaUrlPresent: Boolean(env.ASSISTANT_QUOTA_REDIS_URL?.trim()),
    quotaTokenPresent: Boolean(env.ASSISTANT_QUOTA_REDIS_TOKEN?.trim()),
  })
  const engine = createProviderEngine({ env: production, fetcher, report: emit, reserveAttempt: createSharedQuota(production, fetcher, emit) })
  const handle = createChatHandler({ env: production, engine, allowedOrigins: vercelAllowedOrigins(env) })
  return request => {
    // Vercel overwrites this header at its edge. Do not trust it on other hosts.
    const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    return handle(request, { visitor })
  }
}
