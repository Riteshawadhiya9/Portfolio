import { portfolioProfile, portfolioProjects } from '../../src/data/portfolioData.mjs'

// Public, curated portfolio facts only. Edit these records when the profile changes.
export const profileLinks = {
  portfolio: 'https://www.riteshawadhiya.me/',
  github: 'https://github.com/Riteshawadhiya9',
  linkedin: 'https://www.linkedin.com/in/ritesh-awadhiya-ba97a23a2/',
  x: 'https://x.com/_RiteshAwadhiya',
}

const records = [
  {
    id: 'identity',
    title: 'Name and surname',
    aliases: ['surname', 'last name', 'first name', 'full name', 'his name', 'candidate name', 'name of candidate', 'name of the candidate', 'who is the candidate', 'who is the student', 'naam', 'unka naam'],
    text: 'The candidate’s full name is ' + portfolioProfile.fullName + '. His first name is ' + portfolioProfile.firstName + ' and his surname is ' + portfolioProfile.surname + '.',
    hi: 'Candidate ka naam ' + portfolioProfile.fullName + ' hai. Unka surname ' + portfolioProfile.surname + ' hai.',
    links: ['portfolio'],
  },
  {
    id: 'profile',
    title: 'Ritesh Awadhiya',
    aliases: ['about ritesh', 'who is ritesh', 'tell me about ritesh', 'profile', 'background', 'introduce', 'kaun hai', 'parichay', 'about him'],
    text: 'Ritesh Awadhiya is a final-year B.Tech Computer Science and Engineering student specializing in AI and ML and a Full-Stack AI Engineer. He builds full-stack applications and explores generative AI, RAG, agentic AI and intelligent automation.',
    hi: 'Ritesh Awadhiya final-year B.Tech CSE (AI & ML) student aur Full-Stack AI Engineer hain. Woh full-stack applications banate hain aur Generative AI, RAG aur intelligent automation explore kar rahe hain.',
    links: ['portfolio', 'github'],
  },
  {
    id: 'education',
    title: 'Education',
    aliases: ['education', 'college', 'degree', 'btech', 'b tech', 'university', 'school', 'study', 'studying', 'padhai', 'institute', 'cgpa', 'gpa', 'grade', 'graduation', 'graduate'],
    text: 'Ritesh is a final-year ' + portfolioProfile.degree + ' student at ' + portfolioProfile.college + ' (' + portfolioProfile.studyPeriod + '). His current CGPA is ' + portfolioProfile.currentCgpa + '. The linked resume PDF still shows 7.5. Ritesh has provided 8.5 as the current CGPA. His resume lists Senior Secondary (2022–2023) and Secondary (2020–2021) at Simran Public School, Maihar, M.P. Board.',
    hi: 'Ritesh ' + portfolioProfile.college + ' mein ' + portfolioProfile.degree + ' ke final-year student hain. Unka course ' + portfolioProfile.studyPeriod + ' hai aur current CGPA ' + portfolioProfile.currentCgpa + ' hai. Linked resume mein abhi 7.5 likha hai.',
    links: ['portfolio', 'resume'],
  },
  {
    id: 'skills',
    title: 'Technical skills',
    aliases: ['skills', 'technical skills', 'technologies', 'technology', 'tech stack', 'stack', 'languages', 'tools', 'programming', 'frameworks', 'kaun si technologies', 'kaunsi technology', 'skills kya'],
    text: 'The resume lists Java, Python (basic), JavaScript (basic), HTML, CSS, React.js, Tailwind CSS, Express.js, Node.js, LangChain, RAG, generative AI, MongoDB and MySQL. Developer tools include VS Code, IntelliJ IDEA, Jupyter Notebook, Postman, Git and GitHub. The portfolio also lists TypeScript, Next.js, Supabase and LangGraph. Project stacks include PostgreSQL, Firebase, Vite, Streamlit, Whisper, Mistral, ChromaDB, Gemini and Tavily.',
    hi: 'Ritesh ki technical skills mein Java, Python aur JavaScript (basic), HTML, CSS, React, Node.js, Express, Tailwind CSS, MongoDB, MySQL, LangChain aur RAG shamil hain. Portfolio mein TypeScript, Next.js, Supabase aur LangGraph bhi listed hain.',
    links: ['portfolio', 'github', 'resume'],
  },
  {
    id: 'ventureos',
    title: 'VentureOS',
    aliases: ['ventureos', 'venture os', 'startup ecosystem', 'founders', 'investors'],
    text: 'VentureOS is a full-stack startup ecosystem connecting founders, investors, mentors and talent. It includes role-based dashboards, startup discovery, recruitment, investor interest tracking, secure document sharing and permission-aware AI retrieval using pgvector. It uses Next.js, TypeScript, Supabase and PostgreSQL. Some AI and payment functionality requires explicit configuration; live payments are not established.',
    hi: 'VentureOS founders, investors, mentors aur talent ko connect karta hai. Ismein role-based dashboards, startup discovery, recruitment, secure document sharing aur permission-aware AI retrieval hain. Kuch AI aur payment features ke liye configuration chahiye.',
    links: ['ventureos'],
  },
  {
    id: 'videoxtract',
    title: 'VideoXtract',
    aliases: ['videoxtract', 'video xtract', 'video assistant', 'whisper', 'wisper', 'chromadb', 'video analysis', 'hindi transcript'],
    text: 'VideoXtract transforms YouTube videos and uploaded media into searchable knowledge. Whisper transcribes audio into text. Mistral summarizes the transcript, and RAG with ChromaDB supports questions, action items and semantic search. Its portfolio stack is Python, Streamlit, LangChain, Whisper and ChromaDB. The resume also describes a similar project named ContextQA.',
    hi: 'VideoXtract videos aur uploaded media ko searchable banata hai. Whisper audio ko text mein convert karta hai. Mistral summary banata hai aur ChromaDB ke saath RAG questions aur search mein madad karta hai.',
    links: ['videoxtract'],
  },
  {
    id: 'gaming',
    title: '3D Gaming Website',
    aliases: ['gaming', '3d gaming', 'game website', 'music player'],
    text: 'The 3D Gaming Website is a React and Vite gaming-themed experience with animated sections, responsive layouts, glowing effects and a music player with playback controls and song switching. It uses Tailwind CSS.',
    hi: '3D Gaming Website React aur Vite par bani gaming-themed website hai. Ismein animations, responsive layouts, glowing effects aur song switching wala music player hai.',
    links: ['gaming', 'gamingLive'],
  },
  {
    id: 'krishiai',
    title: 'KrishiAI',
    aliases: ['krishiai', 'krishi ai', 'agriculture', 'farming', 'farmers', 'crop', 'kisan', 'weather', 'multilingual voice', 'indian languages'],
    text: 'KrishiAI helps farmers identify crop diseases, check local weather and manage farm inventory. The resume lists Gemini 2.5 Flash for crop-image diagnosis, Web Speech API voice support in six Indian languages, Firebase Authentication and Firestore for inventory, and OpenWeatherMap for weather advisories. It uses React, Vite and Tailwind CSS.',
    hi: 'KrishiAI farmers ko crop diseases pehchanne, local weather dekhne aur farm inventory manage karne mein madad karta hai. Resume ke mutabik ismein Gemini 2.5 Flash, chhe Indian languages ke liye voice support, Firebase aur OpenWeatherMap use hote hain.',
    links: ['krishiai'],
  },
  {
    id: 'researchmind',
    title: 'ResearchMind',
    aliases: ['researchmind', 'research mind', 'research assistant', 'tavily', 'critic'],
    text: 'ResearchMind is a multi-agent research assistant with search, reader, writer and critic workflows. It uses Mistral and Tavily to gather information, produce structured reports with sources and evaluate report quality through a Streamlit interface. Its stack includes Python and LangChain.',
    hi: 'ResearchMind ek multi-agent research assistant hai. Search, reader, writer aur critic workflows Mistral aur Tavily se sources collect karke reports banate aur evaluate karte hain.',
    links: ['researchmind'],
  },
  {
    id: 'cortex',
    title: 'Cortex AI',
    aliases: ['cortex', 'learning platform', 'flashcards', 'revision planning'],
    text: 'Cortex AI is an AI learning platform frontend with an interactive assistant interface, notes, flashcards, quizzes, revision planning and knowledge visualization. Its responsive dashboard uses Next.js, TypeScript and Tailwind CSS. These are frontend demo features; backend integrations are not confirmed.',
    hi: 'Cortex AI ka frontend learning dashboard hai jisme assistant interface, notes, flashcards, quizzes aur revision planning ke demo features hain. Backend integrations confirm nahi hain.',
    links: ['cortex'],
  },
  {
    id: 'ai-projects',
    title: 'AI projects',
    aliases: ['ai projects', 'ai project', 'ai work', 'generative ai projects', 'ai portfolio', 'machine learning projects'],
    text: 'Ritesh’s AI projects include VideoXtract for media transcription and RAG Q&A, ResearchMind for multi-agent research, KrishiAI for agriculture assistance, VentureOS for permission-aware retrieval and Cortex AI’s learning dashboard frontend.',
    hi: 'Ritesh ke AI projects mein VideoXtract, ResearchMind, KrishiAI, VentureOS aur Cortex AI shamil hain. Ye media search, research, agriculture aur learning jaise use cases cover karte hain.',
    links: ['portfolio', 'github'],
  },
  {
    id: 'contact',
    title: 'Contact',
    aliases: ['contact', 'email', 'reach', 'linkedin', 'connect', 'how can i talk', 'sampark', 'kaise contact'],
    text: 'You can email Ritesh at ritesh26.dev@gmail.com, use the contact form on his portfolio, or connect on LinkedIn and GitHub.',
    hi: 'Aap Ritesh ko ritesh26.dev@gmail.com par email kar sakte hain, ya portfolio, LinkedIn aur GitHub se connect kar sakte hain.',
    links: ['email', 'portfolio', 'linkedin', 'github'],
  },
  {
    id: 'resume-email',
    title: 'Email listed on the resume',
    aliases: ['resume email', 'email in resume', 'email on resume', 'resume email address', 'email mentioned in resume', 'email mentioned on resume', 'resume contact email'],
    text: 'The email address listed on Ritesh’s resume is riteshawadhiya723@gmail.com.',
    hi: 'Ritesh ke resume mein diya email address riteshawadhiya723@gmail.com hai.',
    links: ['portfolio'],
  },
  {
    id: 'internships',
    title: 'Internships',
    aliases: ['internship', 'internships', 'hiring', 'available', 'hire', 'opportunity', 'opportunities', 'job', 'intern', 'naukri'],
    text: 'Ritesh is a final-year student focused on full-stack and AI engineering. His current internship availability is not confirmed here. Please reach out through his portfolio or LinkedIn to discuss opportunities.',
    hi: 'Ritesh final-year student hain aur full-stack aur AI engineering par focused hain. Internship availability confirm karne ke liye unse portfolio ya LinkedIn par contact karein.',
    links: ['portfolio', 'linkedin'],
  },
  {
    id: 'resume',
    title: 'Resume and development experience',
    aliases: ['resume', 'cv', 'career summary', 'professional experience', 'development experience', 'years of experience', 'years experience', 'work experience', 'job experience', 'experience'],
    text: 'Ritesh is a final-year B.Tech CSE (AI & ML) student at Technocrats Institute of Technology and Science, Bhopal. His current CGPA is 8.5. His resume presents him as an entry-level candidate and does not list years of professional software-development experience. It shows hands-on project work in full-stack development, AI, transcription, RAG, agriculture and multilingual voice assistance.',
    hi: 'Ritesh Technocrats Institute of Technology and Science, Bhopal mein final-year B.Tech CSE (AI & ML) student hain aur unka current CGPA 8.5 hai. Resume mein professional software-development ke years nahi diye gaye; ismein unke full-stack aur AI projects ka experience dikhaya gaya hai.',
    links: ['portfolio', 'github'],
  },
  {
    id: 'achievements',
    title: 'Certifications and achievements',
    aliases: ['certification', 'certifications', 'certificate', 'certificates', 'achievement', 'achievements', 'oracle', 'servicenow', 'cmdb', 'csdm', 'leetcode', 'codechef', 'hackerrank'],
    text: 'The linked resume lists ServiceNow Certified Implementation Specialist – Data Foundations (CMDB and CSDM), Oracle Cloud Infrastructure AI Foundations Associate, 350+ LeetCode problems, and 2-star achievements on CodeChef and HackerRank. These are the figures listed in the resume.',
    hi: 'Resume mein ServiceNow Certified Implementation Specialist – Data Foundations (CMDB aur CSDM), Oracle Cloud Infrastructure AI Foundations Associate, 350+ LeetCode problems aur CodeChef aur HackerRank par 2-star achievements listed hain.',
    links: ['resume', 'github'],
  },
  {
    id: 'school',
    title: 'School education',
    aliases: ['school name', 'which school', 'school did', 'senior secondary', 'secondary education', 'class 10', 'class 12', 'simran public school', 'schooling'],
    text: 'Ritesh completed Senior Secondary in 2022–2023 and Secondary in 2020–2021 at Simran Public School, Maihar, M.P. Board.',
    hi: 'Ritesh ne Simran Public School, Maihar, M.P. Board se Senior Secondary 2022–2023 aur Secondary 2020–2021 mein complete ki.',
    links: ['resume'],
  },
  {
    id: 'coursework',
    title: 'Coursework and soft skills',
    aliases: ['coursework', 'core subjects', 'subjects', 'data structures', 'object oriented programming', 'cloud computing', 'soft skills', 'strengths', 'adaptability', 'time management'],
    text: 'The resume lists Data Structures and Algorithms, Object-Oriented Programming and Cloud Computing as core coursework. It lists problem solving, adaptability, resilience, time management and collaboration as soft skills.',
    hi: 'Resume mein Data Structures and Algorithms, OOP aur Cloud Computing coursework hai. Soft skills mein problem solving, adaptability, resilience, time management aur collaboration hain.',
    links: ['resume'],
  },
  {
    id: 'career',
    title: 'Career objective',
    aliases: ['career objective', 'career goal', 'career goals', 'career summary', 'looking for a job', 'entry level', 'career focus'],
    text: 'Ritesh is seeking an entry-level opportunity to build scalable and intelligent solutions. His stated focus is programming, problem solving, data-driven systems and continued learning in a growth-oriented organization.',
    hi: 'Ritesh entry-level opportunity mein scalable aur intelligent solutions par kaam karna chahte hain. Unka focus programming, problem solving aur data-driven systems par hai.',
    links: ['resume', 'portfolio'],
  },
  {
    id: 'contextqa',
    title: 'ContextQA',
    aliases: ['contextqa', 'context qa', 'resume video project'],
    text: 'The resume describes ContextQA as a video and audio analysis platform. It accepts YouTube URLs and local files, uses OpenAI Whisper for transcription and Mistral through LangChain for summaries, action items and key decisions. A RAG Q&A engine uses ChromaDB and Hugging Face embeddings to search transcripts. The listed stack includes Python, Streamlit and Sarvam AI.',
    hi: 'Resume mein ContextQA video aur audio ko transcribe aur summarize karta hai. Whisper transcription, Mistral summaries aur ChromaDB ke saath RAG questions ke liye use hota hai.',
    links: ['resume'],
  },
  {
    id: 'project-list',
    title: 'Portfolio projects',
    aliases: ['all projects', 'project list', 'list of projects', 'what projects', 'which projects', 'portfolio projects', 'his projects', 'projects has he built'],
    text: 'The portfolio lists ' + portfolioProjects.map(project => project.title).join(', ') + '.',
    hi: 'Portfolio mein ' + portfolioProjects.map(project => project.title).join(', ') + ' projects listed hain.',
    links: ['portfolio', 'github'],
  },

]

