import { Readable } from 'node:stream'
import { createChatHandler } from './api.mjs'
import { configuredProviders, createProviderEngine } from './providers.mjs'

export function assistantApiPlugin(env) {
  // The deployment origin may be configured in server/.env. Local Vite
  // requests must still match the actual development server origin.
  const engine = createProviderEngine({ env })
  let logger
  const handle = createChatHandler({
    env: { ...env, ASSISTANT_ALLOWED_ORIGIN: '' },
    engine: {
      async answer(input) {
        const result = await engine.answer(input)
        if (env.AI_DIAGNOSTICS === 'true') {
          logger?.info('[assistant] ' + JSON.stringify({
            mode: result.text ? 'ai' : 'local', provider: result.provider, statuses: result.statuses,
          }))
        }
        return result
      },
    },
  })
  return {
    name: 'portfolio-assistant-api',
    configureServer(server) {
      logger = server.config.logger
      if (env.AI_DIAGNOSTICS === 'true') {
        logger.info('[assistant] enabled providers: ' + (configuredProviders(env).join(', ') || 'local only'))
      }
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/chat') return next()
        try {
          const url = new URL(req.url, 'http://' + req.headers.host)
          const headers = new Headers()
          for (const [key, value] of Object.entries(req.headers)) {
            if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(',') : value)
          }
          const hasBody = !['GET', 'HEAD'].includes(req.method)
          const request = new Request(url, {
            method: req.method, headers,
            ...(hasBody ? { body: Readable.toWeb(req), duplex: 'half' } : {}),
          })
          const response = await handle(request, { visitor: req.socket.remoteAddress || 'unknown' })
          res.writeHead(response.status, Object.fromEntries(response.headers))
          res.end(await response.text())
        } catch {
          if (!res.headersSent) res.writeHead(400, { 'Content-Type': 'application/json' })
          res.end('{"error":"Invalid request."}')
        }
      })
    },
  }
}
