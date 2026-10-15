import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import CTASection from '@/components/landing/v2/CTASection';
import { Eyebrow, Reveal } from '@/components/landing/v2/ui';
import { PricingCard } from '@/components/landing/v2/cards';
import { useLang } from '@/lib/LanguageContext';
import { PRICING_PLANS_I18N } from '@/lib/mockData';

const copy = {
  en: {
    eyebrow: 'Membership', title1: 'Choose your', title2: 'image intelligence', title3: 'plan.',
    sub: 'Unlock the full power of Tefi — from color science to a personal stylist in your pocket.',
    fine: 'Cancel anytime · 14-day money-back guarantee · Secure checkout',
    ctaTitle: 'Invest in how you show up.', ctaSub: 'Your image opens doors. Choose the plan that turns getting dressed into your advantage.', cta: 'Get Started',
  },
  es: {
    eyebrow: 'Membresía', title1: 'Elige tu plan de', title2: 'inteligencia de imagen', title3: '',
    sub: 'Desbloquea todo el poder de Tefi — de la ciencia del color a un estilista personal en tu bolsillo.',
    fine: 'Cancela cuando quieras · Garantía de 14 días · Pago seguro',
    ctaTitle: 'Invierte en cómo te presentas.', ctaSub: 'Tu imagen abre puertas. Elige el plan que convierte el vestirte en tu ventaja.', cta: 'Empezar',
  },
  pt: {
    eyebrow: 'Assinatura', title1: 'Escolha seu plano de', title2: 'inteligência de imagem', title3: '',
    sub: 'Desbloqueie todo o poder da Tefi — da ciência da cor a um estilista pessoal no seu bolso.',
    fine: 'Cancele quando quiser · Garantia de 14 dias · Pagamento seguro',
    ctaTitle: 'Invista em como você se apresenta.', ctaSub: 'Sua imagem abre portas. Escolha o plano que transforma o vestir na sua vantagem.', cta: 'Começar',
  },
};

export default function Pricing() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const plans = PRICING_PLANS_I18N[lang] || PRICING_PLANS_I18N.en;

  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="bg-[#F7F3EC] pt-36 pb-12 px-6 sm:px-10 text-center">
        <Reveal>
          <div className="mb-5 flex justify-center"><Eyebrow>{t.eyebrow}</Eyebrow></div>
          <h1 className="font-serif text-[2.6rem] sm:text-[3.6rem] leading-[1.05] text-[#0E0E0E] max-w-3xl mx-auto">
            {t.title1} <span className="italic text-[#6E6457]">{t.title2}</span> {t.title3}
          </h1>
          <p className="text-[#5E5A54] text-[16px] leading-[1.7] mt-6 max-w-xl mx-auto">{t.sub}</p>
        </Reveal>
      </section>

      {/* Plans */}
      <section className="bg-[#F7F3EC] pb-24 px-6 sm:px-10">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-3 items-stretch border-y border-[#0E0E0E]/12">
          {plans.map((plan, i) => <PricingCard key={plan.name} plan={plan} index={i} />)}
        </div>
        <p className="text-center text-[13px] text-[#807A71] mt-10">{t.fine}</p>
      </section>

      <CTASection title={t.ctaTitle} sub={t.ctaSub} ctaLabel={t.cta} image="/ui/look-4.jpg" />
    </MarketingLayout>
  );
}