// Project cards and assistant answers share the portfolio's project data.
export const knowledge = records.map(record => {
  const project = portfolioProjects.find(item => item.id === record.id || (record.id === 'gaming' && item.id === '3d-gaming'))
  if (!project) return record
  return {
    ...record,
    text: project.description + ' ' + record.text + ' Technologies: ' + project.technologies.join(', ') + '.',
  }
})

export const publicLinks = {
  ...profileLinks,
  resume: 'https://www.riteshawadhiya.me/Ritesh_Awadhiya_.pdf',
  email: 'mailto:ritesh26.dev@gmail.com',
  ventureos: portfolioProjects.find(project => project.id === 'ventureos').links.github,
  videoxtract: portfolioProjects.find(project => project.id === 'videoxtract').links.github,
  gaming: portfolioProjects.find(project => project.id === '3d-gaming').links.github,
  gamingLive: portfolioProjects.find(project => project.id === '3d-gaming').links.live,
  krishiai: portfolioProjects.find(project => project.id === 'krishiai').links.github,
  researchmind: portfolioProjects.find(project => project.id === 'researchmind').links.github,
  cortex: portfolioProjects.find(project => project.id === 'cortexai').links.github,
}

// Hindi answers are curated separately from the Romanized Hinglish variants.
export const hindiAnswers = {
  profile: 'रितेश अवधिया B.Tech CSE (AI एवं ML) के अंतिम वर्ष के छात्र और Full-Stack AI Engineer हैं। वे फुल-स्टैक ऐप बनाते हैं और Generative AI, RAG तथा ऑटोमेशन पर काम खोज रहे हैं।',
  education: 'रितेश Technocrats Institute of Technology and Science, भोपाल में B.Tech CSE (AI एवं ML) के अंतिम वर्ष के छात्र हैं। उनकी पढ़ाई 2023–2027 की है। वर्तमान CGPA 8.5 है।',
  skills: 'रितेश की पोर्टफोलियो स्किल्स में Java, JavaScript, TypeScript, Python, React, Next.js, Node.js, डेटाबेस और Git शामिल हैं। वे RAG और मल्टी-एजेंट वर्कफ़्लो भी सीख रहे हैं।',
  ventureos: 'VentureOS संस्थापकों, निवेशकों, मेंटर्स और प्रतिभाओं को जोड़ता है। इसमें रोल-आधारित डैशबोर्ड, भर्ती, सुरक्षित दस्तावेज़ साझा करना और अनुमति-आधारित AI खोज शामिल हैं। कुछ सुविधाओं के लिए कॉन्फ़िगरेशन ज़रूरी है।',
  videoxtract: 'VideoXtract YouTube और अपलोड किए गए मीडिया को खोज योग्य बनाता है। इसमें Whisper ट्रांसक्रिप्शन, Mistral सारांश और ChromaDB के साथ RAG आधारित सवाल-जवाब हैं।',
  gaming: '3D Gaming Website React और Vite पर बनी गेमिंग वेबसाइट है। इसमें एनिमेशन, चमकते प्रभाव और गाने बदलने वाला म्यूज़िक प्लेयर है।',
  krishiai: 'KrishiAI फसल रोग पहचानने, स्थानीय मौसम देखने और कृषि इन्वेंटरी संभालने में मदद करता है। इसमें Gemini AI, बहुभाषी वॉइस असिस्टेंट और Firebase लॉगिन हैं।',
  researchmind: 'ResearchMind एक मल्टी-एजेंट रिसर्च असिस्टेंट है। यह Mistral और Tavily से जानकारी जुटाकर स्रोतों सहित रिपोर्ट बनाता और उसकी गुणवत्ता जाँचता है।',
  cortex: 'Cortex AI का लर्निंग डैशबोर्ड असिस्टेंट, नोट्स, फ्लैशकार्ड, क्विज़ और रिविज़न प्लानिंग के डेमो दिखाता है। बैकएंड इंटीग्रेशन की पुष्टि नहीं हुई है।',
  'ai-projects': 'रितेश के AI प्रोजेक्ट्स में VideoXtract, ResearchMind, KrishiAI, VentureOS और Cortex AI का लर्निंग फ्रंटएंड शामिल हैं।',
  contact: 'आप रितेश को ritesh26.dev@gmail.com पर ईमेल कर सकते हैं या उनके पोर्टफोलियो, LinkedIn और GitHub से जुड़ सकते हैं।',
  internships: 'रितेश अंतिम वर्ष के छात्र हैं। उनकी वर्तमान इंटर्नशिप उपलब्धता की पुष्टि नहीं हुई है। अवसरों के लिए LinkedIn या पोर्टफोलियो से संपर्क करें।',
  achievements: 'रिज़्यूमे में Oracle Cloud Infrastructure AI Foundations Associate और ServiceNow Certified Implementation Specialist – Data Foundations (CMDB और CSDM) प्रमाणपत्र दर्ज हैं। इसमें 350+ LeetCode समस्याएँ और 2-स्टार CodeChef तथा HackerRank उपलब्धियाँ भी दर्ज हैं। वर्तमान स्थिति अलग हो सकती है।',
}
