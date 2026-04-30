import React from 'react';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import DecisionSection from '../components/landing/DecisionSection';
import SolutionSection from '../components/landing/SolutionSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import PersonaSection from '../components/landing/PersonaSection';
import ScienceSection from '../components/landing/ScienceSection';
import SocialProofSection from '../components/landing/SocialProofSection';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-[#FAF8F5]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:rounded">
        Skip to content
      </a>
      <main id="main-content">
        <HeroSection />
        <ProblemSection />
        <DecisionSection />
        <SolutionSection />
        <HowItWorksSection />
        <PersonaSection />
        <ScienceSection />
        <SocialProofSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}