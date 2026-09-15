import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';

const NAV = [
  { en: 'AI Image Consultant', es: 'Consultor de Imagen IA', pt: 'Consultor de Imagem IA', href: '/ai-image-consultant' },
  { en: 'Color Analysis', es: 'Análisis de Color', pt: 'Análise de Cor', href: '/color-analysis' },
  { en: 'Style Avatar', es: 'Avatar de Estilo', pt: 'Avatar de Estilo', href: '/style-avatar' },
  { en: 'Closet Scanner', es: 'Escáner de Clóset', pt: 'Scanner de Closet', href: '/closet-scanner' },
  { en: 'Pricing', es: 'Precios', pt: 'Preços', href: '/pricing' },
];

const CTA = { en: 'Get Your Profile', es: 'Crear Mi Perfil', pt: 'Criar Meu Perfil' };

export default function NavbarV2() {
  const { lang, setLang } = useLang();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const label = (l) => l[lang] || l.en;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#F4EFE8]/92 backdrop-blur-xl border-b border-[#2A2420]/8' : 'bg-[#F4EFE8]/40 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-9 h-[72px] flex items-center justify-between gap-4">
        {/* Wordmark */}
        <Link to="/" className="flex flex-col items-start leading-none shrink-0">
          <span className="font-serif text-[1.1rem] sm:text-[1.2rem] tracking-[0.2em] text-[#211C18] uppercase">Agent Tefi</span>
          <span className="text-[7.5px] sm:text-[8px] tracking-[0.38em] text-[#A8874A] uppercase mt-1">Personal Image Intelligence</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-7">
          {NAV.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              aria-current={location.pathname === l.href ? 'page' : undefined}
              className={`track-hover text-[11px] tracking-[0.13em] uppercase ${
                location.pathname === l.href ? 'text-[#A8874A]' : 'text-[#2A2420]/65 hover:text-[#211C18]'
              }`}
            >
              {label(l)}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-medium text-[#2A2420]/50">
            {['en', 'es', 'pt'].map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && <span className="opacity-30">/</span>}
                <button onClick={() => setLang(l)} className={`uppercase transition-opacity ${lang === l ? 'text-[#A8874A]' : 'opacity-50 hover:opacity-90'}`}>{l}</button>
              </React.Fragment>
            ))}
          </div>

          <button
            onClick={() => navigate('/onboarding')}
            className="hidden sm:inline-flex items-center rounded-full bg-[#211C18] text-white text-[11px] tracking-[0.12em] uppercase font-medium px-5 py-3 hover:bg-[#3a322a] transition-colors duration-200"
          >
            {CTA[lang] || CTA.en}
          </button>

          <button onClick={() => setMenuOpen((m) => !m)} className="xl:hidden text-[#211C18]" aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="xl:hidden bg-[#F4EFE8] border-t border-[#2A2420]/8 px-6 py-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto"
        >
          {NAV.map((l) => (
            <Link key={l.href} to={l.href} aria-current={location.pathname === l.href ? 'page' : undefined} className={`text-[12px] tracking-[0.16em] uppercase ${location.pathname === l.href ? 'text-[#A8874A]' : 'text-[#2A2420]/75'}`}>{label(l)}</Link>
          ))}
          {/* Language switch — the header one is hidden below sm, so phones need it here */}
          <div className="flex items-center gap-3 pt-2 text-[11px] font-medium text-[#2A2420]/50">
            {['en', 'es', 'pt'].map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`uppercase tracking-[0.16em] transition-opacity ${lang === l ? 'text-[#A8874A]' : 'opacity-60'}`}>{l}</button>
            ))}
          </div>
          <button onClick={() => navigate('/onboarding')} className="mt-2 rounded-full bg-[#211C18] text-white text-[11px] tracking-[0.12em] uppercase px-6 py-3">{CTA[lang] || CTA.en}</button>
        </motion.div>
      )}
    </motion.nav>
  );
}
