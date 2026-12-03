import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref } from '@/lib/siteCopy';
import ColorWheel, { useSeasonCycle } from './ColorWheel';
import { Container, Section, Pill, track } from './kit';

export default function ColorAnalysis() {
  const { lang } = useLang();
  const t = useCopy(lang).color;
  const season = useSeasonCycle(t.seasons.length);
  const seasonName = t.seasons[season].join(' ');

  return (
    <Section id="color-analysis" labelledBy="color-title">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 h-[34px] px-4 rounded-full bg-[#63252F] text-white text-[12px] font-medium uppercase tracking-[0.05em]">
              <span aria-hidden="true">🎁</span>{t.badge}
            </span>
            <h2 id="color-title" className="font-serif mt-6 text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-black text-balance max-w-[520px]">{t.title}</h2>
            <p className="mt-5 max-w-[470px] text-[16px] leading-[1.625] text-[#5C5C5C]">{t.body}</p>
            <Pill href={signupHref('color-analysis', { intent: 'color-analysis' })} className="mt-8 w-full sm:w-auto" onClick={() => track('cta_click', { location: 'color-analysis', label: 'claim' })}>
              {t.cta}
            </Pill>
            <p className="mt-4 text-[13px] leading-[1.4] text-[#707070]">{t.reassure.join(' · ')}</p>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 px-6 sm:px-0">
            <div className="max-w-[300px] sm:max-w-[340px] lg:max-w-[390px] mx-auto">
              <ColorWheel season={season} labels={t.seasons} could={t.could} pill={t.pill} />
            </div>
            <p className="sr-only" aria-live="off">{t.sr.replace('{season}', seasonName)}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
