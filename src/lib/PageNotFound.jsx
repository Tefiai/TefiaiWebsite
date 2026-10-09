import React from 'react';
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
    <div className="min-h-screen bg-[#F4EFE8] text-[#211C18] flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 40% at 70% 20%, rgba(168,135,74,0.12), transparent 70%)' }} />
      <div className="relative max-w-[560px] text-center">
        <Link to="/" className="inline-flex flex-col items-center leading-none mb-12">
          <span className="font-serif text-[1.55rem] tracking-[0.42em] mr-[-0.42em] uppercase">Tefi</span>
          <span className="text-[8px] tracking-[0.38em] text-[#A8874A] uppercase mt-1">Personal Image Intelligence</span>
        </Link>
        <span className="block text-[11px] tracking-[0.3em] uppercase text-[#A8874A]">{t.eyebrow} · 404</span>
        <h1 className="font-serif text-[2.6rem] sm:text-[3.6rem] leading-[1.04] mt-5">{t.title}</h1>
        <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-6">{t.sub}</p>
        <p className="text-[11px] text-[#8C7B6B] mt-3 font-mono break-all">{pathname}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="inline-flex items-center rounded-full bg-[#211C18] text-white text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#3a322a] transition-colors">{t.home}</Link>
          <Link to={WAITLIST_LINK.pathname} state={WAITLIST_LINK.state} className="inline-flex items-center rounded-full border border-[#211C18]/30 text-[#211C18] text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#211C18] hover:text-white transition-colors">{t.wait}</Link>
        </div>
      </div>
    </div>
  );
}
