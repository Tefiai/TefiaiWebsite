import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Btn, Caption } from './ui';
import LazyVideo from './LazyVideo';

const copy = {
  en: { eyebrow: 'AI Image Consultant', title: 'See your whole image, handled.', sub: 'One consultant for colour, style, closet, travel, and every occasion you dress for — watch it work.', cta: 'Meet Your Consultant', caption: 'The consultation, in motion' },
  es: { eyebrow: 'Consultor de Imagen IA', title: 'Mira toda tu imagen, resuelta.', sub: 'Un consultor para color, estilo, clóset, viajes y cada ocasión en que te vistes — míralo en acción.', cta: 'Conoce Tu Consultor', caption: 'La consulta, en movimiento' },
  pt: { eyebrow: 'Consultor de Imagem IA', title: 'Veja toda a sua imagem, resolvida.', sub: 'Um consultor para cor, estilo, closet, viagens e cada ocasião em que você se veste — veja funcionando.', cta: 'Conheça Seu Consultor', caption: 'A consultoria, em movimento' },
};

export default function ConsultantShowcaseSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="consultant" className="relative bg-[#0E0E0E] py-24 sm:py-32 px-6 sm:px-10 overflow-hidden">
      <div className="relative max-w-[1100px] mx-auto text-center">
        <p className="inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#B5AC9F]">
          <span className="text-[#FFFFFF]/80">01</span><span className="w-6 h-px bg-[#B5AC9F]/50" />{t.eyebrow}
        </p>
        <h2 className="font-serif text-[2.3rem] sm:text-[3.6rem] leading-[1.05] text-[#FFFFFF] mt-6 max-w-3xl mx-auto text-balance">{t.title}</h2>
        <p className="text-[#FFFFFF]/60 text-[15px] sm:text-[16px] leading-[1.75] mt-6 max-w-xl mx-auto">{t.sub}</p>

        {/* film shown at its native 864px so it stays crisp */}
        <div className="mt-14 mx-auto max-w-[864px] text-left">
          <div className="relative rounded-[2px] overflow-hidden bg-[#161514]" style={{ aspectRatio: '864 / 496' }}>
            <LazyVideo src="/video/consultant-v4.mp4" poster="/video/poster-consultant-v4.jpg" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <Caption light n="Fig. 01">{t.caption}</Caption>
        </div>

        <div className="mt-12"><Btn to="/ai-image-consultant" variant="gold">{t.cta}</Btn></div>
      </div>
    </section>
  );
}
