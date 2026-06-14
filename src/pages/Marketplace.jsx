import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { PEOPLE } from '@/lib/v2assets';
import { MARKET_PRODUCTS, MARKET_BRANDS, MARKET_GAPS } from '@/lib/mockData';
import { ShoppingBag, Check } from 'lucide-react';

export default function Marketplace() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Shopping Intelligence"
        title="A Marketplace That"
        highlight="Knows What Fits You"
        sub="Shop pieces matched to your colors, body, and style — and only the ones that genuinely complete your wardrobe. No more buying clothes you never wear."
        primary={{ label: 'Shop My Matches', to: '/onboarding' }}
        secondary={{ label: 'See Pricing', to: '/pricing' }}
        image={PEOPLE.tanWideleg}
      />

      {/* Brand row */}
      <section className="bg-[#17140F] py-10 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {MARKET_BRANDS.map((b) => (
            <span key={b} className="font-serif text-[15px] tracking-[0.2em] text-white/45">{b}</span>
          ))}
        </div>
      </section>

      {/* Curated for you */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="Curated For You" title="Matched to Your Profile" sub="Every piece is scored against your color season, body shape, style avatar, and existing closet." />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {MARKET_PRODUCTS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <div className="group rounded-3xl overflow-hidden bg-white border border-[#2A2420]/6 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300 flex flex-col">
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute top-3 right-3 bg-[#211C18]/85 backdrop-blur-md rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#E7D3CB]">{p.match}% match</span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#8C7B6B]">{p.brand}</p>
                    <h3 className="font-serif text-[1.2rem] text-[#211C18] mt-1">{p.name}</h3>
                    <p className="text-[12px] text-[#A8874A] mt-1.5">{p.why}</p>
                    <div className="mt-4 pt-4 border-t border-[#2A2420]/8 flex items-center justify-between">
                      <span className="font-serif text-[1.3rem] text-[#211C18]">{p.price}</span>
                      <button className="inline-flex items-center gap-1.5 rounded-full bg-[#211C18] text-white text-[10px] tracking-[0.12em] uppercase px-4 py-2.5 hover:bg-[#3a322a] transition-colors"><ShoppingBag size={13} /> Shop</button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by gap */}
      <section className="bg-[#EDE6DB] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading eyebrow="Smart Shopping" title="Shop the Gaps, Not the Hype" sub="AgentTefi only recommends pieces that unlock new outfits from clothes you already own." />
          <div className="grid sm:grid-cols-3 gap-5 mt-14">
            {MARKET_GAPS.map((g, i) => (
              <Reveal key={g.label} delay={i * 0.08}>
                <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7 h-full">
                  <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#A8874A]/15 text-[#A8874A] mb-5"><Check size={18} /></span>
                  <h3 className="font-serif text-[1.3rem] text-[#211C18]">{g.label}</h3>
                  <p className="text-[13.5px] text-[#A8874A] mt-2">Unlocks {g.unlocks}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Btn to="/onboarding">Shop My Matches</Btn></div>
        </div>
      </section>

      <CTASection title="Buy Less. Wear Everything." sub="Let AgentTefi do the shopping intelligence so every purchase earns its place in your closet." ctaLabel="Shop My Matches" image={PEOPLE.creamSuit} />
    </MarketingLayout>
  );
}
