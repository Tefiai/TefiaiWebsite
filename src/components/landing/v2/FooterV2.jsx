import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const COLS = [
  {
    title: 'Product',
    links: [
      { label: 'AI Image Consultant', href: '/ai-image-consultant' },
      { label: 'Color Analysis', href: '/color-analysis' },
      { label: 'Style Avatar', href: '/style-avatar' },
      { label: 'Closet Scanner', href: '/closet-scanner' },
    ],
  },
  {
    title: 'Get Started',
    links: [
      { label: 'AI Image Consultant', href: '/ai-image-consultant' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Build My Profile', href: '/onboarding' },
    ],
  },
  {
    title: 'Promise',
    static: true,
    links: [
      { label: 'Privacy First' },
      { label: 'Science Backed' },
      { label: 'Style Focused' },
    ],
  },
];

export default function FooterV2() {
  const navigate = useNavigate();
  // Scroll to the on-page waitlist form if it exists; otherwise go to onboarding.
  const goWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else navigate('/onboarding');
  };
  return (
    <footer className="bg-[#14110D] text-white">
      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-[1.4rem] tracking-[0.2em] uppercase">Agent Tefi</span>
              <span className="text-[9.5px] tracking-[0.36em] text-white uppercase mt-1.5">Personal Image Intelligence</span>
            </div>
            <p className="text-white/45 text-[13.5px] leading-[1.7] mt-5 max-w-[280px]">
              Your AI personal image consultant — colors, style, trends, and try-on, all backed by data.
            </p>
            <button
              onClick={goWaitlist}
              className="mt-6 inline-flex rounded-full bg-[#A8874A] text-[#14110D] text-[11px] tracking-[0.14em] uppercase font-semibold px-6 py-3 hover:bg-[#c0a063] transition-colors"
            >
              Join the Waitlist
            </button>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#B89A6B] mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {col.static
                      ? <span className="text-[13.5px] text-white/45">{l.label}</span>
                      : <Link to={l.href} className="text-[13.5px] text-white/55 hover:text-white transition-colors">{l.label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-[12px] text-white/35">© 2026 AgentTefi. All rights reserved. · <Link to="/admin" className="text-white/35 hover:text-[#B89A6B] transition-colors">Admin</Link></p>
          <button
            onClick={goWaitlist}
            className="text-[12px] tracking-[0.12em] uppercase text-[#B89A6B] hover:text-white transition-colors">
            Join the Waitlist →
          </button>
        </div>
      </div>
    </footer>
  );
}
