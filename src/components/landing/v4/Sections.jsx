import React from 'react';
import TefiLogo from '@/components/brand/TefiLogo';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import { BrandLogos } from '@/components/landing/v2/BrandStrip';
import PricingPlans from './PricingPlans';
import { Container, Section, Eyebrow, Pill, Accent, track } from './kit';

// Brands in the app — logos for illustration, partnerships coming soon (no "partners" claim).
export function BrandsRow() {
  const { lang } = useLang();
  const t = useCopy(lang).brands;
  return (
    <section aria-labelledby="brands-title" className="bg-white border-t border-[#EEEEEE] py-14 lg:py-16">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 lg:gap-10">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 id="brands-title" className="font-serif mt-3 text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.05] text-black"><Accent text={t.title} /></h2>
          </div>
          <p className="max-w-[360px] text-[12.5px] leading-[1.5] text-[#8A8A8A] lg:text-right">{t.note}</p>
        </div>
        <div className="mt-10 rounded-[24px] border border-[#EEEEEE] bg-[#FBF9F5] px-6 sm:px-10 py-9">
          <BrandLogos scale={0.9} />
        </div>
      </Container>
    </section>
  );
}

export function Pricing() {
  const { lang } = useLang();
  const t = useCopy(lang).pricing;
  return (
    <Section id="pricing" labelledBy="pricing-title">
      <Container>
        <div className="text-center">
          <Eyebrow light>{t.eyebrow}</Eyebrow>
          <h2 id="pricing-title" className="font-serif mt-4 lg:mt-5 text-[38px] sm:text-[46px] lg:text-[54px] leading-[1.02] text-black text-balance"><Accent text={t.title} /></h2>
        </div>
        <div className="mt-10 lg:mt-11">
          <PricingPlans source="pricing" />
        </div>
        <p className="mt-7 text-center text-[12.5px] text-[#8A8A8A]">{t.foot}</p>
      </Container>
    </Section>
  );
}

export function CtaBanner({ source = 'cta' }) {
  const { lang } = useLang();
  const t = useCopy(lang).cta;
  return (
    <section id="get-started" aria-labelledby="cta-title" className="bg-white border-t border-[#EEEEEE] pt-16 lg:pt-20 pb-14 scroll-mt-20">
      <Container>
        <div className="on-dark rounded-[24px] lg:rounded-[30px] bg-[#63252F] text-white text-center px-6 sm:px-8 py-14 lg:py-16 flex flex-col items-center">
          <TefiLogo variant="mark" title="" className="w-[52px] h-auto text-white" />
          <h2 id="cta-title" className="font-serif mt-5 text-[40px] sm:text-[52px] lg:text-[62px] leading-[1.0] text-balance"><Accent text={t.title} /></h2>
          <p className="mt-4 max-w-[460px] text-[16px] text-[#E6D3D6]">{t.sub}</p>
          <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Pill href={signupHref(source)} variant="inverted" className="sm:!px-14" onClick={() => track('cta_click', { location: source, label: 'signup' })}>{t.signup}</Pill>
            <Pill href={loginHref(source)} variant="ghostDark" className="sm:!px-12" onClick={() => track('cta_click', { location: source, label: 'login' })}>{t.login}</Pill>
          </div>
          <p className="mt-7 text-[13px] text-[#E6D3D6]">{t.stores}</p>
        </div>
      </Container>
    </section>
  );
}
