import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { StatCard, ColorPalette } from '@/components/landing/v2/cards';
import { IMG } from '@/lib/v2assets';
import { DASHBOARD_METRICS as DM, WARDROBE_CATEGORIES, CLOSET_GAPS } from '@/lib/mockData';
import { Camera, ScanLine, Lightbulb } from 'lucide-react';

const LEAST_WORN = [
  { name: 'Beige trousers', img: '/ui/product-trouser.jpg' },
  { name: 'Silk blouse', img: '/ui/product-shirt.jpg' },
  { name: 'Wool coat', img: '/ui/product-coat.jpg' },
  { name: 'Evening dress', img: '/ui/product-dress.jpg' },
];

const WARDROBE_PALETTE = ['#F4EEE5', '#E8D9C4', '#C8A98A', '#8A6A4F', '#5A4636', '#3A332D', '#111111'];

export default function Wardrobe() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Wardrobe Intelligence"
        title="Your wardrobe,"
        highlight="finally intelligent."
        sub="Digitize your closet, organize your pieces, discover new combinations, and know exactly what your wardrobe is missing."
        primary={{ label: 'Scan My Closet', to: '/onboarding' }}
        secondary={{ label: 'See Dashboard', to: '/dashboard' }}
        image={IMG.nothingToWear}
      />

      {/* Stats */}
      <section className="bg-[#F7F3EC] py-16 sm:py-20 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard value={DM.wardrobeItems} label="Total Items" />
          <StatCard value={DM.outfitCombinations} label="Outfit Combos" />
          <StatCard value={DM.costPerWear} label="Cost Per Wear" sub="↓ trending down" />
          <StatCard value={`${DM.styleScore}%`} label="Style Score" sub="Excellent" />
        </div>
      </section>

      {/* Overview + scan */}
      <section className="bg-[#EFEAE2] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[1fr_1fr] gap-5">
          {/* category breakdown */}
          <Reveal>
            <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-8 h-full">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6457] mb-6">Wardrobe Overview</p>
              <div className="space-y-5">
                {WARDROBE_CATEGORIES.map((c) => (
                  <div key={c.name}>
                    <div className="flex justify-between text-[13.5px] mb-1.5">
                      <span className="text-[#0E0E0E]">{c.name}</span>
                      <span className="text-[#807A71]">{c.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#EFEAE2] overflow-hidden">
                      <div className="h-full rounded-full bg-[#6E6457]" style={{ width: `${c.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-[#1A1918]/8">
                <ColorPalette title="Your wardrobe palette." colors={WARDROBE_PALETTE} swatch={40} />
              </div>
            </div>
          </Reveal>

          {/* scan + gaps */}
          <div className="flex flex-col gap-5">
            <Reveal delay={0.06}>
              <div className="rounded-[6px] bg-[#121211] text-white p-8 relative overflow-hidden">
                <div className="relative">
                  <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white/8 text-[#B5AC9F] mb-5"><ScanLine size={20} /></span>
                  <h3 className="font-serif text-[1.6rem]">Closet Scan</h3>
                  <p className="text-white/55 text-[14px] leading-[1.7] mt-2">Upload or photograph your clothing — Tefi catalogs each piece by color, fabric, occasion, and season in minutes.</p>
                  <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] text-[#0E0E0E] text-[12px] tracking-[0.1em] uppercase font-semibold px-5 py-3"><Camera size={15} /> Scan My Closet</button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-8">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6457] mb-4 flex items-center gap-2"><Lightbulb size={15} /> Closet Gaps</p>
                <ul className="space-y-3">
                  {CLOSET_GAPS.map((g) => (
                    <li key={g} className="flex items-start gap-3 text-[14px] text-[#0E0E0E]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#A89784] shrink-0" />{g}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Least worn */}
      <section className="bg-[#F7F3EC] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="Hidden value" title="Least worn, most potential." sub="Pieces earning their keep the least — Tefi shows you how to restyle them." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {LEAST_WORN.map((it, i) => (
              <Reveal key={it.name} delay={i * 0.06}>
                <div className="group rounded-[6px] overflow-hidden bg-white border border-[#1A1918]/6">
                  <div className="aspect-[4/5] overflow-hidden"><img src={it.img} alt={it.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
                  <div className="px-5 py-4 flex items-center justify-between">
                    <span className="font-serif text-[15px] text-[#0E0E0E]">{it.name}</span>
                    <span className="text-[11px] text-[#807A71]">worn 2×</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center max-w-xl mx-auto">
            <p className="text-[15px] text-[#5E5A54] leading-[1.7]">With <b className="text-[#0E0E0E]">Smart Shopping</b>, you only buy pieces that complete your wardrobe — maximizing every outfit you can already make.</p>
            <div className="mt-7"><Btn to="/onboarding">Scan My Closet</Btn></div>
          </div>
        </div>
      </section>

      <CTASection title="Know exactly what to wear — and what to buy." sub="Turn a closet full of clothes into an intelligent, intentional wardrobe." ctaLabel="Scan My Closet" image="/ui/page-wardrobe-cta.jpg" />
    </MarketingLayout>
  );
}
