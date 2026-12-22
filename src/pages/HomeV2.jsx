import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import Reveal from '@/components/landing/v2/Reveal';
import Hero from '@/components/landing/v4/Hero';
import HowItWorks from '@/components/landing/v4/HowItWorks';
import ColorAnalysis from '@/components/landing/v4/ColorAnalysis';
import { Pricing, CtaBanner } from '@/components/landing/v4/Sections';

// Home, laptop mockup v2 (Dec 2026): 1 hero with the chat → 2 the 90-second app tour →
// 3 Unlock your colors → 4 Pricing → 5 closing banner.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <Hero />
      <Reveal variant="up"><HowItWorks /></Reveal>
      <Reveal variant="up"><ColorAnalysis /></Reveal>
      <Reveal variant="up"><Pricing /></Reveal>
      <Reveal variant="up"><CtaBanner /></Reveal>
    </MarketingLayout>
  );
}
