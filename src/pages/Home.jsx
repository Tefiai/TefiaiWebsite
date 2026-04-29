import React from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import FeelingSection from '../components/landing/FeelingSection';
import ShiftSection from '../components/landing/ShiftSection';
import IdeaSection from '../components/landing/IdeaSection';
import MysteryUISection from '../components/landing/MysteryUISection';
import MomentsSection from '../components/landing/MomentsSection';
import VisionSection from '../components/landing/VisionSection';
import AboutSection from '../components/landing/AboutSection';
import SocialProofSection from '../components/landing/SocialProofSection';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen font-sans" style={{ backgroundColor: '#F5F2EC' }}>
        <Navbar />
        <main>
          <HeroSection />
          <FeelingSection />
          <ShiftSection />
          <IdeaSection />
          <MysteryUISection />
          <MomentsSection />
          <VisionSection />
          <AboutSection />
          <SocialProofSection />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}