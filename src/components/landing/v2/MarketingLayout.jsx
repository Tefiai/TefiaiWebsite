import React from 'react';
import NavbarV2 from './NavbarV2';
import FooterV2 from './FooterV2';
import CinematicFX from './CinematicFX';

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F4EFE8] font-sans text-[#211C18] antialiased">
      <CinematicFX />
      <NavbarV2 />
      <main>{children}</main>
      <FooterV2 />
    </div>
  );
}
