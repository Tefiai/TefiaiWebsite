import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
// lucide has no Pinterest mark; TikTok approximated with Music2
import { Instagram as IG, Music2 } from 'lucide-react';

const COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Color Analysis', href: '/color-analysis' },
      { label: 'Style Avatar', href: '/style-avatar' },
      { label: 'Closet Scanner', href: '/closet-scanner' },
      { label: 'Virtual Try-On', href: '/virtual-try-on' },
      { label: 'Trends', href: '/trends' },
      { label: 'Marketplace', href: '/marketplace' },
      { label: 'Wardrobe', href: '/wardrobe' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Your Profile', href: '/profile' },
      { label: 'Get Started', href: '/onboarding' },
    ],
  },
  {
    title: 'Promise',
    links: [
      { label: 'Privacy First', href: '/' },
      { label: 'Science Backed', href: '/' },
      { label: 'Style Focused', href: '/' },
    ],
  },
];

export default function FooterV2() {
  const navigate = useNavigate();
  return (
    <footer className="bg-[#14110D] text-white">
      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-[1.4rem] tracking-[0.2em] uppercase">Agent Tefi</span>
              <span className="text-[8px] tracking-[0.4em] text-[#B89A6B] uppercase mt-1.5">Personal Image Intelligence</span>
            </div>
            <p className="text-white/45 text-[13.5px] leading-[1.7] mt-5 max-w-[280px]">
              Your AI personal image consultant — colors, style, trends, and try-on, all backed by data.
            </p>
            <button
              onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' }) || navigate('/onboarding')}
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
                    <Link to={l.href} className="text-[13.5px] text-white/55 hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-[12px] text-white/35">© 2026 AgentTefi. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[
              { Icon: IG, label: 'Instagram' },
              { Icon: Music2, label: 'TikTok' },
              { Icon: PinIcon, label: 'Pinterest' },
            ].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Simple Pinterest "P" glyph since lucide lacks a Pinterest icon
function PinIcon({ size = 15 }) {
  return (
    <span style={{ fontSize: size, lineHeight: 1, fontWeight: 700, fontFamily: 'Georgia, serif' }}>P</span>
  );
}
