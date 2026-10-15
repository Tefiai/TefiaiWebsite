import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import TefiLogo from '@/components/brand/TefiLogo';
import { WAITLIST_LINK } from '@/components/ScrollToTop';

const NAV = [
  { en: 'AI Image Consultant', es: 'Consultor de Imagen IA', pt: 'Consultor de Imagem IA', href: '/ai-image-consultant' },
  { en: 'Color Analysis', es: 'Análisis de Color', pt: 'Análise de Cor', href: '/color-analysis' },
  { en: 'Style Avatar', es: 'Avatar de Estilo', pt: 'Avatar de Estilo', href: '/style-avatar' },
  { en: 'Closet Scanner', es: 'Escáner de Clóset', pt: 'Scanner de Closet', href: '/closet-scanner' },
  { en: 'Shop', es: 'Tienda', pt: 'Loja', href: '/marketplace' },
  { en: 'Trends', es: 'Tendencias', pt: 'Tendências', href: '/trends' },
  { en: 'Pricing', es: 'Precios', pt: 'Preços', href: '/pricing' },
];

const CTA = { en: 'Get Your Profile', es: 'Crear Mi Perfil', pt: 'Criar Meu Perfil' };
const BAR = {
  en: 'Early access is open — join the waitlist',
  es: 'El acceso anticipado está abierto — únete a la lista',
  pt: 'O acesso antecipado está aberto — entre na lista',
};

export default function NavbarV2() {
  const { lang, setLang } = useLang();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const label = (l) => l[lang] || l.en;
  const goWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else navigate(WAITLIST_LINK.pathname, { state: WAITLIST_LINK.state });
  };

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
        scrolled || menuOpen ? 'bg-[#F7F3EC]/95 backdrop-blur-xl border-[#0E0E0E]/[0.07]' : 'bg-[#F7F3EC]/50 backdrop-blur-[6px] border-transparent'
      }`}
    >
      {/* Announcement — a thin black line, gone once you scroll */}
      <div className={`overflow-hidden bg-[#0E0E0E] transition-[height] duration-500 ${scrolled || menuOpen ? 'h-0' : 'h-8'}`}>
        <button onClick={goWaitlist} className="w-full h-8 flex items-center justify-center gap-3 px-4 text-[9px] sm:text-[10px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#F7F3EC]/85 hover:text-[#F7F3EC] transition-colors">
          <span className="w-1 h-1 rounded-full bg-[#A89784] shrink-0" />
          <span className="truncate">{BAR[lang] || BAR.en}</span>
        </button>
      </div>
      <div className={`max-w-[1340px] mx-auto px-5 sm:px-9 flex items-center justify-between gap-4 transition-[height] duration-500 ${scrolled ? 'h-[68px]' : 'h-[72px] sm:h-[86px]'}`}>
        {/* Logo — the ribbon T over TEFI, black on bone */}
        <Link to="/" aria-label="Tefi — home" className="shrink-0 text-[#0E0E0E]">
          <TefiLogo title="" className={`block h-auto transition-[width] duration-500 ${scrolled ? 'w-[44px]' : 'w-[48px] sm:w-[60px]'}`} />
        </Link>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-6 2xl:gap-9">
          {NAV.map((l) => {
            const active = location.pathname === l.href;
            return (
              <Link
                key={l.href}
                to={l.href}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1.5 text-[10.5px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                  active ? 'text-[#0E0E0E]' : 'text-[#0E0E0E]/60 hover:text-[#0E0E0E]'
                }`}
              >
                {label(l)}
                <span className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#0E0E0E] origin-left transition-transform duration-500 ${active ? 'scale-x-100' : 'scale-x-0'}`} />
              </Link>
            );
          })}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.16em] text-[#0E0E0E]">
            {['en', 'es', 'pt'].map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && <span className="opacity-20">/</span>}
                <button onClick={() => setLang(l)} aria-pressed={lang === l} className={`uppercase transition-opacity ${lang === l ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}>{l}</button>
              </React.Fragment>
            ))}
          </div>

          <button
            onClick={() => navigate('/onboarding')}
            className="hidden sm:inline-flex items-center rounded-[2px] bg-[#0E0E0E] text-[#F7F3EC] text-[10.5px] tracking-[0.2em] uppercase font-medium px-6 py-3.5 hover:bg-[#2E2D2A] transition-colors duration-300"
          >
            {CTA[lang] || CTA.en}
          </button>

          <button onClick={() => setMenuOpen((m) => !m)} className="xl:hidden text-[#0E0E0E]" aria-label="Menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} strokeWidth={1.25} /> : <Menu size={22} strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="xl:hidden bg-[#F7F3EC] border-t border-[#0E0E0E]/[0.07] px-6 py-7 flex flex-col gap-5 max-h-[80vh] overflow-y-auto"
        >
          {NAV.map((l) => (
            <Link key={l.href} to={l.href} aria-current={location.pathname === l.href ? 'page' : undefined} className={`text-[12px] tracking-[0.2em] uppercase ${location.pathname === l.href ? 'text-[#0E0E0E]' : 'text-[#0E0E0E]/65'}`}>{label(l)}</Link>
          ))}
          {/* Language switch — the header one is hidden below sm, so phones need it here */}
          <div className="flex items-center gap-4 pt-3 border-t border-[#0E0E0E]/[0.07] text-[11px] text-[#0E0E0E]">
            {['en', 'es', 'pt'].map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`uppercase tracking-[0.2em] transition-opacity ${lang === l ? 'opacity-100' : 'opacity-40'}`}>{l}</button>
            ))}
          </div>
          <button onClick={() => navigate('/onboarding')} className="mt-1 rounded-[2px] bg-[#0E0E0E] text-[#F7F3EC] text-[11px] tracking-[0.2em] uppercase px-6 py-4">{CTA[lang] || CTA.en}</button>
        </motion.div>
      )}
    </motion.nav>
  );
}
