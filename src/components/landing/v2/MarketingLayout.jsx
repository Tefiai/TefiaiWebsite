import React from 'react';
import NavbarV2 from './NavbarV2';
import FooterV2 from './FooterV2';
import CinematicFX from './CinematicFX';

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F7F3EC] font-sans text-[#0E0E0E] antialiased">
      <CinematicFX />
      <NavbarV2 />
      <main>{children}</main>
      <FooterV2 />
    </div>
  );
}
