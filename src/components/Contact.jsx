import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function Contact() {
  const { isRecruiterTrack } = useContext(JourneyContext);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const contactDetails = [
    {
      icon: <Mail className="h-4.5 w-4.5 text-[#DE322D]" />,
      label: 'Email',
      value: 'yogeshharale118@gmail.com',
      href: 'mailto:yogeshharale118@gmail.com'
    },
    {
      icon: <Phone className="h-4.5 w-4.5 text-[#DE322D]" />,
      label: 'Phone',
      value: '+91 8010678454',
      href: 'tel:+918010678454'
    },
    {
      icon: <Linkedin className="h-4.5 w-4.5 text-[#DE322D]" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yogesh-harale-20b8922a3/',
      href: 'https://linkedin.com/in/yogesh-harale-20b8922a3/'
    },
    {
      icon: <MapPin className="h-4.5 w-4.5 text-[#DE322D]" />,
      label: 'Location',
      value: 'Pune, Maharashtra, India',
      href: null
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden bg-black border-b border-zinc-900/60">
      {/* Journey Stop Checkpoint */}
      <JourneyStop id="contact" label="Contact" stopNumber="06" />

      {/* Ambient background glows */}
      <div className="absolute right-0 top-1/4 w-[35rem] h-[35rem] bg-glow-red rounded-full opacity-35 pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-500 relative z-10 ${
        isRecruiterTrack 
          ? 'pl-14 pr-4 sm:pl-20 sm:pr-6 md:pl-[18%] md:pr-8 lg:pr-12' 
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        
        {/* Section Heading */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center space-x-2 text-[#DE322D] font-mono text-[10px] uppercase tracking-widest mb-3">
            <span>[06]</span>
            <span>Contact</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase leading-[1.1]">
            Let's build something <br />
            exceptional together.
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl">
          
          {/* Left Column: Direct Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
                Direct Channels
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light font-sans">
                Feel free to drop me a message, send an email, or connect via LinkedIn. I am open to immediate full-time roles, data engineering contracts, or project consulting.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center space-x-3.5 p-3 rounded bg-zinc-950/40 border border-zinc-900/60"
                >
                  <div className="p-2.5 rounded bg-black border border-zinc-900 flex items-center justify-center shrink-0">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block uppercase font-mono tracking-widest">{detail.label}</span>
                    {detail.href ? (
                      <a 
                        href={detail.href} 
                        target={detail.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-xs text-zinc-300 hover:text-[#DE322D] transition-colors font-medium break-all font-mono"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-300 font-medium font-sans">{detail.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Sleek Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-zinc-950/40 border border-zinc-900 p-6 sm:p-8 rounded flex flex-col justify-between"
          >
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="name" className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className="w-full bg-black border border-zinc-900/60 focus:border-[#DE322D] text-zinc-200 text-xs sm:text-sm px-4 py-3 rounded outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className="w-full bg-black border border-zinc-900/60 focus:border-[#DE322D] text-zinc-200 text-xs sm:text-sm px-4 py-3 rounded outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">Your Message</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or role..."
                  className="w-full bg-black border border-zinc-900/60 focus:border-[#DE322D] text-zinc-200 text-xs sm:text-sm px-4 py-3 rounded outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 flex items-center justify-center space-x-2 text-xs font-mono uppercase tracking-widest text-black bg-[#DE322D] hover:bg-red-600 disabled:bg-zinc-800 disabled:text-zinc-500 rounded transition-all duration-300 shadow-md shadow-red-950/15"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Status alerts */}
            {status === 'success' && (
              <div className="mt-4 flex items-center space-x-2 p-3 bg-red-950/20 border border-[#DE322D]/40 text-[#DE322D] rounded text-xs font-mono uppercase tracking-wider">
                <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                <span>Message delivered successfully!</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 flex items-center space-x-2 p-3 bg-amber-950/20 border border-amber-500/40 text-amber-500 rounded text-xs font-mono uppercase tracking-wider">
                <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                <span>Message sending failed. Please retry.</span>
              </div>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
}
