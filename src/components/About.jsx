import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Mail, Phone, Calendar, Briefcase, GraduationCap } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function About() {
  const { isRecruiterTrack } = useContext(JourneyContext);

  const infoItems = [
    { icon: <MapPin className="h-4.5 w-4.5 text-[#DE322D]" />, label: 'Location', value: 'Pune, Maharashtra' },
    { icon: <Mail className="h-4.5 w-4.5 text-[#DE322D]" />, label: 'Email', value: 'yogeshharale118@gmail.com', href: 'mailto:yogeshharale118@gmail.com' },
    { icon: <Phone className="h-4.5 w-4.5 text-[#DE322D]" />, label: 'Phone', value: '+91 8010678454', href: 'tel:+918010678454' },
    { icon: <Calendar className="h-4.5 w-4.5 text-[#DE322D]" />, label: 'Availability', value: 'Immediate' },
  ];

  const counters = [
    { value: '100%', title: 'Success Score', desc: 'Verified delivery quality across all projects.' },
    { value: '4+ Yrs', title: 'Tech Journey', desc: 'Deep academic & practical programming focus.' },
    { value: '50+', title: 'Coins Cached', desc: 'Real-time CoinGecko pipeline synchronization.' },
    { value: '500K+', title: 'Data Nodes', desc: 'Large datasets aggregated in Spark/Databricks.' }
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden bg-black border-b border-zinc-900/60">
      {/* Journey Stop Checkpoint */}
      <JourneyStop id="about" label="About Me" stopNumber="01" />

      {/* Ambient background glows */}
      <div className="absolute right-0 top-1/4 w-[35rem] h-[35rem] bg-glow-red rounded-full opacity-60 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center space-x-2 text-[#DE322D] font-mono text-[10px] uppercase tracking-widest mb-3">
            <span>[01]</span>
            <span>Who I Am</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
            Building Scalable Architectures & <br />
            Performance-First Interfaces.
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Left Column: Minimal Profile Container */}
          <div className="lg:col-span-5 flex justify-start w-full">
            <div className="relative group max-w-[340px] w-full">
              {/* Outer border glow */}
              <div className="absolute -inset-1 rounded bg-[#DE322D] opacity-10 blur group-hover:opacity-20 transition duration-700" />
              
              <div className="relative rounded overflow-hidden bg-zinc-950 border border-zinc-900 p-4">
                <div className="w-full bg-black rounded p-6 border border-zinc-900/60 flex flex-col items-center justify-center relative">
                  
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:12px_12px] pointer-events-none" />
                  
                  <div className="w-24 h-24 rounded bg-zinc-950 border border-zinc-900 flex items-center justify-center text-[#DE322D] mb-6 relative">
                    <User className="h-12 w-12" />
                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-black border border-zinc-900 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE322D]" />
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-0.5">Yogesh A. Harale</h3>
                  <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest mb-4">Pune, Maharashtra</p>
                  
                  {/* Quick status box */}
                  <div className="px-4 py-2.5 rounded bg-zinc-950 border border-zinc-900/60 text-center w-full">
                    <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-widest mb-0.5 font-mono">Academic Status</span>
                    <span className="text-xs font-semibold text-white uppercase tracking-wider">MCA (2024 - Present)</span>
                  </div>

                  <div className="mt-4 flex space-x-2.5 w-full">
                    <div className="flex-1 px-2 py-2 rounded bg-zinc-950/40 text-center text-[10px] text-zinc-400 border border-zinc-900/60 font-mono uppercase">
                      <GraduationCap className="h-4 w-4 mx-auto mb-1 text-[#DE322D]" />
                      SPPU
                    </div>
                    <div className="flex-1 px-2 py-2 rounded bg-zinc-950/40 text-center text-[10px] text-zinc-400 border border-zinc-900/60 font-mono uppercase">
                      <Briefcase className="h-4 w-4 mx-auto mb-1 text-zinc-500" />
                      Intern
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio details */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider font-sans leading-snug">
              Specialized in backend efficiency, reliable caching strategies, and responsive systems.
            </h3>
            
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
              I am a Full Stack Java Developer skilled in designing scalable architectures, building efficient data workflows, and developing dynamic user interfaces. I love taking complex backend challenges and translating them into robust systems, using tools like Java and Spring Boot, alongside React and Tailwind CSS for client-side interfaces.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
              During my recent internship at MyndNova Solutions, I gained valuable experience working with big data technologies like Databricks and Apache Spark to optimize pipelines, and integrated AI recommendation models. I prioritize performance, maintainability, and clean code principles in all my projects.
            </p>

            {/* Core Info list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-zinc-900">
              {infoItems.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <div className="p-2.5 rounded bg-zinc-950 border border-zinc-900 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block uppercase font-mono tracking-widest">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="text-xs text-zinc-300 hover:text-[#DE322D] transition-colors font-medium">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-300 font-medium">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Stodio Counter Grid Section */}
        <div className="border-t border-zinc-900 pt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {counters.map((cnt, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight uppercase">
                    {cnt.value.split(/([0-9+]+)/).map((part, pIdx) => 
                      /\d|\+/.test(part) ? part : <span key={pIdx} className="text-[#DE322D] text-2xl font-bold ml-0.5">{part}</span>
                    )}
                  </span>
                </div>
                <div className="w-8 h-[1px] bg-zinc-800" />
                <div className="space-y-1">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#DE322D] font-bold">{cnt.title}</h4>
                  <p className="text-xs text-zinc-500 leading-normal font-light">{cnt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
