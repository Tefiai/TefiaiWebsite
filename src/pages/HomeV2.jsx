import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import ClosetScannerSection from '@/components/landing/v2/ClosetScannerSection';
import ColorAnalysisSection from '@/components/landing/v2/ColorAnalysisSection';
import FeatureTeasersSection from '@/components/landing/v2/FeatureTeasersSection';
import PricingSection from '@/components/landing/v2/PricingSection';
import CTASection from '@/components/landing/v2/CTASection';
import Reveal from '@/components/landing/v2/Reveal';

// Focused, top-class flow: the two flagship features in depth, the rest as
// teasers, pricing, close. Nothing scattered.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <Reveal variant="left"><ClosetScannerSection /></Reveal>
      <Reveal variant="right"><ColorAnalysisSection /></Reveal>
      <Reveal variant="up"><FeatureTeasersSection /></Reveal>
      <Reveal variant="up"><PricingSection /></Reveal>
      <Reveal variant="up"><CTASection /></Reveal>
    </MarketingLayout>
  );
}
