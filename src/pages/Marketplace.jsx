import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import BrandStrip from '@/components/landing/v2/BrandStrip';
import { PieceFigure } from '@/components/landing/v2/ShopSection';
import { Reveal, Btn } from '@/components/landing/v2/ui';
import { MARKET_GAPS } from '@/lib/mockData';

// Ready-to-wear on the cream rail (/ui/product-*.jpg, 640×800) and finishing pieces on black
// (/ui/trend-*-c.jpg). All HD sources, shown at or below native width.
const READY_TO_WEAR = [
  { img: '/ui/product-trouser.jpg', brand: 'Massimo Dutti', name: 'Pleated wide-leg trouser', why: 'Completes 14 outfits', price: '$149', match: 96 },
  { img: '/ui/product-shirt.jpg', brand: 'Zara', name: 'Satin poplin shirt', why: 'In your Soft Autumn palette', price: '$59.90', match: 94 },
  { img: '/ui/product-coat.jpg', brand: 'Mango', name: 'Long wool-blend coat', why: 'Your missing outer layer', price: '$239.99', match: 92 },
  { img: '/ui/product-dress.jpg', brand: '& Other Stories', name: 'Draped jersey dress', why: 'Fills your evening gap', price: '$179', match: 89 },
];

const FINISHING = [
  { img: '/ui/trend-brown-c.jpg', brand: 'Massimo Dutti', name: 'Leather tote', why: 'Anchors 22 looks', price: '$249', match: 93 },
  { img: '/ui/trend-ballet-c.jpg', brand: 'Zara', name: 'Leather ballet flats', why: 'Your everyday shoe', price: '$69.90', match: 90 },
  { img: '/ui/trend-gold-c.jpg', brand: 'Mango', name: 'Sculpted gold cuff', why: 'Warm metals suit you', price: '$35.99', match: 87 },
];

function Head({ n, eyebrow, title, sub, light = false }) {
  return (
    <div className="max-w-[640px]">
      <p className={`flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase ${light ? 'text-[#B5AC9F]' : 'text-[#6E6457]'}`}>
        {n && <span className={light ? 'text-[#F7F3EC]/80' : 'text-[#0E0E0E]'}>{n}</span>}
        <span className={`w-6 h-px ${light ? 'bg-[#B5AC9F]/50' : 'bg-[#0E0E0E]/30'}`} />{eyebrow}
      </p>
      <h2 className={`font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] mt-6 text-balance ${light ? 'text-[#F7F3EC]' : 'text-[#0E0E0E]'}`}>{title}</h2>
      {sub && <p className={`text-[15px] leading-[1.75] mt-6 max-w-[520px] ${light ? 'text-[#F7F3EC]/60' : 'text-[#5E5A54]'}`}>{sub}</p>}
    </div>
  );
}

export default function Marketplace() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Shopping Intelligence"
        title="The brands you love,"
        highlight="matched to you."
        sub="Pieces from Zara, Massimo Dutti, Mango and the houses you already wear — scored against your colors, your shape and your closet. Only what completes you."
        primary={{ label: 'Shop My Matches', to: '/onboarding' }}
        secondary={{ label: 'See Pricing', to: '/pricing' }}
        image="/ui/page-shop-hero.jpg"
      />

      <BrandStrip dark />

      {/* Ready-to-wear */}
      <section className="bg-[#F7F3EC] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <Head n="01" eyebrow="Curated for you" title="Ready-to-wear, matched to your profile." sub="Every piece is scored against your color season, body shape, style avatar and existing closet — and ranked by how many new outfits it unlocks." />
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
            {READY_TO_WEAR.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}><PieceFigure {...p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Finishing pieces */}
      <section className="bg-[#0E0E0E] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[1fr_1.6fr] gap-14 lg:gap-20 items-end">
          <Head n="02" eyebrow="Finishing pieces" title="The details that finish the look." sub="Bags, shoes and metals chosen for your palette and the way you dress — never one more thing for the drawer." light />
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            {FINISHING.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}><PieceFigure {...p} dark /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shop the gaps */}
      <section className="bg-[#EFEAE2] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <Head n="03" eyebrow="Smart shopping" title="Shop the gaps, not the hype." sub="Tefi only recommends pieces that unlock new outfits from the clothes you already own." />
          <ol className="mt-12 border-b border-[#0E0E0E]/12">
            {MARKET_GAPS.map((g, i) => (
              <Reveal key={g.label} delay={i * 0.06}>
                <li className="grid grid-cols-[48px_1fr_auto] items-baseline gap-4 border-t border-[#0E0E0E]/12 py-6">
                  <span className="font-serif text-[15px] text-[#6E6457]">0{i + 1}</span>
                  <span className="font-serif text-[1.4rem] sm:text-[1.6rem] text-[#0E0E0E]">{g.label}</span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#6E6457] whitespace-nowrap">Unlocks {g.unlocks}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12"><Btn to="/onboarding">Shop My Matches</Btn></div>
        </div>
      </section>

      <CTASection title="Buy less. Wear everything." sub="Let Tefi do the shopping intelligence, so every purchase earns its place in your closet." ctaLabel="Shop My Matches" image="/ui/page-shop-cta.jpg" />
    </MarketingLayout>
  );
}
