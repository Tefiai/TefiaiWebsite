import React, { useState } from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import { Reveal, Btn } from '@/components/landing/v2/ui';
import { ColorPalette } from '@/components/landing/v2/cards';
import { TrendCard } from '@/components/landing/v2/cards';
import { IMG, PEOPLE } from '@/lib/v2assets';
import { COLOR_ANALYSIS as CA, STYLE_DNA, TRENDS, TRYON_LOOKS } from '@/lib/mockData';

const TABS = ['Overview', 'Colors', 'Style', 'Wardrobe', 'Trends', 'Looks'];

const SUMMARY = [
  ['Style Avatar', STYLE_DNA.primary],
  ['Color Season', CA.season],
  ['Undertone', CA.undertone],
];

function Card({ title, children }) {
  return (
    <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7">
      <p className="text-[11px] tracking-[0.16em] uppercase text-[#A8874A] mb-4">{title}</p>
      {children}
    </div>
  );
}

export default function Profile() {
  const [tab, setTab] = useState('Overview');

  return (
    <MarketingLayout>
      {/* Profile header */}
      <section className="bg-[#EDE6DB] pt-32 sm:pt-36 pb-14 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-7">
            <div className="relative">
              <img src={PEOPLE.beigeBlazer} alt="Tefi" className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover object-top shadow-[0_20px_40px_-20px_rgba(33,28,24,0.5)]" />
              <span className="absolute -bottom-3 -right-3 bg-[#211C18] text-[#E7D3CB] rounded-2xl px-3 py-1.5 text-center">
                <span className="block text-[8px] tracking-[0.14em] uppercase text-white/45">Score</span>
                <span className="font-serif text-[1.1rem] leading-none">{STYLE_DNA.confidence}%</span>
              </span>
            </div>
            <div className="flex-1">
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#A8874A]">Your Image Profile</span>
              <h1 className="font-serif text-[2.6rem] sm:text-[3.2rem] leading-tight text-[#211C18] mt-1">Tefi</h1>
              <div className="flex flex-wrap gap-x-7 gap-y-2 mt-3">
                {SUMMARY.map(([k, v]) => (
                  <span key={k} className="text-[13.5px] text-[#5A5249]"><b className="text-[#211C18]">{v}</b> · {k}</span>
                ))}
              </div>
            </div>
            <Btn to="/onboarding" variant="outline">Edit Profile</Btn>
          </div>

          {/* tabs */}
          <div className="flex flex-wrap gap-2 mt-10">
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2.5 text-[12px] tracking-[0.08em] uppercase transition-colors ${tab === t ? 'bg-[#211C18] text-white' : 'bg-white text-[#5A5249] border border-[#2A2420]/10 hover:border-[#2A2420]/30'}`}>{t}</button>
            ))}
          </div>
        </div>
      </section>

      {/* tab content */}
      <section className="bg-[#F4EFE8] py-16 sm:py-20 px-6 sm:px-10 min-h-[40vh]">
        <div className="max-w-[1100px] mx-auto">
          <Reveal key={tab}>
            {tab === 'Overview' && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <Card title="Best Colors"><ColorPalette colors={CA.bestNeutrals} swatch={38} /></Card>
                <Card title="Avoid Colors"><ColorPalette colors={CA.avoidColors} muted swatch={38} /></Card>
                <Card title="Style DNA">
                  <p className="text-[14px] text-[#211C18]">{STYLE_DNA.primary}</p>
                  <p className="text-[13px] text-[#8C7B6B] mt-1">{STYLE_DNA.secondary} · {STYLE_DNA.accent}</p>
                </Card>
                <Card title="Best Silhouettes"><p className="text-[14px] text-[#211C18]">{STYLE_DNA.silhouettes.join(' · ')}</p></Card>
                <Card title="Shopping Priorities"><p className="text-[14px] text-[#211C18]">Neutral blazer · ivory blouse · tailored trouser</p></Card>
                <Card title="Upcoming Looks"><p className="text-[14px] text-[#211C18]">Dinner Party · Client Meeting · Weekend Brunch</p></Card>
              </div>
            )}
            {tab === 'Colors' && (
              <div className="bg-white rounded-3xl border border-[#2A2420]/6 p-8 sm:p-12 space-y-8 max-w-3xl mx-auto">
                <ColorPalette title="Best Neutrals" colors={CA.bestNeutrals} swatch={50} />
                <ColorPalette title="Power Colors" colors={CA.powerColors} swatch={50} />
                <ColorPalette title="Soft Colors" colors={CA.softColors} swatch={50} />
                <div className="pt-2 border-t border-[#2A2420]/8"><ColorPalette title="Colors To Avoid" colors={CA.avoidColors} muted swatch={50} /></div>
              </div>
            )}
            {tab === 'Style' && (
              <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
                {[['Primary', STYLE_DNA.primary], ['Secondary', STYLE_DNA.secondary], ['Accent', STYLE_DNA.accent]].map(([l, v]) => (
                  <div key={l} className="rounded-3xl bg-white border border-[#2A2420]/6 p-7 text-center">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B]">{l}</p>
                    <p className="font-serif text-[1.5rem] text-[#211C18] mt-2">{v}</p>
                  </div>
                ))}
                <div className="sm:col-span-3 flex flex-wrap gap-2 justify-center mt-2">
                  {STYLE_DNA.keywords.map((k) => <span key={k} className="text-[12px] rounded-full border border-[#2A2420]/15 px-4 py-2 text-[#5A5249]">{k}</span>)}
                </div>
              </div>
            )}
            {tab === 'Wardrobe' && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {TRYON_LOOKS.map((l) => (
                  <div key={l.name} className="rounded-3xl overflow-hidden bg-white border border-[#2A2420]/6">
                    <div className="aspect-[4/5] overflow-hidden"><img src={l.img} alt={l.name} className="w-full h-full object-cover" /></div>
                    <p className="font-serif text-[14px] px-4 py-3">{l.name}</p>
                  </div>
                ))}
              </div>
            )}
            {tab === 'Trends' && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {TRENDS.slice(0, 3).map((t, i) => <TrendCard key={t.name} trend={t} index={i} detailed />)}
              </div>
            )}
            {tab === 'Looks' && (
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {TRYON_LOOKS.map((l) => (
                  <div key={l.name} className="rounded-3xl overflow-hidden bg-white border border-[#2A2420]/6">
                    <div className="aspect-[3/4] overflow-hidden"><img src={l.img} alt={l.name} className="w-full h-full object-cover" /></div>
                    <p className="font-serif text-[13px] px-3 py-3">{l.name}</p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </MarketingLayout>
  );
}
