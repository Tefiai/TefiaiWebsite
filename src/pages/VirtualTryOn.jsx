import React, { useState } from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { IMG, PEOPLE } from '@/lib/v2assets';
import { TRYON_LOOKS } from '@/lib/mockData';
import { Shirt, Heart, GitCompare, ShoppingBag, Wand2, Upload, Sparkles } from 'lucide-react';

const SCENES = ['Realistic', 'Studio', 'Outdoor', 'Office', 'Dinner', 'Travel'];
const CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Bags', 'Accessories'];
const ACTIONS = [
  { icon: Heart, label: 'Save Look' },
  { icon: GitCompare, label: 'Compare' },
  { icon: ShoppingBag, label: 'Shop This Look' },
  { icon: Wand2, label: 'Generate Similar' },
  { icon: Shirt, label: 'Use My Closet' },
];

export default function VirtualTryOn() {
  const [scene, setScene] = useState('Realistic');
  const [cat, setCat] = useState('Tops');
  const [look, setLook] = useState(0);

  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Virtual Try-On"
        title="See How You'd Look"
        highlight="Before You Wear It"
        sub="Try outfits, colors, silhouettes, and trends on your own digital image — before buying, styling, or packing."
        primary={{ label: 'Try My First Look', to: '/onboarding' }}
        secondary={{ label: 'View Trends', to: '/trends' }}
        image={PEOPLE.creamSuit}
      />

      {/* Studio */}
      <section className="bg-[#EFEAE2] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="The Studio" title="Your Personal Try-On Studio" sub="Swap pieces, change the scene, and see realistic results instantly." />

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5 mt-10 items-stretch">
            {/* preview */}
            <Reveal>
              <div className="rounded-[6px] bg-[#121211] p-4 h-full">
                {/* scene toggles */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {SCENES.map((s) => (
                    <button key={s} onClick={() => setScene(s)} className={`rounded-full px-4 py-2 text-[11px] tracking-[0.06em] transition-colors ${scene === s ? 'bg-[#F7F3EC] text-[#0E0E0E] font-semibold' : 'bg-white/8 text-white/60 hover:text-white'}`}>{s}</button>
                  ))}
                </div>
                <div className="relative rounded-[4px] overflow-hidden aspect-[4/5] sm:aspect-[16/12]">
                  <img src={TRYON_LOOKS[look].img} alt={TRYON_LOOKS[look].name} className="w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 bg-[#121211]/80 backdrop-blur-md rounded-full px-3 py-1.5 text-[11px] text-white">{scene} · {cat}</span>
                  <div className="absolute bottom-4 left-4">
                    <p className="font-serif text-xl text-white">{TRYON_LOOKS[look].name}</p>
                    <p className="text-[11px] text-[#B5AC9F]">AI fit · flatters your shape</p>
                  </div>
                </div>
                {/* look strip */}
                <div className="flex gap-2 mt-3">
                  {TRYON_LOOKS.map((l, i) => (
                    <button key={i} onClick={() => setLook(i)} className={`rounded-[3px] overflow-hidden flex-1 aspect-square border-2 transition-all ${i === look ? 'border-[#6E6457]' : 'border-transparent opacity-55 hover:opacity-90'}`}>
                      <img src={l.img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* controls */}
            <Reveal delay={0.08}>
              <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-7 h-full flex flex-col">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6457] mb-4">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-[12px] transition-colors ${cat === c ? 'bg-[#0E0E0E] text-white' : 'bg-[#F7F3EC] text-[#5E5A54] hover:bg-[#EFEAE2]'}`}>{c}</button>
                  ))}
                </div>

                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6457] mt-8 mb-4">Actions</p>
                <div className="space-y-2.5">
                  {ACTIONS.map(({ icon: Icon, label }) => (
                    <button key={label} className="w-full flex items-center gap-3 rounded-[4px] border border-[#1A1918]/10 px-4 py-3.5 text-[13.5px] text-[#0E0E0E] hover:border-[#6E6457] hover:bg-[#F7F3EC] transition-colors">
                      <Icon size={16} className="text-[#6E6457]" /> {label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Try trends on you */}
      <section className="bg-[#F7F3EC] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="On you" title="Try Trends On You" sub="See this season's biggest looks rendered on your digital image." />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
            {TRYON_LOOKS.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.06}>
                <div className="group rounded-[6px] overflow-hidden bg-white border border-[#1A1918]/6 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] transition-all duration-300">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={l.img} alt={l.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <p className="font-serif text-[15px] text-[#0E0E0E] px-4 py-4">{l.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Two explainer cards */}
      <section className="bg-[#EFEAE2] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto grid md:grid-cols-2 gap-5">
          <Reveal>
            <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-9 h-full">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#0E0E0E] text-[#E6E0D7] mb-6"><Sparkles size={20} /></span>
              <h3 className="font-serif text-[1.7rem] text-[#0E0E0E]">Try Before You Buy</h3>
              <p className="text-[14.5px] text-[#5E5A54] leading-[1.7] mt-3">Before you check out, Tefi shows exactly how an item fits your style, your colors, your body, and the wardrobe you already own — so you only buy pieces you'll actually wear.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-9 h-full">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#0E0E0E] text-[#E6E0D7] mb-6"><Upload size={20} /></span>
              <h3 className="font-serif text-[1.7rem] text-[#0E0E0E]">Recreate Inspiration Looks</h3>
              <p className="text-[14.5px] text-[#5E5A54] leading-[1.7] mt-3">Upload a look you love from Pinterest, TikTok, or Instagram — Tefi recreates it from your closet, then shows you exactly how it looks on you.</p>
              <button className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1A1918]/15 px-5 py-3 text-[12px] tracking-[0.1em] uppercase text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white transition-colors"><Upload size={14} /> Upload Inspiration</button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection title="See It On You. Then Decide." sub="Stop guessing in fitting rooms. Try your first look on your digital image in seconds." ctaLabel="Try My First Look" image={IMG.heroPortrait} />
    </MarketingLayout>
  );
}
