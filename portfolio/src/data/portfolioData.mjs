// Shared by the portfolio cards and the assistant's knowledge base.
export const portfolioProfile = {
  fullName: 'Ritesh Awadhiya',
  firstName: 'Ritesh',
  surname: 'Awadhiya',
  role: 'Full-Stack AI Engineer',
  college: 'Technocrats Institute of Technology and Science, Bhopal',
  degree: 'B.Tech Computer Science and Engineering (AI & ML)',
  studyPeriod: '2023–2027',
  currentCgpa: '8.5',
}

export const portfolioProjects = [
  {
    id: "ventureos",
    title: "VentureOS",
    description: "A full-stack startup ecosystem connecting founders, investors, mentors and talent. It includes role-based dashboards, startup discovery, recruitment workflows, secure document sharing and permission-aware AI knowledge retrieval.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    links: {
      github: "https://github.com/Riteshawadhiya9/VentureOS",
      live: "https://ventureos-26.vercel.app/",
    },
  },
  {
    id: "videoxtract",
    title: "VideoXtract",
    description: "An AI-powered video and audio analysis platform that transforms YouTube videos and uploaded media into searchable knowledge. It uses Whisper for transcription, Mistral for summarization and RAG with ChromaDB for context-aware Q&A, action item extraction and semantic search.",
    technologies: ["Python", "Streamlit", "LangChain", "Whisper", "Chroma"],
    links: { github: "https://github.com/Riteshawadhiya9/VideoXtract----AI-Video-Assistant" },
  },
  {
    id: "3d-gaming",
    title: "3D Gaming Website",
    description: "An interactive gaming-themed web experience built with React and Vite. It features animated sections, responsive layouts, glowing visual effects and an integrated music player with playback controls and song switching.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    links: {
      github: "https://github.com/Riteshawadhiya9/3D_Gaming_Website",
      live: "https://redefine-gaming26.netlify.app/",
    },
  },
  {
    id: "krishiai",
    title: "KrishiAI",
    description: "An AI-powered agriculture platform designed to help farmers identify crop diseases, access localized weather information and manage farm inventories. It integrates Gemini AI, multilingual voice assistance and Firebase authentication with an interactive 3D interface.",
    technologies: ["React", "Firebase", "Gemini", "Tailwind CSS"],
    links: {
      github: "https://github.com/Riteshawadhiya9/Krishi-AI",
      live: "https://krishi-ai-aman.vercel.app/",
    },
  },
  {
    id: "researchmind",
    title: "ResearchMind",
    description: "A multi-agent AI research assistant that automates web research through specialized search, reader, writer and critic workflows. It uses Mistral and Tavily to gather information, generate structured reports with sources and evaluate report quality through a Streamlit interface.",
    technologies: ["Python", "LangChain", "LangGraph", "Mistral", "Streamlit"],
    links: { github: "https://github.com/Riteshawadhiya9/Multi-Agent-Research-Assistant" },
  },
  {
    id: "cortexai",
    title: "Cortex AI",
    description: "An AI learning platform with an interactive assistant interface, notes, flashcards, quizzes, revision planning and knowledge visualization. Its frontend helps students organize learning activities through a responsive dashboard built with Next.js, TypeScript and Tailwind CSS.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: { github: "https://github.com/Riteshawadhiya9/CortexAI" },
  },
];

