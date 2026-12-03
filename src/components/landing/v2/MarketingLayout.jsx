import React from 'react';
import SiteHeader from '@/components/landing/v4/SiteHeader';
import SiteFooter from '@/components/landing/v4/SiteFooter';

// Site chrome (Dec 2026, tefi.app mockup): white sticky header + white footer on every page.
export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen bg-white font-sans text-black antialiased">
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <SiteFooter />
    </div>
  );
}
