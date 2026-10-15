import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { WAITLIST_LINK } from '@/components/ScrollToTop';
import TefiLogo from '@/components/brand/TefiLogo';

const copy = {
  en: {
    line: 'Style, connected beautifully.',
    tag: 'Your AI personal image consultant — colours, style, closet, and every occasion you dress for, all backed by data.',
    join: 'Join the Waitlist', rights: 'All rights reserved.',
    cols: [
      { title: 'Product', links: [['AI Image Consultant', '/ai-image-consultant'], ['Color Analysis', '/color-analysis'], ['Style Avatar', '/style-avatar'], ['Closet Scanner', '/closet-scanner'], ['Shop', '/marketplace'], ['Trends', '/trends']] },
      { title: 'Get Started', links: [['Pricing', '/pricing'], ['Build My Profile', '/onboarding'], ['Join the Waitlist', '/#waitlist']] },
      { title: 'Promise', static: ['Privacy First', 'Science Backed', 'Style Focused'] },
    ],
  },
  es: {
    line: 'Estilo, conectado con belleza.',
    tag: 'Tu consultor de imagen personal con IA — colores, estilo, clóset y cada ocasión en que te vistes, todo respaldado por datos.',
    join: 'Unirme a la Lista', rights: 'Todos los derechos reservados.',
    cols: [
      { title: 'Producto', links: [['Consultor de Imagen IA', '/ai-image-consultant'], ['Análisis de Color', '/color-analysis'], ['Avatar de Estilo', '/style-avatar'], ['Escáner de Clóset', '/closet-scanner'], ['Tienda', '/marketplace'], ['Tendencias', '/trends']] },
      { title: 'Empieza', links: [['Precios', '/pricing'], ['Crear Mi Perfil', '/onboarding'], ['Unirme a la Lista', '/#waitlist']] },
      { title: 'Promesa', static: ['Privacidad Primero', 'Base Científica', 'Enfoque en Estilo'] },
    ],
  },
  pt: {
    line: 'Estilo, conectado com beleza.',
    tag: 'Seu consultor de imagem pessoal com IA — cores, estilo, closet e cada ocasião em que você se veste, tudo com base em dados.',
    join: 'Entrar na Lista', rights: 'Todos os direitos reservados.',
    cols: [
      { title: 'Produto', links: [['Consultor de Imagem IA', '/ai-image-consultant'], ['Análise de Cor', '/color-analysis'], ['Avatar de Estilo', '/style-avatar'], ['Scanner de Closet', '/closet-scanner'], ['Loja', '/marketplace'], ['Tendências', '/trends']] },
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
    <footer className="bg-[#0E0E0E] text-[#F7F3EC] border-t border-[#F7F3EC]/[0.08]">
      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 pt-20 pb-10">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <Link to="/" aria-label="Tefi — home" className="inline-block text-[#F7F3EC]">
              <TefiLogo title="" className="block w-[104px] h-auto" />
            </Link>
            <p className="font-serif italic font-normal text-[1.35rem] text-[#F7F3EC]/85 mt-6">{t.line}</p>
            <p className="text-[#F7F3EC]/45 text-[13px] leading-[1.75] mt-4 max-w-[300px]">{t.tag}</p>
            <button
              onClick={goWaitlist}
              className="mt-7 inline-flex rounded-[2px] bg-[#F7F3EC] text-[#0E0E0E] text-[10.5px] tracking-[0.22em] uppercase font-medium px-7 py-3.5 hover:bg-white transition-colors duration-300"
            >
              {t.join}
            </button>
          </div>

          {t.cols.map((col) => (
            <div key={col.title}>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#B5AC9F] mb-5">{col.title}</p>
              <ul className="space-y-3">
                {col.static
                  ? col.static.map((l) => <li key={l}><span className="text-[13.5px] text-[#F7F3EC]/45">{l}</span></li>)
                  : col.links.map(([label, href]) => (
                    <li key={label}>
                      {href === '/#waitlist'
                        ? <button onClick={goWaitlist} className="text-[13.5px] text-[#F7F3EC]/60 hover:text-[#F7F3EC] transition-colors">{label}</button>
                        : <Link to={href} className="text-[13.5px] text-[#F7F3EC]/60 hover:text-[#F7F3EC] transition-colors">{label}</Link>}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        {/* the sign-off — the wordmark at full width, true board hairlines */}
        <div className="mt-20 sm:mt-24 text-[#F7F3EC]" aria-hidden="true">
          <TefiLogo variant="wordmark" optical="display" title="" className="block w-full h-auto" />
        </div>

        <div className="mt-10 sm:mt-12 pt-7 border-t border-[#F7F3EC]/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-[11px] tracking-[0.08em] text-[#F7F3EC]/35">© 2026 Tefi International, S.A. {t.rights}</p>
          <button
            onClick={goWaitlist}
            className="text-[10.5px] tracking-[0.22em] uppercase text-[#B5AC9F] hover:text-[#F7F3EC] transition-colors">
            {t.join} →
          </button>
        </div>
      </div>
    </footer>
  );
}
