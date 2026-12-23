# Ritesh AI Assistant

The assistant works without keys in local FAQ mode. The browser posts a bounded question to `/api/chat`. The server validates it, retrieves up to two public records by phrase, and returns a local answer or optionally asks an eligible provider for a grounded response. Unknown topics and suspected instruction overrides stay local. The response includes server-selected links and a `mode` of `local` or `ai`.

## Local development

Run `npm run dev` from `portfolio/`. A Vite middleware serves the API on the same origin as the site. Development uses the actual local origin even when a production origin is configured. Node 20.19+ or 22.12+ is recommended for Vite 7. Run `npm test`, `npm run lint` and `npm run build` for checks. Tests use mocked HTTP responses and never call providers.

Edit `knowledge.mjs` to update public facts, links, aliases and language variants. Keep private contact details, resume contents and unconfirmed achievements out of the records. Historical achievements are explicitly marked historical. Retrieval is isolated in `retrieval.mjs` for future replacement with embeddings.

## Private configuration

For local development, copy `server/.env.example` to `server/.env` and edit that file privately. Restart Vite after changes. Never paste keys into chat, commit them, or use a `VITE_` prefix. Check `git check-ignore server/.env` from `portfolio/` before adding files to Git.

Leave `AI_ENABLE_EXTERNAL=false` for free local FAQ mode. Keys and models are optional. Before enabling any provider, check its current model availability, free eligibility, account billing settings and applicable data terms. Use an account with billing disabled and no automatic paid upgrade. Set only the verified provider names in `AI_FREE_PROVIDERS`, their corresponding key and model variables, and `AI_ENABLE_EXTERNAL=true`. Set `AI_PROVIDER_ORDER` to change priority. No model is selected automatically. OpenRouter accepts an explicit `:free` model or its documented `openrouter/free` router, with a zero-price ceiling and provider fallbacks disabled.

Provider documentation and pricing can change. Gemini lists a limited free tier, while Groq limits and eligibility depend on the account. Mistral currently documents that Free mode includes no API usage. Leave Mistral disabled unless its policy changes and you can verify a genuinely free API entitlement. OpenRouter free variants are rate limited. Do not enable billing, purchase credits or use a paid model to make fallback work. If free eligibility cannot be established, keep external generation disabled. The configuration flag is an operator attestation, not a billing verification mechanism.

- [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Groq rate limits](https://console.groq.com/docs/rate-limits) and [pricing](https://groq.com/pricing)
- [Mistral usage limits](https://docs.mistral.ai/admin/billing-usage/usage-limits/)
- [OpenRouter free models](https://openrouter.ai/collections/free-models) and [rate limits](https://openrouter.ai/docs/api-reference/limits)

## Fallback and limits

The default order is Gemini, Groq, Mistral, OpenRouter, then local retrieval. Each request makes at most four provider attempts within a 25-second deadline. Transient errors permit one delayed retry when capacity remains. Authentication and configuration failures disable that provider until process restart. Rate limits respect Retry-After and skip the provider for at least one minute. Other failures cause a 30-second cooldown. Provider requests time out after 15 seconds each or when the overall deadline expires. Failed or skipped generation returns the local answer.

The default daily cap is 30 outbound attempts per process, configurable with `AI_DAILY_REQUEST_LIMIT`. Incoming requests are limited to 12 per visitor and 120 globally per minute per process. Questions are capped at 500 characters, bodies at 4 KiB, selected context at 3,500 characters and output at 350 tokens. Browser history is bounded and is not stored persistently. Only selected public context and the current question are sent externally, with common email, phone, URL and key patterns redacted. Redaction cannot recognize every kind of personal information.

For local troubleshooting, set `AI_DIAGNOSTICS=true` in the server environment and restart Vite. This logs provider names, response modes and numeric status codes without logging keys, questions or answers. Leave it unset for normal operation.

These in-memory counters reset on restart and are not shared across instances. They cannot guarantee ₹0 or enforce a global budget on serverless deployments. Reliable distributed limits require shared atomic counters and cooldown storage, such as a suitably configured Redis instance, plus provider-side billing controls. A hosting plan may have its own costs. No hosting or billing is activated by this code.

## Security and deployment

Requests require same-origin JSON, a bounded body and a valid question. The API has no file, shell, URL-fetch or private repository tools. Model text is rendered as text, and links come from the curated allowlist. Prompt-injection checks are defense in depth and cannot guarantee a model will always follow instructions. No conversations or secrets are logged by the application.

The included Netlify function and redirect are a deployment option. Configure the project base directory as `portfolio`, build with `npm run build`, and publish `dist`. Set server-only variables in the hosting platform's function environment and set `ASSISTANT_ALLOWED_ORIGIN` to the exact public site origin without a trailing slash. Check hosting limits and pricing before deployment. A static-only host cannot execute the API, and `vite preview` does not run the development middleware. Use Netlify's local function tooling or an equivalent serverless host to test the production adapter. No deployment has been performed.
