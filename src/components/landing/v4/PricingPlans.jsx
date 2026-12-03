import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { PLANS, signupHref } from '@/lib/siteCopy';
import { Pill, Check, track } from './kit';

// Three plans, Premium → Plus → Free. Plus is the black card, raised 12px.
export default function PricingPlans({ source = 'pricing' }) {
  const { lang } = useLang();
  const plans = PLANS[lang] || PLANS.en;

  return (
    <ul className="grid md:grid-cols-3 gap-4 lg:gap-5 md:items-stretch max-w-[440px] md:max-w-none mx-auto">
      {plans.map((p) => {
        const dark = p.highlighted;
        const href = signupHref(source, { plan: p.id, trial: p.trialDays });
        return (
          <li
            key={p.id}
            className={`relative flex flex-col rounded-[24px] p-7 transition-[transform,box-shadow] duration-300 ease-out md:hover:-translate-y-1 ${
              dark
                ? 'bg-black text-white md:-translate-y-3 md:hover:-translate-y-4 md:-mb-3 md:pb-10 shadow-[0_30px_60px_-34px_rgba(0,0,0,0.55)] on-dark'
                : 'bg-white text-black border border-[#E3E3E3] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]'
            }`}
          >
            <div className="flex items-center justify-between gap-3 min-h-[26px]">
              <h3 className="text-[15px] font-medium">
                {p.name}
                {p.badge && <span className="sr-only"> — {p.badge}</span>}
              </h3>
              {p.badge && (
                <span aria-hidden="true" className="inline-flex items-center h-[26px] px-3 rounded-full bg-[#63252F] text-white text-[11px] font-medium">{p.badge}</span>
              )}
            </div>
            <p className="mt-5 flex items-baseline gap-2">
              <span className="font-serif text-[40px] leading-none" aria-hidden="true">{p.price}</span>
              <span className={`text-[13px] ${dark ? 'text-white/60' : 'text-[#5C5C5C]'}`} aria-hidden="true">{p.period}</span>
              <span className="sr-only">{p.srPrice}</span>
            </p>
            <ul className={`mt-6 mb-8 border-t pt-4 ${dark ? 'border-white/15' : 'border-[#EEEEEE]'}`}>
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-3 min-h-[28px] text-[13.5px] leading-[1.35]">
                  <Check className={`shrink-0 ${dark ? 'text-white' : 'text-black'}`} />{f}
                </li>
              ))}
            </ul>
            <Pill
              href={href}
              size="card"
              variant={dark ? 'inverted' : 'secondary'}
              className="mt-auto"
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
