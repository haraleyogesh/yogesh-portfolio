import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Github, Linkedin, Mail, MapPin, Terminal, Settings } from 'lucide-react';
import { JourneyContext } from '../App';

export default function Hero() {
  const { isRecruiterTrack, setIsRecruiterTrack } = useContext(JourneyContext);

  const startDevTour = () => {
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
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 18 },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-28 pb-0 overflow-hidden bg-black">
      {/* Background Glowing Shapes */}
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] bg-glow-red rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-glow-zinc rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full py-12">
          
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline / System Status */}
            <div className="flex flex-wrap gap-2.5 items-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-zinc-950 border border-zinc-900 text-zinc-400 text-[10px] font-mono uppercase tracking-widest">
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#DE322D]"></span>
                </span>
                <span>Active: System Online</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-zinc-950 border border-zinc-900 text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                <span>+ YR2024</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-zinc-950 border border-zinc-900 text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                <span>+ sys: Harale.Portfolio</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h2 className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Full Stack Java Developer</h2>
              <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-white leading-[1.05] uppercase">
                Yogesh Arun <br className="hidden sm:inline" />
                <span className="text-[#DE322D]">Harale</span>
              </h1>
            </div>

            {/* Profile Summary */}
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed font-light font-sans">
              Skilled in designing scalable architectures, building efficient data workflows, and developing dynamic user interfaces. Experienced in integrating AI-based features to improve automation and user experience.
            </p>

            {/* Call To Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={startDevTour}
                className="px-5 py-3 flex items-center justify-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#DE322D] bg-[#DE322D]/10 border border-[#DE322D]/40 hover:border-[#DE322D] hover:bg-[#DE322D]/20 transition-all duration-300 rounded"
              >
                <Settings className="h-4 w-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Dev HUD Tour</span>
              </button>

              <button
                onClick={handleScrollToContact}
                className="px-5 py-3 flex items-center justify-center space-x-2 text-xs font-mono uppercase tracking-widest text-black bg-[#DE322D] hover:bg-red-600 transition-all duration-300 rounded"
              >
                <span>Let's Talk</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              
              <a
                href="/resume.pdf"
                download="Yogesh_Harale_Resume.pdf"
                className="px-5 py-3 flex items-center justify-center space-x-2 text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-white bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-900 hover:border-[#DE322D]/40 rounded transition-all duration-300"
              >
                <FileText className="h-3.5 w-3.5 text-[#DE322D]" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Channels */}
            <div className="flex items-center space-x-4 pt-2 text-zinc-500">
              <a 
                href="https://linkedin.com/in/yogesh-harale-20b8922a3/" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-[#DE322D] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:yogeshharale118@gmail.com" 
                className="hover:text-[#DE322D] transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

          </div>

          {/* Interactive Code Editor Visual */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] aspect-square rounded border border-zinc-900 bg-zinc-950/60 p-5 shadow-2xl shadow-red-950/5 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#DE322D]/5 via-transparent to-white/5 opacity-40 rounded" />
              
              {/* Internal Mock Code Editor Visual */}
              <div className="w-full h-full bg-black rounded p-5 font-mono text-xs text-zinc-400 flex flex-col justify-between select-none border border-zinc-900/60">
                <div>
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#DE322D]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-900" />
                    </div>
                    <span className="text-[9px] text-zinc-600 uppercase tracking-widest">DeveloperProfile.java</span>
                  </div>
                  
                  <div className="space-y-1 text-left text-[11px] leading-tight">
                    <p><span className="text-red-500">package</span> com.yogesh.dev;</p>
                    <p className="text-zinc-600">// Scaling workloads and AI pipelines</p>
                    <p><span className="text-red-400">public class</span> <span className="text-white">Developer</span> &#123;</p>
                    <p className="pl-4"><span className="text-red-500">private String</span> name = <span className="text-zinc-300">"Yogesh Harale"</span>;</p>
                    <p className="pl-4"><span className="text-red-500">private String</span> role = <span className="text-zinc-300">"Full Stack Java"</span>;</p>
                    <p className="pl-4"><span className="text-red-500">private String[]</span> stack = &#123;</p>
                    <p className="pl-8"><span className="text-zinc-300">"Spring Boot"</span>, <span className="text-zinc-300">"Databricks"</span>, <span className="text-zinc-300">"React"</span></p>
                    <p className="pl-4">&#125;;</p>
                    <p className="pl-4"><span className="text-red-400">public void</span> <span className="text-zinc-100">buildSolutions</span>() &#123;</p>
                    <p className="pl-8 text-[#DE322D]">System.out.println(<span className="text-zinc-300">"Scalable!"</span>);</p>
                    <p className="pl-4">&#125;</p>
                    <p>&#125;</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-900 pt-3 text-[9px] text-zinc-600 mt-4">
                  <span>UTF-8</span>
                  <span>JAVA SE 17</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Horizontal Ticker Marquee (Stodio Style) */}
      <div className="w-full bg-zinc-950 border-y border-zinc-900 py-3.5 overflow-hidden whitespace-nowrap select-none font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        <div className="inline-block animate-marquee">
          <span className="mx-6 text-[#DE322D] font-bold">JAVA (CORE & ADVANCED)</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-white font-medium">SPRING BOOT & REST APIs</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-[#DE322D] font-bold">DATABRICKS & SPARK PIPELINES</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-white font-medium">REACT & TAILWIND FRONTENDS</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-[#DE322D] font-bold">PYTHON & DJANGO/FLASK</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-white font-medium">MYSQL & MONGODB</span>
          
          {/* Duplicate loop */}
          <span className="mx-6 text-[#DE322D] font-bold">JAVA (CORE & ADVANCED)</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-white font-medium">SPRING BOOT & REST APIs</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-[#DE322D] font-bold">DATABRICKS & SPARK PIPELINES</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-white font-medium">REACT & TAILWIND FRONTENDS</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-[#DE322D] font-bold">PYTHON & DJANGO/FLASK</span>
          <span className="mx-6 text-zinc-400">•</span>
          <span className="mx-6 text-white font-medium">MYSQL & MONGODB</span>
        </div>
      </div>

    </section>
  );
}
