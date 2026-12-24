# Production deployment preparation

DNS for `www.riteshawadhiya.me` points to Vercel. This repository also retains an optional Netlify adapter. The Vercel adapter serves `POST /api/chat` using the same server-side handler as local development. Production accepts only `https://www.riteshawadhiya.me`. Redirect the apex domain to `www` in the hosting dashboard.

## Vercel settings

Set the project Root Directory to `portfolio`, framework to Vite, build command to `npm run build`, and output directory to `dist`. Use Node.js 22 or another Vite 7 compatible runtime. `vercel.json` specifies the function duration as 30 seconds. Confirm that the selected plan supports this duration.

Set these variables in the Vercel **Production** environment. Keep API keys server-side and never prefix them with `VITE_`.

| Variable | Purpose |
| --- | --- |
| `AI_ENABLE_EXTERNAL` | Set `true` only after verifying free eligibility and billing controls. Otherwise use `false` for local FAQ answers. |
| `AI_FREE_PROVIDERS` | `gemini,openrouter` after verifying both accounts. Omit any unverified provider. |
| `AI_PROVIDER_ORDER` | `gemini,openrouter`; the Vercel adapter enforces this order. |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Server key and `gemini-3.5-flash-lite`. The production adapter rejects other Gemini models. |
| `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` | Server key and an explicitly verified `:free` model or `openrouter/free`. |
| `AI_DAILY_REQUEST_LIMIT` | Shared production daily attempt cap, default 30. |
| `ASSISTANT_QUOTA_REDIS_URL`, `ASSISTANT_QUOTA_REDIS_TOKEN` | Upstash Redis HTTPS REST endpoint and write token. Required for production external calls. |

Groq and Mistral are excluded by the Vercel adapter. Production ignores `ASSISTANT_ALLOWED_ORIGIN`. In the Vercel **Preview** environment, set it to the exact trusted HTTPS deployment origin, without a trailing slash. Multiple origins may be comma-separated. Wildcards, paths and malformed lists are rejected. Additional origins are accepted only when `VERCEL_ENV=preview`. Existing `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID` and `VITE_PUBLIC_KEY` are public EmailJS client configuration if using the contact form. Check the EmailJS service and template settings separately.

## Cost and abuse controls

For temporary Vercel troubleshooting, set `AI_DIAGNOSTICS=true` in the Preview environment and create a new deployment. Function logs contain configuration booleans, provider names, status codes, timing and fixed quota reason codes. They exclude keys, user questions, answers and raw error messages. Remove the flag after diagnosis and redeploy.

OpenRouter requests use a free model identifier, zero prompt/completion/request price ceilings and disabled provider fallbacks. Gemini has no per-request price ceiling in this integration. Verify the Google project is on the free tier with billing disabled, and verify OpenRouter has no paid routing or automatic top-ups. Provider eligibility and pricing can change. The application cannot verify account billing settings or guarantee ₹0. Hosting usage may also incur costs.

The handler limits requests to 12 per visitor and 120 per minute per process, bounds request size and output, and falls back to local answers when providers fail. The production adapter reserves each outbound attempt against a shared UTC-day Redis counter. Missing credentials, quota exhaustion or a Redis failure prevent external calls. The default shared limit is 30 attempts per day, configurable with `AI_DAILY_REQUEST_LIMIT`. Cooldowns and incoming limits remain per instance. Configure a Vercel firewall rate rule for `/api/chat` before public release. A firewall rate rule alone is not a global spending cap. Verify hosting and Redis plan limits and spend controls in their dashboards. Redis requests and hosting usage can themselves incur costs.

## Safe release checklist

1. Review local changes and preserve the current branch and existing work. Run `npm ci`, `npm run lint`, `npm test`, and `npm run build` from `portfolio/` in a clean test environment.
2. Configure the Vercel project and production-only environment variables privately. Confirm provider billing, free eligibility, shared quota and firewall settings before enabling external calls.
3. After separately authorizing a release, create a protected Preview with external AI disabled. Set `ASSISTANT_ALLOWED_ORIGIN` in Preview to its exact deployment origin and redeploy the Preview. Test local FAQ responses and rejection of other origins. For later AI testing, use an isolated Redis database and verified free provider configuration.
4. After a separately authorized production release, verify the canonical domain, `/api/chat` origin rejection and rate limiting, local fallback, and music, stars and email links. Review usage and billing dashboards. Disable external generation if anything is unexpected.

No deployment, billing change or Git operation is performed by these instructions.
