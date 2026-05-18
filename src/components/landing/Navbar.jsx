import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLang();
  const location = useLocation();

  const darkHeroPages = ['/', '/experience', '/how-it-works', '/community', '/vision'];
  const isDarkPage = darkHeroPages.includes(location.pathname);
  const isDark = isDarkPage; // always white text on dark pages, regardless of scroll

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const navLinks = [
    { href: '/', en: 'Home', es: 'Inicio', pt: 'Início' },
    { href: '/experience', en: 'Experience', es: 'Experiencia', pt: 'Experiência' },
    { href: '/vision', en: 'Vision', es: 'Visión', pt: 'Visão' },
    { href: '/how-it-works', en: 'How It Works', es: 'Cómo Funciona', pt: 'Como Funciona' },
    { href: '/community', en: 'Community', es: 'Comunidad', pt: 'Comunidade' },
  ];

  const textColor = isDark ? 'text-white hover:text-[#C4A882]' : 'text-[#2C2420]/60 hover:text-[#2C2420]';
  const logoColor = isDark ? 'text-white' : 'text-[#2C2420]';
  const bgClass = scrolled
    ? isDarkPage
      ? 'bg-[#0A0806]/88 backdrop-blur-xl border-b border-white/5'
      : 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]'
    : isDark
      ? 'bg-gradient-to-b from-black/70 via-black/35 to-transparent'
      : 'bg-transparent';

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${bgClass}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <Link to="/" className={`font-serif text-[1.15rem] tracking-wide transition-colors duration-300 ${logoColor}`}>
            Agent<span className="text-[#C4A882]">Tefi</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-[10px] tracking-[0.15em] uppercase font-medium transition-colors duration-300 ${textColor} ${location.pathname === link.href ? 'opacity-100' : 'opacity-70'}`}
              >
                {lang === 'es' ? link.es : lang === 'pt' ? (link.pt ?? link.en) : link.en}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-4">
            {/* Language toggle */}
            <div className={`flex items-center gap-1 text-[10px] tracking-[0.12em] font-medium ${textColor}`}>
              {['en', 'es', 'pt'].map((l, i) => (
                <React.Fragment key={l}>
                  {i > 0 && <span className="opacity-20">|</span>}
                  <button
                    onClick={() => setLang(l)}
                    className={`transition-opacity duration-200 uppercase ${lang === l ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
                    aria-label={`Switch to ${l.toUpperCase()}`}
                  >
                    {l.toUpperCase()}
                  </button>
                </React.Fragment>
              ))}
            </div>

            {/* Join waitlist — smooth scroll to form on home, navigate otherwise */}
            <button
              onClick={() => {
                if (location.pathname === '/') {
                  document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                  window.location.href = '/early-access';
                }
              }}
              className={`hidden sm:flex items-center text-[10px] tracking-[0.18em] uppercase font-medium px-5 py-2.5 transition-all duration-200 min-h-[40px] hover:-translate-y-0.5 active:scale-95 ${
                isDark
                  ? 'border border-white/30 text-white hover:bg-white hover:text-[#2C2420]'
                  : 'border border-[#C4A882] text-[#C4A882] hover:bg-[#C4A882] hover:text-white'
              }`}
              style={{ borderRadius: '2px' }}
            >
              {lang === 'en' ? 'Join Waitlist' : lang === 'es' ? 'Lista de Espera' : 'Lista de Espera'}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(m => !m)}
              className={`md:hidden transition-colors ${textColor}`}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`md:hidden border-t px-6 py-7 flex flex-col gap-5 ${isDarkPage ? 'bg-[#0C0A07]/95 backdrop-blur-xl border-white/8' : 'bg-[#FAF8F5] border-[#E8E0D4]'}`}
          >
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-[10px] tracking-[0.22em] uppercase font-medium transition-colors duration-200 ${isDarkPage ? 'text-white/50 hover:text-white/90' : 'text-[#2C2420]/60 hover:text-[#2C2420]'}`}
              >
                {lang === 'es' ? link.es : lang === 'pt' ? (link.pt ?? link.en) : link.en}
              </Link>
            ))}
            <Link
              to="/early-access"
              className="text-[10px] tracking-[0.2em] uppercase text-[#C4A882] font-medium border border-[#C4A882] px-4 py-3 text-center"
              style={{ borderRadius: '2px' }}
            >
              {lang === 'en' ? 'Join Waitlist' : lang === 'es' ? 'Lista de Espera' : 'Lista de Espera'}
            </Link>
          </motion.div>
        )}
      </motion.nav>
    </>
  );
}