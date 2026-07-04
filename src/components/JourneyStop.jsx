import React, { useContext } from 'react';
import { JourneyContext } from '../App';

export default function JourneyStop({ id, label, stopNumber }) {
  const { activeSection, visitedSections, isRecruiterTrack } = useContext(JourneyContext);
  const isActive = activeSection === id;
  const isVisited = visitedSections[id] || false;

  if (!isRecruiterTrack) return null;

  return (
    <div className="absolute left-6 md:left-[12%] -translate-x-1/2 -top-20 flex items-end z-20 pointer-events-none select-none h-28">
      
      {/* Streetlight (casts amber glow off to the side) */}
      <div className="absolute left-8 bottom-0 flex flex-col items-center">
        {/* Curved metal pole */}
        <div className={`w-8 h-20 border-t-2 border-r-2 rounded-tr-xl transition-colors duration-500 ${
          isActive ? 'border-amber-400/40' : 'border-zinc-800'
        }`} />
        
        {/* Lamp head casting amber light */}
        <div className={`w-2.5 h-1.5 rounded-b -mt-20 mr-8 transition-all duration-500 ${
          isActive 
            ? 'shadow-[0_0_12px_#f59e0b] bg-amber-300' 
            : 'bg-amber-800/30'
        }`} />
        
        {/* Glowing Light Cone */}
        {isActive && (
          <div className="w-20 h-32 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-amber-500/5 to-transparent absolute -top-20 -left-12 rounded-full blur-[3px] pointer-events-none" />
        )}
      </div>

      {/* Bus Stop Sign Assembly */}
      <div className="flex flex-col items-center">
        {/* Sign Placard */}
        <div className={`w-9 h-11 rounded-lg border flex flex-col items-center justify-between py-1 px-0.5 transition-all duration-500 ${
          isActive 
            ? 'bg-[#0a0f1d] border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.35)] text-emerald-400' 
            : isVisited 
              ? 'bg-[#090d16] border-emerald-600/40 text-emerald-500/60' 
              : 'bg-zinc-950 border-zinc-800 text-zinc-600'
        }`}>
          {/* Small Bus SVG inside placard */}
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="3" y="6" width="18" height="12" rx="2" />
            <path d="M4 18h2" />
            <path d="M18 18h2" />
            <circle cx="7.5" cy="18.5" r="1.5" fill="currentColor" />
            <circle cx="16.5" cy="18.5" r="1.5" fill="currentColor" />
            <path d="M8 10h8" />
          </svg>
          <span className="text-[7px] font-extrabold font-mono tracking-tighter shrink-0">STOP {stopNumber}</span>
        </div>
        
        {/* Signpost Pole */}
        <div className={`w-0.5 h-12 transition-colors duration-500 ${
          isActive ? 'bg-emerald-500' : isVisited ? 'bg-emerald-600/50' : 'bg-zinc-800'
        }`} />
      </div>

      {/* Stop Sign Label (slides and lights up) */}
      <div className={`ml-8 mb-10 whitespace-nowrap hidden sm:block transition-all duration-500 font-mono tracking-widest text-[10px] sm:text-xs ${
        isActive 
          ? 'opacity-100 translate-x-0 text-emerald-400 font-bold' 
          : isVisited 
            ? 'opacity-50 translate-x-0 text-gray-400' 
            : 'opacity-10 translate-x-2 text-gray-700'
      }`}>
        STOP {stopNumber}: {label.toUpperCase()}
      </div>
      
    </div>
  );
}
