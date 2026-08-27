import React, { useState, useEffect, useContext } from 'react';
import { Menu, X, Terminal, ChevronRight, Settings } from 'lucide-react';
import { JourneyContext } from '../App';

export default function Navbar() {
  const { isRecruiterTrack, setIsRecruiterTrack } = useContext(JourneyContext);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Capabilities', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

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
      scrolled ? 'glass border-b border-zinc-900/60 py-4 shadow-lg shadow-black/30' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="p-2 rounded bg-zinc-950 border border-zinc-900 text-[#DE322D] group-hover:bg-[#DE322D] group-hover:text-white transition-all duration-350">
              <Terminal className="h-4.5 w-4.5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white font-sans uppercase">
              Yogesh<span className="text-[#DE322D]">.dev</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all duration-300 rounded hover:text-white ${
                  activeSection === item.id 
                    ? 'text-[#DE322D] font-bold' 
                    : 'text-zinc-400'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#DE322D]" />
                )}
              </button>
            ))}

            {/* Developer HUD Toggle */}
            <button
              onClick={() => setIsRecruiterTrack(!isRecruiterTrack)}
              className={`ml-3 px-3 py-1.5 flex items-center space-x-1.5 text-[10px] font-mono tracking-widest uppercase rounded border transition-all duration-300 ${
                isRecruiterTrack 
                  ? 'bg-[#DE322D]/10 border-[#DE322D]/35 text-[#DE322D] shadow-[0_0_8px_rgba(222,50,45,0.25)]' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              <Settings className={`h-3.5 w-3.5 ${isRecruiterTrack ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
              <span>DEV.HUD: {isRecruiterTrack ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="ml-4 border border-[#DE322D] text-white hover:text-black bg-transparent hover:bg-[#DE322D] px-4.5 py-2 text-xs font-mono uppercase tracking-wider rounded transition-all duration-300 shadow-md shadow-red-950/10 hover:shadow-red-500/25"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded text-zinc-400 hover:text-white hover:bg-zinc-950/80 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5.5 w-5.5" /> : <Menu className="h-5.5 w-5.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100 border-b border-zinc-900 bg-black/95 backdrop-blur-lg' : 'max-h-0 opacity-0 pointer-events-none overflow-hidden'
      }`}>
        <div className="px-3 pt-2 pb-6 space-y-1 sm:px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
                activeSection === item.id
                  ? 'text-[#DE322D] bg-[#DE322D]/5 font-bold'
                  : 'text-zinc-300 hover:bg-zinc-950 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${
                activeSection === item.id ? 'translate-x-1 text-[#DE322D]' : 'text-zinc-600'
              }`} />
            </button>
          ))}
          <div className="px-3.5 py-2.5">
            <button
              onClick={() => {
                setIsOpen(false);
                setIsRecruiterTrack(!isRecruiterTrack);
              }}
              className={`w-full py-3 px-4 flex items-center justify-between text-xs font-mono tracking-widest uppercase rounded border transition-all ${
                isRecruiterTrack 
                  ? 'bg-[#DE322D]/10 border-[#DE322D]/35 text-[#DE322D] shadow-[0_0_8px_rgba(222,50,45,0.25)]' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span>Developer HUD</span>
              </span>
              <span className="text-[10px] font-bold">{isRecruiterTrack ? 'ACTIVE' : 'INACTIVE'}</span>
            </button>
          </div>

          <div className="px-3.5 pt-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 px-4 text-center text-xs font-mono uppercase tracking-widest text-black bg-[#DE322D] hover:bg-red-600 rounded transition-all"
            >
              Let's Talk
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
