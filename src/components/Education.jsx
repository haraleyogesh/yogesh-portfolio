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
    <section id="education" className="py-24 relative overflow-hidden bg-[#070b12]">
      {/* Journey Stop Pin */}
      <JourneyStop id="education" label="Education" stopNumber="05" />

      {/* Background glow overlay */}
      <div className="absolute left-0 bottom-1/4 w-[30rem] h-[30rem] bg-glow-indigo rounded-full opacity-35 pointer-events-none" />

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
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Background</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Education
          </motion.h2>
          <div className="w-12 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Education List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationList.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-6 sm:p-8 rounded-2xl border-emerald-500/5 hover:border-emerald-500/20 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Top ambient color bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 opacity-60" />

              <div className="flex items-start space-x-4 mb-4">
                <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all duration-300">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white group-hover:text-emerald-400 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-400 text-sm mt-0.5">{edu.institution}</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {edu.details}
                </p>

                <div className="flex items-center justify-between border-t border-gray-900 pt-4 text-xs font-semibold text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="h-3.5 w-3.5 mr-1.5 text-emerald-400" />
                    <span>{edu.duration}</span>
                  </div>
                  
                  <div className="flex items-center px-2.5 py-1 rounded bg-[#0b101b] border border-gray-800 text-emerald-400 font-mono">
                    <Award className="h-3.5 w-3.5 mr-1.5" />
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
