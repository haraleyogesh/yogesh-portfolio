import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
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
    <section id="experience" className="py-28 relative overflow-hidden bg-black border-b border-zinc-900/60">
      {/* Journey Stop Checkpoint */}
      <JourneyStop id="experience" label="Experience" stopNumber="03" />

      {/* Ambient background glows */}
      <div className="absolute right-0 top-1/4 w-[30rem] h-[30rem] bg-glow-zinc rounded-full opacity-35 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center space-x-2 text-[#DE322D] font-mono text-[10px] uppercase tracking-widest mb-3">
            <span>[03]</span>
            <span>Experience</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
            Professional & <br />
            Practical Journey.
          </h2>
        </div>

        {/* Timeline block */}
        <div className="max-w-3xl">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-6 sm:pl-8 border-l border-zinc-900 pb-4"
            >
              {/* Timeline marker node dot */}
              <div className="absolute left-0 top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-black border border-[#DE322D] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DE322D]" />
              </div>

              {/* Experience Card */}
              <div className="bg-zinc-950/40 p-6 sm:p-8 rounded border border-zinc-900 hover:border-[#DE322D]/40 transition-all duration-300 group">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider group-hover:text-[#DE322D] transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-zinc-400 font-medium text-xs mt-1">
                      <span className="text-[#DE322D] font-mono">{exp.company}</span>
                      <span className="text-zinc-800">•</span>
                      <span className="flex items-center text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                        <MapPin className="h-3.5 w-3.5 mr-1 text-zinc-600" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center text-[10px] font-mono uppercase tracking-widest text-zinc-400 bg-black border border-zinc-900 px-3 py-1 rounded w-fit shrink-0">
                    <Calendar className="h-3.5 w-3.5 mr-1.5 text-[#DE322D]" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Highlights List */}
                <ul className="space-y-3.5 mb-8">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#DE322D] mr-3 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-900/60">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] px-2.5 py-1 rounded bg-black border border-zinc-900/60 text-zinc-500 font-mono uppercase tracking-wider hover:text-white hover:border-zinc-700 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
