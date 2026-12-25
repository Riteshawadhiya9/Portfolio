// Summaries of the linked repository READMEs. Personal motivations are unconfirmed.
export const projectDetails = {
  ventureos: {
    readmeNotes: 'The README describes Supabase Auth, RLS, Storage, Realtime and pgvector. Admin access requires trusted provisioning and TOTP MFA. Production deployment and live payments are unsupported. External Copilot processing is opt-in.',
    problem: 'VentureOS addresses fragmented startup discovery, recruitment, mentorship and private document sharing across founders, investors, mentors and talent.',
    flow: 'Next.js pages, actions and routes use Supabase Auth and PostgreSQL policies with row-level security. Authorized routes issue short-lived signed Storage URLs. Realtime supports live updates, and pgvector supports permission-aware retrieval. Copilot processing requires explicit configuration. Production payments are unsupported.',
  },
  videoxtract: {
    readmeNotes: 'The README describes local Whisper transcription, sentence-transformer embeddings, ChromaDB indexing and Mistral analysis. Streamlit and CLI are documented. FFmpeg and model downloads are prerequisites. Mistral requires an API key.',
    problem: 'VideoXtract makes long videos and audio easier to review and search by turning transcripts into summaries, action items and contextual answers.',
    flow: 'YouTube URLs or uploaded files are processed with yt-dlp and FFmpeg. Whisper converts speech to text. Transcript chunks are embedded and indexed in ChromaDB, then relevant chunks are retrieved for Mistral to answer questions. LangChain coordinates the pipeline and Streamlit provides the interface.',
  },
  krishiai: {
    readmeNotes: 'The README recommends Vercel deployment. Firebase provides authentication and Firestore storage. ImgBB, OpenRouter and OpenWeatherMap require configuration. The voice interface uses Web Speech API.',
    problem: 'KrishiAI brings crop disease guidance, local weather and farm inventory into one interface for farmers.',
    flow: 'The React app sends uploaded leaf images through ImgBB and uses Gemini via OpenRouter for structured diagnosis. OpenWeatherMap supplies local weather, Web Speech API supports voice interaction, and Firebase Auth and Firestore handle sign-in and inventory. The README names Gemini 2.0 Flash while the older resume lists 2.5 Flash.',
  },
  researchmind: {
    readmeNotes: 'The README documents Streamlit and CLI use with Mistral and Tavily API keys. Database-backed research history and a REST API wrapper are listed as future work.',
    problem: 'ResearchMind automates gathering and synthesizing web information into reports with sources and a quality review.',
    flow: 'A search agent uses Tavily, a reader extracts page content with BeautifulSoup, a Mistral writer drafts the report, and a critic evaluates it. LangChain and LangGraph organize the workflow, with Streamlit and CLI interfaces.',
  },
  cortex: {
    problem: 'Cortex AI organizes learning activities through a responsive frontend with an assistant, notes, flashcards, quizzes and revision planning.',
    flow: 'The documented frontend uses Next.js, TypeScript and Tailwind CSS. The dashboard demonstrates learning tools and knowledge visualization. Backend integrations are unconfirmed.',
  },
  gaming: {
    readmeNotes: 'The README describes three audio tracks, single-tap play or pause and double-tap song switching. Vite supports local development and production builds. Browser autoplay restrictions can require a click.',
    problem: 'The 3D Gaming Website presents an interactive gaming themed experience with responsive sections, animation and music controls.',
    flow: 'React components render the sections, Vite handles the build, and Tailwind CSS and PostCSS style the interface. App state controls play, pause and song switching.',
  },
}
