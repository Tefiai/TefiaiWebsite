import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import CTASection from '@/components/landing/v2/CTASection';
import { Eyebrow, Reveal } from '@/components/landing/v2/ui';
import { PricingCard } from '@/components/landing/v2/cards';
import { PRICING_PLANS } from '@/lib/mockData';
import { IMG } from '@/lib/v2assets';

export default function Pricing() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="bg-[#F4EFE8] pt-36 pb-12 px-6 sm:px-10 text-center">
        <Reveal>
          <div className="mb-5 flex justify-center"><Eyebrow>Membership</Eyebrow></div>
          <h1 className="font-serif text-[2.6rem] sm:text-[3.6rem] leading-[1.05] text-[#211C18] max-w-3xl mx-auto">
            Choose Your <span className="italic text-[#A8874A]">Image Intelligence</span> Plan
          </h1>
          <p className="text-[#5A5249] text-[16px] leading-[1.7] mt-6 max-w-xl mx-auto">Unlock the full power of AgentTefi — from color science to a personal stylist in your pocket.</p>
        </Reveal>
      </section>

      {/* Plans */}
      <section className="bg-[#F4EFE8] pb-24 px-6 sm:px-10">
        <div className="max-w-[1180px] mx-auto grid lg:grid-cols-3 gap-6 items-center">
          {PRICING_PLANS.map((plan, i) => <PricingCard key={plan.name} plan={plan} index={i} />)}
        </div>
        <p className="text-center text-[13px] text-[#8C7B6B] mt-10">Cancel anytime · 14-day money-back guarantee · Secure checkout</p>
      </section>

      <CTASection title="Invest in How You Show Up." sub="Your image opens doors. Choose the plan that turns getting dressed into your advantage." ctaLabel="Get Started" image={IMG.firstImpression} />
    </MarketingLayout>
  );
}
