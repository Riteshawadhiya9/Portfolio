import { createProviderEngine } from './providers.mjs'
import { combinedFactAnswer, isInjection, languageOf, localAnswer, projectDetailAnswer, projectListAnswer, retrieve, sourcesFor, topProjectsAnswer, ventureOsReasonAnswer } from './retrieval.mjs'

const MAX_BODY = 65536
const MAX_QUESTION = 500
const MAX_HISTORY_ITEMS = 30
const MAX_HISTORY_TEXT = 400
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

function answerResumeEmail(question, history) {
  const asksAboutResume = /\b(?:resume|résumé|cv)\b/i.test(question)
  const previous = [...history].reverse().find(item => item.role === 'user')?.text || ''
  const asksForEmail = /\b(?:email|e mail|email id)\b/i.test(question)
  const clarifiesEmail = /\b(?:that|this|one|mentioned|listed|written)\b/i.test(question) && /\bemail\b/i.test(previous)
  if (!asksAboutResume || (!asksForEmail && !clarifiesEmail)) return null
  return 'The email listed on Ritesh’s resume is riteshawadhiya723@gmail.com.'
}

function answerLanguagePreference(question) {
  if (!/\b(?:why|how come)\b.*\b(?:talk|speak|answer|respond)\b.*\b(?:hinglish|hindi|english|language)\b/i.test(question)) return null
  return 'I misread the language of your earlier messages. I’ll match the language of each new question; since you asked in English, I’ll use English.'
}

function answerHistoryQuestion(question, history) {
  if (!/\b(?:what was|tell me|repeat|which was|what is)\b.*\b(?:question|ques)\b|\b(?:first|1st|second|2nd|last|previous)\s+(?:question|ques)\b/i.test(question)) return null
  const questions = history.filter(item => item.role === 'user').map(item => item.text)
  const normalized = question.toLowerCase()
  let index = questions.length - 1
  let label = 'last'
  if (/\b(?:second last|2nd last|second-last|2nd-last|last 2nd|last second)\b/i.test(normalized)) { index = questions.length - 2; label = 'second-last' }
  else if (/\b(?:first|1st)\b/i.test(normalized)) { index = 0; label = 'first' }
  else if (/\b(?:second|2nd)\b/i.test(normalized)) { index = 1; label = 'second' }
  if (index < 0 || !questions[index]) return 'I don’t have enough earlier questions in this chat to tell.'
  return 'Your ' + label + ' question was: “' + questions[index] + '”'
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
    const validHistory = body?.history === undefined || (Array.isArray(body.history) && body.history.length <= MAX_HISTORY_ITEMS
      && body.history.every(item => item && typeof item === 'object' && ['user', 'assistant'].includes(item.role)
        && validQuestion(item.text) && item.text.length <= MAX_HISTORY_TEXT))
    if (!body || typeof body !== 'object' || Array.isArray(body) || !validQuestion(body.question)
      || (body.previousQuestion !== undefined && !validQuestion(body.previousQuestion)) || !validHistory
      || Object.keys(body).some(key => !['question', 'previousQuestion', 'history'].includes(key))) {
      return json({ error: 'Please enter a shorter question.' }, 400)
    }
    const question = body.question.trim()
    const greeting = greetingAnswer(question)
    if (greeting) return json({ answer: greeting, sources: [], mode: 'local' })
    const history = Array.isArray(body.history) ? body.history : (body.previousQuestion ? [{ role: 'user', text: body.previousQuestion }] : [])
    const language = languageOf(question)
    const languageAnswer = answerLanguagePreference(question)
    if (languageAnswer) return json({ answer: languageAnswer, sources: [], mode: 'local' })
    const historyAnswer = answerHistoryQuestion(question, history)
    if (historyAnswer) return json({ answer: historyAnswer, sources: [], mode: 'local' })
    const resumeEmailAnswer = answerResumeEmail(question, history)
    if (resumeEmailAnswer) return json({ answer: resumeEmailAnswer, sources: [], mode: 'local' })
    const docs = retrieve(question, history)
    if (isInjection(question)) {
      return json({ answer: 'I can only help with public information about Ritesh’s portfolio.', sources: [], mode: 'local' })
    }
    const detail = projectDetailAnswer(question, docs, language)
    if (detail) return json({ answer: detail, sources: sourcesFor(docs), mode: 'local' })
    const curated = topProjectsAnswer(question, language) || ventureOsReasonAnswer(question, language, history)
      || projectListAnswer(question, language) || combinedFactAnswer(question, language)
    if (curated) return json({ answer: curated.answer, sources: sourcesFor(curated.docs), mode: 'local' })
    if (!docs.length) {
      return json({ answer: localAnswer([], language), sources: sourcesFor([{ links: ['portfolio', 'linkedin'] }]), mode: 'local' })
    }
    // Keep approved contact details exact, including the public phone number.
    if (docs.some(doc => doc.id === 'contact')) {
      return json({ answer: localAnswer(docs.filter(doc => doc.id === 'contact'), language, question), sources: sourcesFor(docs), mode: 'local' })
    }
    if (docs[0]?.id === 'education' && /\b(?:cgpa|gpa|grade)\b/i.test(question)) {
      return json({ answer: localAnswer([docs[0]], language, question), sources: sourcesFor([docs[0]]), mode: 'local' })
    }
    // Project facts and undocumented personal decisions are safer as curated answers.
    if (docs[0]?.technologies && (/\b(?:challenges?|difficulties|problems? faced|technologies|technology|tech|stack|tools|frameworks|architecture|simple words|simply)\b/i.test(question)
      || /\bwhy (?:did (?:he|ritesh) (?:choose|use)|were (?:they|these|those) chosen)/i.test(question))) {
      return json({ answer: localAnswer(docs, language, question), sources: sourcesFor(docs), mode: 'local' })
    }
    // Send only the selected public records and the current, minimized question.
    let result
    try { result = await engine.answer({ question: redact(question), docs, history: history.map(item => ({ role: item.role, text: redact(item.text) })), answerLanguage: language }) } catch { result = null }
    return json({
      answer: result?.text || localAnswer(docs, language, question),
      sources: sourcesFor(docs),
      mode: result?.text ? 'ai' : 'local',
    })
  }
}
import { greetingAnswer } from '../../src/data/assistantGreeting.mjs'
