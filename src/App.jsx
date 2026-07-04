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
  { id: 'about', label: 'About Me', stopNumber: '01' },
  { id: 'skills', label: 'Skills & Tech', stopNumber: '02' },
  { id: 'experience', label: 'Experience', stopNumber: '03' },
  { id: 'projects', label: 'Projects', stopNumber: '04' },
  { id: 'education', label: 'Education', stopNumber: '05' },
  { id: 'contact', label: 'Contact — Final Stop', stopNumber: '06' },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [visitedSections, setVisitedSections] = useState({ home: true });
  const [isRecruiterTrack, setIsRecruiterTrack] = useState(false);
  
  // Ref for the journey container (from About to Contact) to measure scroll progress
  const journeyContainerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: journeyContainerRef,
    offset: ["start center", "end center"]
  });
  
  // Smooth scroll scale
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  // Compute bus travel position along the road track
  const busY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px', // Trigger when section is in viewport focus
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

    // Observe all stops
    STOPS.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    });

    // Observe Hero section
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
      <div className="relative min-h-screen bg-[#090d16] text-gray-100 selection:bg-emerald-500 selection:text-black">
        
        {/* Global Navbar */}
        <Navbar />

        {/* Sections Assemblies */}
        <Hero />

        {/* Global Journey Scroll Timeline Track (Connects About through Contact) */}
        <div ref={journeyContainerRef} className="relative z-10">
          
          {isRecruiterTrack && (
            <>
              {/* Asphalt Road Track (connects all sections) */}
              <div className="absolute top-0 bottom-[100px] left-6 md:left-[12%] -translate-x-1/2 w-8 bg-[#11131c]/90 border-l border-r border-zinc-800 pointer-events-none z-0 overflow-hidden shadow-2xl">
                {/* Dashed Center lane markings */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0 border-l-2 border-dashed border-amber-500/20" />
                
                {/* Road Asphalt Texture Detail */}
                <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:4px_4px]" />

                {/* Start of Journey label */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-emerald-500/50 uppercase whitespace-nowrap bg-[#090d16] px-2 py-1 rounded border border-emerald-500/10">
                  Journey Begins
                </div>
                
                {/* End of Journey label */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-emerald-500/50 uppercase whitespace-nowrap bg-[#090d16] px-2 py-1 rounded border border-emerald-500/10">
                  Final Stop
                </div>
              </div>

              {/* Lit Progress Road Highlight Track (grows downward as user scrolls) */}
              <div className="absolute top-0 bottom-[100px] left-6 md:left-[12%] -translate-x-1/2 w-8 pointer-events-none z-10 overflow-hidden">
                <motion.div 
                  className="w-full bg-gradient-to-b from-emerald-500/10 via-emerald-500/30 to-indigo-500/15 origin-top"
                  style={{ scaleY, height: "100%" }}
                />
                {/* Glowing lit center dashed lane */}
                <motion.div 
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0 border-l-2 border-dashed border-emerald-400 origin-top shadow-[0_0_8px_#10b981]"
                  style={{ scaleY, height: "100%" }}
                />
              </div>

              {/* Traveling Bus Container */}
              <div className="absolute top-0 bottom-[100px] left-6 md:left-[12%] -translate-x-1/2 w-8 pointer-events-none z-30">
                <motion.div 
                  className="hidden sm:block absolute left-1/2 -translate-x-1/2 pointer-events-none text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.7)]"
                  style={{ top: busY, translateY: "-50%" }}
                >
                  <div className="bg-[#090d16] border-2 border-emerald-400 p-1.5 rounded-lg flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="12" rx="2" />
                      <path d="M4 16h16" />
                      <circle cx="7.5" cy="18.5" r="2.5" fill="#090d16" />
                      <circle cx="16.5" cy="18.5" r="2.5" fill="#090d16" />
                      <path d="M8 8h8" />
                      <path d="M6 12h2" />
                      <path d="M16 12h2" />
                    </svg>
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

        {/* Desktop Sticky Progress Tracker */}
        {isRecruiterTrack && (
          <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end">
            <div className="glass p-5 rounded-2xl shadow-2xl shadow-emerald-950/5 border border-gray-800/80 bg-gray-950/80 backdrop-blur-md space-y-4">
              <div className="text-[10px] text-gray-500 font-mono font-extrabold uppercase tracking-widest border-b border-gray-900 pb-2.5 mb-1 text-center">
                Recruiter Track
              </div>
              
              <div className="flex flex-col space-y-3.5">
                {STOPS.map((stop) => {
                  const isActive = activeSection === stop.id;
                  const isVisited = visitedSections[stop.id] || false;
                  
                  return (
                    <button
                      key={stop.id}
                      onClick={() => handleStopClick(stop.id)}
                      className="flex items-center space-x-3 text-left group"
                    >
                      {/* Glowing Stop Dot */}
                      <div className="relative flex items-center justify-center">
                        {isActive && (
                          <span className="absolute w-4.5 h-4.5 rounded-full bg-emerald-500/20 animate-ping pointer-events-none" />
                        )}
                        
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isActive 
                            ? 'border-emerald-400 bg-[#090d16] shadow-[0_0_8px_#10b981]' 
                            : isVisited 
                              ? 'border-emerald-500/50 bg-emerald-500/10' 
                              : 'border-gray-800 bg-transparent'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                            isActive 
                              ? 'bg-emerald-400' 
                              : isVisited 
                                ? 'bg-emerald-500/60' 
                                : 'bg-gray-800'
                          }`} />
                        </div>
                      </div>

                      {/* Stop Label */}
                      <span className={`text-[11px] font-mono tracking-wider transition-colors duration-300 ${
                        isActive 
                          ? 'text-emerald-400 font-semibold' 
                          : isVisited 
                            ? 'text-gray-400 group-hover:text-white' 
                            : 'text-gray-600 group-hover:text-gray-400'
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
