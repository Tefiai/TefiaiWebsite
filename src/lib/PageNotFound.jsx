import React from 'react';
import TefiLogoV2 from '@/components/brand/TefiLogoV2';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { WAITLIST_LINK } from '@/components/ScrollToTop';

const copy = {
  en: { eyebrow: 'Page not found', title: 'This look doesn’t exist.', sub: 'The page you followed has moved or was never here. Everything you need is one click away.', home: 'Back to home', wait: 'Join the waitlist' },
  es: { eyebrow: 'Página no encontrada', title: 'Este look no existe.', sub: 'La página que seguiste se movió o nunca existió. Todo lo que necesitas está a un clic.', home: 'Volver al inicio', wait: 'Unirme a la lista' },
  pt: { eyebrow: 'Página não encontrada', title: 'Esse look não existe.', sub: 'A página que você seguiu mudou ou nunca existiu. Tudo o que você precisa está a um clique.', home: 'Voltar ao início', wait: 'Entrar na lista' },
};

// Branded 404 — same cream / ink / gold language as the rest of the site.
export default function PageNotFound() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0E0E0E] flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="relative max-w-[560px] text-center">
        <Link to="/" aria-label="Tefi — home" className="inline-block mb-12 text-[#0E0E0E]">
          <TefiLogoV2 title="" className="block w-[112px] h-auto" />
        </Link>
        <span className="block text-[11px] tracking-[0.3em] uppercase text-[#6E6457]">{t.eyebrow} · 404</span>
        <h1 className="font-serif text-[2.6rem] sm:text-[3.6rem] leading-[1.04] mt-5">{t.title}</h1>
        <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-6">{t.sub}</p>
        <p className="text-[11px] text-[#807A71] mt-3 font-mono break-all">{pathname}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="inline-flex items-center rounded-full bg-[#0E0E0E] text-white text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#2E2D2A] transition-colors">{t.home}</Link>
          <Link to={WAITLIST_LINK.pathname} state={WAITLIST_LINK.state} className="inline-flex items-center rounded-full border border-[#0E0E0E]/30 text-[#0E0E0E] text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#0E0E0E] hover:text-white transition-colors">{t.wait}</Link>
        </div>
      </div>
    </div>
  );
}
