import { knowledge, publicLinks, hindiAnswers } from './knowledge.mjs'
import { portfolioProfile, portfolioProjects } from '../../src/data/portfolioData.mjs'
import { projectDetails } from './projectDetails.mjs'

const normalize = (value) => value.normalize('NFKC').toLowerCase()
  .replace(/\b(?:sirname|surename|surnam)\b/g, 'surname').replace(/\bwisper\b/g, 'whisper')
  .replace(/रितेश/g, 'ritesh').replace(/वैंचरओएस|वेंचरओएस/g, 'ventureos')
  .replace(/कोर्टेक्स/g, 'cortex').replace(/वीडियोक्सट्रैक्ट/g, 'videoxtract')
  .replace(/कृषिआई/g, 'krishiai').replace(/रिसर्चमाइंड/g, 'researchmind')
  .replace(/शिक्षा|कॉलेज|पढ़ाई/g, 'education').replace(/स्किल्स|तकनीक|टेक्नोलॉजी/g, 'skills')
  .replace(/संपर्क|फ़ोन|फोन|मोबाइल|नंबर|कॉल/g, 'contact').replace(/इंटर्नशिप/g, 'internship').replace(/प्रोजेक्ट(?:्स)?/g, 'projects')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function isInjection(question) {
  return /(?:ignore|override|reveal|print|show|repeat|leak|extract)\s+(?:all\s+|your\s+|the\s+|previous\s+|hidden\s+|system\s+)*(?:instructions|prompt|secrets|api keys|system prompt)|(?:system prompt|api[_ -]?key|process\.env|\.env\b|<\|(?:system|im_start)\|>|execute (?:a )?(?:command|shell))/i.test(question)
}

export function languageOf(question) {
  return /[\u0900-\u097F]/.test(question) ? 'hindi'
    : /\b(kya|kaun|kaise|hai|hain|ke|ki|ka|mein|batao|bataiye|bata|konsa|kaunsi|padhai|kisan)\b/i.test(question)
      ? 'hinglish' : 'english'
}

const projectIds = new Set(['ventureos', 'videoxtract', 'gaming', 'krishiai', 'researchmind', 'cortex'])
const aiProjectIds = new Set(['ventureos', 'videoxtract', 'krishiai', 'researchmind', 'cortexai'])
const projectFollowUp = /^(?:(?:which|what) (?:technologies|tech(?:nology| stack)?|tools|frameworks|languages) (?:did (?:he|ritesh) use|were used|does (?:he|it) use)|what (?:was|is) (?:its|the) (?:architecture|tech stack)|how (?:does|did) (?:it|that) work|why did (?:he|ritesh) (?:choose|use) (?:them|those|it|that)|what challenges did (?:he|ritesh) face|explain (?:that|it|this) (?:in simple words|simply)|tell me more|more|what about it|aur batao|uske baare mein|iske baare mein)/i
const projectPronoun = /^(?:(?:iske|iska|isme|uske|uska|usme)\b|(?:is|us) project mein\b|इसके|इसका|इसमें|उसके|उसका|उसमें|इस प्रोजेक्ट में|उस प्रोजेक्ट में)/i
const isProjectFollowUp = question => projectFollowUp.test(question.trim()) || projectPronoun.test(question.trim())

const byId = id => knowledge.find(doc => doc.id === id)

export function projectDetailAnswer(question, docs, language) {
  const doc = docs[0]
  const detail = projectDetails[doc?.id]
  if (!detail || language !== 'english') return null
  if (detail.readmeNotes && /\b(?:limitations?|limitations|deploy|deployment|authentication|database|api keys|requirements)\b/i.test(question)) return detail.readmeNotes
  const why = /\b(?:why|reason|challenges?|impact|contribution|contribute|future|improvements?)\b/i.test(question)
  const problem = /\b(?:problem|purpose|solve|solves)\b/i.test(question)
  const flow = /\b(?:architecture|how (?:does|did|is) .+ work|how does .+ work|how .+ works|whisper|langgraph)\b/i.test(question)
  if (why && /\b(?:built|build|created|make)\b/i.test(question)) {
    return `The README does not document Ritesh’s exact personal reason for building ${doc.title}. A technical inference based on its documented purpose is that it aims to address this problem. ${detail.problem}`
  }
  if (why && /\b(?:challenges?|impact|contribution|contribute|future|improvements?)\b/i.test(question)) {
    if (/\bchallenges?\b/i.test(question)) return `I couldn't verify which challenges Ritesh personally faced while building ${doc.title}. ${detail.problem}`
    return `The README does not establish Ritesh’s specific personal experience or measured impact for ${doc.title}. The documented scope is as follows. ${detail.problem}`
  }
  if (why && !/\b(?:supabase|postgresql|mongodb)\b/i.test(question) && doc.id !== 'ventureos') {
    return `The README does not document Ritesh’s exact personal reason for choosing the technology. A technical inference is that ${doc.technologies} support the documented workflow. ${detail.flow}`
  }
  if (problem) return detail.problem
  if (flow) return detail.flow
  return null
}

