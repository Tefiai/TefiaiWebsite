import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import MomentsSection from '../components/landing/MomentsSection';
import MysterySection from '../components/landing/MysterySection';
import CommunitySection from '../components/landing/CommunitySection';
import ScienceSection from '../components/landing/ScienceSection';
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
        <HeroSection />
        <MomentsSection />
        <MysterySection />
        <CommunitySection />
        <ScienceSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}