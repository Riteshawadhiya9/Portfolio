import { knowledge, publicLinks, hindiAnswers } from './knowledge.mjs'

const normalize = (value) => value.normalize('NFKC').toLowerCase()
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
export function retrieve(question, history = []) {
  const turns = Array.isArray(history) ? history : (history ? [{ role: 'user', text: history }] : [])
  const score = (input) => {
    const normalized = ' ' + normalize(input) + ' '
    return knowledge.map((doc) => {
      const matches = [doc.title, ...doc.aliases].map(normalize)
        .filter((alias) => alias && normalized.includes(' ' + alias + ' '))
      return { doc, score: Math.max(0, ...matches.map((alias) => alias.split(' ').length * 10 + Math.min(alias.length, 30))) }
    }).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score)
  }
  const direct = score(question)
  if (direct.length) return direct.slice(0, 2).map(({ doc }) => doc)
  if (/^(tell me more|more|why|how does it work|what about it|and what about .+|what about .+|aur batao|uske baare mein)\\??$/i.test(question.trim())) {
    for (const turn of [...turns].reverse()) {
      if (turn.role !== 'user') continue
      const prior = score(turn.text).slice(0, 1).map(({ doc }) => doc)
      if (prior.length) return prior
    }
  }
  if (/\b(projects|portfolio projects|featured projects|project list)\b/i.test(question)) {
    return [knowledge.find((doc) => doc.id === 'ai-projects')]
  }
  if (/\britesh\b/.test(normalize(question))) return [knowledge.find((doc) => doc.id === 'profile')]
  return []
}

export function sourcesFor(docs) {
  const labels = { email: 'Email Ritesh', github: 'GitHub', linkedin: 'LinkedIn', x: 'X', portfolio: 'Portfolio', ventureos: 'VentureOS',
    videoxtract: 'VideoXtract', gaming: 'Gaming GitHub', gamingLive: 'Gaming demo', krishiai: 'KrishiAI',
    researchmind: 'ResearchMind', cortex: 'Cortex AI' }
  return [...new Set(docs.flatMap((doc) => doc.links))].slice(0, 4)
    .map((key) => ({ label: labels[key] || key, url: publicLinks[key] }))
    .filter((source) => Boolean(source.url))
}

export function localAnswer(docs, language) {
  if (!docs.length) return "I couldn't find that information in Ritesh's portfolio. You can contact him using the links below."
  return docs.map((doc) => language === 'hindi' ? (hindiAnswers[doc.id] || doc.text)
    : language === 'hinglish' ? (doc.hi || doc.text) : doc.text).join('\n\n')
}
