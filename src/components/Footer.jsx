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
    <footer className="bg-[#060910] border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-gray-900 pb-8 mb-8">
          
          {/* Logo & Intro */}
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              Yogesh<span className="text-emerald-400 font-mono">.dev</span>
            </span>
          </div>

          {/* Tagline */}
          <div className="text-center text-gray-500 text-sm">
            Designed & built with passion. Focused on scalability and modern UI.
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-end space-x-4">
            <a
              href="mailto:yogeshharale118@gmail.com"
              className="p-2 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/yogesh-harale-20b8922a3/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="tel:+918010678454"
              className="p-2 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300"
              aria-label="Phone"
            >
              <Phone className="h-5 w-5" />
            </a>
          </div>

        </div>

        {/* Bottom copyright and Scroll to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 gap-4">
          <p>© {new Date().getFullYear()} Yogesh Arun Harale. All rights reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-emerald-500/30 text-gray-400 hover:text-emerald-400 transition-all duration-300"
          >
            <span>Scroll to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
