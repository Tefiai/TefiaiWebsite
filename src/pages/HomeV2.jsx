import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import HeroV2 from '@/components/landing/v2/HeroV2';
import AdvantageSection from '@/components/landing/v2/AdvantageSection';
import StyleIdentitySection from '@/components/landing/v2/StyleIdentitySection';
import ShowMeSection from '@/components/landing/v2/ShowMeSection';
import CTASection from '@/components/landing/v2/CTASection';

export default function HomeV2() {
  return (
    <MarketingLayout>
      <HeroV2 />
      <AdvantageSection />
      <StyleIdentitySection />
      <ShowMeSection />
      <CTASection />
    </MarketingLayout>
  );
}
