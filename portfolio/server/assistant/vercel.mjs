import { createChatHandler } from './api.mjs'
import { createProviderEngine } from './providers.mjs'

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

export function createSharedQuota(env, fetcher = fetch) {
  let url
  try { url = new URL(env.ASSISTANT_QUOTA_REDIS_URL) } catch { return async () => false }
  if (url.protocol !== 'https:' || !url.hostname.endsWith('.upstash.io') || !env.ASSISTANT_QUOTA_REDIS_TOKEN?.trim()) {
    return async () => false
  }
  return async ({ limit, today }) => {
    const response = await fetcher(url.origin, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(2000),
      headers: { Authorization: 'Bearer ' + env.ASSISTANT_QUOTA_REDIS_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', reserveScript, '1', 'portfolio:assistant:attempts:' + today, String(limit)]),
    })
    if (!response.ok) return false
    return (await response.json()).result === 1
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

export function createVercelHandler(env = process.env) {
  const production = productionEnvironment(env)
  const engine = createProviderEngine({ env: production, reserveAttempt: createSharedQuota(production) })
  const handle = createChatHandler({ env: production, engine, allowedOrigins: vercelAllowedOrigins(env) })
  return request => {
    // Vercel overwrites this header at its edge. Do not trust it on other hosts.
    const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    return handle(request, { visitor })
  }
}
