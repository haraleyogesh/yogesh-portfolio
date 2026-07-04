import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Github, Linkedin, Mail, MapPin, Bus } from 'lucide-react';
import { JourneyContext } from '../App';

export default function Hero() {
  const { isRecruiterTrack, setIsRecruiterTrack } = useContext(JourneyContext);

  const startBusTour = () => {
    setIsRecruiterTrack(true);
    setTimeout(() => {
      const el = document.getElementById('about');
      if (el) {
        window.scrollTo({
          top: el.offsetTop - 80,
          behavior: 'smooth',
        });
      }
    }, 150);
  };

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Glowing Shapes */}
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] bg-glow-emerald rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-glow-indigo rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info */}
          <motion.div 
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline / Location */}
            <motion.div 
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium"
              variants={itemVariants}
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <MapPin className="h-3.5 w-3.5" />
              <span>Pune, India</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div className="space-y-3" variants={itemVariants}>
              <h2 className="text-gray-400 text-lg sm:text-xl font-medium tracking-wide">Hello, I'm</h2>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
                Yogesh Arun Harale
              </h1>
              <h2 className="text-2xl sm:text-3xl font-bold text-gradient-emerald">
                Full Stack Java Developer
              </h2>
            </motion.div>

            {/* Profile Summary */}
            <motion.p 
              className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
              variants={itemVariants}
            >
              Skilled in designing scalable architectures, building efficient data workflows, and developing dynamic user interfaces. Experienced in integrating AI-based features to improve automation and user experience.
            </motion.p>

            {/* Call To Actions */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              variants={itemVariants}
            >
              <button
                onClick={startBusTour}
                className="w-full sm:w-auto px-6 py-3.5 flex items-center justify-center space-x-2 text-sm font-semibold text-emerald-400 bg-emerald-500/10 border-2 border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-500/20 active:bg-emerald-500/30 rounded-xl shadow-lg shadow-emerald-500/5 hover:shadow-emerald-500/20 transition-all duration-300 group"
              >
                <Bus className="h-4 w-4 animate-bounce" />
                <span>Take the Bus Tour</span>
              </button>

              <button
                onClick={handleScrollToContact}
                className="w-full sm:w-auto px-6 py-3.5 flex items-center justify-center space-x-2 text-sm font-semibold text-black bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 transition-all duration-300 group"
              >
                <span>Let's Talk</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="/resume.pdf"
                download="Yogesh_Harale_Resume.pdf"
                className="w-full sm:w-auto px-6 py-3.5 flex items-center justify-center space-x-2 text-sm font-semibold text-gray-300 hover:text-white bg-gray-900/60 hover:bg-gray-800 border border-gray-800 hover:border-emerald-500/30 rounded-xl transition-all duration-300"
              >
                <FileText className="h-4 w-4 text-emerald-400" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social Channels */}
            <motion.div 
              className="flex items-center justify-center lg:justify-start space-x-5 pt-4 text-gray-500"
              variants={itemVariants}
            >
              <a 
                href="https://linkedin.com/in/yogesh-harale-20b8922a3/" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="mailto:yogeshharale118@gmail.com" 
                className="hover:text-emerald-400 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </motion.div>

          </motion.div>

          {/* Interactive CSS Graphic / Dashboard Preview */}
          <motion.div 
            className="lg:col-span-5 relative flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
          >
            <div className="relative w-full max-w-[400px] aspect-square rounded-3xl overflow-hidden glass p-1 shadow-2xl shadow-emerald-500/5 group border-emerald-500/10">
              
              {/* Outer Glowing Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-indigo-500/10 opacity-60 rounded-3xl" />
              
              {/* Internal Mock Code Editor Visual */}
              <div className="w-full h-full bg-[#080c14] rounded-[22px] p-6 font-mono text-xs sm:text-sm text-gray-400 flex flex-col justify-between select-none">
                <div>
                  <div className="flex items-center justify-between border-b border-gray-900 pb-3 mb-4">
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] text-gray-600">DeveloperProfile.java</span>
                  </div>
                  
                  <div className="space-y-1.5 text-left">
                    <p><span className="text-indigo-400">package</span> com.yogesh.dev;</p>
                    <p className="text-gray-600">// Scaling workflows and AI LCMS systems</p>
                    <p><span className="text-emerald-400">public class</span> <span className="text-white">Developer</span> &#123;</p>
                    <p className="pl-4"><span className="text-indigo-400">private String</span> name = <span className="text-teal-300">"Yogesh Harale"</span>;</p>
                    <p className="pl-4"><span className="text-indigo-400">private String</span> role = <span className="text-teal-300">"Full Stack Java"</span>;</p>
                    <p className="pl-4"><span className="text-indigo-400">private String[]</span> stack = &#123;</p>
                    <p className="pl-8"><span className="text-teal-300">"Spring Boot"</span>, <span className="text-teal-300">"Databricks"</span>, <span className="text-teal-300">"React"</span></p>
                    <p className="pl-4">&#125;;</p>
                    <p className="pl-4"><span className="text-emerald-400">public void</span> <span className="text-amber-300">buildSolutions</span>() &#123;</p>
                    <p className="pl-8 text-emerald-400">System.out.println(<span className="text-teal-300">"Scalable architectures!"</span>);</p>
                    <p className="pl-4">&#125;</p>
                    <p>&#125;</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-900 pt-3 text-[10px] text-gray-600 mt-4">
                  <span>UTF-8</span>
                  <span>Java (Standard SE)</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
