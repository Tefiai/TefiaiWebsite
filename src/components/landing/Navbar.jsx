import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggle } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'bg-black/70 backdrop-blur-md border-b border-white/6' : 'bg-transparent'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, delay: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-8 sm:px-14 flex items-center justify-between h-16 sm:h-20">
        <a href="#">
          <img
            src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/4f72cc94c_agenttefi_logo_4.png"
            alt="AgentTefi"
            className="h-9 sm:h-11 w-auto object-contain"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </a>
        <div className="flex items-center gap-8">
          <button
            onClick={toggle}
            className="text-[10px] tracking-[0.25em] uppercase text-white/50 hover:text-white transition-colors duration-300"
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <a
            href="#waitlist"
            className="hidden sm:block text-[10px] tracking-[0.25em] uppercase text-white/70 border-b border-white/30 pb-0.5 hover:text-white hover:border-white transition-all duration-300"
          >
            {lang === 'en' ? 'Early Access' : 'Acceso anticipado'}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}