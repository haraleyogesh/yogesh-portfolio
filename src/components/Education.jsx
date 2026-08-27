import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function Education() {
  const { isRecruiterTrack } = useContext(JourneyContext);
  
  const educationList = [
    {
      degree: 'Master of Computer Application (MCA)',
      institution: 'Savitribai Phule Pune University',
      duration: '2024 – Pursuing',
      grade: 'In Progress',
      details: 'Focusing on advanced algorithms, enterprise application development, cloud architectures, and machine learning structures.',
    },
    {
      degree: 'Bachelor of Computer Science (BCS)',
      institution: 'Shivaji University, Kolhapur',
      duration: '2020 – 2023',
      grade: 'CGPA 8.43',
      details: 'Studied core computer science concepts including object-oriented systems (Java/C++), databases, networking, and data structures.',
    },
  ];

  return (
    <section id="education" className="py-28 relative overflow-hidden bg-black border-b border-zinc-900/60">
      {/* Journey Stop Checkpoint */}
      <JourneyStop id="education" label="Education" stopNumber="05" />

      {/* Ambient background glows */}
      <div className="absolute left-0 bottom-1/4 w-[30rem] h-[30rem] bg-glow-zinc rounded-full opacity-35 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center space-x-2 text-[#DE322D] font-mono text-[10px] uppercase tracking-widest mb-3">
            <span>[05]</span>
            <span>Education</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
            Academic & <br />
            Theoretical Foundation.
          </h2>
        </div>

        {/* Education List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {educationList.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-zinc-950/40 p-6 sm:p-8 rounded border border-zinc-900 hover:border-[#DE322D]/40 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[220px]"
            >
              {/* Top ambient color highlight line */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#DE322D] opacity-40 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start space-x-4 mb-4">
                <div className="p-2.5 rounded bg-black border border-zinc-900 text-[#DE322D] shrink-0">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base uppercase tracking-wider text-white group-hover:text-[#DE322D] transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-zinc-500 text-xs mt-0.5 font-mono uppercase tracking-widest">{edu.institution}</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light font-sans">
                  {edu.details}
                </p>

                <div className="flex items-center justify-between border-t border-zinc-900/60 pt-4 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                  <div className="flex items-center">
                    <Calendar className="h-3.5 w-3.5 mr-1.5 text-[#DE322D]" />
                    <span>{edu.duration}</span>
                  </div>

                  <div className="flex items-center">
                    <Award className="h-3.5 w-3.5 mr-1.5 text-[#DE322D]" />
                    <span>{edu.grade}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
