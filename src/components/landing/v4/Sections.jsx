import React from 'react';
import TefiLogoV2 from '@/components/brand/TefiLogoV2';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import PricingPlans from './PricingPlans';
import { Container, Section, Eyebrow, Pill, Accent, track } from './kit';

export function Pricing() {
  const { lang } = useLang();
  const t = useCopy(lang).pricing;
  return (
    <Section id="pricing" labelledBy="pricing-title" tone="alt">
      <Container>
        <div className="text-center">
          <Eyebrow light>{t.eyebrow}</Eyebrow>
          <h2 id="pricing-title" className="font-serif mt-4 lg:mt-[17px] text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] text-black text-balance"><Accent text={t.title} /></h2>
        </div>
        <div className="mt-10 lg:mt-[47px]">
          <PricingPlans source="pricing" />
        </div>
        <p className="mt-7 text-center text-[12.5px] leading-[1.26] text-[#8A8A8A]">{t.foot}</p>
      </Container>
    </Section>
  );
}

export function CtaBanner({ source = 'cta' }) {
  const { lang } = useLang();
  const t = useCopy(lang).cta;
  return (
    <section id="get-started" aria-labelledby="cta-title" className="bg-white border-t border-[#EEEEEE] pt-16 lg:pt-20 scroll-mt-20">
      <Container>
        <div className="on-dark rounded-[24px] lg:rounded-[30px] bg-[#63252F] text-white text-center px-6 sm:px-8 py-14 lg:py-16 flex flex-col items-center">
          <TefiLogoV2 variant="mark" title="" className="w-16 h-auto text-white" />
          <h2 id="cta-title" className="font-serif mt-[27px] text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.15] text-balance"><Accent text={t.title} /></h2>
          <p className="mt-[15px] max-w-[460px] text-[16px] leading-[1.6] text-[#E6D3D6]">{t.sub}</p>
          <div className="mt-[30px] w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-start justify-center gap-3">
            <Pill href={signupHref(source)} variant="inverted" className="sm:!px-14" onClick={() => track('cta_click', { location: source, label: 'signup' })}>{t.signup}</Pill>
            <Pill href={loginHref(source)} variant="ghostDark" className="sm:!px-12" onClick={() => track('cta_click', { location: source, label: 'login' })}>{t.login}</Pill>
          </div>
          <p className="mt-7 text-[13px] leading-[1.26] text-[#E6D3D6]">{t.stores}</p>
        </div>
      </Container>
    </section>
  );
}
