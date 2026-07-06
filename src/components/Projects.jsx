import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, Code2, LineChart, PlayCircle, Layers, Monitor } from 'lucide-react';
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
      icon: <LineChart className="h-6 w-6 text-emerald-400" />,
      image: '/cryptopulse.png',
      // Premium inline SVG mockup showing a mini dashboard line chart
      mockup: (
        <svg className="w-full h-full text-emerald-500/20" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="8" fill="#0d1321"/>
          {/* Header */}
          <rect x="15" y="15" width="80" height="12" rx="4" fill="#1f2937"/>
          <circle cx="270" cy="21" r="6" fill="#10b981" fillOpacity="0.8"/>
          <circle cx="285" cy="21" r="6" fill="#1f2937"/>
          {/* Grid lines */}
          <line x1="20" y1="50" x2="280" y2="50" stroke="#1f2937" strokeWidth="1"/>
          <line x1="20" y1="85" x2="280" y2="85" stroke="#1f2937" strokeWidth="1"/>
          <line x1="20" y1="120" x2="280" y2="120" stroke="#1f2937" strokeWidth="1"/>
          {/* Chart Line */}
          <path d="M 20 120 Q 60 70 100 95 T 180 55 T 240 85 T 280 40" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round"/>
          <path d="M 20 120 Q 60 70 100 95 T 180 55 T 240 85 T 280 40 L 280 140 L 20 140 Z" fill="url(#chartGlow)" opacity="0.15"/>
          <defs>
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981"/>
              <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      title: 'YouTube UI Clone',
      description: 'A responsive visual clone of the YouTube homepage and video player layout. Features modular component structure, optimized image loading, and routes.',
      tags: ['React', 'Tailwind CSS', 'React Router', 'Lucide Icons'],
      github: '#',
      live: '#',
      icon: <PlayCircle className="h-6 w-6 text-emerald-400" />,
      mockup: (
        <svg className="w-full h-full text-rose-500/20" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="8" fill="#0d1321"/>
          {/* Sidebar */}
          <rect x="0" y="0" width="45" height="160" fill="#111827"/>
          <rect x="8" y="15" width="29" height="8" rx="2" fill="#1f2937"/>
          <rect x="8" y="32" width="29" height="8" rx="2" fill="#1f2937"/>
          <rect x="8" y="49" width="29" height="8" rx="2" fill="#1f2937"/>
          {/* Top Bar */}
          <rect x="45" y="0" width="255" height="30" fill="#111827"/>
          <rect x="90" y="7" width="100" height="16" rx="8" fill="#1f2937"/>
          {/* Videos Grid */}
          <rect x="60" y="45" width="65" height="40" rx="4" fill="#1f2937"/>
          <circle cx="70" cy="95" r="6" fill="#1f2937"/>
          <rect x="82" y="91" width="40" height="8" rx="2" fill="#1f2937"/>

          <rect x="140" y="45" width="65" height="40" rx="4" fill="#1f2937"/>
          <circle cx="150" cy="95" r="6" fill="#1f2937"/>
          <rect x="162" y="91" width="40" height="8" rx="2" fill="#1f2937"/>

          <rect x="220" y="45" width="65" height="40" rx="4" fill="#1f2937"/>
          <circle cx="230" cy="95" r="6" fill="#1f2937"/>
          <rect x="242" y="91" width="40" height="8" rx="2" fill="#1f2937"/>
        </svg>
      )
    },
    {
      title: 'Nike Landing Page',
      description: 'A rich product showcase page with dynamic scroll animations. Focuses on premium typography, parallax effects, and smooth layout entry transitions.',
      tags: ['React', 'GSAP Animation', 'Vanilla CSS', 'Tailwind'],
      github: '#',
      live: '#',
      icon: <Layers className="h-6 w-6 text-emerald-400" />,
      mockup: (
        <svg className="w-full h-full text-indigo-500/20" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="8" fill="#0d1321"/>
          {/* Diagonal design shape */}
          <path d="M 0 160 L 180 0 L 300 0 L 300 160 Z" fill="#1f2937" opacity="0.4"/>
          {/* Main big text outline in background */}
          <text x="35" y="85" fill="#374151" fontSize="56" fontWeight="bold" fontFamily="sans-serif" opacity="0.3">NIKE</text>
          {/* Nike shoe abstract outline SVG */}
          <path d="M 70 85 C 100 85 130 55 170 55 C 200 55 240 75 250 85 C 230 115 170 120 120 120 C 95 120 75 100 70 85 Z" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <path d="M 120 80 C 140 80 180 95 200 95" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 2"/>
        </svg>
      )
    },
    {
      title: 'Interactive Portfolio',
      description: 'The personal website you are looking at right now! Complete with smooth section scroll hooks, Framer Motion layout animations, and optimized SEO meta metadata.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion', 'SEO Opts'],
      github: '#',
      live: '#',
      icon: <Monitor className="h-6 w-6 text-emerald-400" />,
      mockup: (
        <svg className="w-full h-full text-teal-500/20" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="160" rx="8" fill="#0d1321"/>
          {/* Top Bar */}
          <rect x="0" y="0" width="300" height="24" fill="#111827"/>
          <circle cx="15" cy="12" r="4" fill="#10b981"/>
          <rect x="40" y="8" width="200" height="8" rx="4" fill="#1f2937"/>
          {/* Hero mockup layout */}
          <rect x="25" y="45" width="120" height="10" rx="3" fill="#10b981" opacity="0.7"/>
          <rect x="25" y="60" width="160" height="6" rx="2" fill="#1f2937"/>
          <rect x="25" y="70" width="140" height="6" rx="2" fill="#1f2937"/>
          
          <rect x="25" y="90" width="45" height="14" rx="4" fill="#10b981"/>
          <rect x="75" y="90" width="45" height="14" rx="4" fill="#1f2937"/>

          {/* Right side graphic card */}
          <rect x="205" y="45" width="70" height="70" rx="8" fill="#111827" stroke="#1f2937"/>
          <circle cx="240" cy="72" r="14" fill="#1f2937"/>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 16 },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#090d16]">
      {/* Journey Stop Pin */}
      <JourneyStop id="projects" label="Projects" stopNumber="04" />

      {/* Glow orbits */}
      <div className="absolute left-1/3 top-1/4 w-[35rem] h-[35rem] bg-glow-indigo rounded-full opacity-40 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>My Creations</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Featured Projects
          </motion.h2>
          <div className="w-12 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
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
              className="group glass flex flex-col rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl"
            >
              
              {/* Graphic Mockup Area */}
              <div className="relative aspect-[16/9] w-full bg-[#070b12] border-b border-gray-900 overflow-hidden flex items-center justify-center group-hover:bg-[#060910] transition-colors duration-300">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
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
                    <div className="w-full h-full flex items-center justify-center p-6">
                      <div className="max-w-[280px] sm:max-w-[320px]">
                        {proj.mockup}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Project details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-emerald-400">
                      {proj.icon}
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl text-white group-hover:text-emerald-400 transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {proj.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] px-2.5 py-1 rounded bg-gray-900/60 border border-gray-800/80 text-gray-400 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-900 text-xs">
                    <a
                      href={proj.github}
                      onClick={(e) => {
                        if (proj.github === '#') e.preventDefault();
                      }}
                      className="flex items-center space-x-1.5 text-gray-500 hover:text-emerald-400 transition-colors font-medium"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>Code Repository</span>
                    </a>
                    
                    <a
                      href={proj.live}
                      onClick={(e) => {
                        if (proj.live === '#') e.preventDefault();
                      }}
                      className="flex items-center space-x-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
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
