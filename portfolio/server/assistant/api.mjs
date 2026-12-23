import { createProviderEngine } from './providers.mjs'
import { isInjection, languageOf, localAnswer, retrieve, sourcesFor } from './retrieval.mjs'

const MAX_BODY = 4096
const MAX_QUESTION = 500
const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extra,
  },
})

// Per-process limits. Shared storage is needed across serverless instances.
export function createLimiter({ now = Date.now, visitorLimit = 12, globalLimit = 120 } = {}) {
  const visitors = new Map()
  let minute = -1
  let global = 0
  return (visitor) => {
    const current = Math.floor(now() / 60000)
    if (current !== minute) { minute = current; global = 0; visitors.clear() }
    if (global >= globalLimit || (!visitors.has(visitor) && visitors.size >= globalLimit)) return false
    const count = visitors.get(visitor) || 0
    if (count >= visitorLimit) return false
    visitors.set(visitor, count + 1)
    global++
    return true
  }
}

async function readBody(request) {
  if (Number(request.headers.get('content-length')) > MAX_BODY) throw new Error('size')
  const reader = request.body?.getReader()
  if (!reader) throw new Error('body')
  const chunks = []
  let size = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY) { await reader.cancel(); throw new Error('size') }
    chunks.push(value)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function validQuestion(value) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= MAX_QUESTION
    && [...value].every(char => char.charCodeAt(0) >= 32 || ['\t', '\n', '\r'].includes(char))
}

// Minimize accidental personal data sent to providers. This is not a general PII detector.
export function redact(value) {
  return value.replace(/https?:\/\/\S+/gi, '[link]')
    .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '[email]')
    .replace(/\b(?:sk-|gsk_|AIza)[A-Za-z0-9_-]{12,}\b/g, '[key]')
    .replace(/\+?\d[\d ()-]{8,}\d/g, '[number]')
}

export function createChatHandler({ env = process.env, engine = createProviderEngine({ env }), limiter = createLimiter(), allowedOrigins } = {}) {
  return async (request, { visitor = 'unknown' } = {}) => {
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' })
    const origin = request.headers.get('origin')
    const allowed = env.ASSISTANT_ALLOWED_ORIGIN || new URL(request.url).origin
    if (!origin || origin === 'null' || origin.includes('*') || !(allowedOrigins ? allowedOrigins.includes(origin) : origin === allowed)) {
      return json({ error: 'Origin not allowed.' }, 403)
    }
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
      return json({ error: 'Expected JSON.' }, 415)
    }
    if (!limiter(visitor)) return json({ error: 'Please wait a moment before trying again.' }, 429, { 'Retry-After': '60' })
    let body
    try { body = await readBody(request) } catch { return json({ error: 'Invalid or oversized request.' }, 400) }
    if (!body || typeof body !== 'object' || Array.isArray(body) || !validQuestion(body.question)
      || (body.previousQuestion !== undefined && !validQuestion(body.previousQuestion))
      || Object.keys(body).some(key => !['question', 'previousQuestion'].includes(key))) {
      return json({ error: 'Please enter a shorter question.' }, 400)
    }
    const question = body.question.trim()
    const language = languageOf(question)
    const docs = retrieve(question, body.previousQuestion || '')
    if (isInjection(question)) {
      return json({ answer: 'I can only help with public information about Ritesh’s portfolio.', sources: [], mode: 'local' })
    }
    if (!docs.length) {
      return json({ answer: localAnswer([], language), sources: sourcesFor([{ links: ['portfolio', 'linkedin'] }]), mode: 'local' })
    }
    // Send only the selected public records and the current, minimized question.
    let result
    try { result = await engine.answer({ question: redact(question), docs }) } catch { result = null }
    return json({
      answer: result?.text || localAnswer(docs, language),
      sources: sourcesFor(docs),
      mode: result?.text ? 'ai' : 'local',
    })
  }
}
