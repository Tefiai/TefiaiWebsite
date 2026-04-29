import React from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import CommunitySection from '../components/landing/CommunitySection';
import MysteryUISection from '../components/landing/MysteryUISection';
import MomentsSection from '../components/landing/MomentsSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import VisionSection from '../components/landing/VisionSection';
import HumanProblemSection from '../components/landing/HumanProblemSection';
import AboutSection from '../components/landing/AboutSection';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen font-sans bg-[#0E0D0B]">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <HumanProblemSection />
          <CommunitySection />
          <MysteryUISection />
          <MomentsSection />
          <FeaturesSection />
          <VisionSection />
          <AboutSection />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}