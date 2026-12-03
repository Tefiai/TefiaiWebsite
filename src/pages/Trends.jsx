import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { BrandLogos } from '@/components/landing/v2/BrandStrip';
import { Reveal, TextLink } from '@/components/landing/v2/ui';
import { TRENDS_FOR_YOU, TRENDS_AVOID } from '@/lib/mockData';

// The season's six, scored for you — product shots on black (/ui/trend-*-c.jpg, HD, edges trimmed).
const SEASON = [
  { img: '/ui/trend-power-c.jpg', name: 'Soft power tailoring', match: 92, description: 'Sharp shoulders, softened by fluid fabrics and warm camel.', how: 'Wear the blazer open over a silk slip, sleeves pushed.' },
  { img: '/ui/trend-wideleg-c.jpg', name: 'The wide-leg trouser', match: 90, description: 'High-rise, floor-grazing and pressed to a sharp crease.', how: 'With a tucked knit and a pointed flat.' },
  { img: '/ui/trend-brown-c.jpg', name: 'Mocha mousse', match: 88, description: 'Espresso, cocoa and caramel replace black for day.', how: 'Tonal brown layers, head to toe, one texture each.' },
  { img: '/ui/trend-sheer-c.jpg', name: 'Sheer layers', match: 84, description: 'Organza and chiffon worn as a quiet second skin.', how: 'Over a fine camisole, with tailored trousers.' },
  { img: '/ui/trend-ballet-c.jpg', name: 'Ballet flats', match: 81, description: 'The soft, bow-front flat returns as the everyday shoe.', how: 'With cropped denim or under a midi skirt.' },
  { img: '/ui/trend-gold-c.jpg', name: 'Sculptural gold', match: 79, description: 'One bold cuff instead of many small pieces.', how: 'Alone, on a bare wrist, with a white shirt.' },
];

function Head({ n, eyebrow, title, sub, center = false }) {
  return (
    <div className={center ? 'max-w-[640px] mx-auto text-center' : 'max-w-[640px]'}>
      <p className={`flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457] ${center ? 'justify-center' : ''}`}>
        {n && <span className="text-[#0E0E0E]">{n}</span>}
        <span className="w-6 h-px bg-[#0E0E0E]/30" />{eyebrow}
      </p>
      <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#0E0E0E] mt-6 text-balance">{title}</h2>
      {sub && <p className="text-[#5E5A54] text-[15px] leading-[1.75] mt-6">{sub}</p>}
    </div>
  );
}

export default function Trends() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Trend Intelligence"
        title="What's trending,"
        highlight="filtered for you."
        sub="Tefi tracks the runways, the street and the stores, then filters every trend through your style avatar, body, colors and wardrobe — so you only follow what flatters you."
        primary={{ label: 'View My Trend Forecast', to: '/onboarding' }}
        secondary={{ label: 'Build My Avatar', to: '/style-avatar' }}
        image="/ui/page-trends-hero.jpg"
      />

      {/* The season's six */}
      <section className="bg-[#FFFFFF] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <Head n="01" eyebrow="This season" title="Six trends, scored against you." sub="Every trend is matched to your personal style identity — with exactly how to wear it." />
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12 sm:gap-x-6">
            {SEASON.map((tr, i) => (
              <Reveal key={tr.name} delay={i * 0.05}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#161514]">
                    <img src={tr.img} alt={tr.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="mt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-serif text-[1.2rem] sm:text-[1.4rem] leading-snug text-[#0E0E0E]">{tr.name}</p>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#6E6457] whitespace-nowrap">{tr.match}% for you</p>
                    </div>
                    <div className="mt-2.5 h-px bg-[#0E0E0E]/10"><div className="h-px bg-[#0E0E0E]" style={{ width: `${tr.match}%` }} /></div>
                    <p className="text-[13px] text-[#5E5A54] leading-[1.6] mt-3">{tr.description}</p>
                    <p className="hidden sm:block text-[12.5px] text-[#807A71] leading-[1.6] mt-2"><span className="text-[10px] tracking-[0.2em] uppercase text-[#0E0E0E] mr-2">How to wear it</span>{tr.how}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The filter */}
      <section className="bg-[#FAFAF9] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <Head n="02" eyebrow="The filter" title="For you, and not for you." sub="Tefi separates signal from noise — championing what works for you, quietly screening out what doesn't." />
          <div className="mt-12 grid md:grid-cols-2 gap-x-14 gap-y-10">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#0E0E0E] pb-4 border-b border-[#0E0E0E]/15">Recommended for you</p>
              <ul>{TRENDS_FOR_YOU.map((t) => <li key={t} className="font-serif text-[1.35rem] text-[#0E0E0E] py-4 border-b border-[#0E0E0E]/10">{t}</li>)}</ul>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#807A71] pb-4 border-b border-[#0E0E0E]/15">Filtered out this season</p>
              <ul>{TRENDS_AVOID.map((t) => <li key={t} className="font-serif text-[1.35rem] text-[#807A71] line-through decoration-[#0E0E0E]/20 py-4 border-b border-[#0E0E0E]/10">{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Shop the trend */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <Head n="03" eyebrow="Shop the trend" title="From the brands you already love." />
            <TextLink to="/marketplace" className="self-start sm:self-auto shrink-0">Shop my matches</TextLink>
          </div>
          <BrandLogos />
        </div>
      </section>

      <CTASection title="Always on trend. Always you." sub="Get your personalized trend forecast — and never chase a look that doesn't suit you again." ctaLabel="View My Trend Forecast" image="/ui/page-trends-cta.jpg" />
    </MarketingLayout>
  );
}
