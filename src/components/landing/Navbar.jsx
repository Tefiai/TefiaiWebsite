import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      role="navigation"
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#FAF8F5]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between h-16 sm:h-20">
        <a href="#" aria-label="AgentTefi home" className={`font-serif text-xl tracking-wide transition-colors duration-300 ${scrolled ? 'text-[#2C2420]' : 'text-white'}`}>
          Agent<span className="text-[#C4A882]">Tefi</span>
        </a>
        <a
          href="#waitlist"
          className="text-[11px] tracking-[0.2em] uppercase font-medium px-5 py-2.5 bg-[#C4A882] text-white hover:bg-[#8B6F5E] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C4A882] focus:ring-offset-2 min-h-[44px] flex items-center"
          style={{ borderRadius: '2px' }}
        >
          Join Waitlist
        </a>
      </div>
    </motion.nav>
  );
}