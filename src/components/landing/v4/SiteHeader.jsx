import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import TefiLogo from '@/components/brand/TefiLogo';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import { Pill, track } from './kit';

export const SECTION_IDS = ['how-it-works', 'color-analysis', 'pricing'];

// Horizontal lockup: the ribbon mark followed by the wordmark.
export function Lockup({ className = '', markClass = 'h-[22px]', wordClass = 'h-[12px]' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <TefiLogo variant="mark" title="" className={`w-auto ${markClass}`} />
      <TefiLogo variant="wordmark" title="" className={`w-auto ${wordClass}`} />
    </span>
  );
}

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// In-page links: on the home page scroll to the section and leave a #hash; from any other
// page go home and land on it (ScrollToTop handles the landing).
export function useSectionNav() {
  const location = useLocation();
  const navigate = useNavigate();
  return (id) => (e) => {
    e?.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduceMotion() ? 'instant' : 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${id}`);
        return;
      }
    }
    navigate('/', { state: { scrollTo: id } });
  };
}

// Scroll-spy: which section's link is current.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) { setActive(null); return; }
    let raf = null;
    const check = () => {
      raf = null;
      const line = window.innerHeight * 0.35;
      let cur = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) cur = id;
      }
      setActive(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    const t = setInterval(check, 1200); // safety net for throttled frames
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); clearInterval(t); if (raf) cancelAnimationFrame(raf); };
  }, [enabled]);
  return active;
}

export default function SiteHeader() {
  const { lang, setLang } = useLang();
  const t = useCopy(lang).nav;
  const location = useLocation();
  const go = useSectionNav();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(location.pathname === '/');

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { id: 'how-it-works', label: t.how },
    { id: 'color-analysis', label: t.color },
    { id: 'pricing', label: t.pricing },
  ];

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-black focus:text-white focus:rounded-full focus:px-5 focus:py-2.5 focus:text-[14px]">
        {t.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#EEEEEE] transition-shadow duration-300 ${scrolled || open ? 'shadow-[0_1px_16px_rgba(0,0,0,0.05)]' : ''}`}
      >
        <div className="mx-auto w-full max-w-[1208px] px-5 sm:px-10 lg:px-14 h-16 lg:h-20 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-6">
          <Link to="/" aria-label={t.home} className="justify-self-start text-black" onClick={() => location.pathname === '/' && window.scrollTo({ top: 0, behavior: reduceMotion() ? 'instant' : 'smooth' })}>
            <Lockup />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`/#${l.id}`}
                    onClick={go(l.id)}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`relative text-[14px] text-black py-2 transition-colors duration-200 hover:text-[#63252F] after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-px after:bg-current after:origin-left after:transition-transform after:duration-300 ${active === l.id ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="justify-self-end flex items-center gap-2.5">
            <Pill href={loginHref('header')} variant="secondary" size="sm" className="hidden sm:inline-flex" onClick={() => track('cta_click', { location: 'header', label: 'login' })}>{t.login}</Pill>
            <Pill href={signupHref('header')} variant="primary" size="sm" onClick={() => track('cta_click', { location: 'header', label: 'signup' })}>{t.signup}</Pill>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.close : t.menu}
              className="lg:hidden -mr-2 ml-1 w-10 h-10 inline-flex items-center justify-center rounded-full text-black hover:bg-[#F3EFE9] transition-colors"
            >
              {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {open && (
          <div id="site-menu" className="lg:hidden border-t border-[#EEEEEE] bg-white">
            <nav aria-label="Main mobile" className="mx-auto max-w-[1208px] px-5 sm:px-10 py-6">
              <ul className="flex flex-col">
                {links.map((l) => (
                  <li key={l.id} className="border-b border-[#EEEEEE]">
                    <a href={`/#${l.id}`} onClick={(e) => { setOpen(false); go(l.id)(e); }} className="block py-4 font-serif text-[22px] text-black">{l.label}</a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between gap-4">
                <Pill href={loginHref('menu')} variant="secondary" size="sm" className="sm:hidden">{t.login}</Pill>
                <div className="flex items-center gap-1 text-[13px]" role="group" aria-label="Language">
                  {['en', 'es', 'pt'].map((l) => (
                    <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
                      className={`uppercase w-10 h-10 rounded-full transition-colors ${lang === l ? 'bg-black text-white' : 'text-[#5C5C5C] hover:text-black'}`}>{l}</button>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
