import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggle } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'bg-[#F5F2EC]/90 backdrop-blur-sm' : 'bg-transparent'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between h-16 sm:h-20">
        <a href="#" className="font-serif text-lg sm:text-xl tracking-tight text-[#1C1A17]">
          AgentFit
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <button
            onClick={toggle}
            className="text-xs tracking-[0.2em] uppercase text-[#8C7B6B] hover:text-[#1C1A17] transition-colors duration-300"
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <a
            href="#waitlist"
            className="hidden sm:block text-xs tracking-[0.2em] uppercase text-[#1C1A17] border-b border-[#1C1A17]/40 pb-0.5 hover:border-[#1C1A17] transition-all duration-300"
          >
            {lang === 'en' ? 'Early Access' : 'Acceso anticipado'}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}