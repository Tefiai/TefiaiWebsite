import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import Reveal from '@/components/landing/v2/Reveal';
import Hero from '@/components/landing/v4/Hero';
import HowItWorks from '@/components/landing/v4/HowItWorks';
import ColorAnalysis from '@/components/landing/v4/ColorAnalysis';
import { BrandsRow, Pricing, CtaBanner } from '@/components/landing/v4/Sections';

// Home (Dec 2026, tefi.app laptop mockup): hero with the live Tefi chat → the brands →
// 2 How it works (the Tefi films as one chaptered demo) → 3 Free color analysis →
// 4 Pricing (Premium · Plus · Free) → 5 closing CTA.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <Hero />
      <BrandsRow />
      <Reveal variant="up"><HowItWorks /></Reveal>
      <Reveal variant="up"><ColorAnalysis /></Reveal>
      <Reveal variant="up"><Pricing /></Reveal>
      <Reveal variant="up"><CtaBanner /></Reveal>
    </MarketingLayout>
  );
}
