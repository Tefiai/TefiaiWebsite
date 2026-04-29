import React from 'react';
import { useLang } from '@/lib/LanguageContext';

export default function Footer() {
  const { lang, toggle } = useLang();

  return (
    <footer className="py-16 sm:py-20 bg-[#1C1A17] border-t border-[#F5F2EC]/6">
      <div className="max-w-7xl mx-auto px-8 sm:px-14">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
          <span className="font-serif text-lg text-[#F5F2EC]/60">AgentTefi</span>
          <div className="flex items-center gap-8 text-[9px] tracking-[0.3em] uppercase text-[#F5F2EC]/30">
            <a href="#" className="hover:text-[#F5F2EC]/60 transition-colors">
              {lang === 'en' ? 'Privacy' : 'Privacidad'}
            </a>
            <a href="mailto:hello@agenttefi.com" className="hover:text-[#F5F2EC]/60 transition-colors">
              {lang === 'en' ? 'Contact' : 'Contacto'}
            </a>
            <button onClick={toggle} className="hover:text-[#F5F2EC]/60 transition-colors">
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[#F5F2EC]/6">
          <p className="text-[9px] tracking-wide text-[#F5F2EC]/20">
            © 2026 AgentTefi. {lang === 'en' ? 'Closet Intelligence.' : 'Inteligencia de clóset.'}
          </p>
        </div>
      </div>
    </footer>
  );
}