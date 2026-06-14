import React from 'react';
import { Reveal, Btn } from './ui';
import { IMG } from '@/lib/v2assets';

export default function CTASection({
  title = 'Your Best Look is Data-Driven. Your Confidence is Real.',
  sub = 'Join the women building a personal image they trust — backed by color science, style intelligence, and AI try-on.',
  ctaLabel = 'Get Started',
  to = '/onboarding',
  image = IMG.ctaPortrait,
  id = 'cta',
}) {
  return (
    <section id={id} className="bg-[#F4EFE8] px-4 sm:px-8 py-12 sm:py-16">
      <div className="max-w-[1320px] mx-auto rounded-[2rem] sm:rounded-[2.6rem] overflow-hidden bg-[#E7D3CB] relative">
        <div className="grid md:grid-cols-2 items-center">
          <div className="px-8 sm:px-14 py-14 sm:py-20">
            <Reveal>
              <h2 className="font-serif text-[2rem] sm:text-[2.9rem] leading-[1.08] text-[#2A201B]">{title}</h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#6B544A] max-w-[420px]">{sub}</p>
              <div className="mt-8">
                <Btn to={to}>{ctaLabel}</Btn>
              </div>
            </Reveal>
          </div>
          <div className="relative h-full min-h-[320px] md:min-h-[440px]">
            <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 md:bg-gradient-to-r md:from-[#E7D3CB] md:via-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
