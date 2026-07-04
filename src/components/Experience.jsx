import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function Experience() {
  const { isRecruiterTrack } = useContext(JourneyContext);
  const experiences = [
    {
      role: 'Full Stack Developer Intern',
      company: 'MyndNova Solutions',
      location: 'Pune, Maharashtra',
      duration: '6 Months',
      highlights: [
        'Built scalable real-time data pipelines using Databricks and Apache Spark to handle distributed data streams.',
        'Developed robust backend modules for an AI-driven Learning Content Management System (LCMS).',
        'Integrated dynamic content recommendation workflows that improved automated course delivery and user engagement.'
      ],
      tags: ['Databricks', 'Apache Spark', 'Java', 'Python', 'REST APIs', 'AI Integration', 'Recommendation Engine']
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#070b12]">
      {/* Journey Stop Pin */}
      <JourneyStop id="experience" label="Experience" stopNumber="03" />

      {/* Background radial effects */}
      <div className="absolute right-0 top-1/4 w-[35rem] h-[35rem] bg-glow-emerald rounded-full opacity-30 pointer-events-none" />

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
            <Briefcase className="h-3.5 w-3.5" />
            <span>Career Journey</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Work Experience
          </motion.h2>
          <div className="w-12 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline block */}
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 sm:pl-10 border-l border-gray-800 pb-4"
            >
              {/* Timeline marker icon */}
              <div className="absolute left-0 top-1.5 -translate-x-1/2 p-2 rounded-full bg-gray-900 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <Briefcase className="h-4 w-4" />
              </div>

              {/* Experience Card */}
              <div className="glass p-6 sm:p-8 rounded-2xl border-emerald-500/5 hover:border-emerald-500/25 transition-all duration-300">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex items-center space-x-1.5 text-emerald-400 font-medium text-sm mt-0.5">
                      <span>{exp.company}</span>
                      <span className="text-gray-600">•</span>
                      <span className="flex items-center text-xs text-gray-500">
                        <MapPin className="h-3 w-3 mr-1" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center text-xs font-semibold text-gray-400 bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-full w-fit">
                    <Calendar className="h-3.5 w-3.5 mr-1.5 text-emerald-400" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3.5 mb-6 text-gray-400 text-sm font-light">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 mr-3 mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="border-t border-gray-900 pt-4">
                  <span className="text-[11px] text-gray-500 block uppercase font-bold tracking-wider mb-2">Technologies Used:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx}
                        className="text-xs px-2.5 py-1 rounded bg-[#0b101b] border border-gray-800 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/20 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
          
          {/* Timeline end cap */}
          <div className="pl-8 sm:pl-10 relative">
            <div className="absolute left-0 top-0 -translate-x-1/2 p-1.5 rounded-full bg-gray-800 border border-gray-900" />
            <div className="text-xs font-medium text-gray-600 pl-4 py-1">Beginning of Career Journey</div>
          </div>
        </div>

      </div>
    </section>
  );
}
