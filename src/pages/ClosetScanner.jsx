import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { IMG, PEOPLE } from '@/lib/v2assets';
import { SCAN_STEPS, SCANNED_ITEMS, GENERATED_OUTFITS } from '@/lib/mockData';
import { ScanLine, Camera, Sparkles } from 'lucide-react';

export default function ClosetScanner() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Closet Scanner · AI-First"
        title="Your Closet,"
        highlight="Understood by AI"
        sub="Scan your wardrobe once. AgentTefi recognizes every piece, organizes your closet, and builds real outfits from what you already own — understanding first, styling second."
        primary={{ label: 'Scan My Closet', to: '/onboarding' }}
        secondary={{ label: 'See How It Works', to: '/wardrobe' }}
        image={IMG.nothingToWear}
      />

      {/* How the scan works */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="The Workflow" title="Understanding First. Then Style." sub="AgentTefi doesn't just store your clothes — it understands them, so every outfit it builds is grounded in what you actually own." />

          {/* The scan, live — official product video */}
          <Reveal>
            <div className="mt-12 mx-auto max-w-[840px] relative rounded-[26px] overflow-hidden bg-[#17140F] ring-1 ring-[#211C18]/10 border border-white/50 shadow-[0_50px_100px_-32px_rgba(33,28,24,0.5)]" style={{ aspectRatio: '864 / 496' }}>
              <video src="/video/closet-scan.mp4" poster="/ui/closet-scan.jpg" autoPlay muted loop playsInline preload="none" className="w-full h-full object-cover" />
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.2), transparent 55%)' }} />
              <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#211C18]/80 backdrop-blur-sm rounded-full px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
                <span className="text-[9px] tracking-[0.16em] uppercase text-[#E7D3CB]">Scanning live</span>
              </span>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {SCAN_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.07}>
                <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7 h-full">
                  <span className="font-serif text-[2.4rem] text-[#A8874A]/30 leading-none">{s.n}</span>
                  <h3 className="font-serif text-[1.3rem] text-[#211C18] mt-3">{s.title}</h3>
                  <p className="text-[13.5px] text-[#5A5249] leading-[1.65] mt-2">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI understands every piece */}
      <section className="bg-[#17140F] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading light eyebrow="Recognition" title="AI Understands Every Piece" sub="Each scan is auto-tagged by color, fabric, category, and season — a structured wardrobe the AI can actually reason about." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {SCANNED_ITEMS.map((it, i) => (
              <Reveal key={it.name} delay={i * 0.07}>
                <div className="rounded-3xl bg-white/[0.04] border border-white/8 overflow-hidden">
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img src={it.img} alt={it.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#17140F]/75 backdrop-blur-md rounded-full px-3 py-1.5 text-[10px] tracking-[0.1em] uppercase text-[#B89A6B]"><ScanLine size={12} /> Scanned</span>
                  </div>
                  <div className="p-5">
                    <p className="font-serif text-[16px] text-white">{it.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {it.tags.map((t) => <span key={t} className="text-[10.5px] rounded-full bg-white/8 px-2.5 py-1 text-white/70">{t}</span>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* From closet to outfits */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="The Payoff" title="From Your Closet, Real Outfits" sub="AgentTefi assembles complete looks from pieces you already own — styled for the moment, not the storefront." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {GENERATED_OUTFITS.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.07}>
                <div className="group rounded-3xl overflow-hidden bg-white border border-[#2A2420]/6 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300">
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img src={o.img} alt={o.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute bottom-3 left-3 bg-[#F4EFE8]/92 backdrop-blur-md rounded-full px-3 py-1.5 text-[10px] tracking-[0.08em] uppercase text-[#211C18]">{o.pieces} pieces you own</span>
                  </div>
                  <p className="font-serif text-[16px] text-[#211C18] px-5 py-4">{o.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Btn to="/onboarding">Scan My Closet</Btn></div>
        </div>
      </section>

      <CTASection title="Stop Owning Clothes You Forget." sub="Scan once and let AgentTefi turn your closet into outfits you'll actually wear." ctaLabel="Scan My Closet" image={PEOPLE.creamDuster} />
    </MarketingLayout>
  );
}
