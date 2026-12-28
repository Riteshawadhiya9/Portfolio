<div align="center">

# Ritesh Awadhiya

### Full-Stack AI Engineer · B.Tech CSE (AI & ML)

**A responsive portfolio for my work in full-stack engineering and practical AI.**

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-20C9B7?style=for-the-badge&logo=vercel&logoColor=white)](https://www.riteshawadhiya.me/)
[![GitHub](https://img.shields.io/badge/GitHub-Riteshawadhiya9-171515?style=for-the-badge&logo=github)](https://github.com/Riteshawadhiya9)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/ritesh-awadhiya-ba97a23a2/)

*Modern web experiences, useful AI tools and a little motion along the way.*

</div>

---

## Welcome

I’m **Ritesh Awadhiya**, a final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I build full-stack applications and explore Generative AI, retrieval-augmented generation, agentic workflows and intelligent automation.

This repository contains the source for my portfolio website. It brings together my profile, skills, selected projects and a portfolio assistant that answers questions about my work.

## Explore the portfolio

| Area | What you’ll find |
| --- | --- |
| **Home** | Intro animation, rotating engineering roles, profile links and résumé access |
| **About** | Education, focus areas and a professional introduction |
| **Skills & Tools** | An 18-card overview of languages, frameworks and AI tools |
| **Projects** | Six featured projects, technology badges, repository links and available demos |
| **AI Assistant** | Questions about my education, skills, projects and public contact details |
| **Contact** | An EmailJS form and links to my professional profiles |

The site uses a dark navy palette with cyan and emerald accents, responsive cards, animated star layers and reduced-motion support. Project images load as visitors scroll.

## Featured projects

<table>
  <tr>
    <td width="50%">
      <a href="https://ventureos-26.vercel.app/"><img src="portfolio/src/assets/project-previews/ventureos.webp" alt="VentureOS portfolio preview" width="100%" /></a>
      <strong><a href="https://ventureos-26.vercel.app/">VentureOS</a></strong><br />
      A startup ecosystem with role-based dashboards, discovery, recruitment, secure document sharing and permission-aware AI retrieval.<br />
      <sub>Next.js · TypeScript · Supabase · PostgreSQL</sub>
    </td>
    <td width="50%">
      <a href="https://github.com/Riteshawadhiya9/VideoXtract----AI-Video-Assistant"><img src="portfolio/src/assets/project-previews/videoxtract.webp" alt="VideoXtract portfolio preview" width="100%" /></a>
      <strong><a href="https://github.com/Riteshawadhiya9/VideoXtract----AI-Video-Assistant">VideoXtract</a></strong><br />
      Turns video and audio into searchable knowledge with Whisper transcription, Mistral summaries and ChromaDB retrieval.<br />
      <sub>Python · Streamlit · LangChain · Whisper · ChromaDB</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://redefine-gaming26.netlify.app/"><img src="portfolio/src/assets/project-previews/3d-gaming.webp" alt="3D Gaming Website portfolio preview" width="100%" /></a>
      <strong><a href="https://redefine-gaming26.netlify.app/">3D Gaming Website</a></strong><br />
      An animated gaming-themed experience with glowing visuals, responsive sections and a music player.<br />
      <sub>React · Vite · Tailwind CSS</sub>
    </td>
    <td width="50%">
      <a href="https://krishi-ai-aman.vercel.app/"><img src="portfolio/src/assets/project-previews/krishiai.webp" alt="KrishiAI portfolio preview" width="100%" /></a>
      <strong><a href="https://krishi-ai-aman.vercel.app/">KrishiAI</a></strong><br />
      An agriculture platform for crop disease guidance, local weather and farm inventory, with AI and voice features.<br />
      <sub>React · Firebase · Gemini · Tailwind CSS</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://github.com/Riteshawadhiya9/Multi-Agent-Research-Assistant"><img src="portfolio/src/assets/project-previews/researchmind.webp" alt="ResearchMind portfolio preview" width="100%" /></a>
      <strong><a href="https://github.com/Riteshawadhiya9/Multi-Agent-Research-Assistant">ResearchMind</a></strong><br />
      A multi-agent research workflow that gathers sources, drafts structured reports and reviews report quality.<br />
      <sub>Python · LangChain · LangGraph · Mistral · Tavily · Streamlit</sub>
    </td>
    <td width="50%">
      <a href="https://github.com/Riteshawadhiya9/CortexAI"><img src="portfolio/src/assets/project-previews/cortexai.webp" alt="Cortex AI portfolio preview" width="100%" /></a>
      <strong><a href="https://github.com/Riteshawadhiya9/CortexAI">Cortex AI</a></strong><br />
      A responsive learning-platform frontend for notes, flashcards, quizzes, revision planning and knowledge visualization.<br />
      <sub>Next.js · TypeScript · Tailwind CSS</sub>
    </td>
  </tr>
</table>

*Descriptions follow the portfolio and available repository documentation. Cortex AI is described as frontend functionality where backend work is unconfirmed.*

## Website architecture

```mermaid
flowchart LR
    Visitor[Visitor] --> Site[React portfolio]
    Site --> Home[Home and profile]
    Site --> Skills[Skills and tools]
    Site --> Projects[Project cards and demos]
    Site --> Contact[EmailJS contact form]
    Site --> Chat[Portfolio assistant]
    Chat --> API[Vercel /api/chat]
    API --> Validate[Validate request and origin]
    Validate --> Facts[Curated portfolio knowledge]
    Facts --> Local[Local FAQ response]
    Facts --> Optional[Optional configured AI provider]
    Optional -->|available| Answer[Grounded response]
    Optional -->|unavailable| Local
    Local --> Answer
    Answer --> Chat
```

## Assistant request flow

The assistant works in local FAQ mode by default. When an eligible provider is configured, the server can use selected public context for a grounded response. Provider errors fall back to local answers.

- The browser posts to the same-origin `/api/chat` endpoint.
- The server validates the origin and request, then retrieves relevant public facts.
- Bounded session history helps resolve follow-up questions. Conversations are not stored in a database.
- Provider configuration stays on the server. Unknown questions receive a safe answer.
- Production uses the canonical portfolio origin. Preview accepts only explicitly configured HTTPS origins.

```mermaid
sequenceDiagram
    actor Visitor
    participant UI as Portfolio chat
    participant API as /api/chat
    participant KB as Curated FAQ
    participant AI as Optional provider
    Visitor->>UI: Ask about a project
    UI->>API: Question and short session history
    API->>API: Validate origin and request
    API->>KB: Retrieve matching public facts
    alt Local answer is sufficient
        KB-->>API: Curated response
    else Provider is enabled and eligible
        API->>AI: Minimized question and selected context
        alt Provider answers
            AI-->>API: Grounded response
        else Provider is unavailable
            API->>KB: Use local fallback
            KB-->>API: Curated response
        end
    end
    API-->>UI: Answer and approved source links
    UI-->>Visitor: Display response
```

See the [assistant setup and security notes](portfolio/server/assistant/README.md) before changing server configuration. Never put provider keys in a `VITE_` variable or commit environment files.

## Built with

| Part | Tools |
| --- | --- |
| Frontend | React 19, Vite 7, Tailwind CSS 4 |
| Motion and icons | Framer Motion, React Icons |
| Contact form | EmailJS Browser |
| Chat API | Node.js Vercel Function with a Vite development middleware |
| Checks | Node.js test runner, ESLint |
| Image delivery | Responsive WebP project and profile images |
| Deployment | Vercel, with a Netlify function adapter also present |

## Run locally

**Requirements:** Node.js 20.19+ or 22.12+, and npm.

```bash
git clone https://github.com/Riteshawadhiya9/Portfolio.git
cd Portfolio/portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173/).

The portfolio and local assistant work without AI provider keys. To configure the contact form, create a private `.env` in `portfolio/` with your EmailJS values:

```dotenv
VITE_SERVICE_ID=your_emailjs_service_id
VITE_TEMPLATE_ID=your_emailjs_template_id
VITE_PUBLIC_KEY=your_emailjs_public_key
```

For local assistant configuration, use `portfolio/server/.env` and its [example file](portfolio/server/.env.example). Do not commit either environment file. External AI is opt-in.

## Project map

```text
Portfolio/
├── README.md                       # This project guide
└── portfolio/
    ├── api/chat.mjs                # Vercel chat function entry
    ├── server/assistant/           # FAQ, retrieval, provider and API logic
    ├── public/                     # Static files and résumé
    ├── src/
    │   ├── assets/                 # Profile and project imagery
    │   ├── components/             # Navigation, chat, motion and player
    │   ├── data/
    │   │   └── portfolioData.mjs   # Shared profile and project card data
    │   └── sections/               # Home, About, Skills, Projects and Contact
    ├── netlify/                    # Netlify chat function adapter
    ├── vercel.json                 # Vercel build and function settings
    └── package.json                # Scripts and dependencies
```

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot reload and local chat middleware |
| `npm test` | Run assistant tests with mocked provider requests |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Serve the built frontend locally |

## Update project details

Project card titles, descriptions, badges, GitHub URLs and live demos are in `src/data/portfolioData.mjs`. Update this file to change card content and links. Project preview images are in `src/assets/project-previews/`.

Assistant profile facts are maintained in `server/assistant/knowledge.mjs` and project-specific details in `server/assistant/projectDetails.mjs`. Keep claims factual and label technical inferences clearly.

## Find me

- **Portfolio:** [riteshawadhiya.me](https://www.riteshawadhiya.me/)
- **GitHub:** [@Riteshawadhiya9](https://github.com/Riteshawadhiya9)
- **LinkedIn:** [Ritesh Awadhiya](https://www.linkedin.com/in/ritesh-awadhiya-ba97a23a2/)
- **Email:** [ritesh26.dev@gmail.com](mailto:ritesh26.dev@gmail.com)
- **Codolio:** [codolio.com/profile/Riteshawadhiya](https://codolio.com/profile/Riteshawadhiya)

<div align="center">

---

**Thanks for visiting.**
*Made with care by Ritesh Awadhiya.*

</div>
