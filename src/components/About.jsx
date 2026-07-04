import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, GraduationCap, MapPin, Mail, Phone, Calendar } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function About() {
  const { isRecruiterTrack } = useContext(JourneyContext);
  const infoItems = [
    { icon: <MapPin className="h-5 w-5 text-emerald-400" />, label: 'Location', value: 'Pune, Maharashtra' },
    { icon: <Mail className="h-5 w-5 text-emerald-400" />, label: 'Email', value: 'yogeshharale118@gmail.com', href: 'mailto:yogeshharale118@gmail.com' },
    { icon: <Phone className="h-5 w-5 text-emerald-400" />, label: 'Phone', value: '+91 8010678454', href: 'tel:+918010678454' },
    { icon: <Calendar className="h-5 w-5 text-emerald-400" />, label: 'Availability', value: 'Immediate' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#070b12]">
      {/* Journey Stop Pin */}
      <JourneyStop id="about" label="About Me" stopNumber="01" />

      {/* Subtle details */}
      <div className="absolute right-0 top-1/3 w-[30rem] h-[30rem] bg-glow-indigo rounded-full opacity-60 pointer-events-none" />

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
            <User className="h-3.5 w-3.5" />
            <span>My Profile</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            About Me
          </motion.h2>
          <div className="w-12 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Styled Avatar Graphic */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-[340px] w-full">
              
              {/* Outer frame glow */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-indigo-500 opacity-20 group-hover:opacity-30 blur transition duration-1000 group-hover:duration-300" />
              
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden glass border border-gray-800 p-2">
                <div className="w-full h-full bg-[#0a0f1d] rounded-lg overflow-hidden flex flex-col items-center justify-center p-6 border border-gray-800 relative">
                  
                  {/* Decorative ambient elements inside */}
                  <div className="absolute inset-0 bg-[radial-gradient(#10b98110_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                  
                  <div className="w-28 h-28 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30 text-emerald-400 mb-6 group-hover:scale-105 transition-transform duration-500">
                    <User className="h-16 w-16" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-1">Yogesh A. Harale</h3>
                  <p className="text-gray-400 text-xs font-mono mb-4">Pune, Maharashtra</p>
                  
                  {/* Quick experience summary pill */}
                  <div className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-800 text-center w-full">
                    <span className="text-xs text-gray-500 block uppercase font-bold tracking-wider">Education Status</span>
                    <span className="text-sm font-semibold text-emerald-400">MCA Pursuing (2024-Present)</span>
                  </div>

                  <div className="mt-4 flex space-x-2 w-full">
                    <div className="flex-1 px-2 py-2 rounded bg-emerald-500/5 text-center text-xs text-gray-400 border border-emerald-500/10">
                      <GraduationCap className="h-4 w-4 mx-auto mb-1 text-emerald-400" />
                      SPPU Pune
                    </div>
                    <div className="flex-1 px-2 py-2 rounded bg-indigo-500/5 text-center text-xs text-gray-400 border border-indigo-500/10">
                      <Briefcase className="h-4 w-4 mx-auto mb-1 text-indigo-400" />
                      MyndNova Intern
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Bio Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Passionate about building scalable systems & beautiful user experiences
            </h3>
            
            <p className="text-gray-400 leading-relaxed font-light">
              I am a Full Stack Java Developer skilled in designing scalable architectures, building efficient data workflows, and developing dynamic user interfaces. I love taking complex backend challenges and translating them into robust systems, using tools like Java and Spring Boot, alongside React and Tailwind CSS for client-side interfaces.
            </p>

            <p className="text-gray-400 leading-relaxed font-light">
              During my recent internship at MyndNova Solutions, I gained valuable experience working with big data technologies like Databricks and Apache Spark to optimize pipelines, and integrated AI recommendation models. I prioritize performance, maintainability, and clean code principles in all my projects.
            </p>

            {/* Core Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-900">
              {infoItems.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block uppercase font-bold tracking-wider">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-gray-300 hover:text-emerald-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm text-gray-300">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
