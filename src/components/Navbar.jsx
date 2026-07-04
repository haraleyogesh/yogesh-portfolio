import React, { useState, useEffect, useContext } from 'react';
import { Menu, X, Terminal, ChevronRight, Bus } from 'lucide-react';
import { JourneyContext } from '../App';

export default function Navbar() {
  const { isRecruiterTrack, setIsRecruiterTrack } = useContext(JourneyContext);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 160;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-all duration-300">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white flex items-center">
              Yogesh<span className="text-emerald-400 font-mono">.dev</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:text-white ${
                  activeSection === item.id 
                    ? 'text-emerald-400 bg-emerald-500/5' 
                    : 'text-gray-400 hover:bg-gray-800/30'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-emerald-400 rounded-full" />
                )}
              </button>
            ))}
            {/* Recruiter Route Toggle */}
            <button
              onClick={() => setIsRecruiterTrack(!isRecruiterTrack)}
              className={`ml-2 px-3 py-1.5 flex items-center space-x-1.5 text-xs font-mono tracking-wider rounded-lg transition-all duration-300 border ${
                isRecruiterTrack 
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Bus className="h-3.5 w-3.5" />
              <span>RECRUITER TRACK: {isRecruiterTrack ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="ml-4 px-4 py-2 text-sm font-medium text-black bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 rounded-lg shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all duration-300"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100 border-b border-gray-800 bg-darkBg/95 backdrop-blur-lg' : 'max-h-0 opacity-0 pointer-events-none overflow-hidden'
      }`}>
        <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                activeSection === item.id
                  ? 'text-emerald-400 bg-emerald-500/5'
                  : 'text-gray-300 hover:bg-gray-800/40 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${
                activeSection === item.id ? 'translate-x-1 text-emerald-400' : 'text-gray-600'
              }`} />
            </button>
          ))}
          <div className="px-4 py-2">
            <button
              onClick={() => {
                setIsOpen(false);
                setIsRecruiterTrack(!isRecruiterTrack);
              }}
              className={`w-full py-3 px-4 flex items-center justify-between text-sm font-mono tracking-wider rounded-lg transition-all border ${
                isRecruiterTrack 
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Bus className="h-4 w-4" />
                <span>Recruiter Track</span>
              </span>
              <span className="text-xs font-bold">{isRecruiterTrack ? 'ENABLED' : 'DISABLED'}</span>
            </button>
          </div>

          <div className="px-4 pt-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 px-4 text-center text-sm font-medium text-black bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Hire Me
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
