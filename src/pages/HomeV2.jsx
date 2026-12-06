import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import Reveal from '@/components/landing/v2/Reveal';
import Hero from '@/components/landing/v4/Hero';
import HowItWorks from '@/components/landing/v4/HowItWorks';
import ColorAnalysis from '@/components/landing/v4/ColorAnalysis';
import AppPreview from '@/components/landing/v4/AppPreview';
import { BrandsRow, Pricing, CtaBanner } from '@/components/landing/v4/Sections';

// Home (Dec 2026): hero (chat + playable Tefi film) → brands in the app → How it works
// (chaptered demo) → Inside the app (4-tab preview) → Free color analysis → Pricing → CTA.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <Hero />
      <BrandsRow />
      <Reveal variant="up"><HowItWorks /></Reveal>
      <Reveal variant="up"><AppPreview /></Reveal>
      <Reveal variant="up"><ColorAnalysis /></Reveal>
      <Reveal variant="up"><Pricing /></Reveal>
      <Reveal variant="up"><CtaBanner /></Reveal>
    </MarketingLayout>
  );
}
