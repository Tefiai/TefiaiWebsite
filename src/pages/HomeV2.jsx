import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import AdvantageSection from '@/components/landing/v2/AdvantageSection';
import ClosetScannerSection from '@/components/landing/v2/ClosetScannerSection';
import StyleIdentitySection from '@/components/landing/v2/StyleIdentitySection';
import ShowMeSection from '@/components/landing/v2/ShowMeSection';
import MarketplaceSection from '@/components/landing/v2/MarketplaceSection';
import CTASection from '@/components/landing/v2/CTASection';

export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <AdvantageSection />
      <ClosetScannerSection />
      <StyleIdentitySection />
      <ShowMeSection />
      <MarketplaceSection />
      <CTASection />
    </MarketingLayout>
  );
}
