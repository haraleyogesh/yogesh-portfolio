import React, { useContext } from 'react';
import { JourneyContext } from '../App';

export default function JourneyStop({ id, label, stopNumber }) {
  const { activeSection, visitedSections, isRecruiterTrack } = useContext(JourneyContext);
  const isActive = activeSection === id;
  const isVisited = visitedSections[id] || false;

  if (!isRecruiterTrack) return null;

  return (
    <div className="absolute left-6 md:left-[10%] -translate-x-1/2 -top-16 flex items-center z-20 pointer-events-none select-none h-16">
      {/* Node Dot */}
      <div className="relative flex items-center justify-center">
        {isActive && (
          <span className="absolute w-4 h-4 rounded-full bg-[#DE322D]/35 animate-ping" />
        )}
        <div className={`w-2.5 h-2.5 rounded-full border transition-all duration-500 ${
          isActive 
            ? 'border-[#DE322D] bg-[#DE322D]' 
            : isVisited 
              ? 'border-[#DE322D]/60 bg-[#DE322D]/30' 
              : 'border-zinc-800 bg-black'
        }`} />
      </div>

      {/* Label Text */}
      <div className={`ml-6 mb-0.5 whitespace-nowrap transition-all duration-500 font-mono tracking-widest text-[9px] uppercase ${
        isActive 
          ? 'opacity-100 translate-x-0 text-[#DE322D] font-bold' 
          : isVisited 
            ? 'opacity-50 translate-x-0 text-zinc-400' 
            : 'opacity-10 translate-x-1.5 text-zinc-700'
      }`}>
        {stopNumber} · {label}
      </div>
    </div>
  );
}
