import React from 'react';
import { ArrowUp, Linkedin, Mail, Phone, Terminal } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-black border-t border-zinc-900/60 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-zinc-900/60 pb-8 mb-8">
          
          {/* Logo & Intro */}
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <div className="p-2 rounded bg-zinc-950 border border-zinc-900 text-[#DE322D]">
              <Terminal className="h-4.5 w-4.5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white uppercase">
              Yogesh<span className="text-[#DE322D]">.dev</span>
            </span>
          </div>

          {/* Tagline */}
          <div className="text-center text-zinc-500 text-xs font-mono uppercase tracking-wider">
            Designed & built with focus. Performance first.
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-end space-x-3.5">
            <a
              href="mailto:yogeshharale118@gmail.com"
              className="p-2 rounded bg-zinc-950 border border-zinc-900 text-zinc-500 hover:text-white hover:border-[#DE322D]/40 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/yogesh-harale-20b8922a3/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-zinc-950 border border-zinc-900 text-zinc-500 hover:text-white hover:border-[#DE322D]/40 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href="tel:+918010678454"
              className="p-2 rounded bg-zinc-950 border border-zinc-900 text-zinc-500 hover:text-white hover:border-[#DE322D]/40 transition-all duration-300"
              aria-label="Phone"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
          </div>

        </div>

        {/* Bottom copyright and Scroll to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-600 gap-4">
          <p>© {new Date().getFullYear()} Yogesh Arun Harale. All rights reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-[#DE322D]/40 text-zinc-400 hover:text-white transition-all duration-300"
          >
            <span>Scroll to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
