import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {lazy, Suspense} from 'react';

const HeroScene = lazy(()=>
  import('./components/HeroScene.jsx')
);
import {motion, useReducedMotion} from 'framer-motion';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';

const titleContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3
    }
  }
};

const titleLine = {
  hidden: {
    y: '110%',
    opacity: 0
  },
  visible:{
    y:'0%',
    opacity: 1,
    transition:{
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function App() {

  const reduceMotion = useReducedMotion();
  return (
    <main className="app">

      {/* NAVIGATION */}
      <Navbar />

      {/* HERO */}
      <section id="home" className="hero container">

        <div className="hero-meta mono">
          <span>PORTFOLIO / 2026</span>
          <span>INDEPENDENT DEVELOPER — INDIA</span>
        </div>

        <div className="hero-layout">

          <div className="hero-copy">
            <div className="availability mono">
              <span className="availability-dot"></span>
              OPEN TO OPPORTUNITIES
            </div>

            <motion.h1
              className="hero-title"
              variants={titleContainer}
              initial={reduceMotion?false:"hidden"}
              animate="visible"
            >
              <span className="title-mask">
                <motion.span variants={titleLine}>
                  I CREATE
                </motion.span>
              </span>

              <span className="title-mask">
                <motion.span variants={titleLine}>
                  DIGITAL
                </motion.span>
              </span>

              <span className="title-mask">
                <motion.span
                  className="orange"
                  variants={titleLine}
                >
                  REALITIES.
                </motion.span>
              </span>
            </motion.h1>

            <motion.p 
              className="hero-description"
              variants={fadeUp}
              initial={reduceMotion?false:"hidden"}
              animate="visible"
            >
              I'm Vikesh K, a MERN Stack Developer turning
              ideas into meaningful digital experiences
              through code and creativity.
            </motion.p>

            <motion.a
             href="#work"
             className="hero-cta"
             initial={reduceMotion?false:{
              opacity: 0,
              y: 20
             }}
             animate={{
              opacity: 1,
              y: 0
             }}
             transition={{
              duration: 0.8,
              delay: reduceMotion?0:0.8
             }}
             whileHover={reduceMotion?undefined:{scale: 1.04}}
             whileTap={reduceMotion?undefined:{scale: 0.96}}
            >
              <span>EXPLORE MY WORK</span>
              <span className="cta-arrow">↗</span>
            </motion.a>
          </div>

          {/* VISUAL PLACEHOLDER */}
          <div className="hero-art">
            
            <div className="art-grid"></div>

            <motion.div
              className="scene-container"
              initial={reduceMotion?false:{
                opacity: 0,
                scale: 0.85
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                duration: 1.5,
                delay: reduceMotion?0:0.4,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <Suspense
                fallback={
                  <div className="scene-loader mono">
                    <span className="loader-spinner"></span>
                    INITIALIZING 3D EXPERIENCE...
                  </div>
                }
              >
                <HeroScene />
              </Suspense>
            </motion.div>

            <div className="art-caption mono">
              OBJECT 001 - DIGITAL MATTER
            </div>

            <div className="art-number mono">
              VK / 26
            </div>
          </div>

        </div>

        <div className="hero-footer mono">
          <span>DESIGN MINDS. BUILD FUTURES.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>

      <Projects />

      <About />

      <Experience />

      <Skills />

      <Contact />

      <Footer />

    </main>
  );
}

export default App;