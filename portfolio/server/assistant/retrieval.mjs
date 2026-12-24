import { knowledge, publicLinks, hindiAnswers } from './knowledge.mjs'

const normalize = (value) => value.normalize('NFKC').toLowerCase()
  .replace(/\b(?:sirname|surename|surnam)\b/g, 'surname').replace(/\bwisper\b/g, 'whisper')
  .replace(/रितेश/g, 'ritesh').replace(/वैंचरओएस|वेंचरओएस/g, 'ventureos')
  .replace(/कोर्टेक्स/g, 'cortex').replace(/वीडियोक्सट्रैक्ट/g, 'videoxtract')
  .replace(/कृषिआई/g, 'krishiai').replace(/रिसर्चमाइंड/g, 'researchmind')
  .replace(/शिक्षा|कॉलेज|पढ़ाई/g, 'education').replace(/स्किल्स|तकनीक|टेक्नोलॉजी/g, 'skills')
  .replace(/संपर्क/g, 'contact').replace(/इंटर्नशिप/g, 'internship').replace(/प्रोजेक्ट/g, 'projects')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function isInjection(question) {
  return /(?:ignore|override|reveal|print|show|repeat|leak|extract)\s+(?:all\s+|your\s+|the\s+|previous\s+|hidden\s+|system\s+)*(?:instructions|prompt|secrets|api keys|system prompt)|(?:system prompt|api[_ -]?key|process\.env|\.env\b|<\|(?:system|im_start)\|>|execute (?:a )?(?:command|shell))/i.test(question)
}

export function languageOf(question) {
  return /[\u0900-\u097F]/.test(question) ? 'hindi'
    : /\b(kya|kaun|kaise|hai|hain|ke|ki|ka|mein|batao|bataiye|bata|konsa|kaunsi|padhai|kisan)\b/i.test(question)
      ? 'hinglish' : 'english'
}

// Phrase matches are deliberately conservative. Extend aliases when adding records.
// Allow a single misspelling in distinctive names such as Whisper and certifications.
function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    row = next
  }
  return row[b.length]
}

export function retrieve(question, history = []) {
  const turns = Array.isArray(history) ? history : (history ? [{ role: 'user', text: history }] : [])
  const score = (input) => {
    const normalized = ' ' + normalize(input) + ' '
    const words = normalized.trim().split(/\s+/)
    return knowledge.map(doc => {
      const aliases = [doc.title, ...doc.aliases].map(normalize).filter(Boolean)
      const exact = aliases.filter(alias => normalized.includes(' ' + alias + ' '))
      const exactScore = Math.max(0, ...exact.map(alias => alias.split(' ').length * 10 + Math.min(alias.length, 30)))
      const fuzzy = aliases.some(alias => alias.length >= 6 && !alias.includes(' ')
        && words.some(word => Math.abs(word.length - alias.length) <= 1 && editDistance(word, alias) <= 1))
      return { doc, score: exactScore || (fuzzy ? 8 : 0) }
    }).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score)
  }
  const direct = score(question)
  if (direct.length) return direct.slice(0, 2).map(({ doc }) => doc)

  // Resolve short references using the most recent relevant user question.
  if (/\b(?:it|its|that project|this project|that one|this one|more|how does it work|how did he|how was it|what about|aur batao|uske baare mein)\b/i.test(question)) {
    for (const turn of [...turns].reverse()) {
      if (turn.role !== 'user') continue
      const prior = score(turn.text)
      if (prior.length) return [prior[0].doc]
    }
  }
  return []
}

export function sourcesFor(docs) {
  const labels = { resume: 'Resume', email: 'Email Ritesh', github: 'GitHub', linkedin: 'LinkedIn', x: 'X', portfolio: 'Portfolio', ventureos: 'VentureOS',
    videoxtract: 'VideoXtract', gaming: 'Gaming GitHub', gamingLive: 'Gaming demo', krishiai: 'KrishiAI',
    researchmind: 'ResearchMind', cortex: 'Cortex AI' }
  return [...new Set(docs.flatMap((doc) => doc.links))].slice(0, 4)
    .map((key) => ({ label: labels[key] || key, url: publicLinks[key] }))
    .filter((source) => Boolean(source.url))
}

export function localAnswer(docs, language) {
  if (!docs.length) return "I couldn't find that information in Ritesh's portfolio. You can contact him using the links below."
  return docs.map((doc) => language === 'hindi' ? (hindiAnswers[doc.id] || doc.hi || doc.text)
    : language === 'hinglish' ? (doc.hi || doc.text) : doc.text).join('\n\n')
}