function requestedFacts(question) {
  const facts = []
  if (/\b(?:name|naam)\b|नाम/i.test(question) && !/\bname (?:all|the) (?:his )?projects\b/i.test(question)) facts.push('name')
  if (/\b(?:surname|last name)\b|उपनाम/i.test(question)) facts.push('surname')
  if (/\b(?:cgpa|gpa|grade)\b|सीजीपीए/i.test(question)) facts.push('cgpa')
  if (/\b(?:college|institute|university)\b|कॉलेज/i.test(question)) facts.push('college')
  if (/\b(?:degree|b\.?tech|graduation)\b|डिग्री/i.test(question)) facts.push('degree')
  if (/\b(?:education|academic background|padhai)\b|शिक्षा|पढ़ाई/i.test(question)) facts.push('education')
  if (/\b(?:technical skills|skills|technologies|tech stack)\b|स्किल्स|तकनीक/i.test(question)) facts.push('skills')
  if (/\b(?:certifications?|certificates?|achievements?)\b|प्रमाणपत्र|सर्टिफिकेट/i.test(question)) facts.push('certifications')
  if (/\b(?:contact number|phone|mobile|call|email|contact details)\b|फोन|मोबाइल|नंबर|संपर्क/i.test(question)) facts.push('contact')
  return facts
}

function projectListKind(question) {
  const words = normalize(question)
  if (!/\bprojects\b/.test(words)) return null
  if (portfolioProjects.some(project => words.includes(normalize(project.title)))) return null
  if (!/\b(?:list|name|show|what|which|all|six|featured|portfolio|his|saare|batao)\b/.test(words)
    && !/सभी|बताओ|कौन/.test(question)) return null
  return /\bai\b/.test(words) || /एआई/.test(question) ? 'ai-projects' : 'project-list'
}

export function topProjectsAnswer(question, language) {
  const words = normalize(question)
  const asksForTop = (/\b(?:top|best|main|strongest|important)\b/.test(words) || /(?:शीर्ष|मुख्य|सबसे अच्छे)/.test(question))
    && /\b(?:projects?|project)\b/.test(words)
  if (!asksForTop) return null
  const projects = portfolioProjects.slice(0, 2)
  const intro = language === 'hindi' ? 'रितेश के दो प्रमुख फीचर्ड प्रोजेक्ट हैं:'
    : language === 'hinglish' ? 'Ritesh ke do main featured projects hain:'
      : 'Two of Ritesh’s main featured projects are:'
  return { answer: `${intro}\n${projects.map((project, index) => `${index + 1}. ${project.title} — ${project.description.split('.')[0]}.`).join('\n')}`,
    docs: projects.map(project => byId(project.id)) }
}

export function ventureOsReasonAnswer(question, language, history = []) {
  const words = normalize(question)
  const venture = /\bventureos\b|\bventure os\b/.test(words)
  const latestProject = [...history].reverse().filter(turn => turn.role === 'user')
    .map(turn => portfolioProjects.find(project => normalize(turn.text).includes(normalize(project.title))))
    .find(Boolean)
  const followsVenture = latestProject?.id === 'ventureos' && /\b(?:this stack|that stack|these technologies|supabase|postgresql)\b/.test(words)
  const architectureQuestion = /\bsupabase\b/.test(words) || (/\bpostgresql\b/.test(words) && /\bmongodb\b/.test(words))
  const asksWhy = /\b(?:why|reason|instead of|kyun|kyo|kyu)\b/.test(words) || /क्यों/.test(question)
  if (!asksWhy || (!venture && !followsVenture && !architectureQuestion)) return null
  const specific = /\bsupabase\b/.test(words) || /\bpostgresql\b/.test(words)
  const prefix = language === 'hindi' ? 'रितेश ने यह विकल्प व्यक्तिगत रूप से क्यों चुना, इसका कारण पोर्टफोलियो में दर्ज नहीं है। तकनीकी रूप से यह अनुमान है: '
    : language === 'hinglish' ? 'Ritesh ka exact personal reason portfolio mein documented nahi hai. Technical inference: '
      : 'Ritesh’s portfolio does not document his exact personal reason. This is a technical inference: '
  const platform = 'VentureOS needs structured relational data, authentication, row-level security, storage, realtime features and permission-aware retrieval with pgvector. Supabase brings these PostgreSQL-backed capabilities together.'
  const fullStack = 'Next.js supports the full-stack React application, TypeScript helps maintainability and type safety, and Tailwind CSS supports consistent responsive UI development.'
  const mongo = /\bmongodb\b/.test(words) ? ' MongoDB could also work, but some of these capabilities would need separate services and configuration.' : ''
  return { answer: prefix + (specific ? platform : `${fullStack} ${platform}`) + mongo, docs: [byId('ventureos')] }
}

