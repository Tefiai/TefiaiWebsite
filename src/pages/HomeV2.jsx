import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import ClosetScannerSection from '@/components/landing/v2/ClosetScannerSection';
import ColorAnalysisSection from '@/components/landing/v2/ColorAnalysisSection';
import StyleAvatarSection from '@/components/landing/v2/StyleAvatarSection';
import TryOnSection from '@/components/landing/v2/TryOnSection';
import TrendsSection from '@/components/landing/v2/TrendsSection';
import MarketplaceSection from '@/components/landing/v2/MarketplaceSection';
import PricingSection from '@/components/landing/v2/PricingSection';
import CTASection from '@/components/landing/v2/CTASection';
import Reveal from '@/components/landing/v2/Reveal';

// Legendary flow: a cinematic hero, then every menu feature as a real section
// in depth — Closet, Colour, Avatar, Try-On, Trends, Marketplace — then pricing.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <Reveal variant="left"><ClosetScannerSection /></Reveal>
      <Reveal variant="right"><ColorAnalysisSection /></Reveal>
      <Reveal variant="up"><StyleAvatarSection /></Reveal>
      <Reveal variant="up"><TryOnSection /></Reveal>
      <Reveal variant="up"><TrendsSection /></Reveal>
      <Reveal variant="up"><MarketplaceSection /></Reveal>
      <Reveal variant="up"><PricingSection /></Reveal>
      <Reveal variant="up"><CTASection /></Reveal>
    </MarketingLayout>
  );
}
