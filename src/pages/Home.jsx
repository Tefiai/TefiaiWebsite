import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import SolutionSection from '../components/landing/SolutionSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import PersonaSection from '../components/landing/PersonaSection';
import IntelligenceSection from '../components/landing/IntelligenceSection';
import SocialProofSection from '../components/landing/SocialProofSection';
import VideoSection from '../components/landing/VideoSection';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <PersonaSection />
        <IntelligenceSection />
        <SocialProofSection />
        <VideoSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}