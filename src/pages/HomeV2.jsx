import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import RunwayMarquee from '@/components/landing/v2/RunwayMarquee';
import AdvantageSection from '@/components/landing/v2/AdvantageSection';
import ClosetScannerSection from '@/components/landing/v2/ClosetScannerSection';
import StyleIdentitySection from '@/components/landing/v2/StyleIdentitySection';
import ShowMeSection from '@/components/landing/v2/ShowMeSection';
import MarketplaceSection from '@/components/landing/v2/MarketplaceSection';
import CountdownStrip from '@/components/landing/v2/CountdownStrip';
import CTASection from '@/components/landing/v2/CTASection';
import Reveal from '@/components/landing/v2/Reveal';

// Each section rises into view as you scroll — cinematic flow down the page.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <Reveal><RunwayMarquee /></Reveal>
      <Reveal variant="up"><AdvantageSection /></Reveal>
      <Reveal variant="left"><ClosetScannerSection /></Reveal>
      <Reveal variant="right"><StyleIdentitySection /></Reveal>
      <Reveal variant="scale"><ShowMeSection /></Reveal>
      <Reveal variant="up"><MarketplaceSection /></Reveal>
      <Reveal variant="scale"><CountdownStrip /></Reveal>
      <Reveal variant="up"><CTASection /></Reveal>
    </MarketingLayout>
  );
}
