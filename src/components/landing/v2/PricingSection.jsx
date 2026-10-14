import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal } from './ui';
import { PricingCard } from './cards';
import { PRICING_PLANS_I18N } from '@/lib/mockData';

const copy = {
  en: { eyebrow: 'Pricing', title: 'One membership. Your whole image, handled.', sub: 'Start free. Upgrade when you want the full intelligence.' },
  es: { eyebrow: 'Precios', title: 'Una membresía. Toda tu imagen, resuelta.', sub: 'Empieza gratis. Sube de plan cuando quieras la inteligencia completa.' },
  pt: { eyebrow: 'Preços', title: 'Uma assinatura. Sua imagem inteira, resolvida.', sub: 'Comece grátis. Faça upgrade quando quiser a inteligência completa.' },
};

export default function PricingSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const PRICING_PLANS = PRICING_PLANS_I18N[lang] || PRICING_PLANS_I18N.en;

  return (
    <section id="pricing" className="bg-[#EFEAE2] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <p className="inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]"><span className="w-6 h-px bg-[#0E0E0E]/30" />{t.eyebrow}<span className="w-6 h-px bg-[#0E0E0E]/30" /></p>
          <h2 className="font-serif text-[2.2rem] sm:text-[3.1rem] leading-[1.07] text-[#0E0E0E] mt-6 text-balance">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 mt-16 max-w-[1100px] mx-auto items-stretch border-y border-[#0E0E0E]/12">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08} className="h-full">
              <PricingCard plan={plan} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
