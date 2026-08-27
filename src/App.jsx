import React, { useState, useEffect, useRef, createContext } from 'react';
import { useScroll, motion, useSpring, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Define context to share journey status
export const JourneyContext = createContext({
  activeSection: 'home',
  visitedSections: {},
  isRecruiterTrack: false,
  setIsRecruiterTrack: () => {},
});

const STOPS = [
  { id: 'about', label: 'About', stopNumber: '01' },
  { id: 'skills', label: 'Capabilities', stopNumber: '02' },
  { id: 'experience', label: 'Experience', stopNumber: '03' },
  { id: 'projects', label: 'Projects', stopNumber: '04' },
  { id: 'education', label: 'Education', stopNumber: '05' },
  { id: 'contact', label: 'Contact', stopNumber: '06' },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [visitedSections, setVisitedSections] = useState({ home: true });
  const [isRecruiterTrack, setIsRecruiterTrack] = useState(false);
  
  const journeyContainerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: journeyContainerRef,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const indicatorY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px',
      threshold: 0.05,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveSection(id);
          setVisitedSections((prev) => ({
            ...prev,
            [id]: true,
          }));
        }
      });
    }, observerOptions);

    STOPS.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    });

    const heroEl = document.getElementById('home');
    if (heroEl) observer.observe(heroEl);

    return () => observer.disconnect();
  }, []);

  const handleStopClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <JourneyContext.Provider value={{ activeSection, visitedSections, isRecruiterTrack, setIsRecruiterTrack }}>
      <div className="relative min-h-screen bg-black text-gray-200 selection:bg-[#DE322D] selection:text-white font-sans antialiased overflow-x-hidden">
        
        {/* Global Navbar */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Global Journey Scroll Timeline Track (Connects About through Contact) */}
        <div ref={journeyContainerRef} className="relative z-10">
          
          {isRecruiterTrack && (
            <>
              {/* Minimalist Grid Line Track */}
              <div className="absolute top-0 bottom-[100px] left-6 md:left-[10%] -translate-x-1/2 w-[1px] bg-zinc-900/60 pointer-events-none z-0">
                <div className="absolute inset-y-0 left-0 w-0 border-l border-dashed border-zinc-800/80" />
              </div>

              {/* Lit Red Progress Highlight Track */}
              <div className="absolute top-0 bottom-[100px] left-6 md:left-[10%] -translate-x-1/2 w-[1px] pointer-events-none z-10">
                <motion.div 
                  className="w-full bg-[#DE322D] origin-top shadow-[0_0_8px_#DE322D]"
                  style={{ scaleY, height: "100%" }}
                />
              </div>

              {/* Traveling Indicator HUD */}
              <div className="absolute top-0 bottom-[100px] left-6 md:left-[10%] -translate-x-1/2 w-8 pointer-events-none z-30">
                <motion.div 
                  className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                  style={{ top: indicatorY, translateY: "-50%" }}
                >
                  <div className="bg-black border border-[#DE322D]/40 text-[#DE322D] font-mono text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded shadow-lg shadow-black/80 flex items-center space-x-1 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DE322D] animate-pulse" />
                    <span>SYS.LOC</span>
                  </div>
                </motion.div>
              </div>
            </>
          )}

          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </div>

        {/* Desktop Sticky Progress HUD */}
        {isRecruiterTrack && (
          <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end">
            <div className="glass p-4 rounded-xl border border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md space-y-4">
              <div className="text-[10px] text-zinc-500 font-mono font-bold uppercase tracking-widest border-b border-zinc-900 pb-2 mb-1 text-center">
                HUD.timeline
              </div>
              
              <div className="flex flex-col space-y-3">
                {STOPS.map((stop) => {
                  const isActive = activeSection === stop.id;
                  const isVisited = visitedSections[stop.id] || false;
                  
                  return (
                    <button
                      key={stop.id}
                      onClick={() => handleStopClick(stop.id)}
                      className="flex items-center space-x-3 text-left group"
                    >
                      <div className="relative flex items-center justify-center">
                        {isActive && (
                          <span className="absolute w-4 h-4 rounded-full bg-[#DE322D]/20 animate-ping pointer-events-none" />
                        )}
                        
                        <div className={`w-3 h-3 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isActive 
                            ? 'border-[#DE322D] bg-black shadow-[0_0_6px_#DE322D]' 
                            : isVisited 
                              ? 'border-[#DE322D]/50 bg-[#DE322D]/10' 
                              : 'border-zinc-800 bg-transparent'
                        }`}>
                          <div className={`w-1 h-1 rounded-full transition-all duration-300 ${
                            isActive 
                              ? 'bg-[#DE322D]' 
                              : isVisited 
                                ? 'bg-[#DE322D]/60' 
                                : 'bg-zinc-800'
                          }`} />
                        </div>
                      </div>

                      <span className={`text-[10px] font-mono tracking-wider transition-colors duration-300 ${
                        isActive 
                          ? 'text-[#DE322D] font-bold' 
                          : isVisited 
                            ? 'text-zinc-400 group-hover:text-white' 
                            : 'text-zinc-600 group-hover:text-zinc-400'
                      }`}>
                        {stop.stopNumber} · {stop.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Global Footer */}
        <Footer />
      </div>
    </JourneyContext.Provider>
  );
}

export default App;
