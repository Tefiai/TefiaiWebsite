import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';

const copy = {
  en: { eyebrow: 'AI Image Consultant · Flagship', title: 'See Your Whole Image, Handled.', sub: 'One consultant for colour, style, closet, travel, and every occasion you dress for — watch it work.', cta: 'Meet Your Consultant', chip: 'Live consultation' },
  es: { eyebrow: 'Consultor de Imagen IA · Insignia', title: 'Mira Toda Tu Imagen, Resuelta.', sub: 'Un consultor para color, estilo, clóset, viajes y cada ocasión en que te vistes — míralo en acción.', cta: 'Conoce Tu Consultor', chip: 'Consulta en vivo' },
  pt: { eyebrow: 'Consultor de Imagem IA · Destaque', title: 'Veja Toda a Sua Imagem, Resolvida.', sub: 'Um consultor para cor, estilo, closet, viagens e cada ocasião em que você se veste — veja funcionando.', cta: 'Conheça Seu Consultor', chip: 'Consultoria ao vivo' },
};

export default function ConsultantShowcaseSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="consultant" className="relative bg-[#17140F] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 8%, rgba(168,135,74,0.18), transparent 70%)' }} />
      <div className="relative max-w-[1100px] mx-auto text-center">
        <span className="text-[11px] tracking-[0.3em] uppercase text-[#B89A6B]">{t.eyebrow}</span>
        <h2 className="font-serif text-[2.3rem] sm:text-[3.4rem] leading-[1.05] text-white mt-4 max-w-3xl mx-auto">{t.title}</h2>
        <p className="text-white/60 text-[15px] sm:text-[16px] leading-[1.7] mt-5 max-w-xl mx-auto">{t.sub}</p>

        <div className="mt-12 mx-auto max-w-[1040px] relative">
          <div className="absolute -inset-6 rounded-[40px] pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 65% at 50% 45%, rgba(168,135,74,0.28), transparent 72%)', filter: 'blur(30px)' }} />
          <div className="relative rounded-[26px] overflow-hidden bg-[#0c0a08] ring-1 ring-white/15 border border-white/20 shadow-[0_70px_140px_-40px_rgba(0,0,0,0.85)]" style={{ aspectRatio: '864 / 496' }}>
            <video src="/video/ai-image-consultant.mp4" autoPlay muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(12,10,8,0.4), transparent 55%)' }} />
            <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
              <Sparkles size={11} className="text-[#E8D4A8]" />
              <span className="text-[9px] tracking-[0.16em] uppercase text-[#E8D4A8]">{t.chip}</span>
            </span>
          </div>
        </div>

        <div className="mt-10"><Btn to="/ai-image-consultant" variant="gold">{t.cta}</Btn></div>
      </div>
    </section>
  );
}
