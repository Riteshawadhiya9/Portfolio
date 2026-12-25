import React, { useEffect, useState } from "react";
import { motion, scale, transform } from "framer-motion";
import { useMemo } from "react";
import { FaGithub, FaXTwitter, FaLinkedin } from 'react-icons/fa6'
import { CustomDiscord, CustomInstagram, CustomTiktok, CustomPortfolio, CustomEmail } from '../components/icons/CustomSocialIcons'
import avatar480 from "../assets/avatar-480.webp";
import avatar800 from "../assets/avatar-800.webp";
import avatar1024 from "../assets/avatar-1024.webp";
import { portfolioProfile } from "../data/portfolioData.mjs";


const social = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com/_RiteshAwadhiya" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/ritesh-awadhiya-ba97a23a2/" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/Riteshawadhiya9" },
  { Icon: CustomPortfolio, label: "Portfolio", href: "https://codolio.com/profile/Riteshawadhiya" },
]

const glowVarient = {
  initial: { scale: 1, y : 0, filter : "drop-shadow( 0 0 0 rgba(0,0,0,0))"},
  hover : {
    scale: 1.2 , y : -3,
    filter : "drop-shadow( 0 0 8px rgba(13,88,204,0.9)) drop-shadow( 0 0 18px rgba(16 , 185, 129 , 0.8))",
    transition : {type : "spring", stiffness : 300, damping : 15}
  },
  tap : {scale: 0.9, transition : { duration: 0.08}}
}

const Home = () => {
  const roles = useMemo(() => ["Full-Stack AI Engineer", "Generative AI Enthusiast", "RAG Developer", "AI Engineering Student", "Full-Stack Developer"], []);

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

useEffect(()=>{
  const current = roles[index];
  const timeout = setTimeout(()=>{
    if(!deleting && subIndex < current.length) setSubIndex(v => v+1);
    else if(!deleting && subIndex === current.length) setTimeout(()=> setDeleting(true),1300);
    else if(deleting && subIndex > 0) setSubIndex(v => v-1);
    else if(deleting && subIndex === 0){
      setDeleting(false);
      setIndex(p => (p+1) % roles.length);
    }
    
  }, deleting ? 40 : 60);
  return () => clearTimeout(timeout);
}, [index, subIndex, deleting, roles])

  return (
    <section
      id="home"
      className="w-full min-h-screen relative bg-black overflow-hidden"
    >

      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] md:blur-[150px] animate-pulse"></div>

        <div className="absolute bottom-0 right-0 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] md:blur-[150px] animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 min-h-screen w-full max-w-7xl mx-auto px-4 sm:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">

        <div className="flex flex-col justify-center min-w-0 text-center lg:text-left relative">

          <div className="w-full mx-auto lg:mx-0 max-w-[48rem]">
            <motion.div 
            className='mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide min-h-[1.6rem]'

            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            
            >
              <span>
                {roles[index].substring(0, subIndex)}
              </span>
              <span className='inline-block w-[2px] ml-1 bg-white animate-pulse align-middle'
              style={{height:"1em"}}
              ></span>
            </motion.div>

            <motion.h2 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#1cd8d2] drop-shadow-lg'
            
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration:1 }}

            >Hello, I'm <span className='text-white font-bold text-4xl sm:text-5xl xl:text-7xl'>{portfolioProfile.fullName}</span></motion.h2>

            <motion.p 
             className='mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0'
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration:0.8, delay: 0.5 }}
            >
              Final-year B.Tech CSE (AI & ML) student and Full-Stack AI Engineer building modern web applications, intelligent AI systems and automation workflows using full-stack development and Generative AI.
            </motion.p>

            <motion.div className='mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6'
            
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration:0.8, delay: 0.8 }}

            >
              <a href="#projects" className="px-6 py-3 rounded-full font-medium text-lg text-white bg-gradient-to-r from-[#1cd8d2] via-[#00a7a1] to-[#1cd8d2] shadow-lg hover:scale-105 transition-all">View My Work</a>

              <a href="/Ritesh_Awadhiya_.pdf" download className="px-6 py-3 rounded-full text-lg font-medium text-black bg-white hover:bg-gray-200 shadow-lg hover:scale-105 transition-all">My Resume</a>
            </motion.div>

            <div className='mt-10 flex gap-5 text-2xl md:text-3xl justify-center lg:justify-start '>
              {social.map(({ Icon, label, href }) => (
                <motion.a 
                href={href}
                key={label}
                target={href.startsWith('mailto:') ? undefined : "_blank"}
                title={label === 'Email Ritesh' ? 'Email Ritesh' : undefined}
                aria-label={label}
                rel="noopener noreferrer"
                variants={glowVarient}
                initial="initial"
                animate="initial"
                whileHover="hover"
                whileTap="tap"
                className="text-gray-300"
                >
                  <Icon/>
                </motion.a>
              ))}
            </div>

          </div>

        </div>


        <div className="relative hidden lg:flex items-center justify-center min-w-0">

          {/* <div
          className='absolute top-1/2 -translate-y-1/2 pointer-events-none'
          style={{
            right : "1px" , width : "min(12vw, 200px)" , height : "min(20vw, 350px)" , borderRadius: "30%",
            filter : "blur(25px)" , opacity : 0.15,
            background : "conic-gradient(from 0deg, #1cd8d2 , #00bf8f , #302b63 , #1cd8d2)"
          }}
          /> */}


          <motion.img src={avatar800} srcSet={`${avatar480} 480w, ${avatar800} 800w, ${avatar1024} 1024w`}
          sizes="(min-width: 1024px) 45vw, 100vw" width="1024" height="1536"
          fetchPriority="high" decoding="async" alt="Ritesh Awadhiya"
          
          className='w-full object-contain select-none pointer-events-none'
          style = {{
            maxWidth: "600px", maxHeight: "75vh"
          }}

          initial={{ opacity: 0, y: 40 , scale : 0.98}}
          animate={{ opacity: 1, y: 0,  scale: 1 }}
          transition={{ duration:0.8, delay: 0.2 }}
          whileInView={{
            y: [0, -20, 0],
            transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          />
        </div>

      </div>
    </section>
  );
};

export default Home;
