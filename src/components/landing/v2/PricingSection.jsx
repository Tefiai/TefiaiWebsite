import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal } from './ui';
import { PricingCard } from './cards';
import { PRICING_PLANS_I18N } from '@/lib/mockData';

const copy = {
  en: { eyebrow: 'Pricing', title: 'One Membership. Your Whole Image, Handled.', sub: 'Start free. Upgrade when you want the full intelligence.' },
  es: { eyebrow: 'Precios', title: 'Una Membresía. Toda Tu Imagen, Resuelta.', sub: 'Empieza gratis. Sube de plan cuando quieras la inteligencia completa.' },
  pt: { eyebrow: 'Preços', title: 'Uma Assinatura. Sua Imagem Inteira, Resolvida.', sub: 'Comece grátis. Faça upgrade quando quiser a inteligência completa.' },
};

export default function PricingSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const PRICING_PLANS = PRICING_PLANS_I18N[lang] || PRICING_PLANS_I18N.en;

  return (
    <section id="pricing" className="bg-[#EDE6DB] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#A8874A]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#211C18] mt-4">{t.title}</h2>
          <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-14 max-w-[1100px] mx-auto items-stretch">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <PricingCard plan={plan} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
