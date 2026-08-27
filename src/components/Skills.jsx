import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Database, Cloud, Settings, Layers } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function Skills() {
  const { isRecruiterTrack } = useContext(JourneyContext);

  const skillCategories = [
    {
      title: 'Programming Languages',
      number: '[01]',
      icon: <Terminal className="h-5 w-5 text-[#DE322D]" />,
      skills: ['Java (Core & Advanced)', 'Python', 'C', 'C++', 'SQL'],
    },
    {
      title: 'Backend Frameworks',
      number: '[02]',
      icon: <Cpu className="h-5 w-5 text-[#DE322D]" />,
      skills: ['Django', 'Flask', 'REST APIs', 'Spring Framework (Java)'],
    },
    {
      title: 'Frontend & UI',
      number: '[03]',
      icon: <Layers className="h-5 w-5 text-[#DE322D]" />,
      skills: ['HTML & CSS', 'JavaScript', 'React', 'Bootstrap', 'Tailwind CSS'],
    },
    {
      title: 'Cloud & Big Data',
      number: '[04]',
      icon: <Cloud className="h-5 w-5 text-[#DE322D]" />,
      skills: ['Databricks', 'Apache Spark', 'Cloud Storage Systems'],
    },
    {
      title: 'Databases',
      number: '[05]',
      icon: <Database className="h-5 w-5 text-[#DE322D]" />,
      skills: ['MySQL', 'MongoDB'],
    },
    {
      title: 'Tools & OS',
      number: '[06]',
      icon: <Settings className="h-5 w-5 text-[#DE322D]" />,
      skills: ['Git & GitHub', 'Jupyter Notebook', 'Postman API Tool', 'Windows', 'Linux'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 16 },
    },
  };

  return (
    <section id="skills" className="py-28 relative overflow-hidden bg-black border-b border-zinc-900/60">
      {/* Journey Stop Checkpoint */}
      <JourneyStop id="skills" label="Capabilities" stopNumber="02" />

      {/* Ambient background glows */}
      <div className="absolute left-0 bottom-1/4 w-[30rem] h-[30rem] bg-glow-zinc rounded-full opacity-40 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center space-x-2 text-[#DE322D] font-mono text-[10px] uppercase tracking-widest mb-3">
            <span>[02]</span>
            <span>Capabilities</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
            Core Technical & <br />
            Engineering Expertise.
          </h2>
        </div>

        {/* Skills Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-zinc-950/40 border border-zinc-900 p-6 rounded hover:border-[#DE322D]/40 transition-all duration-300 group flex flex-col justify-between min-h-[220px]"
            >
              {/* Category Header */}
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-900">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded bg-black border border-zinc-900 text-[#DE322D] transition-all duration-350">
                      {category.icon}
                    </div>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-white group-hover:text-[#DE322D] transition-colors">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {category.number}
                  </span>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded bg-black text-zinc-400 border border-zinc-900/60 font-mono text-[10px] tracking-wide transition-all duration-300 hover:text-white hover:border-zinc-700 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