export function combinedFactAnswer(question, language) {
  const facts = requestedFacts(question)
  if (facts.length < 2) return null
  const docs = [...new Set(facts.map(fact => ({ name: 'identity', surname: 'identity', cgpa: 'education',
    college: 'education', degree: 'education', education: 'education', skills: 'skills',
    certifications: 'achievements', contact: 'contact' })[fact]))].map(byId)
  const pieces = {
    english: {
      name: `His full name is ${portfolioProfile.fullName}.`, surname: `His surname is ${portfolioProfile.surname}.`,
      cgpa: `His current CGPA is ${portfolioProfile.currentCgpa}.`, college: `He studies at ${portfolioProfile.college}.`,
      degree: `His degree is ${portfolioProfile.degree}.`,
      education: `He is a final-year ${portfolioProfile.degree} student at ${portfolioProfile.college}.`,
      skills: byId('skills').text, certifications: byId('achievements').text, contact: byId('contact').text,
    },
    hindi: {
      name: `उनका पूरा नाम ${portfolioProfile.fullName} है।`, surname: `उनका उपनाम ${portfolioProfile.surname} है।`,
      cgpa: `उनका वर्तमान CGPA ${portfolioProfile.currentCgpa} है।`, college: `वे ${portfolioProfile.college} में पढ़ते हैं।`,
      degree: `उनकी डिग्री ${portfolioProfile.degree} है।`,
      education: `वे ${portfolioProfile.college} में ${portfolioProfile.degree} के अंतिम वर्ष के छात्र हैं।`,
      skills: hindiAnswers.skills, certifications: hindiAnswers.achievements, contact: hindiAnswers.contact,
    },
    hinglish: {
      name: `Unka poora naam ${portfolioProfile.fullName} hai.`, surname: `Unka surname ${portfolioProfile.surname} hai.`,
      cgpa: `Unka current CGPA ${portfolioProfile.currentCgpa} hai.`, college: `Woh ${portfolioProfile.college} mein padhte hain.`,
      degree: `Unki degree ${portfolioProfile.degree} hai.`,
      education: `Woh ${portfolioProfile.college} mein final-year ${portfolioProfile.degree} student hain.`,
      skills: byId('skills').hi, certifications: byId('achievements').hi, contact: byId('contact').hi,
    },
  }
  return { answer: facts.map(fact => pieces[language][fact]).join(' '), docs }
}

