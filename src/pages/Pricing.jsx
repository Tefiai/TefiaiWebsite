import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PricingPlans from '@/components/landing/v4/PricingPlans';
import { CtaBanner } from '@/components/landing/v4/Sections';
import { Container, Eyebrow, Accent } from '@/components/landing/v4/kit';
import { useLang } from '@/lib/LanguageContext';
import { useCopy } from '@/lib/siteCopy';

export default function Pricing() {
  const { lang } = useLang();
  const t = useCopy(lang).pricing;
  return (
    <MarketingLayout>
      <section aria-labelledby="pricing-title" className="bg-[#F8F3EA] pt-32 lg:pt-40 pb-16 lg:pb-20">
        <Container>
          <div className="text-center">
            <Eyebrow light>{t.eyebrow}</Eyebrow>
            <h1 id="pricing-title" className="font-serif mt-5 text-[40px] lg:text-[56px] leading-[1.1] text-black text-balance"><Accent text={t.title} /></h1>
          </div>
          <div className="mt-12 lg:mt-16"><PricingPlans source="pricing-page" /></div>
          <p className="mt-7 text-center text-[12.5px] text-[#707070]">{t.foot}</p>
        </Container>
      </section>
      <CtaBanner source="pricing-page-cta" />
    </MarketingLayout>
  );
}
