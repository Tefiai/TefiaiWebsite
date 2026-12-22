import { Toaster } from "@/components/ui/toaster"
import { Suspense, lazy } from 'react';
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import PageTransition from '@/components/landing/v2/PageTransition';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { LanguageProvider } from '@/lib/LanguageContext';
import ScrollToTop from '@/components/ScrollToTop';
import Seo from '@/lib/seo';
import HomeV2 from './pages/HomeV2.jsx';

// Home ships in the main bundle (it is the landing page); every other route is
// code-split so a first visit does not download the whole site.
const AIImageConsultant = lazy(() => import('./pages/AIImageConsultant.jsx'));
const ColorAnalysis = lazy(() => import('./pages/ColorAnalysis.jsx'));
const StyleAvatar = lazy(() => import('./pages/StyleAvatar.jsx'));
const VirtualTryOn = lazy(() => import('./pages/VirtualTryOn.jsx'));
const Trends = lazy(() => import('./pages/Trends.jsx'));
const Wardrobe = lazy(() => import('./pages/Wardrobe.jsx'));
const ClosetScanner = lazy(() => import('./pages/ClosetScanner.jsx'));
const Marketplace = lazy(() => import('./pages/Marketplace.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'));
const Onboarding = lazy(() => import('./pages/Onboarding.jsx'));
const Admin = lazy(() => import('./pages/Admin.jsx'));

// Retired routes → where they live now. Resolved BEFORE the presence tree renders:
// a <Navigate> inside AnimatePresence mode="wait" removes a child mid-enter and the
// exit never completes, leaving a blank page. The pre-rebuild site (/legacy and its
// subpages) and /early-access post through the SDK path that fails on the static
// deploy; the logged-in mock screens are not part of the teaser.
const REDIRECTS = {
  '/legacy': '/',
  '/experience': '/ai-image-consultant',
  '/how-it-works': '/closet-scanner',
  '/community': '/',
  '/vision': '/',
  '/early-access': '/onboarding',
  '/dashboard': '/onboarding',
  '/profile': '/onboarding',
};

const Spinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white">
    <div className="w-6 h-6 border-2 border-black/15 border-t-black rounded-full animate-spin" />
  </div>
);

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

  const redirect = REDIRECTS[location.pathname.replace(/\/+$/, '') || '/'];
  if (redirect) return typeof redirect === 'string'
    ? <Navigate to={redirect} replace />
    : <Navigate to={redirect.to} state={redirect.state} replace />;

  // PageTransition is keyed by pathname so every route change re-runs its
  // enter animation; there is deliberately no exit-gated AnimatePresence here
  // (see PageTransition.jsx for why).
  return (
    <>
      <Seo />
      <Suspense fallback={<Spinner />}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomeV2 />} />
              <Route path="/ai-image-consultant" element={<AIImageConsultant />} />
              <Route path="/color-analysis" element={<ColorAnalysis />} />
              <Route path="/style-avatar" element={<StyleAvatar />} />
              <Route path="/closet-scanner" element={<ClosetScanner />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/onboarding" element={<Onboarding />} />
              {/* Footer links from the mockup whose pages are still to be written */}
              {['/about', '/careers', '/press', '/privacy', '/terms'].map((p) => <Route key={p} path={p} element={<ComingSoon />} />)}
              {/* Teaser product pages — reachable by link, not in the menu */}
              <Route path="/virtual-try-on" element={<VirtualTryOn />} />
              <Route path="/trends" element={<Trends />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/wardrobe" element={<Wardrobe />} />
              <Route path="/admin" element={<Admin />} />
              {/* retired routes are redirected above, before the presence tree */}
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </PageTransition>
      </Suspense>
    </>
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
