import React from 'react'
import Navbar from './components/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { lazy, Suspense } from 'react'
import CustomCursor from './components/CustomCursor'
import IntroAnimation from './components/IntroAnimation'
import MusicPlayer from './components/MusicPlayer'
import RiteshAssistant from './components/RiteshAssistant'
import ShootingStars from './components/ShootingStars'
import { useState } from 'react'

const ParticlesBackground = lazy(() => import('./components/ParticlesBackground'))

const App = () => {

  const [introDone, setIntroDone] = useState(false);

  return (

    <>
    {!introDone && <IntroAnimation onFinish={()=> setIntroDone(true)}/>}

    <div className='relative gradient text-white' inert={!introDone}>

    <CustomCursor/>
    <ShootingStars/>
    <MusicPlayer/>
    <RiteshAssistant/>
    {introDone && <Suspense fallback={null}><ParticlesBackground/></Suspense>}

     <Navbar/>
     <Home/>
     <About/>
     <Skills/>
     <Projects/>
     {/* <Experience/>
     <Testimonials/> */}
     <Contact/>
     <Footer/>
    </div>

    </>
  )
}

export default App

