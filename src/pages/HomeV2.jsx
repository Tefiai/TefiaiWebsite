import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import EditSection from '@/components/landing/v2/EditSection';
import ConsultantShowcaseSection from '@/components/landing/v2/ConsultantShowcaseSection';
import ClosetScannerSection from '@/components/landing/v2/ClosetScannerSection';
import ColorAnalysisSection from '@/components/landing/v2/ColorAnalysisSection';
import StyleAvatarSection from '@/components/landing/v2/StyleAvatarSection';
import PricingSection from '@/components/landing/v2/PricingSection';
import CTASection from '@/components/landing/v2/CTASection';
import WaitlistSection from '@/components/landing/v2/WaitlistSection';
import Reveal from '@/components/landing/v2/Reveal';

// Lean home: hero + the Tefi edit (editorial pause) + the four flagship features
// (Consultant, Closet, Colour, Avatar), then pricing and close. Try-On, Trends, and Marketplace live as their own
// menu pages — no duplication on home.
export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <Reveal variant="up"><EditSection /></Reveal>
      <Reveal variant="up"><ConsultantShowcaseSection /></Reveal>
      <Reveal variant="left"><ClosetScannerSection /></Reveal>
      <Reveal variant="right"><ColorAnalysisSection /></Reveal>
      <Reveal variant="up"><StyleAvatarSection /></Reveal>
      <Reveal variant="up"><PricingSection /></Reveal>
      <Reveal variant="up"><CTASection /></Reveal>
      <Reveal variant="up"><WaitlistSection /></Reveal>
    </MarketingLayout>
  );
}
