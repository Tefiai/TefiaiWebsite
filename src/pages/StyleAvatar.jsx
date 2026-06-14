import React, { useState } from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { IMG } from '@/lib/v2assets';
import { STYLE_DNA, AVATAR_TYPES } from '@/lib/mockData';

const TABS = {
  'Body & Fit': [
    ['Body shape', 'Hourglass'],
    ['Height', "5'6\""],
    ['Fit preference', 'Tailored & structured'],
    ['Highlight', 'Waist'],
    ['Balance', 'Shoulders'],
  ],
  'Lifestyle': [
    ['Lifestyle', 'Business & Social'],
    ['Work style', 'Corporate Elegant'],
    ['Weekend style', 'Relaxed Chic'],
    ['Travel', 'Frequent'],
  ],
  'Style Preferences': [
    ['Aesthetics', 'Minimal · Classic · Luxury'],
    ['Preferred colors', 'Neutrals · Earthy · Black'],
    ['Confidence goal', 'Look more polished'],
    ['Avoid', 'Loud prints'],
  ],
  'Your Results': [
    ['Primary style', STYLE_DNA.primary],
    ['Secondary style', STYLE_DNA.secondary],
    ['Accent style', STYLE_DNA.accent],
    ['Confidence score', `${STYLE_DNA.confidence}%`],
  ],
};

export default function StyleAvatar() {
  const [tab, setTab] = useState('Body & Fit');
  const tabKeys = Object.keys(TABS);

  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Style Avatar"
        title="Build Your"
        highlight="Style Avatar"
        sub="AgentTefi turns your taste, body, lifestyle, and goals into a personalized style identity — a digital twin that knows exactly what works on you."
        primary={{ label: 'Create My Avatar', to: '/onboarding' }}
        secondary={{ label: 'See How It Works', to: '/virtual-try-on' }}
        image={IMG.firstImpression}
      />

      {/* Builder */}
      <section className="bg-[#EDE6DB] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="The Builder" title="Your Style, Engineered" sub="Tune the inputs, and AgentTefi composes your Style DNA in real time." />

          {/* tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {tabKeys.map((k) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-full px-5 py-2.5 text-[12px] tracking-[0.08em] uppercase transition-colors duration-200 ${
                  tab === k ? 'bg-[#211C18] text-white' : 'bg-white text-[#5A5249] border border-[#2A2420]/10 hover:border-[#2A2420]/30'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[0.9fr_1.1fr_0.9fr] gap-5 mt-10 items-start">
            {/* left: inputs */}
            <Reveal>
              <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#A8874A] mb-5">{tab}</p>
                <div className="space-y-4">
                  {TABS[tab].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-4 pb-4 border-b border-[#2A2420]/8 last:border-0 last:pb-0">
                      <span className="text-[13px] text-[#8C7B6B]">{k}</span>
                      <span className="text-[14px] text-[#211C18] font-medium text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* center: Style DNA */}
            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-[#17140F] text-white p-8 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(168,135,74,0.18), transparent 70%)' }} />
                <div className="relative">
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#B89A6B]">Your Style DNA</p>
                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    {[['Primary', STYLE_DNA.primary], ['Secondary', STYLE_DNA.secondary], ['Accent', STYLE_DNA.accent]].map(([l, v]) => (
                      <div key={l} className="rounded-2xl bg-white/[0.05] border border-white/8 py-4 px-2">
                        <p className="text-[9px] tracking-[0.14em] uppercase text-white/40">{l}</p>
                        <p className="font-serif text-[15px] mt-1.5 leading-tight">{v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[12px] text-white/55">Confidence Score</span>
                    <span className="font-serif text-3xl text-[#E7D3CB]">{STYLE_DNA.confidence}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-[#A8874A]" style={{ width: `${STYLE_DNA.confidence}%` }} />
                  </div>

                  <p className="text-[11px] tracking-[0.14em] uppercase text-white/40 mt-7 mb-2">Best Silhouettes</p>
                  <p className="text-[14px] text-white/80">{STYLE_DNA.silhouettes.join(' · ')}</p>

                  <p className="text-[11px] tracking-[0.14em] uppercase text-white/40 mt-5 mb-2">Signature Colors</p>
                  <div className="flex gap-2">
                    {STYLE_DNA.colors.map((c) => <span key={c} className="w-7 h-7 rounded-full border border-white/15" style={{ background: c }} />)}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {STYLE_DNA.keywords.map((k) => <span key={k} className="text-[11px] rounded-full border border-white/15 px-3 py-1 text-white/70">{k}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* right: preview */}
            <Reveal delay={0.16}>
              <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img src={IMG.heroPortrait} alt="Avatar preview" className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {[IMG.firstImpression, IMG.streetFashion].map((src, i) => (
                    <div key={i} className="rounded-xl overflow-hidden aspect-square">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <p className="text-center text-[12px] text-[#8C7B6B] mt-4">Curated looks for your avatar</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Avatar types */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto text-center">
          <SectionHeading eyebrow="Starting points" title="Choose Your Avatar Direction" sub="Ten signature identities to begin with — AgentTefi blends and refines from here." />
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {AVATAR_TYPES.map((name) => (
              <span key={name} className="rounded-full bg-white border border-[#2A2420]/10 px-6 py-3.5 text-[14px] text-[#211C18] hover:border-[#A8874A] hover:text-[#A8874A] transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
          <div className="mt-12"><Btn to="/onboarding">Create My Avatar</Btn></div>
        </div>
      </section>

      <CTASection title="Meet the Most Confident Version of You." sub="Build your Style Avatar and let every outfit decision start from a place of certainty." ctaLabel="Create My Avatar" image={IMG.laughingDressed} />
    </MarketingLayout>
  );
}
