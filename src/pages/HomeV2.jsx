import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import EditSection from '@/components/landing/v2/EditSection';
import BrandStrip from '@/components/landing/v2/BrandStrip';
import ConsultantShowcaseSection from '@/components/landing/v2/ConsultantShowcaseSection';
import ClosetScannerSection from '@/components/landing/v2/ClosetScannerSection';
import ColorAnalysisSection from '@/components/landing/v2/ColorAnalysisSection';
import StyleAvatarSection from '@/components/landing/v2/StyleAvatarSection';
import ShopSection from '@/components/landing/v2/ShopSection';
import TrendsHomeSection from '@/components/landing/v2/TrendsHomeSection';
import PricingSection from '@/components/landing/v2/PricingSection';
import CTASection from '@/components/landing/v2/CTASection';
import WaitlistSection from '@/components/landing/v2/WaitlistSection';
import Reveal from '@/components/landing/v2/Reveal';

// Home: hero → the Tefi edit (editorial pause) → the brands you love → six numbered chapters
// (01 Consultant · 02 Closet · 03 Colour · 04 Avatar · 05 Shopping · 06 Trends) → pricing and close.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <Reveal variant="up"><EditSection /></Reveal>
      <Reveal variant="up"><BrandStrip /></Reveal>
      <Reveal variant="up"><ConsultantShowcaseSection /></Reveal>
      <Reveal variant="up"><ClosetScannerSection /></Reveal>
      <Reveal variant="up"><ColorAnalysisSection /></Reveal>
      <Reveal variant="up"><StyleAvatarSection /></Reveal>
      <Reveal variant="up"><ShopSection /></Reveal>
      <Reveal variant="up"><TrendsHomeSection /></Reveal>
      <Reveal variant="up"><PricingSection /></Reveal>
      <Reveal variant="up"><CTASection /></Reveal>
      <Reveal variant="up"><WaitlistSection /></Reveal>
    </MarketingLayout>
  );
}
