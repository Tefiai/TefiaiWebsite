import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, Btn } from './ui';

// Home defaults are trilingual; deep pages pass their own (English) copy and image.
const DEFAULTS = {
  en: { title: 'Your best look is data-driven. Your confidence is real.', sub: 'Join the women building a personal image they trust — backed by color science, style intelligence, and AI try-on.', cta: 'Get Started', eyebrow: 'Early access' },
  es: { title: 'Tu mejor look se basa en datos. Tu confianza es real.', sub: 'Únete a las mujeres que construyen una imagen personal en la que confían — con ciencia del color, inteligencia de estilo y prueba virtual con IA.', cta: 'Comenzar', eyebrow: 'Acceso anticipado' },
  pt: { title: 'Seu melhor look é guiado por dados. Sua confiança é real.', sub: 'Junte-se às mulheres que constroem uma imagem pessoal em que confiam — com ciência da cor, inteligência de estilo e prova virtual com IA.', cta: 'Começar', eyebrow: 'Acesso antecipado' },
};

export default function CTASection({ title, sub, ctaLabel, to = '/onboarding', image = '/ui/cta-dressing-room.jpg', id = 'cta' }) {
  const { lang } = useLang();
  const d = DEFAULTS[lang] || DEFAULTS.en;
  return (
    <section id={id} className="bg-[#F7F3EC] px-4 sm:px-8 py-14 sm:py-20">
      <div className="max-w-[1320px] mx-auto rounded-[2px] overflow-hidden bg-[#EFEAE2] grid md:grid-cols-2">
        <div className="px-8 sm:px-14 lg:px-20 py-14 sm:py-20 flex items-center">
          <Reveal>
            <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]"><span className="w-6 h-px bg-[#0E0E0E]/30" />{d.eyebrow}</p>
            <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#0E0E0E] mt-6 text-balance">{title || d.title}</h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#5E5A54] max-w-[420px]">{sub || d.sub}</p>
            <div className="mt-9">
              <Btn to={to}>{ctaLabel || d.cta}</Btn>
            </div>
          </Reveal>
        </div>
        <div className="relative min-h-[360px] md:min-h-[540px] bg-[#E6E0D7]">
          <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
