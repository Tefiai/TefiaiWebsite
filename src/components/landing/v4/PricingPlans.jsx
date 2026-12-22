import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { PLANS, signupHref } from '@/lib/siteCopy';
import { Pill, track } from './kit';

const Tick = () => (
  <svg viewBox="0 0 12 10" className="inline-block w-[10.5px] h-[9px] mr-[7px] align-[-0.5px]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M0.8 5.2 4.1 8.6 11.2 1.2" />
  </svg>
);

// Three plans, Premium → Plus → Free (mockup v2). Plus is the black card, raised 24px on
// desktop; one column under 900px in the same order. No shadows, no hover lift.
export default function PricingPlans({ source = 'pricing' }) {
  const { lang } = useLang();
  const plans = PLANS[lang] || PLANS.en;

  return (
    <ul className="grid min-[900px]:grid-cols-3 gap-5 min-[900px]:items-center max-w-[440px] min-[900px]:max-w-none mx-auto text-left">
      {plans.map((p) => {
        const dark = p.highlighted;
        const href = signupHref(source, { plan: p.id, trial: p.trialDays });
        return (
          <li
            key={p.id}
            className={`relative flex flex-col gap-5 rounded-[24px] p-7 ${dark ? 'on-dark bg-black text-white min-[900px]:-mt-6' : 'bg-white text-black border border-[#E3E3E3]'}`}
          >
            {p.badge && (
              <span aria-hidden="true" className="absolute top-6 right-[22px] inline-flex items-center px-3 py-[5px] rounded-full bg-[#63252F] text-white text-[11px] leading-[1.26]">{p.badge}</span>
            )}
            <h3 className="text-[15px] font-medium leading-[1.26]">
              {p.name}
              {p.badge && <span className="sr-only"> — {p.badge}</span>}
            </h3>
            <p className="flex items-baseline gap-2">
              <span className="text-[40px] font-medium leading-none tracking-[-0.02em]" aria-hidden="true">{p.price}</span>
              <span className={`text-[13px] ${dark ? 'text-[#BDBDBD]' : 'text-[#5C5C5C]'}`} aria-hidden="true">{p.period}</span>
              <span className="sr-only">{p.srPrice}</span>
            </p>
            <ul className={`text-[13.5px] leading-[2.1] ${dark ? 'text-white' : 'text-[#5C5C5C]'}`}>
              {p.features.map((f) => (
                <li key={f}><Tick />{f}</li>
              ))}
            </ul>
            <Pill
              href={href}
              size="card"
              variant={dark ? 'inverted' : 'secondary'}
              onClick={() => track('plan_select', { plan: p.id })}
            >
              {p.cta}
            </Pill>
          </li>
        );
      })}
    </ul>
  );
}
