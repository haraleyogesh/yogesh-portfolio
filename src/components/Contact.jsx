import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import JourneyStop from './JourneyStop';
import { JourneyContext } from '../App';

export default function Contact() {
  const { isRecruiterTrack } = useContext(JourneyContext);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const contactDetails = [
    {
      icon: <Mail className="h-5 w-5 text-emerald-400" />,
      label: 'Email Address',
      value: 'yogeshharale118@gmail.com',
      href: 'mailto:yogeshharale118@gmail.com'
    },
    {
      icon: <Phone className="h-5 w-5 text-emerald-400" />,
      label: 'Phone Number',
      value: '+91 8010678454',
      href: 'tel:+918010678454'
    },
    {
      icon: <Linkedin className="h-5 w-5 text-emerald-400" />,
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/yogesh-harale-20b8922a3/',
      href: 'https://linkedin.com/in/yogesh-harale-20b8922a3/'
    },
    {
      icon: <MapPin className="h-5 w-5 text-emerald-400" />,
      label: 'Current Location',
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
    <section id="contact" className="py-24 relative overflow-hidden bg-[#090d16]">
      {/* Journey Stop Pin */}
      <JourneyStop id="contact" label="Contact — Final Stop" stopNumber="06" />

      {/* Background Orbits */}
      <div className="absolute right-0 top-1/4 w-[35rem] h-[35rem] bg-glow-emerald rounded-full opacity-35 pointer-events-none" />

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
            <Mail className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Contact Me
          </motion.h2>
          <div className="w-12 h-1 bg-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Left Column: Direct Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Let's discuss a project</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">
                Whether you have an interesting job opportunity, want to build a scaling platform, or have a simple feedback query, feel free to reach out. I will respond as soon as possible!
              </p>
            </div>

            <div className="space-y-4 py-6">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-gray-900/60 border border-gray-800/80 hover:border-emerald-500/20 hover:bg-gray-900 transition-all duration-300"
                >
                  <div className="p-3 rounded-lg bg-gray-950 border border-gray-800 flex items-center justify-center shrink-0">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block">{detail.label}</span>
                    {detail.href ? (
                      <a href={detail.href} target={detail.href.startsWith('http') ? '_blank' : '_self'} className="text-sm font-medium text-gray-300 hover:text-emerald-400 transition-colors break-all">
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-gray-300 break-all">{detail.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass p-6 sm:p-8 rounded-2xl border-emerald-500/5 h-full flex flex-col justify-center">
              
              {status === 'success' ? (
                <div className="text-center py-8 space-y-4">
                  <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-400 mb-2">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                    Thank you for reaching out, Yogesh will be in touch with you shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-5 py-2 text-xs font-semibold bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 rounded-lg transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="text-xs font-semibold text-gray-400 block mb-1.5 uppercase tracking-wide">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-[#0a0f1d] border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-emerald-500/60 transition-colors"
                      disabled={status === 'sending'}
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="text-xs font-semibold text-gray-400 block mb-1.5 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-[#0a0f1d] border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-emerald-500/60 transition-colors"
                      disabled={status === 'sending'}
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="message" className="text-xs font-semibold text-gray-400 block mb-1.5 uppercase tracking-wide">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Hello Yogesh, I'd like to talk about..."
                      className="w-full bg-[#0a0f1d] border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-emerald-500/60 transition-colors resize-none"
                      disabled={status === 'sending'}
                    />
                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 flex items-center justify-center space-x-2 text-sm font-semibold text-black bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 disabled:bg-emerald-500/50 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all duration-300 mt-2"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
