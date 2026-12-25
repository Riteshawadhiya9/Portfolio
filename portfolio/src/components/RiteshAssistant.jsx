import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiCpu, FiMessageCircle, FiSend, FiTrash2, FiX } from 'react-icons/fi'
import './RiteshAssistant.css'

const suggestions = [
  'Tell me about Ritesh',
  'Explain VentureOS',
  'What AI projects has he built?',
  'What technologies does he know?',
  'Tell me about Cortex AI',
  'How can I contact him?',
  'Is he looking for internships?',
]

const allowedHosts = new Set([
  'www.riteshawadhiya.me', 'github.com', 'www.linkedin.com', 'x.com',
  'redefine-gaming26.netlify.app',
])

function safeLink(value) {
  if (value === 'mailto:ritesh26.dev@gmail.com') return value
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && allowedHosts.has(url.hostname) ? url.href : null
  } catch { return null }
}

const SESSION_KEY = 'ritesh-assistant-chat-v1'
const MAX_MESSAGES = 30

function readSession() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(SESSION_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return saved.filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.text === 'string')
      .slice(-MAX_MESSAGES)
      .map(item => ({
        role: item.role,
        text: item.text.slice(0, item.role === 'user' ? 500 : 2200),
        sources: Array.isArray(item.sources) ? item.sources.filter(source => source && safeLink(source.url)).slice(0, 4) : [],
      }))
  } catch { return [] }
}

export default function RiteshAssistant() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(readSession)
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const launcher = useRef(null)
  const input = useRef(null)
  const history = useRef(null)
  const pending = useRef(null)

  useEffect(() => {
    if (!open) return
    input.current?.focus()
    const escape = (event) => {
      if (event.key === 'Escape') { setOpen(false); launcher.current?.focus() }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])

  useEffect(() => {
    if (open && history.current) {
      history.current.scrollTo({ top: history.current.scrollHeight, behavior: reduced ? 'instant' : 'smooth' })
    }
  }, [messages, loading, open, reduced])

  useEffect(() => () => pending.current?.abort(), [])

  useEffect(() => {
    try {
      if (messages.length) window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages))
      else window.sessionStorage.removeItem(SESSION_KEY)
    } catch { /* Chat remains available when browser storage is disabled. */ }
  }, [messages])

  function close() {
    setOpen(false)
    launcher.current?.focus()
  }

  function clear() {
    pending.current?.abort()
    pending.current = null
    setMessages([])
    setLoading(false)
    setDraft('')
    input.current?.focus()
  }

  async function send(value) {
    const question = value.trim()
    if (!question || question.length > 500 || pending.current) return
      const greeting = greetingAnswer(question)
      if (greeting) {
        setMessages(old => [...old, { role: 'user', text: question }, { role: 'assistant', text: greeting }].slice(-MAX_MESSAGES))
        setDraft('')
        return
      }
    const controller = new AbortController()
    pending.current = controller
    const asksAboutHistory = /\b(?:first|1st|second|2nd|last|previous)\b.*\b(?:question|ques)\b/i.test(question)
    const history = (asksAboutHistory ? messages : messages.slice(-8))
      .map(({ role, text }) => ({ role, text: text.slice(0, 400) }))
    setMessages(old => [...old, { role: 'user', text: question }].slice(-MAX_MESSAGES))
    setDraft('')
    setLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history }),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('Request failed')
      const data = await response.json()
      if (typeof data.answer !== 'string') throw new Error('Invalid response')
      if (!controller.signal.aborted) setMessages(old => [...old, {
        role: 'assistant', text: data.answer, sources: Array.isArray(data.sources) ? data.sources : [], mode: data.mode,
      }].slice(-MAX_MESSAGES))
    } catch {
      // Load the public FAQ only when the API cannot be reached.
      let fallback
      try {
        const { localFallback } = await import('../../server/assistant/retrieval.mjs')
        fallback = localFallback(question, history)
      } catch {
        fallback = { answer: 'Sorry, I couldn’t reach the assistant. Please try again in a moment.', sources: [] }
      }
      if (!controller.signal.aborted) setMessages(old => [...old, {
        role: 'assistant', text: fallback.answer, sources: fallback.sources, mode: 'local',
      }].slice(-MAX_MESSAGES))
    } finally {
      if (pending.current === controller) { pending.current = null; setLoading(false) }
    }
  }

  return (
    <div className="assistant-widget">
      <button ref={launcher} type="button" className="assistant-launcher"
        aria-label={open ? 'Close Ritesh AI Assistant' : 'Open Ritesh AI Assistant'}
        aria-expanded={open} aria-controls="rites-virtual-assistant"
        onClick={() => open ? close() : setOpen(true)}>
        {open ? <FiX size={23} /> : <FiMessageCircle size={23} />}
        {!open && <span>AI Assistant</span>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.section id="rites-virtual-assistant" className="assistant-panel"
            role="dialog" aria-modal="false" aria-labelledby="assistant-title"
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.18 }}>
            <header className="assistant-header">
              <div className="assistant-avatar"><FiCpu size={22} /></div>
              <div className="assistant-heading">
                <h2 id="assistant-title">Ritesh AI Assistant</h2>
                <p>Ask me about Ritesh's work</p>
              </div>
              <button type="button" className="assistant-icon" onClick={clear} aria-label="Clear conversation" title="Clear conversation"><FiTrash2 /></button>
              <button type="button" className="assistant-icon" onClick={close} aria-label="Close chat"><FiX size={20} /></button>
            </header>
            <div ref={history} className="assistant-history" role="log" aria-live="polite" aria-relevant="additions">
              <div className="assistant-bubble">Hi! I'm Ritesh's AI assistant. Ask me about his projects, technical skills, education or experience.</div>
              {messages.map((message, index) => (
                <div key={index} className={message.role === 'user' ? 'assistant-bubble assistant-user' : 'assistant-bubble'}>
                  <span className="assistant-message-text">{message.text}</span>
                  {message.sources?.length > 0 && <div className="assistant-sources">
                    {message.sources.map(source => safeLink(source.url) && (
                      <a key={source.url} href={safeLink(source.url)} target={source.url.startsWith('mailto:') ? undefined : "_blank"} rel="noopener noreferrer">{source.label}</a>
                    ))}
                  </div>}
                </div>
              ))}
              {loading && <div className="assistant-bubble assistant-loading" role="status">Looking it up…</div>}
            </div>
            {messages.length === 0 && <div className="assistant-suggestions" aria-label="Suggested questions">
              {suggestions.map(question => <button type="button" key={question} onClick={() => send(question)}>{question}</button>)}
            </div>}
            <form className="assistant-form" onSubmit={event => { event.preventDefault(); send(draft) }}>
              <input ref={input} value={draft} onChange={event => setDraft(event.target.value)}
                maxLength={500} placeholder="Ask a question…" aria-label="Your question" />
              <button type="submit" disabled={!draft.trim() || loading} aria-label="Send question"><FiSend size={19} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
import { greetingAnswer } from '../data/assistantGreeting.mjs'
