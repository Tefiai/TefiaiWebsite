import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal } from '@/components/landing/v2/ui';
import { TrendCard } from '@/components/landing/v2/cards';
import { IMG, PEOPLE } from '@/lib/v2assets';
import { TRENDS, TRENDS_FOR_YOU, TRENDS_AVOID } from '@/lib/mockData';
import { Check, X } from 'lucide-react';

export default function Trends() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Trend Intelligence"
        title="What's Trending,"
        highlight="Personalized for You"
        sub="AgentTefi tracks global fashion trends and filters them through your style avatar, body, colors, and wardrobe — so you only follow what flatters you."
        primary={{ label: 'View My Trend Forecast', to: '/onboarding' }}
        secondary={{ label: 'Build My Avatar', to: '/style-avatar' }}
        image={PEOPLE.creamDuster}
      />

      {/* Trend match */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="Matched to you" title="Trend Match Score" sub="Every trend, scored against your personal style identity." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {TRENDS.map((trend, i) => <TrendCard key={trend.name} trend={trend} index={i} detailed />)}
          </div>
        </div>
      </section>

      {/* For you vs not */}
      <section className="bg-[#EDE6DB] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading eyebrow="The filter" title="For You vs Not For You" sub="AgentTefi separates signal from noise — championing what works, screening out what doesn't." />
          <div className="grid md:grid-cols-2 gap-5 mt-12">
            <Reveal>
              <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-8 h-full">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#A8874A] mb-5 flex items-center gap-2"><Check size={15} /> Recommended For You</p>
                <ul className="space-y-3">
                  {TRENDS_FOR_YOU.map((t) => (
                    <li key={t} className="flex items-center gap-3 text-[15px] text-[#211C18]">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#A8874A]/15 text-[#A8874A]"><Check size={14} /></span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-8 h-full">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#8C7B6B] mb-5 flex items-center gap-2"><X size={15} /> Trends To Avoid</p>
                <ul className="space-y-3">
                  {TRENDS_AVOID.map((t) => (
                    <li key={t} className="flex items-center gap-3 text-[15px] text-[#8C7B6B]">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#2A2420]/8 text-[#8C7B6B]"><X size={14} /></span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection title="Always On-Trend. Always You." sub="Get your personalized trend forecast and never chase a look that doesn't fit you again." ctaLabel="View My Trend Forecast" image={IMG.streetFashion} />
    </MarketingLayout>
  );
}
