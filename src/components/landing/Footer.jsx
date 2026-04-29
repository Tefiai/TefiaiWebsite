import React from 'react';
import { useLang } from '@/lib/LanguageContext';

export default function Footer() {
  const { lang, toggle } = useLang();

  return (
    <footer className="py-16 sm:py-20 bg-[#1C1A17]">
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
          <span className="font-serif text-xl text-[#F5F2EC]">AgentFit</span>
          <div className="flex items-center gap-8 text-[10px] tracking-[0.25em] uppercase text-[#F5F2EC]/40">
            <a href="#" className="hover:text-[#F5F2EC]/70 transition-colors">
              {lang === 'en' ? 'Privacy' : 'Privacidad'}
            </a>
            <a href="#" className="hover:text-[#F5F2EC]/70 transition-colors">
              {lang === 'en' ? 'Contact' : 'Contacto'}
            </a>
            <button onClick={toggle} className="hover:text-[#F5F2EC]/70 transition-colors">
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[#F5F2EC]/8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-[10px] tracking-wide text-[#F5F2EC]/25">
            © 2026 AgentFit. Adaptive intelligence for life.
          </p>
          <p className="text-[10px] tracking-wide text-[#F5F2EC]/25">
            {lang === 'en' ? 'Built by people who lived the problem.' : 'Construido por personas que vivieron el problema.'}
          </p>
        </div>
      </div>
    </footer>
  );
}