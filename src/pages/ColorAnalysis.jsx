import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal } from '@/components/landing/v2/ui';
import { ColorPalette } from '@/components/landing/v2/cards';
import { IMG, PEOPLE } from '@/lib/v2assets';
import { COLOR_ANALYSIS as CA, COLOR_INTEL } from '@/lib/mockData';
import { Gem, Brush, Sparkles, Scissors } from 'lucide-react';

const TONE_CARDS = [
  { k: 'Skin Tone', v: CA.skinTone, swatch: '#C8A98A' },
  { k: 'Undertone', v: CA.undertone, swatch: '#B79A7A' },
  { k: 'Contrast', v: CA.contrast, swatch: '#5A4636' },
  { k: 'Season', v: CA.season, swatch: '#8A6A4F' },
];

const PALETTES = [
  { title: 'Best Neutrals', colors: CA.bestNeutrals },
  { title: 'Power Colors', colors: CA.powerColors },
  { title: 'Soft Colors', colors: CA.softColors },
  { title: 'Evening Colors', colors: CA.eveningColors },
];

const INTEL = [
  { icon: Gem, label: 'Best Metals', items: COLOR_INTEL.metals },
  { icon: Brush, label: 'Lip Tones', items: COLOR_INTEL.lips },
  { icon: Sparkles, label: 'Blush Tones', items: COLOR_INTEL.blush },
  { icon: Scissors, label: 'Hair Suggestions', items: COLOR_INTEL.hair },
];

export default function ColorAnalysis() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Color Science"
        title="AI Color Analysis"
        highlight="for Your Skin Tone"
        sub="Discover the colors, metals, makeup tones, and outfit palettes that make you look naturally elevated — decoded from your skin, undertone, and contrast."
        primary={{ label: 'Discover My Colors', to: '/onboarding' }}
        secondary={{ label: 'See Pricing', to: '/pricing' }}
        video="/video/color-analysis.mp4"
        analysis
        score={CA.matchScore}
        labels={[
          { k: 'Skin Tone', v: 'Medium', pos: 'top-[14%] -left-3 sm:left-3' },
          { k: 'Undertone', v: 'Warm Neutral', pos: 'top-[40%] -right-3 sm:right-2' },
          { k: 'Contrast', v: 'Medium', pos: 'bottom-[34%] -left-3 sm:left-2' },
          { k: 'Season', v: 'Soft Autumn', pos: 'bottom-[16%] right-4 sm:right-6' },
        ]}
      />

      {/* Skin tone & undertone intelligence */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="The Read" title="Skin Tone & Undertone Intelligence" sub="Four measurements that anchor every recommendation AgentTefi makes for you." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {TONE_CARDS.map((c, i) => (
              <Reveal key={c.k} delay={i * 0.07}>
                <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7">
                  <span className="block w-12 h-12 rounded-full mb-5 border border-black/5" style={{ background: c.swatch }} />
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#8C7B6B]">{c.k}</p>
                  <p className="font-serif text-[1.6rem] text-[#211C18] mt-1">{c.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Your best colors */}
      <section className="bg-[#EDE6DB] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading eyebrow="Your palette" title="Your Best Colors" sub="A curated palette engineered around your season — wear these with total confidence." />
          <div className="mt-12 space-y-8 bg-white rounded-3xl border border-[#2A2420]/6 p-8 sm:p-12">
            {PALETTES.map((p) => (
              <ColorPalette key={p.title} title={p.title} colors={p.colors} swatch={52} />
            ))}
            <div className="pt-2 border-t border-[#2A2420]/8">
              <ColorPalette title="Colors To Avoid" colors={CA.avoidColors} muted swatch={52} />
            </div>
          </div>
        </div>
      </section>

      {/* Jewelry & makeup intelligence */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="Finishing touches" title="Jewelry & Makeup Intelligence" sub="The metals and makeup tones that harmonize with your coloring." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {INTEL.map(({ icon: Icon, label, items }, i) => (
              <Reveal key={label} delay={i * 0.07}>
                <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7 h-full">
                  <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#211C18] text-[#E7D3CB] mb-5"><Icon size={18} /></span>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#8C7B6B] mb-3">{label}</p>
                  <ul className="space-y-1.5">
                    {items.map((it) => <li key={it} className="text-[14px] text-[#211C18]">{it}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Your Colors Are Waiting." sub="Run your personal color analysis and unlock the palette that makes you look effortlessly elevated." ctaLabel="Discover My Colors" image={IMG.wrongColors} />
    </MarketingLayout>
  );
}
