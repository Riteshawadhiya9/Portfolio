import React from "react";
import ParticlesBackground from "../components/ParticlesBackground";
import { motion, useReducedMotion } from "framer-motion";
import ProjectMotionSurface from "../components/ProjectMotionSurface";
import ProjectPlaceholder from "../assets/project-placeholder.svg";

// Replace a project's image with an imported screenshot when available.
const projectsData = [
  {
    id: "ventureos",
    image: ProjectPlaceholder,
    title: "VentureOS",
    description: "A full-stack startup ecosystem connecting founders, investors, mentors and talent. It includes role-based dashboards, startup discovery, recruitment workflows, secure document sharing and permission-aware AI knowledge retrieval.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    links: { github: "https://github.com/Riteshawadhiya9/VentureOS" },
  },
  {
    id: "videoxtract",
    image: ProjectPlaceholder,
    title: "VideoXtract",
    description: "An AI-powered video and audio analysis platform that transforms YouTube videos and uploaded media into searchable knowledge. It uses Whisper for transcription, Mistral for summarization and RAG with ChromaDB for context-aware Q&A, action item extraction and semantic search.",
    technologies: ["Python", "Streamlit", "LangChain", "Whisper", "Chroma"],
    links: { github: "https://github.com/Riteshawadhiya9/VideoXtract----AI-Video-Assistant" },
  },
  {
    id: "3d-gaming",
    image: ProjectPlaceholder,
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
    image: ProjectPlaceholder,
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
    image: ProjectPlaceholder,
    title: "ResearchMind",
    description: "A multi-agent AI research assistant that automates web research through specialized search, reader, writer and critic workflows. It uses Mistral and Tavily to gather information, generate structured reports with sources and evaluate report quality through a Streamlit interface.",
    technologies: ["Python", "LangChain", "LangGraph", "Mistral", "Streamlit"],
    links: { github: "https://github.com/Riteshawadhiya9/Multi-Agent-Research-Assistant" },
  },
  {
    id: "cortexai",
    image: ProjectPlaceholder,
    title: "Cortex AI",
    description: "An AI learning platform with an interactive assistant interface, notes, flashcards, quizzes, revision planning and knowledge visualization. Its frontend helps students organize learning activities through a responsive dashboard built with Next.js, TypeScript and Tailwind CSS.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: { github: "https://github.com/Riteshawadhiya9/CortexAI" },
  },
];

// Projects Section
const Projects = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="min-h-screen w-full py-32 px-6 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      <ParticlesBackground />

      {/* Animated Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#1cd8d2]/20 via-[#00bf8f]/20 to-[#1cd8d2]/20 opacity-30 blur-[100px] animate-pulse" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-cyan-600/20 via-teal-600/20 to-cyan-600/20 opacity-30 blur-[100px] animate-pulse delay-700" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-20">
          <motion.h2
            className="text-4xl sm:text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#1cd8d2] mb-10"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: false }}
          >
            Projects
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false }}
          ></motion.p>
        </div>

        {/* Projects Grid - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:auto-rows-fr lg:grid-cols-3 gap-6 justify-items-center w-full">
          {projectsData
            .filter((project) => project.title)
            .map((project, index) => (
              <motion.div
                key={project.id}
                className="w-full"
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: reducedMotion ? 0 : (index % 3) * 0.07 }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <ProjectMotionSurface>
                  <ProjectCard
                    image={project.image}
                    title={project.title}
                    description={project.description}
                    technologies={project.technologies}
                    links={project.links}
                    number={index + 1}
                  />
                </ProjectMotionSurface>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

// Project Card Component
const ProjectCard = ({
  image,
  title,
  description,
  technologies,
  links,
  number,
}) => {
  return (
    <motion.div
      className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/30 flex flex-col group relative"
      initial={{ borderColor: "rgba(6, 182, 212, 0.2)" }}
      whileHover={{ borderColor: "rgba(0, 191, 143, 0.6)" }}
    >
      <div
        className="absolute top-2 left-2 bg-slate-800/50 text-cyan-400 text-xs font-bold px-2 py-1 rounded-full z-10"
        style={{ textShadow: "0 0 8px rgba(28, 216, 210, 0.8)" }}
      >
        {number}
      </div>
      {/* Project Image Container */}
      <div className="h-40 bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden relative flex-shrink-0">
        {image ? (
          <motion.img
            src={image}
            alt={image === ProjectPlaceholder ? "Screenshot coming soon" : title}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
            initial={{ scale: 1 }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              [Image goes here]
            </motion.div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
      </div>

      {/* Project Info */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <motion.h3
          className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {title || "[Project Title]"}
        </motion.h3>

        {/* Description */}
        <motion.p
          className="text-gray-300 text-sm leading-relaxed mb-3 flex-grow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {description || "[Project description goes here]"}
        </motion.p>

        {/* Technologies */}
        <motion.div
          className="mb-3 flex flex-wrap content-start gap-1 md:min-h-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {technologies && technologies.length > 0 ? (
            technologies.map((tech, index) => (
              <motion.span
                key={index}
                className="px-2 py-0.5 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 border border-cyan-400/40 rounded-full text-xs font-medium text-cyan-300 hover:border-cyan-300 hover:bg-cyan-500/30 transition-all"
                whileHover={{ scale: 1.05 }}
              >
                {tech}
              </motion.span>
            ))
          ) : (
            null
          )}
        </motion.div>

        {/* Links */}
        <motion.div
          className="flex gap-2 mt-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {links && links.github ? (
            <motion.a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 border border-slate-600 hover:border-cyan-400/50 rounded-lg transition-all font-medium text-xs text-white flex-1 text-center"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              GitHub
            </motion.a>
          ) : (
            <button
              disabled
              className="px-3 py-1.5 bg-slate-700/30 border border-slate-600 rounded-lg text-xs text-slate-600 cursor-not-allowed flex-1"
            >
              GitHub
            </button>
          )}
          {links && links.live ? (
            <motion.a
              href={links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 rounded-lg transition-all font-bold text-xs text-white flex-1 text-center"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              Live Site
            </motion.a>
          ) : (
            <button
              disabled
              className="px-3 py-1.5 bg-cyan-600/30 rounded-lg text-xs text-cyan-300/50 cursor-not-allowed flex-1"
            >
              Live Site
            </button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Projects;
