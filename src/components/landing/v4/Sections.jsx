import React from 'react';
import TefiLogo from '@/components/brand/TefiLogo';
import { BrandLogos } from '@/components/landing/v2/BrandStrip';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import PricingPlans from './PricingPlans';
import { Container, Section, Eyebrow, Pill, track } from './kit';

// The brands Tefi styles across — a quiet logo row right under the hero.
export function BrandsRow() {
  const { lang } = useLang();
  const t = useCopy(lang).brands;
  return (
    <section aria-label={t.eyebrow} className="bg-white border-t border-[#EEEEEE] py-10 lg:py-12">
      <Container>
        <Eyebrow light className="text-center !tracking-[0.24em] !text-[11px]">{t.eyebrow}</Eyebrow>
        <BrandLogos scale={0.82} className="mt-8 opacity-90" />
      </Container>
    </section>
  );
}

export function Pricing() {
  const { lang } = useLang();
  const t = useCopy(lang).pricing;
  return (
    <Section id="pricing" labelledBy="pricing-title" tone="alt">
      <Container>
        <div className="text-center">
          <Eyebrow light>{t.eyebrow}</Eyebrow>
          <h2 id="pricing-title" className="font-serif mt-4 lg:mt-5 text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] text-black text-balance">{t.title}</h2>
        </div>
        <div className="mt-10 lg:mt-14">
          <PricingPlans source="pricing" />
        </div>
        <p className="mt-7 text-center text-[12.5px] text-[#707070]">{t.foot}</p>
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
        <div className="on-dark relative overflow-hidden rounded-[24px] lg:rounded-[30px] bg-[#63252F] text-white text-center px-6 py-14 sm:py-16 lg:min-h-[400px] flex flex-col items-center justify-center">
          {/* a whisper of depth on the burgundy — two soft light washes, no hard shapes */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(60% 80% at 50% 0%, rgba(255,255,255,0.10), rgba(255,255,255,0) 70%), radial-gradient(40% 60% at 100% 100%, rgba(0,0,0,0.18), rgba(0,0,0,0) 70%)' }} />
          <TefiLogo variant="mark" title="" className="relative w-[64px] h-auto text-white" />
          <h2 id="cta-title" className="relative font-serif mt-7 text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-balance">{t.title}</h2>
          <p className="relative mt-4 max-w-[460px] text-[16px] leading-[1.625] text-white/80">{t.sub}</p>
          <div className="relative mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Pill href={signupHref(source)} variant="inverted" className="sm:w-[200px]" onClick={() => track('cta_click', { location: source, label: 'signup' })}>{t.signup}</Pill>
            <Pill href={loginHref(source)} variant="ghostDark" className="sm:w-[140px]" onClick={() => track('cta_click', { location: source, label: 'login' })}>{t.login}</Pill>
          </div>
          <p className="relative mt-6 text-[13px] text-white/80">{t.stores}</p>
        </div>
      </Container>
    </section>
  );
}