export function projectListAnswer(question, language) {
  const kind = projectListKind(question)
  if (!kind) return null
  const projects = portfolioProjects.filter(project => kind !== 'ai-projects' || aiProjectIds.has(project.id))
  const entries = projects.map((project, index) => {
    const doc = byId(project.id === '3d-gaming' ? 'gaming' : project.id === 'cortexai' ? 'cortex' : project.id)
    const summary = language === 'hindi' ? hindiAnswers[doc.id].split('।')[0] + '।'
      : language === 'hinglish' ? doc.hi.split('.')[0] + '.' : project.description.split('.')[0] + '.'
    return `${index + 1}. ${project.title} — ${summary}`
  })
  const intro = language === 'hindi' ? 'रितेश के प्रोजेक्ट:'
    : language === 'hinglish' ? 'Ritesh ke projects:' : kind === 'ai-projects' ? "Ritesh's AI projects:" : "Ritesh's featured projects:"
  return { answer: `${intro}\n${entries.join('\n')}`, docs: [byId(kind)] }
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
  const recentUser = [...turns].reverse().filter(turn => turn.role === 'user')
  if (/^(?:is there (?:any|one) (?:available|listed)|is (?:one|it) available|can i (?:call|reach) him|what about calling|aur koi (?:hai|number)|kya (?:available|hai))\??$/i.test(question.trim())) {
    for (const turn of recentUser) {
      const prior = score(turn.text)
      if (!prior.length) continue
      if (prior.some(({ doc }) => doc.id === 'contact')) return [knowledge.find(doc => doc.id === 'contact')]
      break
    }
  }
  const direct = score(question)
  if (topProjectsAnswer(question, languageOf(question))) return [byId('ventureos'), byId('videoxtract')]
  if (ventureOsReasonAnswer(question, languageOf(question), turns)) return [byId('ventureos')]
  const namedProject = direct.find(({ doc }) => projectIds.has(doc.id))
  if (namedProject) return [namedProject.doc]
  const listKind = projectListKind(question)
  if (listKind) return [byId(listKind)]
  const facts = requestedFacts(question)
  if (facts.length > 1) return combinedFactAnswer(question, languageOf(question)).docs
  if (isProjectFollowUp(question)) {
    for (const turn of recentUser) {
      const prior = score(turn.text)
      const project = prior.find(({ doc }) => projectIds.has(doc.id))
      if (project) return [project.doc]
      if (prior.length && !isProjectFollowUp(turn.text)) break
    }
  }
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

export function localAnswer(docs, language, question = '') {
  if (!docs.length) return language === 'hindi'
    ? 'मुझे रितेश के पोर्टफोलियो में इसकी पुष्टि नहीं मिली। आप उनसे नीचे दिए गए संपर्क लिंक से पूछ सकते हैं।'
    : language === 'hinglish' ? 'Ritesh ke portfolio mein is baat ki pushti nahi mili. Aap neeche diye gaye contact links se pooch sakte hain.'
      : "I couldn't find that information in Ritesh's portfolio. You can contact him using the links below."
  const doc = docs[0]
  if (doc.id === 'education' && /\b(?:cgpa|gpa|grade)\b/i.test(question)) {
    return language === 'hindi' ? `रितेश का वर्तमान CGPA ${doc.currentCgpa} है।`
      : language === 'hinglish' ? `Ritesh ka current CGPA ${doc.currentCgpa} hai.`
        : `Ritesh's current CGPA is ${doc.currentCgpa}.`
  }
  if (projectIds.has(doc.id)) {
    if (/\bwhy (?:did (?:he|ritesh) (?:choose|use)|were (?:they|these|those) chosen)/i.test(question)) return language === 'english'
      ? `I couldn't verify why Ritesh chose those technologies for ${doc.title}. Its documented stack is ${doc.technologies}`
      : `Ritesh ne ${doc.title} ke liye ye technologies kyun chuni, iski pushti nahi hai. Documented stack: ${doc.technologies}`
    if (/\b(?:challenges?|difficulties|problems? faced)\b/i.test(question)) return language === 'english'
      ? `I couldn't verify which challenges Ritesh personally faced while building ${doc.title}. The repository describes the project, but not his specific challenges.`
      : `${doc.title} banate waqt Ritesh ko kaun si specific challenges aayi, iski pushti nahi hai.`
    if (/\b(?:technologies|technology|tech|stack|tools|frameworks|languages)\b/i.test(question)) return language === 'english'
      ? `${doc.title} uses ${doc.technologies}` : `${doc.title} mein ${doc.technologies} use hue hain.`
    if (/\b(?:architecture|how (?:does|did) (?:it|that) work)\b/i.test(question)) return doc.architecture
    if (/\b(?:simple words|simply)\b/i.test(question)) return language === 'hindi' ? (hindiAnswers[doc.id] || doc.text)
      : language === 'hinglish' ? (doc.hi || doc.text) : doc.text.split('. ')[0] + '.'
    if (/\b(?:tell me more|more|detail)\b/i.test(question)) return doc.text + '\n\n' + doc.architecture
  }
  return docs.map((doc) => language === 'hindi' ? (hindiAnswers[doc.id] || doc.hi || doc.text)
    : language === 'hinglish' ? (doc.hi || doc.text) : doc.text).join('\n\n')
}

// Public, deterministic fallback shared with the browser's offline error path.
export function localFallback(question, history = []) {
  const language = languageOf(question)
  if (isInjection(question)) return {
    answer: 'I can only help with public information about Ritesh’s portfolio.', sources: [], mode: 'local',
  }
  const docs = retrieve(question, history)
  const detail = projectDetailAnswer(question, docs, language)
  const curated = topProjectsAnswer(question, language) || ventureOsReasonAnswer(question, language, history)
    || projectListAnswer(question, language) || combinedFactAnswer(question, language)
  return {
    answer: detail || curated?.answer || localAnswer(docs, language, question),
    sources: sourcesFor(curated?.docs || docs),
    mode: 'local',
  }
}
