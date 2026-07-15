import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/landing/v2/PageTransition';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { LanguageProvider } from '@/lib/LanguageContext';
import ScrollToTop from '@/components/ScrollToTop';
import Home from './pages/Home.jsx';
import HomeV2 from './pages/HomeV2.jsx';
import AIImageConsultant from './pages/AIImageConsultant.jsx';
import ColorAnalysis from './pages/ColorAnalysis.jsx';
import StyleAvatar from './pages/StyleAvatar.jsx';
import VirtualTryOn from './pages/VirtualTryOn.jsx';
import Trends from './pages/Trends.jsx';
import Wardrobe from './pages/Wardrobe.jsx';
import ClosetScanner from './pages/ClosetScanner.jsx';
import Marketplace from './pages/Marketplace.jsx';
import DashboardV2 from './pages/DashboardV2.jsx';
import Pricing from './pages/Pricing.jsx';
import Onboarding from './pages/Onboarding.jsx';
import Profile from './pages/Profile.jsx';
import Experience from './pages/Experience.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import Community from './pages/Community.jsx';
import EarlyAccess from './pages/EarlyAccess.jsx';
import Admin from './pages/Admin.jsx';
import Vision from './pages/Vision.jsx';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();
  const location = useLocation();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#1C1A17]">
        <div className="w-6 h-6 border-2 border-[#C4A882]/30 border-t-[#C4A882] rounded-full animate-spin" />
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HomeV2 />} />
          <Route path="/ai-image-consultant" element={<AIImageConsultant />} />
          <Route path="/color-analysis" element={<ColorAnalysis />} />
          <Route path="/style-avatar" element={<StyleAvatar />} />
          <Route path="/virtual-try-on" element={<VirtualTryOn />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="/closet-scanner" element={<ClosetScanner />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/dashboard" element={<DashboardV2 />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/legacy" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/community" element={<Community />} />
          <Route path="/early-access" element={<EarlyAccess />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <LanguageProvider>
          <Router>
            <ScrollToTop />
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </LanguageProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;