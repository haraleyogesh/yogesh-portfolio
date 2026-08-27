import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, LineChart, PlayCircle, Layers, Monitor } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function Projects() {
  const { isRecruiterTrack } = useContext(JourneyContext);
  
  const projects = [
    {
      title: 'CryptoPulse',
      description: 'Real-time cryptocurrency market dashboard built with React, Flask, and MongoDB. Features live price tracking for 50 coins via CoinGecko API, search/sort/filter, historical price charts (7d/30d/1y), and a persistent watchlist. Implements resilient caching with a stale-while-revalidate fallback strategy and transparent cache-status indicators to gracefully handle third-party API rate limits.',
      tags: ['React', 'Flask', 'MongoDB', 'CoinGecko API', 'Tailwind CSS', 'Recharts'],
      github: 'https://github.com/haraleyogesh/Cryptocurrency-Market-Board',
      live: 'https://cryptocurrency-market-board.vercel.app',
      icon: <LineChart className="h-5 w-5 text-[#DE322D]" />,
      image: '/cryptopulse.png',
      mockup: (
        <svg className="w-full h-full text-red-500/10" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="4" fill="#09090b"/>
          <line x1="20" y1="50" x2="280" y2="50" stroke="#18181b" strokeWidth="1"/>
          <line x1="20" y1="85" x2="280" y2="85" stroke="#18181b" strokeWidth="1"/>
          <line x1="20" y1="120" x2="280" y2="120" stroke="#18181b" strokeWidth="1"/>
          <path d="M 20 120 Q 60 70 100 95 T 180 55 T 240 85 T 280 40" fill="none" stroke="#DE322D" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: 'YouTube UI Clone',
      description: 'A responsive visual clone of the YouTube homepage and video player layout. Features modular component structure, optimized image loading, and client-side routing.',
      tags: ['React', 'Tailwind CSS', 'React Router', 'Lucide Icons'],
      github: '#',
      live: '#',
      icon: <PlayCircle className="h-5 w-5 text-[#DE322D]" />,
      mockup: (
        <svg className="w-full h-full text-red-500/10" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="4" fill="#09090b"/>
          <rect x="0" y="0" width="45" height="160" fill="#020202"/>
          <rect x="8" y="15" width="29" height="6" rx="1" fill="#18181b"/>
          <rect x="8" y="30" width="29" height="6" rx="1" fill="#18181b"/>
          <rect x="45" y="0" width="255" height="25" fill="#020202"/>
          <rect x="60" y="40" width="65" height="40" rx="2" fill="#18181b"/>
          <rect x="140" y="40" width="65" height="40" rx="2" fill="#18181b"/>
          <rect x="220" y="40" width="65" height="40" rx="2" fill="#18181b"/>
        </svg>
      )
    },
    {
      title: 'Nike Landing Page',
      description: 'A rich product showcase page with dynamic scroll animations. Focuses on premium typography, parallax effects, and smooth layout entry transitions.',
      tags: ['React', 'GSAP Animation', 'Vanilla CSS', 'Tailwind'],
      github: '#',
      live: '#',
      icon: <Layers className="h-5 w-5 text-[#DE322D]" />,
      mockup: (
        <svg className="w-full h-full text-red-500/10" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="4" fill="#09090b"/>
          <path d="M 0 160 L 180 0 L 300 0 L 300 160 Z" fill="#020202" opacity="0.4"/>
          <text x="35" y="85" fill="#18181b" fontSize="56" fontWeight="bold" fontFamily="sans-serif" opacity="0.3">NIKE</text>
          <path d="M 70 85 C 100 85 130 55 170 55 C 200 55 240 75 250 85 C 230 115 170 120 120 120 C 95 120 75 100 70 85 Z" stroke="#DE322D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      )
    },
    {
      title: 'Interactive Portfolio',
      description: 'The personal website you are looking at right now! Complete with smooth section scroll hooks, Framer Motion layout animations, and optimized SEO metadata.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion', 'SEO Opts'],
      github: '#',
      live: '#',
      icon: <Monitor className="h-5 w-5 text-[#DE322D]" />,
      mockup: (
        <svg className="w-full h-full text-red-500/10" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="4" fill="#09090b"/>
          <rect x="0" y="0" width="300" height="20" fill="#020202"/>
          <circle cx="12" cy="10" r="3" fill="#DE322D"/>
          <rect x="25" y="35" width="120" height="8" rx="1.5" fill="#DE322D" opacity="0.6"/>
          <rect x="25" y="50" width="150" height="5" rx="1" fill="#18181b"/>
          <rect x="205" y="35" width="70" height="70" rx="4" fill="#020202" stroke="#18181b"/>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 16 },
    },
  };

  return (
    <section id="projects" className="py-28 relative overflow-hidden bg-black border-b border-zinc-900/60">
      {/* Journey Stop Checkpoint */}
      <JourneyStop id="projects" label="Projects" stopNumber="04" />

      {/* Ambient background glows */}
      <div className="absolute left-1/3 top-1/4 w-[35rem] h-[35rem] bg-glow-red rounded-full opacity-40 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center space-x-2 text-[#DE322D] font-mono text-[10px] uppercase tracking-widest mb-3">
            <span>[04]</span>
            <span>Selected Work</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
            Featured Cases & <br />
            Engineering Projects.
          </h2>
        </div>

        {/* Projects Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-zinc-950/40 border border-zinc-900 flex flex-col rounded overflow-hidden hover:border-[#DE322D]/40 transition-all duration-300 shadow-xl"
            >
              
              {/* Graphic Mockup Area */}
              <div className="relative aspect-[16/9] w-full bg-black border-b border-zinc-900/60 overflow-hidden flex items-center justify-center group">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-102">
                  {proj.image ? (
                    <img 
                      src={proj.image} 
                      alt={proj.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://raw.githubusercontent.com/haraleyogesh/Cryptocurrency-Market-Board/main/cryptopulse-thumbnail.png";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 bg-black">
                      <div className="w-full h-full max-w-[280px] sm:max-w-[320px]">
                        {proj.mockup}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Project details */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded bg-black border border-zinc-900 text-[#DE322D]">
                      {proj.icon}
                    </div>
                    <h3 className="font-bold text-sm sm:text-base uppercase tracking-wider text-white">
                      {proj.title}
                    </h3>
                  </div>
                  
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light font-sans">
                    {proj.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] px-2.5 py-1 rounded bg-black border border-zinc-900/60 text-zinc-500 font-mono uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-900/60 text-[10px] font-mono uppercase tracking-widest">
                    <a
                      href={proj.github}
                      onClick={(e) => {
                        if (proj.github === '#') e.preventDefault();
                      }}
                      className="flex items-center space-x-1.5 text-zinc-500 hover:text-white transition-colors"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>Code Repository</span>
                    </a>
                    
                    <a
                      href={proj.live}
                      onClick={(e) => {
                        if (proj.live === '#') e.preventDefault();
                      }}
                      className="flex items-center space-x-1.5 text-[#DE322D] hover:text-red-500 font-semibold"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
