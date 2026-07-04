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
      icon: <Terminal className="h-6 w-6 text-emerald-400" />,
      skills: ['Java (Core & Advanced)', 'Python', 'C', 'C++', 'SQL'],
    },
    {
      title: 'Backend & APIs',
      icon: <Cpu className="h-6 w-6 text-emerald-400" />,
      skills: ['Django', 'Flask', 'REST APIs', 'Spring Framework (Java)'],
    },
    {
      title: 'Frontend Development',
      icon: <Layers className="h-6 w-6 text-emerald-400" />,
      skills: ['HTML & CSS', 'JavaScript', 'React', 'Bootstrap', 'Tailwind CSS'],
    },
    {
      title: 'Cloud & Big Data',
      icon: <Cloud className="h-6 w-6 text-emerald-400" />,
      skills: ['Databricks', 'Apache Spark', 'Cloud Storage Systems'],
    },
    {
      title: 'Databases',
      icon: <Database className="h-6 w-6 text-emerald-400" />,
      skills: ['MySQL', 'MongoDB'],
    },
    {
      title: 'Tools & Operating Systems',
      icon: <Settings className="h-6 w-6 text-emerald-400" />,
      skills: ['Git & GitHub', 'Jupyter Notebook', 'Postman API Tool', 'Windows', 'Linux'],
    },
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
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#090d16]">
      {/* Journey Stop Pin */}
      <JourneyStop id="skills" label="Skills & Tech" stopNumber="02" />

      {/* Background Orbits */}
      <div className="absolute left-0 bottom-1/4 w-[25rem] h-[25rem] bg-glow-emerald rounded-full opacity-40 pointer-events-none" />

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
            <Cpu className="h-3.5 w-3.5" />
            <span>Core Expertise</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Technical Skills
          </motion.h2>
          <div className="w-12 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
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
              className="glass hover:border-emerald-500/30 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all duration-300">
                  {category.icon}
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-emerald-400 transition-colors">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 rounded-lg bg-gray-900/80 hover:bg-emerald-500/10 text-gray-300 hover:text-emerald-400 border border-gray-800/80 hover:border-emerald-500/20 text-xs font-medium tracking-wide transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
