import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import MomentsSection from '../components/landing/MomentsSection';
import ShiftSection from '../components/landing/ShiftSection';
import ProductGlimpse from '../components/landing/ProductGlimpse';
import FeaturesSection from '../components/landing/FeaturesSection';
import MarketplaceSection from '../components/landing/MarketplaceSection';
import CommunitySection from '../components/landing/CommunitySection';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-[#FAF8F5]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:rounded">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        {/* 0 — Hero */}
        <HeroSection />
        {/* 1 — Problem */}
        <ProblemSection />
        {/* 2 — Real Life: 3 moments */}
        <MomentsSection />
        {/* 3 — Shift: text-only bridge */}
        <ShiftSection />
        {/* 4 — Product Glimpse */}
        <ProductGlimpse />
        {/* 5 — Features: 3 blocks */}
        <FeaturesSection />
        {/* 6 — Marketplace */}
        <MarketplaceSection />
        {/* 7 — Community: 6 people */}
        <CommunitySection />
        {/* 8 — Final CTA */}
        <FinalCTA />
      </main>
      <Footer />
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="/admin"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-all text-xs"
          title="Admin"
        >
          ⚙️
        </a>
      </div>
    </div>
  );
}