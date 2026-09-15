import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { WAITLIST_LINK } from '@/components/ScrollToTop';

const copy = {
  en: {
    tag: 'Your AI personal image consultant — colours, style, closet, and every occasion you dress for, all backed by data.',
    join: 'Join the Waitlist', rights: 'All rights reserved.',
    cols: [
      { title: 'Product', links: [['AI Image Consultant', '/ai-image-consultant'], ['Color Analysis', '/color-analysis'], ['Style Avatar', '/style-avatar'], ['Closet Scanner', '/closet-scanner']] },
      { title: 'Get Started', links: [['Pricing', '/pricing'], ['Build My Profile', '/onboarding'], ['Join the Waitlist', '/#waitlist']] },
      { title: 'Promise', static: ['Privacy First', 'Science Backed', 'Style Focused'] },
    ],
  },
  es: {
    tag: 'Tu consultor de imagen personal con IA — colores, estilo, clóset y cada ocasión en que te vistes, todo respaldado por datos.',
    join: 'Unirme a la Lista', rights: 'Todos los derechos reservados.',
    cols: [
      { title: 'Producto', links: [['Consultor de Imagen IA', '/ai-image-consultant'], ['Análisis de Color', '/color-analysis'], ['Avatar de Estilo', '/style-avatar'], ['Escáner de Clóset', '/closet-scanner']] },
      { title: 'Empieza', links: [['Precios', '/pricing'], ['Crear Mi Perfil', '/onboarding'], ['Unirme a la Lista', '/#waitlist']] },
      { title: 'Promesa', static: ['Privacidad Primero', 'Base Científica', 'Enfoque en Estilo'] },
    ],
  },
  pt: {
    tag: 'Seu consultor de imagem pessoal com IA — cores, estilo, closet e cada ocasião em que você se veste, tudo com base em dados.',
    join: 'Entrar na Lista', rights: 'Todos os direitos reservados.',
    cols: [
      { title: 'Produto', links: [['Consultor de Imagem IA', '/ai-image-consultant'], ['Análise de Cor', '/color-analysis'], ['Avatar de Estilo', '/style-avatar'], ['Scanner de Closet', '/closet-scanner']] },
      { title: 'Comece', links: [['Preços', '/pricing'], ['Criar Meu Perfil', '/onboarding'], ['Entrar na Lista', '/#waitlist']] },
      { title: 'Promessa', static: ['Privacidade Primeiro', 'Base Científica', 'Foco em Estilo'] },
    ],
  },
};

export default function FooterV2() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  // Scroll to the on-page waitlist form if it exists; otherwise go home to it.
  const goWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else navigate(WAITLIST_LINK.pathname, { state: WAITLIST_LINK.state });
  };
  return (
    <footer className="bg-[#14110D] text-white">
      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-[1.4rem] tracking-[0.2em] uppercase">Agent Tefi</span>
              <span className="text-[9.5px] tracking-[0.36em] text-white uppercase mt-1.5">Personal Image Intelligence</span>
            </div>
            <p className="text-white/45 text-[13.5px] leading-[1.7] mt-5 max-w-[280px]">{t.tag}</p>
            <button
              onClick={goWaitlist}
              className="mt-6 inline-flex rounded-full bg-[#A8874A] text-[#14110D] text-[11px] tracking-[0.14em] uppercase font-semibold px-6 py-3 hover:bg-[#c0a063] transition-colors"
            >
              {t.join}
            </button>
          </div>

          {t.cols.map((col) => (
            <div key={col.title}>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#B89A6B] mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.static
                  ? col.static.map((l) => <li key={l}><span className="text-[13.5px] text-white/45">{l}</span></li>)
                  : col.links.map(([label, href]) => (
                    <li key={label}>
                      {href === '/#waitlist'
                        ? <button onClick={goWaitlist} className="text-[13.5px] text-white/55 hover:text-white transition-colors">{label}</button>
                        : <Link to={href} className="text-[13.5px] text-white/55 hover:text-white transition-colors">{label}</Link>}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-[12px] text-white/35">© 2026 AgentTefi. {t.rights}</p>
          <button
            onClick={goWaitlist}
            className="text-[12px] tracking-[0.12em] uppercase text-[#B89A6B] hover:text-white transition-colors">
            {t.join} →
          </button>
        </div>
      </div>
    </footer>
  );
}
